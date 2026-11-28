# R17 — Empirical Memory and Performance Investigation

Status: IN_PROGRESS / client baseline BLOCKED locally. Draft only. 2026-11-29 JST.
Docs base c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec. Inputs (unmerged PR head pins):
- [R01 #2](https://github.com/choko510/Serein-docs/tree/0cee2b3a950d6ac353b8157caf160b2a2e6c3d1e/research/reports/R01)
- [R05 #4](https://github.com/choko510/Serein-docs/tree/acecc7422b8456d87ca9e3d87d1180f6f7e22a25/research/reports/R05)
- [R08 #6](https://github.com/choko510/Serein-docs/tree/2111436dfaaf24090ed30f6ad4e7adcc45a63657/research/reports/R08)
- [R07 #8](https://github.com/choko510/Serein-docs/tree/4d59f813b5b61fbe9bb225f260ab73febe8d9c10/research/reports/R07)

## Fixed client revisions
- Serein: https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286 (native toolchain candidate 1.99.1)
- NuSerein: https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3 (native toolchain candidate 1.98.1)
- Nivra: https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37 (native toolchain candidate 1.98.1)
- dsrp: https://github.com/projecthorizon993/dsrp/tree/f5a8dfec0dfbfd345ad94dac980251783d90ac61 (native toolchain candidate 1.98.1)
- YapFast: https://github.com/yapfast/yapfast/tree/cfa11e7cad4849dd4b29307ef862ac4216deb6c7 (native toolchain candidate 1.100)

## Evidence
- E17-01 CODE: fixed R08 scenarios, protocol, schema v1.1, acceptance contract and R05 P00–P21 reviewed. Five trials exploratory; R08 pass gate requires >=10 valid pairs, noise qualification, mandatory assertions and complete metric provenance. Do not emit R08-compliant pass from a partial collector.
- E17-02 CODE: four inherited replay binaries use cargo replay = cargo run --release -p replay-bench --. Default 100,000 event reducer, <=500 retained rows and <=4 MiB estimated bytes; wide-channel 10,000/20,001; soak differs 8 vs 2 windows. CLI labels are not proof of equivalent workloads. YapFast fake server/tray is not equivalent.
- E17-03 TEST / MEASURED (synthetic only): independently authored Python byte-cache, 5 alternating pairs, fresh subprocess each arm, 136 requests, identical SHA256 output, 32 vs 8 MiB cap. Peak PSS median 119238656 vs 94068736 B; difference 25169920 B. Hits 72 vs 64; after release PSS median almost identical. CPU includes per-operation sampler overhead and is NOT app latency. No GPU, audio, renderer or real image codec. Only one child per trial; collector parent excluded by design. This is a positive control for retained-byte accounting, not validation of any client P01/P18. Source SHA256 9a3018aece835775010bcf20cdd3f34144e2462fc04c0a988afd67a19953fa73; fixture output SHA256 5dcc9be4bfa9f311ddc79ce2d1a5173bd49e8a0ba790e9fe810f92ce07461ae9. Linux 6.18.57 x86_64 glibc2.41 Python 3.13.5 psutil 7.2.2, 5 logical CPUs, virtualized host; sampling itself affects memory. See poc-results.csv. Local raw JSON retained outside repository; workflow generates fresh artifact, not retroactive proof.
- E17-04 BLOCKED: local git ls-remote github.com DNS resolution fails; cargo/rustc absent; no /dev/dri. No client release, replay or GUI execution performed locally. Historical upstream CI and R07 replay 6/6 are not R17 measurements; R07 cache-on contract failure remains unresolved. No actual account/network.
- E17-05 PROPOSAL: workflow is independent research only, uses fixed revisions and an advisory sampled collector. Runtime network namespace must succeed, otherwise fail closed. No credentials persisted, no external writes, no production implementation. Workflow outcomes not claimed until retrieved.

## Outputs
[Baseline ledger](R17/baseline-results.csv) enumerates 85 native cells plus 15 core cells (not measured; YapFast core unsupported in this adapter). [Breakdown](R17/memory-breakdown.md), [PoC results](R17/poc-results.csv), [ranking](R17/optimization-ranking.md), [runner guide](R17/runner-guide.md). No shared ledger changes.

## 30–50 MB feasibility
30 MB published for a different YapFast version/metric/lane is not a fixed-HEAD Windows result. 30–50 MB decimal = 28.61–47.68 MiB. Test tray and full visible idle separately; never drop functionality for target. 1920x1080 RGBA8 decoded frame = 8,294,400 B; three such buffers = 24,883,200 B, before driver, fonts, state. GPU allocations and RAM overlap must not be summed. A 30–50 MB idle private resident target is an experiment, not a commitment; full voice/video should use separate budgets. Measure existing caches/allocator and teardown before redesigning. No adopt decision until R06/R07/R08/R09 and ADR.

## Completion gates
85 native cells, equivalence adapters, GPU/voice/IME, 24h soak, component profiler, application PoCs, noise qualification and independent release builds remain NOT RUN. No EVIDENCE_READY, merge-ready, or claim that target is feasible. No copied GPL implementation; synthetic source original. Draft remains open.

## Independent hosted positive control and first failure
[Run 46168698627](https://github.com/choko510/Serein-docs/actions/runs/46168698627), synthetic job 141051960080 PASS. Artifact 15272438712 downloaded, ZIP SHA256 c9018f60e0a575eff1948f9aacf246bfa47a9f570b0cfaece02bba19cff4daf3 verified. Raw JSON contains ten trials; source and fixture SHA match local run. Ubuntu Azure Linux 7.0.0-1020-azure x86_64, glibc2.43, Python 3.14.4, psutil 7.2.2, 4 logical CPUs. PSS peak median 44329984 -> 18908160 B, delta 25421824 B; hits 72->64; post100ms 10516480 -> 10626048 B. Distinct host, not pooled; no client savings claim. Nivra core job 141051960443 release build PASS, runtime namespace preflight FAIL (unshare uid_map Operation not permitted), therefore no reducer run. First run other jobs pending when examined. Revised workflow retains isolation via privileged namespace creation followed immediately by non-root setpriv with no-new-privs and strict preflight; results of revised run not yet known.

Second run 46168881575: Nivra, NuSerein, dsrp again built successfully but runtime preflight returned AssertionError. The mount-scoped /sys/class/net check is not a reliable namespace-local interface inventory; revised to kernel socket.if_nameindex(), explicit named checks and a guard immediately preceding exec in every runtime namespace. This is a hypothesis for the preflight failure until third run evidence. No unrestricted fallback; no reducer result claimed from failed preflights.

## Continuation: actual inherited reducer evidence and expanded controls
- [Fourth run](https://github.com/choko510/Serein-docs/actions/runs/46169203227) all jobs successful; 4 clients × 3 native reducer modes × 5 runs = 60/60 contract successes. All four ZIPs downloaded and hashed; [core-results.csv](R17/core-results.csv) and [hosted-evidence.md](R17/hosted-evidence.md). Previous preflight failures retained. 12 cells now MEASURED_ADVISORY, 3 YapFast core cells unsupported, 85 native cells still not run under R08. No cross-host speed or memory ranking.
- [Mechanism controls](R17/mechanism-evidence.md): seven independent Python mechanisms, each five pairs; 70 additional local trials. Positive results for visible eviction, scaled image decode (not exact thumbnail), lazy initialization, skipped hidden computation, normal worker exit, immutable sharing. Negative result for scratch allocation reuse. This is not app profiling and no Pxx is promoted to measured client optimization. Local raw files hashed, hosted repeat workflow separate. 
- New five-client [desktop preview run](https://github.com/choko510/Serein-docs/actions/runs/46169477670) pending at observation. Short software preview only; no physical GPU/audio. Dedicated Windows and R08 adapter still required. Historical evidence and provisional rankings unchanged as adoption gate.

## Further evidence
- 7 hosted mechanism jobs PASS, raw artifacts all verified; 70 additional trials match local qualitative findings. Total 140 mechanism trials (plus cache-cap controls). Negative scratch reuse and post-release regression retained. See [mechanism-evidence](R17/mechanism-evidence.md).
- [Neutral F1 fixture generator and evidence](R17/fixture-evidence.md): text/small and large, all 100 images and 20 GIFs, full 4×330s PCM/Opus, 1080/4K 2s smoke generated and checked locally. No native adapter or R08 client acceptance; full-length video generation workflow provided.
- Initial desktop preview NuSerein build failed missing libavcodec-serein. Fixed-source upstream pinned FFmpeg build procedure added in dedicated retry workflow. Other preview builds still in progress on inspection. Not evidence of app memory.

## Current acceptance status (authoritative checkpoint)
60 inherited reducer trials succeeded, all four verified artifacts; 140 new independent mechanism trials (70 local +70 hosted), plus prior cache controls. Source SHA verified for both mechanism and fixture scripts. 12 advisory reducer cells measured, 3 inherited YapFast reducer modes unsupported, 85 canonical native scenario cells not run; 5 separate preview cells recorded. Hosted desktop failure on dsrp fixed HEAD E0004 and NuSerein initial missing pinned FFmpeg; retry and other jobs tracked in hosted evidence. Neutral F1 assets verified locally; full video and hosted generation jobs have separate evidence status. Physical RTX 4060 Ti, Windows, actual GPU/audio and five-client common semantic adapters unavailable, so R08 acceptance and R17 full completion remain BLOCKED/IN_PROGRESS. No native application RAM target demonstrated and no Pxx client savings promoted. Do not mark complete, merge or adopt. Earlier sections describe chronological snapshots; this section and ledgers govern present status.
