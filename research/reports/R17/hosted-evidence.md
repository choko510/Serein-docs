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
