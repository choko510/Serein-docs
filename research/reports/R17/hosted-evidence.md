# R17 hosted build / isolation evidence (2026-11-29 JST)

## First independent run
[46168698627](https://github.com/choko510/Serein-docs/actions/runs/46168698627). Four locked release reducer builds SUCCESS, runtime preflight failure, no reducer execution. ZIPs downloaded and SHA256 checked against GitHub metadata; fixed source-sha.txt and build.log final success checked. binary SHA is recorded by runner; actual binary not included, not independently rehashed.

| Client | Artifact ID | ZIP SHA256 | Binary SHA256 (reported) | Build elapsed |
|---|---|---|---|---|
| Serein | 15272981034 | 314d1146167b99678113f3d329d52ff4fba76e21a2fabd26ef4c65e47c4d7562 | bec36723d130e2739dc8347becae604b02a86dde403ae4e1fe1a7e07c32b6f9a | 3m41s |
| NuSerein | 15273036208 | 2b0f6ae7433da82f998a3aeba73d9afa58f33ff1185efb0317206207d68190c4 | a3809a23d910f26f32f12b1bbb924a16c4ef13f30db9ef55db8dfd761f483d93 | 55.68s |
| Nivra | 15272294857 | eac66ce6528a61efd478b5078a58ca48c4879fa8c8a054b2a3d61ed20a4ba2bd | f1cb7a481c48cc27535e147e184444874a4c4cbe64ac50cdc032f6fc01831ae5 | 37.19s |
| dsrp | 15273425016 | ccf46e8be8522fe94e8561288721084e50463156306016a7c5c5669f28928936 | ca95855b67bb097699ce83ffae705916445a0c2e740c609ebda678e6a74e7712 | 42.29s |

Build times are NOT comparable (different runner/toolchain). No full desktop build proven.

## Runtime isolation failures retained
- Run 46168698627: unprivileged uid_map denied. No external-runtime fallback.
- Run 46168881575: sudo namespace + setpriv succeeds to Python, but preflight assertion fails. /sys/class/net can be mount-scoped.
- Run 46169041098 Nivra job 141053017171: named checks nonroot_expected_uid, different_network_namespace, loopback_only_kernel, no_effective_capabilities, no_new_privileges all true; no_ipv4_route false; exit 92. No reducer execution. Revised route validation uses ip -j -4/-6 route show table all, requires only loopback routes, no default/gateway. Maintains same-namespace pre-exec guard. Fourth run not yet evaluated.

## Existing historical figures — not current HEAD baseline
- [Serein docs/performance.md L5–27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/performance.md#L5-L27): Windows x64 26300.9711, 7800X3D, DX12 demo voice synthetic RTT, 2 runs per arm, 8s warm/12s measurement; changed settled working set 142.33–142.36 MiB; private commit 178.56–180.00 MiB. Not private resident, not actual call. Raw archive removed upstream.
- [Serein docs/performance.md L1171–1197](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/performance.md#L1171-L1197): Oct 11 Linux synthetic demo three-run median 134/149 MiB settled/peak RSS, 18 MiB prior file-page artifact. Not PSS.
- [Serein docs/performance.md L1223–1246](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/performance.md#L1223-L1246): macOS long-session installed SHA unknown, 382 MiB footprint vs 70.5 MiB RSS, 215.3 MiB allocated heap and 84.4 MiB owned graphics. Historical snapshot, not current, not additive or generalizable. Inherited chapters in forks not independent observations.
- [NuSerein docs/performance.md L4147–4192](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/docs/performance.md#L4147-L4192): Oct 26 preview RSS 152.50 -> 148.13 MiB, 5 alternating pairs, software llvmpipe; not whole app or presented latency.
- [YapFast README L52–84](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/README.md#L52-L84): historical Oct 25/27 idle 30 MB, image 41 MB, call 44 MB, share 113 MB at 1080p30 on RTX3090; whole-machine CPU, separate memory definition. Not fixed HEAD 0.4.1, Windows PWS or 60fps R08.

30–50 MB is an exploratory target; historical Windows working set and YapFast private-like memory are incompatible. No direct percentage gap or proven lower bound. Prioritize P00/P21 measurement, then existing image/allocator/tray lifecycle before changing renderer. 

## Fourth run: offline reducer contract closed
[Run 46169203227](https://github.com/choko510/Serein-docs/actions/runs/46169203227) all five jobs success. SHA-fixed workflow head 5f2e2dd4ef81b93797526dd74bce95f3a5ce4944. Downloaded all four ZIPs; checked SHA256 against Actions metadata; source-sha.txt equals intended pins, isolation preflight passed, all 60 trials report exit 0, no timeout and native_replay_contract_pass. Raw stdout and samples inspected, not full F1 trace equivalence. All 12 combinations have five trials, no reported missing samples; distinct hosted runner lanes, not matched comparisons. No actual app GPU/audio. 

| Client | Artifact | ZIP SHA256 | Default retained estimate B (trial 1) | Soak passes / visits / inserts (trial 1) |
|---|---:|---|---|---|
| Serein | 15272743512 | 88614cf552328879688199f79bdc35fbfc5256a8559925ed5bb8354ee48c9648 | 431992–432477 | 184 / 5888 / 3532800 |
| NuSerein | 15272539080 | d974bfb88b1e0d74ed5308e14ca78c58134208173dc1ed462d0e75680b9c4b56 | 417492–417977 | 156 / 4992 / 2995200 |
| Nivra | 15273346153 | 1bbbbd65120229c59920febddd4915b81de76ccb121690588ea21bc05c30073b | 387992–388477 | 206 / 6592 / 3955200 |
| dsrp | 15272648363 | 2dd5783ab8c07c3e5e9b14532606df9d77fdebe1f367729bc26bb3e0bd918a98 | 331992–332477 | 192 / 6144 / 3686400 |

See core-results.csv for actual per-arm statistics. Sampling misses unsampled peaks: NuSerein wide has only 2–3 samples. wait4 ru_maxrss can inherit parent pre-exec high water and is not a reliable reducer peak: default sampled RSS ~4–5 MB while wait4 maxRSS ~24 MB. Preserve raw values, exclude from rankings. Soak window cap 8 vs 2 and different throughput; CPU/elapsed values not paired. Nivra AWS vs others Azure. The reported PSS maximum is observed lower bound, not exact peak. No 24h or R08 full client evidence. Fourth synthetic artifact 15273555385 SHA256 81ae4bdc84bcb4c165575b6fe2192f4924690b479fe92bfe56e916780b9af435; five pairs reran, 44323840 → 18897920 B median PSS.

Five-client desktop preview workflow launched [46169477670](https://github.com/choko510/Serein-docs/actions/runs/46169477670) at f627db1fdf764f2662b6525a305d9d01bedd6049. Builds in progress; software/Xvfb advisory lane 15s/20s, five repeats, independent native fixtures (not S03), actual semantic parity and device measurements unverified. No claim from pending jobs.

## Latest job snapshot (supersedes earlier pending observations)
Initial dsrp desktop job [141054394423](https://github.com/choko510/Serein-docs/actions/runs/46169477670/job/141054394423) failed Rust E0004: non-exhaustive patterns, client_core::Command::MarkAllServersRead { .. } not covered. No source modification or invented measurement. NuSerein initial job [141054394796](https://github.com/choko510/Serein-docs/actions/runs/46169477670/job/141054394796) failed missing libavcodec-serein. Dedicated retry uses upstream pinned FFmpeg build, not feature removal. Other jobs are recorded with observed status only, no success asserted without verified artifacts.

| Run | Job | Status | Conclusion | Current/failed step |
|---|---|---|---|---|
| [46169477670](https://github.com/choko510/Serein-docs/actions/runs/46169477670) | [desktop (dsrp, projecthorizon993/dsrp, f5a8dfec0dfbfd345ad94dac980251783d90ac61, 1.98.1, dsrp)](https://github.com/choko510/Serein-docs/actions/runs/46169477670/job/141054394423) | completed | failure | Locked desktop build |
| [46169477670](https://github.com/choko510/Serein-docs/actions/runs/46169477670) | [desktop (Nivra, vitorhubdev/Nivra, 53f89bf4f7e2a64f3d57093ab505716ac163ae37, 1.98.1, nivra)](https://github.com/choko510/Serein-docs/actions/runs/46169477670/job/141054394692) | in_progress | not terminal | Locked desktop build |
| [46169477670](https://github.com/choko510/Serein-docs/actions/runs/46169477670) | [desktop (Serein, ViceVerse-cz/Serein, 6d1fa13f776545492a0250ca3973c54890d8a286, 1.99.1, serein)](https://github.com/choko510/Serein-docs/actions/runs/46169477670/job/141054394729) | in_progress | not terminal | Locked desktop build |
| [46169477670](https://github.com/choko510/Serein-docs/actions/runs/46169477670) | [desktop (YapFast, yapfast/yapfast, cfa11e7cad4849dd4b29307ef862ac4216deb6c7, 1.100, yapfast)](https://github.com/choko510/Serein-docs/actions/runs/46169477670/job/141054394743) | in_progress | not terminal | Locked desktop build |
| [46169477670](https://github.com/choko510/Serein-docs/actions/runs/46169477670) | [desktop (NuSerein, MCShotty/NuSerein, d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3, 1.98.1, serein)](https://github.com/choko510/Serein-docs/actions/runs/46169477670/job/141054394796) | completed | failure | Locked desktop build |
| [46170243717](https://github.com/choko510/Serein-docs/actions/runs/46170243717) | [desktop (NuSerein, MCShotty/NuSerein, d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3, 1.98.1, serein)](https://github.com/choko510/Serein-docs/actions/runs/46170243717/job/141056782401) | in_progress | not terminal | Build pinned NuSerein FFmpeg bundle |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (video1080-0, video --width 1920 --stream 0 --seconds 150)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056781967) | completed | success |  |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (video1080-2, video --width 1920 --stream 2 --seconds 150)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056782088) | completed | success |  |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (large, large)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056782133) | completed | success |  |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (gif, gif)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056782144) | completed | success |  |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (video1080-1, video --width 1920 --stream 1 --seconds 150)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056782151) | in_progress | not terminal | Post Run actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (video4k-0, video --width 3840 --stream 0 --seconds 150)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056782197) | in_progress | not terminal | Run set -euo pipefail |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (audio, audio --seconds 330)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056782215) | completed | success |  |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (image, image)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056782240) | completed | success |  |
| [46170243669](https://github.com/choko510/Serein-docs/actions/runs/46170243669) | [fixture (small, small)](https://github.com/choko510/Serein-docs/actions/runs/46170243669/job/141056782251) | in_progress | not terminal | Run sudo apt-get update |

An Actions job success alone is not R08 acceptance. Preview rows in baseline ledger separate from canonical 85 scenario rows. Full-length asset generation run 46170243669 and NuSerein retry 46170243717 are recorded independently; pending jobs not counted as completed evidence. No physical Windows/RTX or device runner available; remaining native client cases require real approved offline adapters and appropriate hardware.
