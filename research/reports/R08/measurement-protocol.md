# R08 measurement protocol v1 (proposal)

## Scope and units
raw bytes (B), ns monotonic, counts, cpu_seconds, percent, fps, bytes/s。表示は MB=1,000,000 B、MiB=1,048,576 B と明記。CPU one-core=100×sum(delta user+kernel CPU seconds)/wall seconds（複数coreで100%超可）、machine%=one-core/logical CPU count。idle 1%はone-coreを採用。RSSをprivate memoryと呼ばない。

| Metric ID | 取得方法 / scope | 集計・制約 |
|---|---|---|
| win_pws_bytes | Windows PDH Process(V2) Working Set - Private + ID Process | 同tickの全所属PIDをsum、resident private |
| win_private_bytes | PDH Private Bytes / GetProcessMemoryInfo PrivateUsage | private commit、PWSとは別 |
| linux_pss_bytes | /proc/PID/smaps_rollup Pss×1024 | tree sum、共有ページは比例配賦 |
| linux_private_bytes | Private_Clean+Private_Dirty ×1024 | resident private; hugetlb等は別報告、swap別 |
| mac_footprint_bytes | task_info(TASK_VM_INFO).phys_footprint / footprint | PID別OS charge、sumは非unique、共有資源二重計上の可能性を明示 |
| gpu_dedicated_bytes / gpu_shared_bytes | Windows GPU Process Memory counters、adapter/LUIDごと; Linux DRM fdinfo/NVML対応値; macOS Instruments/Metal利用可能時 | adapter/PID/resource identityを記録。sharedはシステムRAMにも重なり得る。GPU countersの定義が異なる場合比較不可 |
| cpu_one_core_pct / cpu_machine_pct | OS process cumulative user+kernel、exit時最終値 | window delta、短命process含む |
| frame_interval_ms / frame_latency_ms | displayed present timestamp間隔 / submit→display (ETW/PresentMon等) | 異なるeventを混同しない。p50/95/99、FPS=unique displayed frames/duration、dropped separate |
| input_latency_ms | injection timestamp→対応するdisplay frame、IME確定/候補別 | OS end-to-end。内部state更新のみなら別metric |
| audio_drop_count / audio_latency_ms / av_skew_ms | sequence/sample markers、capture→playback cross-correlation、共通clock | packet loss/underrun/late separate、p95、A/V skew絶対値 |
| net_rx_bytes / net_tx_bytes | loopback proxy counters or ETW per-process transport | payloadとwire separate、再送含有を明記 |
| disk_read_bytes / disk_write_bytes | ETW actual disk or OS process I/O counters | logical vs physical separate; network混入不可 |
| startup_first_frame_ms / startup_usable_ms / startup_sync_ms | launch monotonic→first present/target input ack/fixture sync | cold/warm分離 |
| worker_count / retained_estimate_bytes / handle_count | lifecycle ledger / app counters | diagnostic only、OS footprintに加算しない |

process identity=(PID,start time), scope=target root and all attributable workers/children including detached/reparented. Windows job object (breakawayを監視)、ETW start/stop、Linux dedicated cgroup v2 + pid starttime、macOS process creation ledger/責任process。既存external daemonを共有する場合専用instanceまたは別報告。process名だけで合算しない。harness/peer/OS compositorは除外して別欄、app-owned GPU/video helperは含む。親がexitしてもledger追跡しorphanをfail。sampleの欠落/権限拒否はmissing、0にしない。時点tで生存する同一scopeの値を合計してからpeak/medianを計算（各PID peakのsum禁止）。短命workerのpeakはサンプリング限界として明記、event high-water別。PSS sumは外部共有分の比例配賦で全物理ページのunique合計ではない。mac footprintにVRAM/sharedを加算しない。private commit + resident、RSS+PSS、dedicated+shared+RAMを一つの「総メモリ」にしない。

## Host lanes / tools
Windows bare metal x64 primary candidate: RTX 4060 Ti 8GB、CPU/physical RAM/SSD/driver/OS build/power plan/monitor/refresh/HAGS/Resizable BAR/encoder exact記録。AC power、固定電源設定、driver更新/OS update停止窓、no overlays/recorders、background CPU and GPU baseline。WSLはWindows native GPU/IME/working setの代用不可。Linux native x64 same hardware dual boot候補、macOS Apple Silicon別hardware/architecture lane。VM/headless/software rendererは別lane。温度とclock/powerを収集しthermal throttlingはinvalid。driver更新でbaseline再作成。

Windows examples（実行候補、英語counter名はlocalized OSで解決、Process V2 availability確認）:
```powershell
Get-Counter -ListSet 'Process V2'
Get-Counter -ListSet 'GPU Process Memory'
Get-Counter -Counter '\Process V2(*)\ID Process','\Process V2(*)\Working Set - Private','\Process V2(*)\Private Bytes' -SampleInterval 1 -MaxSamples 120
Get-Counter -Counter '\GPU Process Memory(*)\Dedicated Usage','\GPU Process Memory(*)\Shared Usage' -SampleInterval 1 -MaxSamples 120
wpr -profiles
wpr -start GeneralProfile -filemode
# scenario execution
wpr -stop run.etl
PresentMon.exe --help
```
1s counter例はsmoke、acceptanceはPDH sampler 100ms (steady/peak)、startup 50ms、GPU 200ms、soak 5s plus event ledger。PresentMon pinned release CLI help確認後 --process_id PID --output_file frames.csv --timed 120 等、displayed timing 対応列を選択。ETW/PresentMonは全対象swapchainを別記しtarget window識別。GPU engine util/VRAMは別。nvidia-smi --query-gpu=uuid,driver_version,memory.total --format=csv で環境確認、WDDMでper-process値 unavailableならPDH優先。WPR traceが必要なprofileは通常の軽量採取とは別diagnostic run。

Linux:
```sh
cat /proc/$PID/smaps_rollup
cat /proc/$PID/stat
cat /proc/$PID/io
cat /proc/$PID/cgroup
grep -h '^drm-' /proc/$PID/fdinfo/* 2>/dev/null
pidstat -p "$PID" -u -r -d 1 120
```
cgroup.procs再列挙とstarttime照合、smaps_rollup read timingを記録。DRM shared buffer/engine重複はfd/client identityでdedup、NVML per-process VRAM対応時のみ。Wayland presentation feedback/isolated Westonでframe timing、X11別lane。macOS: `footprint -p PID` (local help確認), `vmmap -summary PID`, `xcrun xctrace list templates`、Instruments Metal System Trace/Time Profiler、task_info collector。権限不足をunsupportedとしSIPを無効化しない。vmmap/footprint詳細は低頻度diagnostics、同一高頻度集計と混ぜない。

資料: [MS memory counters](https://learn.microsoft.com/en-us/windows/win32/memory/memory-performance-information), [MS working set](https://learn.microsoft.com/en-us/windows/win32/procthread/process-working-set), [Linux proc](https://www.kernel.org/doc/html/latest/filesystems/proc.html), [PresentMon](https://github.com/GameTechDev/PresentMon). collector version/schema/OS実機で確認要、上記コマンド not run。

## Execution
1. 固定commit checkout、lockfile/toolchain/features/package hashを記録。各revision別worktree/target dir、release artifactのbuildは測定外。build flags異なる場合別lane。Serein既存候補: `cargo replay`, `cargo replay --navigation`, `cargo replay --wide-channels`, `cargo replay --ack-reconciliation`, `cargo replay --soak 5`, `cargo test --release --locked -p ui --test startup_memory --no-run` then exact ignored executable。NuSerein: `python scripts/compare-replay.py --fork-base SHA --nightly-tag PIN --output out.json` (nightly provenance固定、必要なAPIアクセスは別の準備環境)。YapFast: `scripts/test-stack up`, pinned local synthetic stack then `scripts/measure-process PID --seconds 30` (single PID only) / measure_scroll.py --help。全て not run。外部依存取得と実測ネットワークを分離。
2. artifactをdedicated runnerへ持込、fixture-only profileをsnapshotから復元。外部ネットワーク禁止、mockのportだけ許可、credentialsなし。画面/音声環境とquality確認。baseline/candidateを交互/seeded ABBA、各1 warmup (cold条件のwarmupは別boot、測定cache状態を変更しない)、最低5 valid pairs、native UI/GPU 推奨10、soak最低2 pairs予定。
3. fresh target process per trial。coldはreboot＋固定120s idle、warmは事前起動終了と10s待機。native idle settle300s, sample120s。monotonic synchronized collectors; tick coverage>=95%、gap<=3 intervals、phase start/end markers。CPU/IO counter resetはinvalid。取得負荷はcollector on/off対照で測る、CPU/latency影響が2%超なら軽量計測と診断を分離（暫定）。
4. window内の全scope seriesから peak=max、steady=median、post-release t=60/300sの±5s median（最低5点）。各trialのp50/p95/p99はnearest-rank ceil(q*n)（latency p99は1000+ eventsを推奨、不足時no gate）。frame intervalとlatencyを別記。runごとの統計をさらにmedian/IQR/MAD、pair差、bootstrap CI (see gates)。rawを削除しない。
5. result-schema JSON manifest + samples.csv (run_id,t_ns,pid,start_ns,role,metric_id,value,unit,quality)、process ledger.csv、frames/audio/network traces、fixture manifest、build manifest、assertions.json、collector logs、SHA256一覧。trace privacy: 合成IDのみ、外部payload/heap dump/credentials禁止。raw artifact retention 90d案、approved baseline manifestは長期保存。format/collector version固定。

## Second-pass measurement corrections
PrivateMemorySize64 on Windows is commit, not PWS. PowerShell 1MB constant=1 MiB. Do not clamp aggregate process CPU deltas: derive delta by PID+creation identity; include final lifecycle counters, new processes starting at zero, and mark missing final samples; independent process high-water is not tree high-water. Capture sample timestamps individually, align within predeclared <= half interval, do not carry forward exited PID. A sampled peak is a lower bound on true peak. GPU engine busy time is not GPU memory; separate per-engine and per-adapter fields, shared resources unavailable for unique attribution must be tagged. Native callback duration and screenshot displacement are diagnostics, not input-to-photon. Frame intervals on demand-driven idle N/A, not zero. Track collector overhead using CPU time and latency under same load; no artificial repaint in idle. Record CPU denominator and actual logical CPUs, affinity/cgroups, missingness. Add per-phase CPU seconds, dropped video/underrun counts, capture and presentation counts, actual video resolution and bitrate, swap bytes, network wire/payload and disk logical/physical variants to result schema; no inferred zeros. Exact version CLI help before use. No command executed on source client in R08 second pass.
