# R02 — NuSerein Full Fork Audit (complete inventory, targeted source/CI audit; semantic gates pending)

- 状態: **IN_PROGRESS / PARTIAL — inventory complete; semantic/runtime evidence pending; EVIDENCE_READY ではない**
- 担当: R02 / 2026-11-28 JST
- 成果物管理: [Serein-docs](https://github.com/choko510/Serein-docs) / main `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`
- 対象: [NuSerein main](https://github.com/MCShotty/NuSerein/commit/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) `d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3`
- 比較: [Serein main](https://github.com/ViceVerse-cz/Serein/commit/6d1fa13f776545492a0250ca3973c54890d8a286) `6d1fa13f776545492a0250ca3973c54890d8a286`
- merge-base: [`d9d87471f0ea2190da3f90db815e115045461703`](https://github.com/MCShotty/NuSerein/commit/d9d87471f0ea2190da3f90db815e115045461703)
- 比較: [fork network compare](https://github.com/MCShotty/NuSerein/compare/ViceVerse-cz:6d1fa13f776545492a0250ca3973c54890d8a286...d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) / [base→fork](https://github.com/MCShotty/NuSerein/compare/d9d87471f0ea2190da3f90db815e115045461703...d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) / [base→upstream](https://github.com/ViceVerse-cz/Serein/compare/d9d87471f0ea2190da3f90db815e115045461703...6d1fa13f776545492a0250ca3973c54890d8a286)

## 要約

最優先は上流追従。NuSereinの全体導入は推奨しない。双方変更blob pathが319あり、UIだけで95、voice34、desktop34、core29。FFmpegの全置換はGPL配布条件と大規模backend差を伴う。先に本家SDK・既存cache/mention/voiceの修正を使い、NuSereinの強みを独立境界として再設計する。

第一候補は暗号依存修正の安全な上流還元（NS-13）、offline regression fixture（NS-15）、SDKを使ったUI部品（NS-01）、bounded cache/member hints（NS-08/09）、worker cleanup（NS-14）。Force Syncは権限・rate limit・データ移行を安全に設計できる場合のみ。FFmpeg、LavaSR、GPU denoiseはR06/R08のゲートが先。採用確定はADRのみ。

## 取得範囲・件数

| 取得対象 | 結果 | 水準 |
|---|---:|---|
| Nu独自commit metadata | 636/636、SHA unique | DOC/metadata |
| 上流独自commit metadata | 288/288 | DOC/metadata |
| Nu PR metadata | 53件、52 merged / 1 open #53 | DOC |
| Nu merge commits | 114 | parent数による分類 |
| Nu非merge | 522 | patch精査未完 |
| PR紐付け不能 | 172 | ancestry限定、squash/rebase未解決 |
| 同一subject候補 | 69行 | patch同一性未確定 |
| 上流同一normalized subject | 0 | 挙動重複は別途存在 |
| 比較APIファイル | 300 | 上限で打切り |
| recursive tree | 1557 / 2143 / 2252 entries (base/Nu/upstream) | truncated=false |
| Nu変更blob path | 959 | 完全tree比較、517追加/6削除/436変更 |
| 上流変更blob path | 1025 | 完全tree比較 |
| 双方変更 | 319 | 全path台帳 conflicts.md |

636行のCSVは全SHAのメタデータ台帳であり、全636 patchを精読した台帳ではない。feature_id/分類はsubjectに基づく暫定タグ、PR紐付けはmerge parent DAG差分からの候補、subject重複はpatch-idではない。採否は未読commitをdefer、mergeをreject-as-unitとしており個別変更の拒否ではない。51件unclassified。分類: feature49 / bugfix224 / CI/CD30 / merge114 / test58 / documentation64 / refactor16 / UI/UX7 / security-candidate6 / unclassified51 / performance13 / rebrand2 / dependency-version2。カテゴリは相互排他的なsubject heuristicであり、意味による最終分類ではない。

## 証拠台帳（選択的CODE / DOC）

| ID | SHA固定path/symbol | 観測 | 水準 |
|---|---|---|---|
| E01 | [crates/ui/src/design/busy.rs:21](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/ui/src/design/busy.rs#L21) | Busy paint, reduced motion test L59 | CODE |
| E02 | [extensions/sdk/src/interface_ui.rs:160](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/interface_ui.rs#L160) | layout extension validate L186、512 node cap L11 | CODE |
| E03 | [apps/desktop/src/desktop_frame.rs:12](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/desktop_frame.rs#L12) | frame orchestration分離 | CODE |
| E04 | [crates/platform/src/video/video_encode_ffmpeg.c:346](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/video_encode_ffmpeg.c#L346) | encoder matrix | CODE |
| E05 | [crates/discord-voice/src/video_capabilities.rs:20](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/video_capabilities.rs#L20) | adapter-aware query/probe | CODE |
| E06 | [crates/platform/src/video/capture.rs:150](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/capture.rs#L150) | bounded owned capture surface | CODE |
| E07 | [crates/platform/src/video/denoise/gpu.rs:1](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/denoise/gpu.rs#L1) | GPU filter GPL由来 | CODE |
| E08 | [crates/discord-voice/src/audio/lavasr.rs:18](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/audio/lavasr.rs#L18) | worker timeout/queue | CODE |
| E09 | [apps/desktop/src/force_sync.rs:12](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/force_sync.rs#L12) | job bounds/checkpoint | CODE |
| E10 | [crates/client-core/src/force_sync_apply.rs:90](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/force_sync_apply.rs#L90) | live state admission | CODE |
| E11 | [crates/local-store/src/history.rs:100](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/history.rs#L100) | account scoped history page | CODE |
| E12 | [apps/desktop/src/member_cache_search.rs:21](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/member_cache_search.rs#L21) | generation scope | CODE |
| E13 | [crates/ui/src/mentions.rs:333](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/mentions.rs#L333) | upstream nickname resolution | CODE |
| E14 | [apps/desktop/src/main.rs:1376](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L1376) | upstream history invalidation predicate | CODE |
| E15 | [crates/discord-api/src/rate_limits.rs:83](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-api/src/rate_limits.rs#L83) | route penalties | CODE |
| E16 | [crates/client-core/src/server_moderation.rs:137](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/server_moderation.rs#L137) | AutoMod gate | CODE |
| E17 | [crates/client-core/src/community.rs:207](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/community.rs#L207) | Stage/event gate | CODE |
| E18 | [apps/desktop/src/video/source/social.rs:153](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/video/source/social.rs#L153) | explicit public metadata resolver | CODE |
| E19 | [Cargo.lock:1302](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.lock#L1302) / [Cargo.lock:1359](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock#L1359) | crypto-bigint version divergence | CODE |
| E20 | [crates/discord-gateway/src/recovery_tests.rs:719](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-gateway/src/recovery_tests.rs#L719) | cooldown regression source | CODE (not run) |
| E21 | [crates/local-store/src/lib.rs:30](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/lib.rs#L30) / [crates/local-store/src/lib.rs:14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/src/lib.rs#L14) | schema32 vs29 | CODE |
| E22 | [packaging/ffmpeg/README.md:3](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/packaging/ffmpeg/README.md#L3) | FFmpeg build/encoder policy | DOC |

## 試験と再現手順

この調査の実施: GitHub REST compare を100件/pageでNu 1..8（7=36件、8=0）、upstream 1..3（3=88件）、merge-base metadata、recursive tree 3本、PR一覧・選択PR本文、固定SHAファイルの読み取り。CSV unique SHA数・件数確認。docs README/AGENTS/docs全4/research README/templateを読み、着手時のIssue/PRは0件、branchはmainのみ。比較API filesの上限に依存しない。

ローカル git ls-remote はDNS失敗 (Could not resolve host: github.com)。clone / git patch-id / range-diff / local merge / cargo build / cargo test / cargo audit / GPU / OS / live Discord / benchmark は **not run**。PR #23/#33/#52/#50の作者報告は独立試験ではなくDOC。#23は2218 workspace testsを報告し最終macOS timeout、#33はnative macOS cancelled、#52はlocal Rust compilation未実施、#50もlocal compile未実施。CI run/job実ログは未確認。

再現・残作業（ローカルネットワーク可能環境、read-only remote）:

```sh
git clone https://github.com/MCShotty/NuSerein.git audit-nuserein
cd audit-nuserein
git remote add upstream https://github.com/ViceVerse-cz/Serein.git
git fetch upstream main
git merge-base d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3 6d1fa13f776545492a0250ca3973c54890d8a286
git rev-list --count d9d87471f0ea2190da3f90db815e115045461703..d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3
git rev-list --count d9d87471f0ea2190da3f90db815e115045461703..6d1fa13f776545492a0250ca3973c54890d8a286
git log --format='%H %P %s' d9d87471f0ea2190da3f90db815e115045461703..d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3
git log --no-merges -p d9d87471f0ea2190da3f90db815e115045461703..d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3 | git patch-id --stable
git log --no-merges -p d9d87471f0ea2190da3f90db815e115045461703..6d1fa13f776545492a0250ca3973c54890d8a286 | git patch-id --stable
git range-diff d9d87471f0ea2190da3f90db815e115045461703..6d1fa13f776545492a0250ca3973c54890d8a286 d9d87471f0ea2190da3f90db815e115045461703..d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3
git diff --name-status d9d87471f0ea2190da3f90db815e115045461703 d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3
```

全522非merge patch + 114 mergeの独自resolution（combined diff/remerge-diff）を精査し、PR #1–53のfile diff paginationを検証すること。パッチ同一性、cherry-pick、revert、supersession、依存、最終挙動、削除条件をCSVに反映。未マージPRは隔離。上流対応patch/テストの照合、full dependency graph、license、R07同期replay、R08実測を完了するまで採用確定しない。

## 成果物と引継ぎ

- [commits.csv](R02/commits.csv): 全636 SHA、メタデータ分類・候補ID・PR・証拠・未検証欄
- [features.md](R02/features.md): 18候補区分（未分類含む）、全53 PR、重点source・移植案
- [dependencies.md](R02/dependencies.md): manifest/lock、FFmpeg/LavaSR、schema、security
- [conflicts.md](R02/conflicts.md): 319双方変更blob pathとSHA、保守コスト仮説

R01: upstream core/SDK境界照合。R06: GPL/モデル/vendor/暗号依存。R07: 同期replay。R08: 同一条件のmedia/worker/cache検証。R09: 認可・cache・credential・外部media・暗号。R11: 他forkと機能の重複統合。

未取得範囲: 全個別patch、全PRのdiff/comments/CI、全ソースの挙動比較、全依存・ライセンス、実測、上流の全PR履歴。調査範囲は固定mainの到達可能commit（別branchや削除済みrefは含めない）。成果物は部分提出であり Full Audit完了を主張しない。共有ファイル変更なし、実装/merge/外部repo書込みなし。

## 追補監査（第2回、進行中）

- PR #1–53: **全62ページ、3,065 file records**（merged 2,918 / open #53 147）。最終ページが100未満、PR内path重複なし、ページ連続性確認済み。2,826件はAPIの追加/削除行数とpatch行数が一致、239件はpatch省略（うちmergedでテキスト様・変更行あり4件）。全ファイルのソース意味・正当性を精読したこととは異なる。
- merged内の同一path/status/行数/正規化changed-line FNV64一致候補177グループ、追加重複候補254件。git patch-idとは異なる。58最終変更pathはmerged PRのpath/rename台帳に出現せず、直接commit等の追跡対象。詳細はconflicts.md。
- commits.csvに11列（patch_scan_statusからpatch_feature_candidate）を追加。個別commit RESTの先頭100 file records、patch行数照合、変更scope、追加宣言名（最大20）、pathベース機能候補、正規化changed-line FNV64の候補値を記録する。これは機械的patch screeningであり人間の意味的精読/テスト/実際のpatch-idを代替しない。mergeはfirst-parent APIのみ、combined/remerge diff未取得。100件時は続ページ必要。fingerprintはUTF-16 code unitベースを基本とし、初期一部バッチの非BMP差・衝突・空白差を考慮して候補扱い。metadata classification/提案の列は暫定を維持。
- この追補のチェックポイント: 96/636個別commitを試行（terminal 88, merge first-parent 7, more pages 1, fetch error 0）。これは最終集計ではない。後続コミットのCSVを正本として数え直す。
- 最新main確認時にNu/Serein HEADは前回固定値と一致。ローカルGit再試行もDNS失敗、connectorの.compare.patch/commit.patch URLは404/422、個別RESTへの切替。実行試験はnot run。

## 最新の監査到達点 — 第3回追補（2026-11-28、上の初回/第2回チェックポイントを更新）

**固定対象の inventory / REST patch screening / merge parent path screening / PR CI record inventory / lock graph comparison は全数取得済み。意味的全パッチレビューと実行ゲートは未完。状態は PARTIAL のまま。**

| 対象 | 最新結果 | 証拠/制限 |
|---|---:|---|
| Nu 独自 commit | 636/636 | 522非merge、114 mergeの第一親差分、全ページ終端 |
| Nu commit file records | 10,078 | patch行数一致 9,149、省略 924、不一致 5。同一pathの反復を含む |
| 上流独自 commit | 288/288 | 全ページ終端。2件の大規模egui更新は330/126 recordsまで取得 |
| 上流 commit file records | 3,166 | 一致 2,882、省略 256、不一致 28 |
| Nu PR file inventory | 53/53, 62 pages, 3,065 records | 2,918 merged / 147 open #53、2,826行数一致、239 patch省略 |
| PR direct commit lists | 53/53 | merged 465 unique fork SHA; 残171はdirect list外、merge/standalone等。#53の17 SHAは固定mainと交差0 |
| Nu非merge fingerprint比較 | 457 eligible | 上流219 eligible、cross hash match 0。比較不能は除外し意味等価とは区別 |
| Nu同一変更行の再照合 | 17 groups / 41 commits | changed lines文字列直接一致。15 groupsは全員contextも一致、2 groupsはcontextで分割、計19 groups。追加24件を候補統合、最終到達性は別途 |
| merge両親比較 | 114/114 | 106 compare terminal、8全tree補完。58件候補pathなし、56件あり、704 path records / 144 unique paths |
| PRごとの採否・hotspots | 53/53 | features.mdに移植境界、後続・重複・採否の提案 |
| PR CI exact-head records | 53/53 / 141 records | success39 / failure78 / cancelled24。全取得記録がsuccessのみのPRは4件。履歴CIであり、merge結果・現在main・実機を保証しない |
| Cargo.lock package graph | Nu909 / upstream889 | shared638、Nu-only271、up-only251、shared edge diff124。曖昧/未解決参照0、target/features実測未実施 |

### 重要発見（追加確認）

1. [RustSec 0387](https://rustsec.org/advisories/RUSTSEC-2026-0387.html) の修正版条件は >=0.7.6。Nuの0.7.11と本家の0.5.5の差をlock全graph・advisory本文で確認。上流は [.cargo/audit.toml L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.cargo/audit.toml#L16-L26) で0387を含む7件を監査除外、yanked checkも無効化している。Nuはこれらの除外なし。実際のvoice pathの漏洩/悪用可能性は未評価。NS-13を最優先の上流修正候補とするが、本家の暗号を無効化・全vendor置換しない。
2. [PR50初期CI](https://github.com/MCShotty/NuSerein/actions/runs/45064217558) はproduction buildで失敗（[Windows job](https://github.com/MCShotty/NuSerein/actions/runs/45064217558/job/137336639971) E0599 SigningKey::sign）。[最終PR HEAD](https://github.com/MCShotty/NuSerein/actions/runs/45355853091) はnative 13/13、Linux packages 8/8、Nix 2/2成功。security job logも確認済み。ただし固定Nu main d63ec3bの [native](https://github.com/MCShotty/NuSerein/actions/runs/45589372824) 13/13と [Nix](https://github.com/MCShotty/NuSerein/actions/runs/45589372764) 2/2がcancelled。最新mainをgreenと扱わない。
3. 上流固定HEADの [native CI](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007) 8/8、[Nix](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631071) 2/2成功。一方 [nightly release](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520) macOS [Offline checks](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173242) で discord-gateway recovery_probes_a_ready_socket_and_resumes_only_when_it_is_silent がfailed（67 passed/1 failed）、publish/repositories skipped。Gateway修正のfixture比較を優先。
4. #53の [native CI](https://github.com/MCShotty/NuSerein/actions/runs/46121797786) は成功だがsecurity/fuzz/licensesの3 jobs skipped。Nix success。17 SHA/147 file recordsは未マージなのでmainに混入しない。
5. 114 mergeは一括移植対象ではない。両親どちらとも違うpathは自動mergeでも生じるため、704 recordsを手動競合解消と断定しない。個別mergeの再現と実際のremerge diffが残る。c0885d45、35f31bddは第一親に対する差分0だが第二親とのtree差が851/1061あり、履歴だけで単純な新機能数を数えてはならない。

### 判定と残ゲート

- すべての636行にrefined_classification、候補ID、個別の暫定採否/理由、直接PR所属、patch status、duplicate/merge evidenceを記録。未分類51件をsubject+path cuesで暫定再分類。全行の意味・安全性レビューを完了したとは言わない。テスト・文書・branding・mergeは機能移植と分離。
- `git ls-remote https://github.com/MCShotty/NuSerein.git HEAD` を再実行、DNS解決不可 (exit128)。git clone、git patch-id、range-diff、remerge-diff、Rust build/test/audit、実際の同期競合解消、GPU実測、Discord通信は not run。RESTが省略/切詰めたテキスト差分の親子blob復元、全patch意味レビュー、完全な依存ライセンス/FFmpeg/model配布条件、全CI jobログ、実機性能、上流等価性の残余検証が必要。ハッシュ一致なしを全機能非重複とは判断しない。
- 採用確定はしない。R06/R07/R08/R09に証拠を引継ぎ、R11で選択する。共有台帳・main・外部repoには書かない。調査用PR #3はDraftのまま。
