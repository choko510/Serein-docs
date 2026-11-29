# R17 advisory Windows sampler. No launch, injection, network or profile access.
# English PDH paths only; enumerate localized equivalents before use.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][ValidateRange(1,2147483647)][int]$RootPid,
    [Parameter(Mandatory)][ValidateNotNullOrEmpty()][string]$OutDir,
    [ValidateRange(1,86400)][int]$Seconds=120,
    [ValidateRange(200,10000)][int]$IntervalMs=1000,
    [ValidateNotNullOrEmpty()][string]$Phase='steady',
    [ValidatePattern('^[0-9a-f]{40}$')][string]$ClientSha,
    [ValidatePattern('^[0-9a-f]{64}$')][string]$FixtureSha,
    [string]$ProcessObject='Process V2',
    [string]$IdCounter='ID Process',
    [string]$PwsCounter='Working Set - Private',
    [string]$CommitCounter='Private Bytes',
    [string]$GpuObject='GPU Process Memory',
    [string]$DedicatedCounter='Dedicated Usage',
    [string]$SharedCounter='Shared Usage'
)
$ErrorActionPreference='Stop'
if (Test-Path -LiteralPath $OutDir) { throw 'Output directory must not exist' }
$null=New-Item -ItemType Directory -Path $OutDir
function Inventory {
    $map=@{}
    Get-CimInstance Win32_Process -Property ProcessId,ParentProcessId,CreationDate | ForEach-Object {
        if ($null -ne $_.CreationDate) {
            $map[[int]$_.ProcessId]=@{parent=[int]$_.ParentProcessId; created=$_.CreationDate.ToUniversalTime().Ticks}
        }
    }
    return $map
}
function CounterValue($sample) {
    if ($null -eq $sample -or $sample.Status -notin 0,1 -or [double]::IsNaN($sample.CookedValue) -or [double]::IsInfinity($sample.CookedValue) -or $sample.CookedValue -lt 0) { return $null }
    return [double]$sample.CookedValue
}
function PathFor([string]$object,[string]$counter) { return "\$object(*)\$counter" }
function SumComplete($rows,[string]$key) {
    if ($rows.Count -eq 0) { return $null }
    $total=0.0
    foreach ($entry in $rows) { if ($null -eq $entry[$key]) { return $null }; $total+=$entry[$key] }
    return $total
}
function WriteJsonLine($obj) {
    $obj | ConvertTo-Json -Depth 12 -Compress | Add-Content -LiteralPath (Join-Path $OutDir 'samples.jsonl') -Encoding utf8
}
$initial=Inventory
if (-not $initial.ContainsKey($RootPid)) { throw 'Root PID absent' }
$rootCreated=$initial[$RootPid].created
$known=@{}; $known[$RootPid]=$rootCreated
$root=Get-Process -Id $RootPid
$binaryHash=$null
try { $binaryHash=(Get-FileHash -Algorithm SHA256 -LiteralPath $root.Path).Hash.ToLowerInvariant() } catch {}
$meta=@{
    scope='R17 advisory sampled tree; not R08 acceptance'; root_pid=$RootPid; root_creation_ticks=$rootCreated
    binary_sha256=$binaryHash; client_sha=$ClientSha; fixture_sha256=$FixtureSha; phase=$Phase
    seconds=$Seconds; requested_interval_ms=$IntervalMs; started_utc=[DateTime]::UtcNow.ToString('o')
    os=[Environment]::OSVersion.VersionString; ps=$PSVersionTable.PSVersion.ToString()
    logical_cpus=[Environment]::ProcessorCount
    cpu=@(Get-CimInstance Win32_Processor | Select-Object Name,NumberOfCores,NumberOfLogicalProcessors)
    gpu=@(Get-CimInstance Win32_VideoController | Select-Object Name,DriverVersion,CurrentHorizontalResolution,CurrentVerticalResolution,CurrentRefreshRate)
    process_tree_complete=$false; final_cpu_complete=$false; functional_status='unverified'; gpu_allocation_complete=$false
}
$meta | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath (Join-Path $OutDir 'metadata.json') -Encoding utf8
$clock=[Diagnostics.Stopwatch]::StartNew()
$procPaths=@((PathFor $ProcessObject $IdCounter),(PathFor $ProcessObject $PwsCounter),(PathFor $ProcessObject $CommitCounter))
$gpuPaths=@((PathFor $GpuObject $DedicatedCounter),(PathFor $GpuObject $SharedCounter))
while ($clock.Elapsed.TotalSeconds -lt $Seconds) {
    $tickStart=$clock.Elapsed.TotalMilliseconds
    $before=Inventory
    # Discover descendants only from known identities present in this snapshot.
    do {
        $added=$false
        foreach ($procId in $before.Keys) {
            $entry=$before[$procId]
            if ($known.ContainsKey($procId) -and $known[$procId] -eq $entry.created) { continue }
            $parentId=$entry.parent
            if ($known.ContainsKey($parentId) -and $before.ContainsKey($parentId) -and $known[$parentId] -eq $before[$parentId].created -and $entry.created -ge $before[$parentId].created) {
                $known[$procId]=$entry.created; $added=$true
            }
        }
    } while ($added)
    $psamples=@(); $gsamples=@(); $errors=@()
    try { $psamples=@((Get-Counter -Counter $procPaths -MaxSamples 1).CounterSamples) } catch { $errors+= 'process_counter_unavailable' }
    try { $gsamples=@((Get-Counter -Counter $gpuPaths -MaxSamples 1).CounterSamples) } catch { $errors+= 'gpu_counter_unavailable' }
    $after=Inventory
    $expected=@($before.Keys | Where-Object { $known.ContainsKey($_) -and $known[$_] -eq $before[$_].created })
    $stable=@($expected | Where-Object { $after.ContainsKey($_) -and $after[$_].created -eq $before[$_].created })
    $rows=@()
    foreach ($procId in $expected) {
        $row=@{pid=$procId; created_ticks=$before[$procId].created; pws_bytes=$null; private_commit_bytes=$null; cpu_seconds=$null}
        if ($procId -in $stable) {
            $identifiers=@($psamples | Where-Object { $_.Path.EndsWith("\$IdCounter",[StringComparison]::OrdinalIgnoreCase) -and (CounterValue $_) -eq $procId })
            if ($identifiers.Count -eq 1) {
                $instance=$identifiers[0].InstanceName
                $pws=@($psamples | Where-Object { $_.InstanceName -eq $instance -and $_.Path.EndsWith("\$PwsCounter",[StringComparison]::OrdinalIgnoreCase) })
                $commit=@($psamples | Where-Object { $_.InstanceName -eq $instance -and $_.Path.EndsWith("\$CommitCounter",[StringComparison]::OrdinalIgnoreCase) })
                if ($pws.Count -eq 1) { $row.pws_bytes=CounterValue $pws[0] }
                if ($commit.Count -eq 1) { $row.private_commit_bytes=CounterValue $commit[0] }
            }
            try {
                $process=Get-Process -Id $procId -ErrorAction Stop
                if ([Math]::Abs($process.StartTime.ToUniversalTime().Ticks-$row.created_ticks) -lt 10) { $row.cpu_seconds=$process.TotalProcessorTime.TotalSeconds }
            } catch {}
        }
        $rows+= $row
    }
    $gpuRows=@()
    foreach ($group in ($gsamples | Group-Object InstanceName)) {
        if ($group.Name -notmatch '^pid_(\d+)_luid_(0x[0-9a-f]+_0x[0-9a-f]+)') { continue }
        $ownerId=[int]$Matches[1]; $luid=$Matches[2]
        if ($ownerId -notin $stable) { continue }
        $ded=@($group.Group | Where-Object {$_.Path.EndsWith("\$DedicatedCounter",[StringComparison]::OrdinalIgnoreCase)})
        $shared=@($group.Group | Where-Object {$_.Path.EndsWith("\$SharedCounter",[StringComparison]::OrdinalIgnoreCase)})
        $gpuRows+=@{pid=$ownerId; adapter_luid=$luid; instance=$group.Name; dedicated_bytes=$(if($ded.Count -eq 1){CounterValue $ded[0]}else{$null}); shared_bytes=$(if($shared.Count -eq 1){CounterValue $shared[0]}else{$null})}
    }
    WriteJsonLine @{
        monotonic_ms=$clock.Elapsed.TotalMilliseconds; phase=$Phase; expected_pid_count=$expected.Count; stable_pid_count=$stable.Count
        tree_private_resident_bytes=(SumComplete $rows 'pws_bytes'); tree_private_commit_bytes=(SumComplete $rows 'private_commit_bytes')
        processes=$rows; gpu_process_instances=$gpuRows; errors=$errors
        gpu_note='No instance is unknown, not zero. Shared GPU may overlap system RAM. Deduplicate and verify LUID with ETW.'
    }
    if (-not $after.ContainsKey($RootPid) -or $after[$RootPid].created -ne $rootCreated) { break }
    $sleep=[Math]::Max(0,$IntervalMs-($clock.Elapsed.TotalMilliseconds-$tickStart))
    if ($sleep -gt 0) { Start-Sleep -Milliseconds ([int]$sleep) }
}
# No implicit killing: caller owns approved fixture teardown and orphan checks.
