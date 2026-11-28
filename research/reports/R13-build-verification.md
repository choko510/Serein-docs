# R13 — Cross-project Build and Runtime Verification

Status: **IN_PROGRESS / partial independent evidence.** Observed 2026-11-29 JST. Docs base c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec. R13 branch only. No external repo writes, production implementation, or merge.

## Inputs
Read README, AGENTS, charter, upstream strategy, research README, template; inspected all ten report PRs and their primary reports (selected relevant sections, not all attachments). All ten were open at observation. Pinned references:
- [R03 #1](https://github.com/choko510/Serein-docs/pull/1) — `f1f247615ec224c5a16594dcc055eb208b474145`
- [R01 #2](https://github.com/choko510/Serein-docs/pull/2) — `0cee2b3a950d6ac353b8157caf160b2a2e6c3d1e`
- [R02 #3](https://github.com/choko510/Serein-docs/pull/3) — `2801dc8153706c615a04025783e824aa747e0801`
- [R05 #4](https://github.com/choko510/Serein-docs/pull/4) — `acecc7422b8456d87ca9e3d87d1180f6f7e22a25`
- [R04 #5](https://github.com/choko510/Serein-docs/pull/5) — `3c6f8a3166b94af908df9ca56d4dec3871c7cf81`
- [R08 #6](https://github.com/choko510/Serein-docs/pull/6) — `2111436dfaaf24090ed30f6ad4e7adcc45a63657`
- [R09 #7](https://github.com/choko510/Serein-docs/pull/7) — `93424630598c96ff921568ae4a686c95e5cbe039`
- [R07 #8](https://github.com/choko510/Serein-docs/pull/8) — `4d59f813b5b61fbe9bb225f260ab73febe8d9c10`
- [R06 #9](https://github.com/choko510/Serein-docs/pull/9) — `749f71874b06f79365f8b6cf149f6613d488ddd9`
- [R10 #10](https://github.com/choko510/Serein-docs/pull/10) — `dc9baefda3e62f186c89b9ebeb909015e507d342`

| Project | Fixed source | Declared Rust | Root lock blob |
|---|---|---|---|
| Serein | [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286) | 1.99.1 | 4806023f33a6beeec0e9b7ef2992aad8de6d584a |
| NuSerein | [d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3](https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) | 1.98.1 | a9caca7710ebfb0b6695d8099f4973f75f6aa55f |
| Nivra | [53f89bf4f7e2a64f3d57093ab505716ac163ae37](https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37) | 1.98.1 | 7184cbccf2eb2e5f4c7d9f6dcc1915a8c7e738a1 |
| dsrp | [f5a8dfec0dfbfd345ad94dac980251783d90ac61](https://github.com/projecthorizon993/dsrp/tree/f5a8dfec0dfbfd345ad94dac980251783d90ac61) | 1.98.1 | 1d3fbe09e28dac25e4f836a61f49359d1abf5208 |
| YapFast | [cfa11e7cad4849dd4b29307ef862ac4216deb6c7](https://github.com/yapfast/yapfast/tree/cfa11e7cad4849dd4b29307ef862ac4216deb6c7) | 1.100 | 8e757e25f603c5e1da2c9fe6d5379e6021c1ec72 |

The R01–05, R06, R08, R09 fixed identities agree. Toolchain declarations are not measured installed versions. Root lock blobs are Git object IDs, not SHA256. Recursive trees were not truncated; no gitlinks were found. R01/02/04 have root, example SDK, extension SDK, fuzz locks; Nivra has root, example SDK and fuzz; YapFast has root only outside vendor. Build scripts exist in all five. Existing CI workflows and root manifests/config/toolchain were read at each fixed ref; dependency closure and all executable build scripts are not yet audited.

## Evidence separation

- UPSTREAM_CI: historical GitHub run/job metadata and selected raw logs. Job success is not every individual command success; skipped/cancelled results cannot be PASS.
- INDEPENDENT_TEST: a new R13 run against verified unmodified source, with command, toolchain, runner, run/job/attempt, exit status and logs. Pending rows are deliberately not PASS. No run IDs or test counts invented.
- Local environment probe: git 2.47.3 available; cargo, rustc, docker absent; git ls-remote Serein failed DNS (Could not resolve host: github.com).
- [build matrix](R13/build-matrix.csv), [test results](R13/test-results.csv), [failure analysis](R13/failure-analysis.md), [reproduction guide](R13/reproduction-guide.md).
- Workflow `.github/workflows/r13-source-preflight.yml` is scoped to the R13 push branch. It checks out no management repo and never executes upstream workflows/build scripts/tests. It retrieves exact source and validates root lock identity and attempts check-only rustfmt after installing the declared toolchain. Logs are uploaded as artifacts. Native builds remain blocked pending executable dependency review and an isolated test runner. Initial workflow validation failed before jobs (run 46168673055); runner paths fixed. Corrected run 46168700815 completed 5/5 successfully.

## Historical findings

| Project | Historical result | Decision |
|---|---|---|
| Serein | Native 8/8 jobs success, nightly macOS gateway recovery failed (same SHA) | Repeat isolated test; don't assert flaky root cause |
| NuSerein | 13 native and 2 Nix jobs cancelled on fixed SHA | Not a compile failure or green; restart only in independent approved environment |
| Nivra | Candidate workflow run at fixed base applied 1.0.23 patch; E0310 | Base is 1.0.22; distinct source variants required |
| dsrp | Native jobs success, audit failed on same SHA | Security gate remains failed; no suppression |
| YapFast | 2137 nextest pass, 137 skipped; fake 92 pass including 1 flaky, 1 skipped; nightly Linux/Windows success | Worker fixture failure must remain visible; GPU/hardware not demonstrated |

All requested independent native target/feature combinations are tracked, including macOS x64/ARM64 separately. Upstream macos-latest architecture not inferred. R11/R12 must not treat R13 as EVIDENCE_READY or choose a release baseline from this report alone.

## Independent execution update — 2026-11-29 JST

[Run 46168700815](https://github.com/choko510/Serein-docs/actions/runs/46168700815): five source/lock identity and format-only jobs PASS, five artifacts confirmed. The workflow requires zero fmt exit and unchanged source. No native build is implied.

| Project | Job | Artifact | Root packages / registry / missing checksum |
|---|---:|---:|---:|
| Serein | 141051967033 | 15272865768 | 889 / 850 / 0 |
| NuSerein | 141051967196 | 15273235340 | 909 / 875 / 0 |
| Nivra | 141051967273 | 15273215032 | 914 / 881 / 0 |
| dsrp | 141051967260 | 15272374318 | 881 / 850 / 0 |
| YapFast | 141051967329 | 15273010391 | 1021 / 992 / 0 |

Root dependency lock acquisition review: all registry entries have 64-digit checksum; only crates.io registry and fixed GitHub Git refs (egui, btls, wreq, wreq-util, DeepFilterNet, const_panic, matrix-rust-sdk, matrix-rust-rtc) observed. Non-vendor build scripts fetched and screened for subprocess, file, native compiler and download paths; NuSerein FFmpeg recipe reviewed for source URLs/checksums and native prerequisites, not full execution closure. Transitive code remains untrusted, not an audited safe dependency set.

Added scoped Linux build workflow with a network-enabled locked fetch stage (no compilation), then offline non-root Docker execution, no capabilities, no Docker socket, source/toolchain read-only, no account credentials, bounded resources. Docker base image digest and apt inventory recorded per job, not predetermined immutable apt snapshot. NuSerein tests only model/client-core/discord-gateway; full native remains BLOCKED on pinned FFmpeg. Other four attempt workspace build/test/doc/clippy/release. This is a new isolated experiment, not full upstream CI parity. Source/network isolation is enforced at container boundary, not a claim of complete dependency semantic review. Runtime hardware, fake Discord, SDK, replay/fuzz/soak, other OS native runs remain pending. Results must be collected from completed run artifacts before claims of native PASS.

### Isolated Linux run registered

[Run 46168953745](https://github.com/choko510/Serein-docs/actions/runs/46168953745) (workflow commit 026cf297f20ca9b9971e4dcbc0c72ab13cfef795) observed in progress, 5 jobs preparing source/toolchain/container. No build/test exit or artifact observed yet; ledger marks commands NOT_RUN until individual execution evidence is collected. Full NuSerein native workspace remains BLOCKED. No assumption that queued/planned commands actually execute.

- Serein: [job 141052751021](https://github.com/choko510/Serein-docs/actions/runs/46168953745/job/141052751021)
- NuSerein: [job 141052751211](https://github.com/choko510/Serein-docs/actions/runs/46168953745/job/141052751211)
- Nivra: [job 141052751199](https://github.com/choko510/Serein-docs/actions/runs/46168953745/job/141052751199)
- dsrp: [job 141052751230](https://github.com/choko510/Serein-docs/actions/runs/46168953745/job/141052751230)
- YapFast: [job 141052751278](https://github.com/choko510/Serein-docs/actions/runs/46168953745/job/141052751278)

## Independent verification update — 2026-11-29 JST

All 20 Windows x64/ARM64 and macOS x64/ARM64 host/source/root-lock/fmt checks passed in [46169339708](https://github.com/choko510/Serein-docs/actions/runs/46169339708). Together with Linux preflight, all 25 project/host combinations passed non-executing checks. Actual toolchains: Serein 1.99.1 (58cf8f9c3), NuSerein/Nivra/dsrp 1.98.1 (48a229cea), YapFast 1.100.1 (20ddd0171; declared channel 1.100). Per-job artifact IDs are in the CSV. These results do not establish native product execution.

- [Linux build/test 46168953745](https://github.com/choko510/Serein-docs/actions/runs/46168953745): NuSerein core-only model/client-core/discord-gateway debug/release/clippy PASS; 683 tests passed, 2 ignored, zero failures; doc command exit 0 but no doctests selected. YapFast locked build exit 101 (unstaged WebRTC SDK download attempted in egress-denied container). Remaining Serein/Nivra/dsrp jobs active at this observation.
- [SDK/replay/soak/fuzz 46169339756](https://github.com/choko510/Serein-docs/actions/runs/46169339756): Nivra and dsrp replay/5s soak PASS; Nivra examples 11 and app contract 17 tests passed, dsrp examples 5, extensions 12 and contract 16 passed; corresponding WASM builds passed. SDK host checks not yet complete. Both initial fuzz jobs failed at read-only artifact directory, not a product crash. NuSerein/Serein jobs active. [Fuzz retry 46169897302](https://github.com/choko510/Serein-docs/actions/runs/46169897302) mounts only generated artifact path writable; original inputs remain read-only.
- [Native SDK retry 46169699044](https://github.com/choko510/Serein-docs/actions/runs/46169699044): pinned FFmpeg sources for NuSerein; checksum-verified WebRTC release archive for YapFast. Acquisition and offline execution separate; no result yet.
- [RustSec audit 46169516465](https://github.com/choko510/Serein-docs/actions/runs/46169516465) job 141054511493 artifact 15273187537: cargo-audit 0.22.2, advisory DB 3eebb903ba6c43f60c57dc0e15fa61eef06231d1; 16 lockfiles; five root strict gates FAIL. Offline yank lookup incomplete. [Registry audit 46169988649](https://github.com/choko510/Serein-docs/actions/runs/46169988649) job 141055992424 artifact 15273197857 verified 4,933 registry records across 1,097 crate names: 4,919 OK, 14 yanked, zero missing versions/checksum mismatch/retrieval failures. No reachability assessment; no ignore overrides.
- [Native gateway attempt 46169833042](https://github.com/choko510/Serein-docs/actions/runs/46169833042): macOS staging ownership error, Windows child env cleanup error; no product code executed. [macOS retry 46170048412](https://github.com/choko510/Serein-docs/actions/runs/46170048412): both native hosts reached an external endpoint despite attempted sandbox, so fail-closed gate correctly blocked execution. Need demonstrably effective VM/network isolation; do not bypass. Windows env cleanup retry committed b3b2fe4; product results pending.

| Root lock | Advisories | Unmaintained warnings | Unsound warnings | Registry yanked | Strict gate |
|---|---:|---:|---:|---:|---|
| Serein | 1 | 4 | 0 | 3 | FAIL |
| NuSerein | 0 | 4 | 0 | 0 | FAIL |
| Nivra | 7 | 6 | 11 | 3 | FAIL |
| dsrp | 19 | 4 | 2 | 4 | FAIL |
| YapFast | 17 | 12 | 1 | 0 | FAIL |

Remaining: active run artifacts, independently isolated native product runs, SDK host verification, offline/demo and worker/fixture repeats, candidate Nivra E0310 reproduction, dependency chains/reachability, all executable-closure review. Do not label complete or merge-ready. No production source modifications.
