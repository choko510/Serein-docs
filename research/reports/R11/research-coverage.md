# Research Coverage & Evidence Boundaries (R11)

基準管理repo main: `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec` / 観測日: 2026-11-29 JST

| ID | PR | PR HEAD SHA | 最高証拠水準 | カバー済み範囲 | 未実施・残存ギャップ |
|---|---:|---|---|---|---|
| R01 | [#2](https://github.com/choko510/Serein-docs/pull/2) | `0cee2b3a950d` | CODE / STATIC_ANALYSIS / HISTORICAL_CI | Static scan of 606/606 non-vendor Rust files; 1908 blobs tree inventory | Independent local build/test/fuzz/replay/soak; Full AST call graph |
| R02 | [#3](https://github.com/choko510/Serein-docs/pull/3) | `2801dc815370` | CODE / STATIC_ANALYSIS | 636/636 commit metadata; 53 PRs / 3,065 file records | Independent full native FFmpeg build/runtime (delegated to R13/R17); Full 522 non-merge semantic patch review |
| R03 | [#1](https://github.com/choko510/Serein-docs/pull/1) | `f1f247615ec2` | CODE / STATIC_ANALYSIS | 477/477 commit diff screens; 138/138 PRs | Packet-level egress leak testing for PROTECT; 4-stream PiP GPU/VRAM runtime measurement |
| R04 | [#5](https://github.com/choko510/Serein-docs/pull/5) | `3c6f8a3166b9` | CODE / STATIC_ANALYSIS | 83/83 dsrp commits; 166 dsrp catalog entries & 31 claim static audits | Runtime Mod execution & persistence; BetterDiscord individual addon source/license audit (partially addressed in R18) |
| R05 | [#4](https://github.com/choko510/Serein-docs/pull/4) | `acecc7422b84` | CODE / STATIC_ANALYSIS | 6,154 YapFast blobs tree inventory; 50 full source files (54,445 lines) indexed | Empirical client memory measurements (delegated to R17); Windows PWS/Commit & GPU VRAM profiling |
| R06 | [#9](https://github.com/choko510/Serein-docs/pull/9) | `749f71874b06` | CODE / DOC | 8 repo root license texts SHA-verified; 20 lockfiles / 8,370 entries inventoried | Full target/feature resolved graph & strict cargo-audit/deny (delegated to R16); Legal counsel review on GPL/LGPL/FFmpeg/patents |
| R07 | [#8](https://github.com/choko510/Serein-docs/pull/8) | `5a2eafb50956` | INDEPENDENT_TEST (4-OS replay/contract) | 2-interval x 3-patch real Serein Git replay (6/6 PASS, 0 conflicts); Exact-tree integration & Git tree rollback PASS | Full product UI/GPU/audio compatibility; User data schema migration & rollback |
| R08 | [#6](https://github.com/choko510/Serein-docs/pull/6) | `2111436dfaaf` | DOC / CODE (schema tests) | 6 repo benchmark/test tree census; Result schema v1.1 & shape tests | Actual native client benchmark execution (delegated to R17 & Phase 3/10 hardware) |
| R09 | [#7](https://github.com/choko510/Serein-docs/pull/7) | `93424630598c` | CODE / STATIC_ANALYSIS | 304 priority paths (172,882 lines) static screening; 16 Cargo.lock vs 267 RustSec advisories | Dynamic packet/egress/IPC/WASM/keyring runtime tests (T01–T12); Live DAVE interop & constant-time verification |
| R10 | [#10](https://github.com/choko510/Serein-docs/pull/10) | `dc9baefda3e6` | CODE / STATIC_ANALYSIS | 240 search/metadata rows, 203 confirmed network repos (reconciled by R14); 14 external Discord clients (Rustcord, Discordo, Dissent, Abaddon, Vesktop, larperCord, gravecord, etc.) | Full fork census (completed in R14); Runtime tests of candidate patches |
| R13 | [#11](https://github.com/choko510/Serein-docs/pull/11) | `0ce803004518` | INDEPENDENT_TEST (preflight/core/fuzz/audit) | 25/25 host/project source/lock/fmt preflight PASS (Runs 46168700815 & 46169339708); NuSerein core 683 tests PASS (Run 46168953745) | Full 5-OS native product builds & runtime tests; Isolated macOS/Windows gateway recovery 20x repeat |
| R14 | [#14](https://github.com/choko510/Serein-docs/pull/14) | `1d750578e598` | STATIC_ANALYSIS (Actions API/Git census) | Run 46168718299 & 46169303268: 212 repo IDs, 210 verified (208 direct/2 indirect), 3,010 refs, 756 unique heads, 0 unclassified observed heads; All 62 R10 300-file-capped heads recovered (301–1403 files) | Semantic evaluation of remaining 633 graph-delta candidate heads; 2 inaccessible repos remain UNVERIFIED |
| R15 | [#15](https://github.com/choko510/Serein-docs/pull/15) | `cfbecf32497e` | STATIC_ANALYSIS (Actions Git/AST) | Run 46168784610 & 46170111582: 2,411 commits (1,196 fork unique: Nu 636, Nivra 477, dsrp 83), 45,600 parent-child blobs, 27 stable patch-id duplicate groups (6 upstream-vs-fork); Run 46169415011 & 46170111635: 12,655 Rust blobs tree-sitter AST scan, 196,963 declaration diffs, 34 change groups (0 OTHER), 76 equivalence rows | 238 Rust blobs with tree-sitter syntax parse errors; 56 non-empty remerge-diff merges full hunk review |
| R16 | [#16](https://github.com/choko510/Serein-docs/pull/16) | `7b6a6f68caeb` | INDEPENDENT_TEST (graph/audit/deny) | Run 46168596478: 5/5 graph jobs PASS (16 locks, 156 target/feature configs, 468 metadata/tree runs, 86,358 graph rows); 16-lock strict vs repo-policy cargo-audit (50/47 vuln occurrences) | Runtime reachability & constant-time tests (T01–T12); Binary SBOM & final packaging provenance |
| R17 | [#13](https://github.com/choko510/Serein-docs/pull/13) | `79ba790e9d93` | SYNTHETIC_MEASURED / ADVISORY_PREVIEW | Run 46169203227 & 46169477576: 60/60 native release reducer trials PASS (4 clients x 3 modes x 5 runs); Run 46169943591: 140 synthetic mechanism trials (70 local + 70 hosted) PASS | 85 canonical R08 native scenario cells on Windows x64 RTX 4060 Ti 8GB; Real GPU/audio/24h soak |
| R18 | [#12](https://github.com/choko510/Serein-docs/pull/12) | `5392ce5de3bf` | INDEPENDENT_TEST (harness/SQLite/UI offline) | Reclassified 31 dsrp claims (2 upstream_reuse, 10 overlap, 9 static_candidate, 8 partial/mismatch, 2 reject); 937 rows normalized into 560 provisional groups | Full product runtime execution of all 31 dsrp claims; OS clipboard & multi-window isolation |
| R19 | [#17](https://github.com/choko510/Serein-docs/pull/17) | `5bfca847190c` | STATIC_ANALYSIS (Fluent AST/fonttools/census) | Run 46169480119: Official Fluent AST & fonttools audit PASS (0 syntax errors, 8,087 common IDs signature-matched; CFF static TTC 10 faces verified); Run 46169876887: 5/5 pinned Rust source census PASS (2,945 first-party Rust files, 13,325 lexical hits) | 420 runtime IME/GUI/renderer/accessibility matrix cases (MS-IME, Google Japanese Input, IBus, Fcitx5, Kotoeri); Actual font RAM measurement |

## 証拠水準の定義（厳密区分）
- **DOC**: README・PR説明・設計文書・作者主張のみ。
- **CODE**: 固定SHAのソースコード直接精読。
- **STATIC_ANALYSIS**: 機械走査・AST・依存グラフ・Git履歴・Fluent AST解析。
- **HISTORICAL_CI**: 既存開発者リポジトリの過去CIログ（独立検証ではない）。
- **INDEPENDENT_TEST**: Serein-docs Actions等での独立した自動テスト・replay・監査実行。
- **SYNTHETIC_MEASURED**: 合成ワークロード・縮小環境での独立実測（製品全体の性能証明ではない）。
- **NATIVE_MEASURED**: 実製品バイナリ＋共通fixtureによる同一条件測定（**現時点で未達**）。
- **HARDWARE_VERIFIED**: Windows x64 + RTX 4060 Ti 8GB等の実機GPU・実音声・実IME検証（**現時点で未達**）。
- **UNVERIFIED**: アクセス不能（R14の2件404）または未調査。
