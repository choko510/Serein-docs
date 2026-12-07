# Benchmark evidence — author reported / selected code markers

Sources: [#53](https://github.com/MCShotty/NuSerein/pull/53), [#54](https://github.com/MCShotty/NuSerein/pull/54), [#56](https://github.com/MCShotty/NuSerein/pull/56), [#57](https://github.com/MCShotty/NuSerein/pull/57), [final performance document](https://github.com/MCShotty/NuSerein/blob/a72640b9d1c7d595d956e68fc990b187f58950b8/docs/performance.md#L19), [replay CLI](https://github.com/MCShotty/NuSerein/blob/a72640b9d1c7d595d956e68fc990b187f58950b8/tools/replay-bench/src/main.rs#L46), [permissions fixture](https://github.com/MCShotty/NuSerein/blob/a72640b9d1c7d595d956e68fc990b187f58950b8/tools/replay-bench/src/main.rs#L611), [member fixture](https://github.com/MCShotty/NuSerein/blob/a72640b9d1c7d595d956e68fc990b187f58950b8/tools/replay-bench/src/main.rs#L701).

## Evidence hierarchy
Author reported, not independent reproduction. Linux 6.18.65 x86_64, 2 vCPU Intel Xeon 2.30GHz, 7.8 GiB RAM, Rust 1.98.1 locked release opt3/fat-LTO/1 codegen unit/strip, taskset -c 0, 1 warmup and 5 alternating runs for #56/57. Baseline 4193a6e; #56 binary hash prefix 0f306faa vs baseline 1d92ef7f; #57 26959715. Stacked branches: #57 includes #54/#56; deltas not additive or attributable to individual changes. Raw run logs and binary hashes not independently verified. PR #54 measures scheduling mechanics, not CPU utilization.

| Metric | Baseline | #56 | #57 | interpretation |
|---|---:|---:|---:|---|
| 100k reducer replay | 143.42 / 146.04 ms (separate runs) |118.17 ms (-17.6%)|123.95 ms (-15.1%)|stacked only|
| wide 10k msgs / 20,001 channels |15.98 / 15.57 ms|13.94 (-12.8%)|13.40 (-13.9%)|synthetic|
| retained 2 dormant windows, 150 rows |348,588 B|144,300 B|144,300 B|estimate -58.6%, not RSS|
| hover 8 windows |1,044,441 B|431,577 B|431,577 B|estimate -58.7%|
| navigation 10k |658 ns|660 (+0.3%)|677 (+2.9%)|possible regression|
| member validation 100k / 128 |14.73 / 14.38 ms|15.66 (+6.3%)|15.48 (+7.6%)|possible regression; #56 ranges overlap|
| permission churn 10k / 100 guilds / 5000 channels|none|—|7.93 ms (7.86–8.21)|no speedup evidence|
| member burst 2000×200 slots, 500 rows|none|—|142.72 ms (138.65–144.94)|no speedup evidence|
| SQLite 200 saves / 500 rows / 3,760,500B in-memory|1092.55 ms (1061.96–1150.05)|—|416.20 (404.77–424.86)|-61.9%, not persistent disk|

#53 baseline a9e551e→5f14785: unpinned 146.96→144.78 ms; pinned 135.02→155.43 ms (+15.1%); author's contention explanation not independently proven. Package executable +0.69%, installed payload +0.43%, compressed deb +0.08%; not process RAM. #55 final GIF fixture initially static demo, author offline entitlement and live CDN unverified. #58 integration author 15/15 per component, not independently rerun.

## R17 reconciliation
[R17 optimization-ranking](../R17/optimization-ranking.md) P02 offscreen repaint, P03 lazy atlas, P06 texture lifetime, P07 network capacity, P14 allocator return, P18 budgets; independent synthetic cache (32→8 MiB) peak PSS 119238656→94068736 B with identical output but hits 72→64; after release nearly same PSS. R17 allocation reuse did not improve CPU/PSS. This is compatible with #56 estimates: cap is not committed memory, BTree node estimate not RSS, retained CPU buffer not necessarily immediately returned to OS, shader handles not dedicated VRAM. #58 caps restored to 96/96 MiB; do not use 48/64 as final. R17 client baseline blocked; no contradiction established. R17 R07 cache-on unresolved historically. No application-wide numerical savings can be forecast from these studies.

## Reproduction proposal (advisory)
Same upstream fixed HEAD and one isolated topic; same release features, allocator, fixture seed/inputs, CPU affinity and warmup. Measure idle process CPU seconds/wall, wakeups, Windows private bytes/working set and dedicated/shared GPU separately; cold login/demo and first emoji, animation hover, minimize/restore, long chat scroll. Compare median/range and digest; record hit rate, frame time, disk writes, first-use latency. SQLite run on real disk as well as in-memory. Repeat only when noisy. No live account or network by this audit. Local Git DNS failed; native compilation/GPU and original Rust benchmark reproduction not performed. No new mandatory global gate under ADR-DEV-001.

## Independent synthetic SQLite mechanism control (executed)
Linux 6.18.64 x86_64 glibc2.41, Python 3.13.5, SQLite 3.46.1; no CPU pinning. [Exact script](synthetic-sqlite.py), run with python synthetic-sqlite.py. 500 × 7521-byte BLOBs (3,760,500 bytes), 200 deterministic single-row writes, 4 MiB bound; two fresh in-memory databases per pair; one warmup per arm, five alternating pairs. Timed transactions only; both write same payload. Full read all rows vs SUM(length(payload)) + changed-row fetch. Results in ms:

| Arm | Trials | Median |
|---|---|---:|
| Full read | 101.262, 94.868, 93.660, 93.914, 91.146 |93.914330|
| Delta |10.651, 10.348, 10.312, 10.448, 9.593|10.347676|

All ten runs produced digest 911f142711158005a25addcf0e0401f49aef335307ca193e7245459aa748f7b8. ~9.08× in this toy workload only. Python object materialization overhead, BLOB lengths, no tombstones, no JSON decoding, no actual upstream Rust code, no persistent disk, no pressure/fallback cases; not a reproduction of #57's 2.62×. Demonstrates direction of avoiding full payload transfer, does not validate NuSerein fast-path correctness or speed. No RAM/VRAM sampling. No new mandatory gate.
