# R16 independent dependency graph receipt
Run [46168596478](https://github.com/choko510/Serein-docs/actions/runs/46168596478), workflow commit 4cb0789817af2d74210695bfe5fa45b5c724ab35. Five graph jobs completed/success. Downloaded all five artifacts and independently computed SHA-256 in the local container, matched GitHub digest 5/5. Rustc 1.100.0 (0ef1bc386 2026-11-09), Ubuntu hosted runner. No builds or product tests. 
| project | artifact ID | ZIP bytes | SHA256 |
|---|---:|---:|---|
| Serein | [15272224801](https://github.com/choko510/Serein-docs/actions/runs/46168596478/artifacts/15272224801) | 6298596 | 6707dfbb339e526fabfeaa1f6ef228a57387eebd08c292209b23cd24597302c5 |
| NuSerein | [15272711088](https://github.com/choko510/Serein-docs/actions/runs/46168596478/artifacts/15272711088) | 6532315 | 0e056681fe8e1a96dc63925c413b5b3c6732931c783a5aecb12518cf835d8093 |
| Nivra | [15272289571](https://github.com/choko510/Serein-docs/actions/runs/46168596478/artifacts/15272289571) | 6206336 | b5bcbba4cc5612aeef532888101b2670d47027a6eda73f627d10bb64dae19103 |
| dsrp | [15272229717](https://github.com/choko510/Serein-docs/actions/runs/46168596478/artifacts/15272229717) | 6013540 | f9dfb800407c7e5f8fba6cdb7a430993bd8a1deb191eaa651b95275627ed20eb |
| YapFast | [15272542957](https://github.com/choko510/Serein-docs/actions/runs/46168596478/artifacts/15272542957) | 6860201 | 370657436c65ecdeb219aac895b762e30310438f9670853288b547fa375da544 |
All ZIPs contain commands.json, per-target metadata JSON and normal/build/dev trees, lock SHA256, and full resolved-dependencies.csv. Root targets: x86_64/aarch64 Linux GNU, Windows MSVC and Apple Darwin, default/no-default/all. Non-root: x86_64 Linux and wasm32-unknown-unknown, same feature modes. 16 lockfiles, 5,165 lock package occurrences, 156 graph configurations, 468 metadata/tree invocations, all exit 0. 86,358 repeated lock/config rows: 59,104 LOCK_MATCH, 27,254 LOCK_ONLY_IN_THIS_GRAPH, 0 RESOLVED_ONLY (name/version/source comparison); no working tree changes observed (git status empty). Counts are not unique crates or vulnerabilities. Raw JSON preserves package IDs, manifest paths, dependency kinds/target conditions, feature declarations and links. The 142-row committed CSV is a focused digest of actual root graphs plus original lock evidence; full rows are not duplicated in git.
| project | lock | configurations | lock occurrences | graph matched | lock-only |
|---|---|---:|---:|---:|---:|
| Serein | Cargo.lock | 18 | 889 | 10740 | 5262 |
| Serein | examples/extensions/Cargo.lock | 6 | 46 | 276 | 0 |
| Serein | extensions/Cargo.lock | 6 | 47 | 282 | 0 |
| Serein | fuzz/Cargo.lock | 6 | 90 | 432 | 108 |
| NuSerein | Cargo.lock | 18 | 909 | 11262 | 5100 |
| NuSerein | examples/extensions/Cargo.lock | 6 | 47 | 282 | 0 |
| NuSerein | extensions/Cargo.lock | 6 | 45 | 270 | 0 |
| NuSerein | fuzz/Cargo.lock | 6 | 66 | 375 | 21 |
| Nivra | Cargo.lock | 18 | 914 | 11076 | 5376 |
| Nivra | examples/extensions/Cargo.lock | 6 | 19 | 114 | 0 |
| Nivra | fuzz/Cargo.lock | 6 | 37 | 201 | 21 |
| dsrp | Cargo.lock | 18 | 881 | 10308 | 5550 |
| dsrp | examples/extensions/Cargo.lock | 6 | 46 | 276 | 0 |
| dsrp | extensions/Cargo.lock | 6 | 43 | 258 | 0 |
| dsrp | fuzz/Cargo.lock | 6 | 65 | 369 | 21 |
| YapFast | Cargo.lock | 18 | 1021 | 12583 | 5795 |
See [graph-summary.csv](graph-summary.csv) for hashes. Scope: Cargo metadata resolves workspace-wide nodes including dev/build edges, not an executable-specific link map. normal/build tree filters dev edges but cannot establish whether a crate is linked into a specific product binary or a vulnerable function is invoked. Targets cross-filtered on Linux; no OS-native build, linker/native artifact, exact release features or runtime evidence. Metadata 0/18 is only absent from tested graphs, not a legal or security clearance.

## Material findings
- All five root graphs resolve DAVE and crypto-bigint for 18/18 configurations, and normal/build tree contains both for 18/18. Serein/Nivra/dsrp/YapFast resolve 0.5.5, NuSerein resolves 0.7.11. This refutes lock-only explanation; vulnerable operation reachability remains unknown. Nu HPKE provider remains path source; review source before port.
- Nivra tract-nnef 0.19.16 and memmap2 0.5.10 appear in 15/18 root configurations, including default and no-default on Windows x64, both Linux and both macOS targets; absent on Windows arm64 three modes. Both present in 15/18 normal/build trees. Non-reachability assertion requires function-level proof; neither is cleared.
- YapFast matrix-rtc-livekit 0.4.0-rc.1 AGPL-3.0-only OR LicenseRef-Element-Commercial appears in six all-feature graphs, 0/12 default/no-default. This is a concrete candidate exclusion boundary, not assurance of package exclusion or compatibility. x264-src 0.164.0 GPL-2.0-or-later and ffmpeg-src 9.0.2 LGPL-2.1-or-later AND MIT both in 18/18 normal/build trees. Excluding Matrix alone cannot make YapFast a permissive copy.
- dsrp rustls-webpki 0.103.15 and webpki-roots 1.0.9 in 18/18 metadata; webpki-root-certs 1.0.9 lock-only in all 18. TLS alias family remains blocked pending verified update and runtime trust tests.
- Serein ctutils 0.4.6 only 6/18 root configurations; Nu ctutils 0.4.8 all 18. dsrp ctutils 0.4.2 appears 18/18 metadata but 6/18 normal/build tree; proves graph kind distinction matters. Nivra ctutils 0.4.4 same distinction.
- Nu ort-sys 2.0.0-rc.14 in 18/18 normal/build tree; declared license is not an ONNX runtime archive redistribution grant.
- R16 audit job completed; see audit-evidence.md.


## Audit execution update
[実行証拠](audit-evidence.md)：16 lock の strict/repo-policy audit を完了（50/47 occurrences）。Serein crypto-bigint と Nivra 2件の除外を実測。初回 deny は CLI エラー、修正版 workflow を別途実行。製品採用ゲートは変更しない。
