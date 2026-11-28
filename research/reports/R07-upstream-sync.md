# R07 — Upstream-first Maintainability Architecture

- 状態: IN_PROGRESS / R07-B: corrected focused matrix 4/4 PASS, supplemental 3/3 PASS, broad contract and additional core audit pending; Draft; adoption not authorized.
- 観測日: 2026-11-28 JST / R07 調査担当
- 設計 repo: [main 固定 SHA c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec](https://github.com/choko510/Serein-docs/tree/c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec)
- 上流: [ViceVerse-cz/Serein main 6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/commit/6d1fa13f776545492a0250ca3973c54890d8a286)、観測時の最新 HEAD (2026-11-27 16:05:36 UTC)。
- 比較 base: e5fe9f0b58a53237a338aca36351d6325420199e、16b235feb309d6cf6071d19dfd939ea9af18b73f。compare は双方 behind=0。別 fork の merge-base は対象外。
- 初回調査のツール（歴史的観測。Actions実証は後節）: GitHub connector の branch/tree/file/compare API、Linux ローカル Git 2.47.3。再帰 tree 2252 entries / truncated=false。実 clone は DNS failure。29件の個別 commit 詳細の一括取得はツール上限で完遂せず、頻度の全数集計は未実施。
- 関連: R01〜R10、Feature ID は共有台帳・R11 の照合後に付与。本調査は共有台帳を変更しない。

## 要約 / 提案

上流を不変の入力とし、公開 main は履歴を書き換えない。固定上流 SHA + レビュー済み patch stack から使い捨て candidate を生成し、上流の実装を保ったまま SDK extension を第一選択、独立 crate を第二選択、薄い hook を最後の手段とする。上流同期は自動化するが採否は人間が決める。汎用修正は上流への還元候補とし、採用されれば patch を撤回する。上流追従不能時に機能を捨てることを設計の正常系にする。

最大の失敗は、上流が UI・state・通信・描画を更新するたびに独自実装の再移植が必要になること。特に egui vendor の独自 fork と全面 renderer 置換、独自 state store、認証や transport の独自実装を初期採用しない。上流の security fix を遅らせる機能は削除を優先する。保護機能の停止による fail-open は許容しない。

## 証拠台帳

| ID | 固定ソース・symbol | 観測事実 | 水準 |
|---|---|---|---|
| E01 | [Cargo.toml:1–27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L1-L27), [229–258](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L229-L258) | root workspace、egui 固定 rev と vendor patch。 | CODE |
| E02 | [SDK lib:46–111](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/lib.rs#L46-L111), [238–249](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/lib.rs#L238-L249) | API_VERSION=1、256 KiB ABI、bounded typed dispatch、event 型。 | CODE |
| E03 | [SDK overview:18–57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/docs/extension-sdk-overview.md#L18-L57) | grant / fresh Wasm / Apply / storage、常駐・network・render callback なしとの記述。 | DOC |
| E04 | [runtime:8–84](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L8-L84), [host lib:31–44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L31-L44), [95–160](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L95-L160) | wasmi fuel/limits、capability enum、host limits。全権限経路の検証ではない。 | CODE |
| E05 | [core:1](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs#L1), [UI:1–21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs#L1-L21), [desktop manifest:7–35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L7-L35) | core は generation-tagged event の単一 UI-thread owner と記述、UI は transport/credential 非所有と記述。desktop が主要 crate を結合。 | CODE/DOC |
| E06 | [voice lib:1–41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/lib.rs#L1-L41), [cache:1–21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L1-L21), [diagnostics:1–10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/src/lib.rs#L1-L10), [local-store:1–5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/src/lib.rs#L1-L5) | media/crypto 分離モジュール、RAM cache 上限、診断 opt-in 設計、account 分離 SQLite。実行時保証は未試験。 | CODE/DOC |
| E07 | [ci.yml:14–70](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L14-L70), [71–144](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L71-L144) | native / SDK / security / licenses。Draft で一部 skip、replay/package は PR では skip。 | CODE |
| E08 | [21 commits](https://github.com/ViceVerse-cz/Serein/compare/e5fe9f0b58a53237a338aca36351d6325420199e...6d1fa13f776545492a0250ca3973c54890d8a286), [29 commits](https://github.com/ViceVerse-cz/Serein/compare/16b235feb309d6cf6071d19dfd939ea9af18b73f...6d1fa13f776545492a0250ca3973c54890d8a286) | 124 / 188 changed file entries、UI 45 / 58。API 比較値であり replay ではない。 | CODE (metadata) |
| E09 | [PoC](R07/poc-evidence.md) | 合成履歴の cherry-pick 4回、独立追加2成功、同一行変更2競合。実上流 clone 不可。 | TEST (synthetic only) |

## 機能・変更単位の判定 (仮説)

| 候補 | 既存上流 | 依存・競合 | A–D | 提案 |
|---|---|---|---|---|
| composer / theme / local tool | SDK (E02–04) | SDK version / consent、既存拡張重複 | A | reimplement / SDK 優先 |
| diagnostics aggregation | diagnostics (E06) | redaction、bounded buffer | A/B | reimplement |
| audio filter | voice/audio、deepfilternet crate | latency/RT、暗号境界 | B/C | defer until seam proven |
| cache tuning | session-cache/local-store | invalidation/permissions | C | defer / upstream fix 優先 |
| media multiview | voice/UI/platform | reconnect, decoder lifecycle | C | defer |
| CPU renderer | egui vendor (E01/E08) | frame pacing, IME, accessibility, vendor | D | defer; 全面置換は reject 初期案 |
| independent transport/auth | upstream transport | credentials, crypto, service restrictions | D | reject 初期案 |

ライセンス・帰属は R06 を通過してから。SDK が許すこととプロジェクトが許すことは別。非公開データ保持、権限回避、自動大量操作は対象外。上記候補のテスト、off/rollback、採用条件は各子文書に記載。

## 初回時点の依存関係と未解決（歴史的観測、最新はR07-B）

取得時 main の reports は README のみ。R01 branch は main と同一で、R01 報告書は未取得。R02 branch 87432144b090e70cb0fe3175759c13c1c1f6e280 に commits.csv、R03 branch 2ac37670486df8e6fd8b1f40e336680469b93c09 に commits.csv/prs.csv を確認したが、完成報告は未確認であり inventory の内容は採用判断に使用していない。R04/R05/R08 branch は観測時 main と同一。R06/R09/R10 は main に報告なし、観測時 branch 一覧にもなし。並行調査で変動するため不存在の恒久的主張ではない。

- R01: private seam と依存方向、現行 CI 実行結果の再確認（必須）。
- R02/R03/R04/R10: 重複・上流取り込み済み・代替 extension の照合。候補選定後に patch overlap 再計算。
- R05/R08: memory/latency 測定条件、renderer/worker 仮説、閾値妥当性。
- R06: ライセンス、配布、SDK/IPC の境界での義務。
- R09: trust model、credential/redaction、権限、rollback 時の最低保護。
- R11/R12: 統合 ADR と反証。未完了のため採用確定不可。

## 成果物

- [方式比較](R07/architecture-options.md)
- [拡張境界・隔離](R07/extension-boundaries.md)
- [パッチ管理](R07/patch-management.md)
- [同期ワークフロー](R07/sync-workflow.md)
- [保守予算](R07/maintenance-budget.md)
- [実証・再現手順](R07/poc-evidence.md)

Phase 1 前に実上流 2回以上の replay、feature-on/off、各 OS、security・license・性能・rollback を確認する。今回の成果物は設計専用。外部 repo 変更、実装 repo 作成、マージは行わない。

## 第2次精査（2026-11-28 JST）

PR #8 の前回 HEAD a3b7d05633e51efd05276f06865ef28249c9609d を基準に再監査。main と上流 HEAD は変更なし。以下の更新は前版の依存未取得記述を置き換える現時点の証拠であり、他担当報告を完了扱いしない。

| 担当 / Draft PR | 固定報告 | R07への影響 |
|---|---|---|
| R01 [#2](https://github.com/choko510/Serein-docs/pull/2) | [cd91ee4e90cf](https://github.com/choko510/Serein-docs/blob/cd91ee4e90cf0022e52f0024b6050838ba8e3339/research/reports/R01-upstream.md) | UI は &mut State を受ける、独立境界と断定しない。30 commit の頻度を照合。 |
| R02 [#3](https://github.com/choko510/Serein-docs/pull/3) | [f7c80edbb320](https://github.com/choko510/Serein-docs/blob/f7c80edbb3201b93e60ebe3b7d80cbe0747c072a/research/reports/R02-nuserein.md) | 双方変更319 paths、全636独自commitのmetadataとpatch読了は区別。FFmpeg/LavaSR等はR06/R08前提。 |
| R03 [#1](https://github.com/choko510/Serein-docs/pull/1) | [feefc64d41f3](https://github.com/choko510/Serein-docs/blob/feefc64d41f3c4612b49828279b9e55969563ba9/research/reports/R03-nivra.md) | 477独自commit、PROTECT独立crateでも全経路依存は高リスク。音声/診断重複を排除。 |
| R04 [#5](https://github.com/choko510/Serein-docs/pull/5) | [cfae71188cea](https://github.com/choko510/Serein-docs/blob/cfae71188cea211970380f4c1df7e99c21b743fd/research/reports/R04-dsrp.md) | 166カタログ中31実装系ラベルは実行済み数でない。静的typing等は上流同等候補。 |
| R05 [#4](https://github.com/choko510/Serein-docs/pull/4) | [0f5d756cb38b](https://github.com/choko510/Serein-docs/blob/0f5d756cb38bdd746de3663bf520a6a8a217932b/research/reports/R05-yapfast.md) | 30MBは旧版Linux作者測定。CPU描画、worker寿命は独立検証、既存cacheと重複しない。 |
| R06 [#9](https://github.com/choko510/Serein-docs/pull/9) | [2b34b53dfe5c](https://github.com/choko510/Serein-docs/blob/2b34b53dfe5ce09ee2ea48907168b44e5e187405/research/reports/R06-licenses.md) | GPL系直接移植、通知音、モデル、artifact noticeをrelease gateにする。SDK/IPCは自動的な免責でない。 |
| R08 [#6](https://github.com/choko510/Serein-docs/pull/6) | [921426c7efdc](https://github.com/choko510/Serein-docs/blob/921426c7efdce01c0db960088de4d4fbf838ef07/research/reports/R08-benchmarks.md) | reducer replayと実nativeプロセス計測を別ゲート。Windows private bytes・GPU・機能成立。 |
| R09 [#7](https://github.com/choko510/Serein-docs/pull/7) | [fbf1769c494d](https://github.com/choko510/Serein-docs/blob/fbf1769c494dd971cd6e53141146dae626dfe8be/research/reports/R09-security.md) | Wasm import拒否・fuel維持。native mod同等sandboxと仮定しない。mandatory control失効はfail closed。 |
| R10 [#10](https://github.com/choko510/Serein-docs/pull/10) | [81a34409014b](https://github.com/choko510/Serein-docs/blob/81a34409014bfb13ba3a121b40abb72d3bdf3738/research/reports/R10-discovery.md) | 上流同等機能再移植禁止。追加forkの網羅性未確定、GPUI移行D保留。 |

9件の主報告を取得（選択範囲を照合、全添付/全patchの独立再監査ではない）。いずれも調査途上。R01/R02/R03/R04/R05/R06/R08/R09/R10 の更新時に採否再判定。R11/R12未実施。各報告がmainに未mergeでも固定SHA参照できるため、依存PRのmergeを待たず証拠照合できる。採用確定は不可。

### 第2次の追加証拠

- E10: [R01短期頻度](https://github.com/choko510/Serein-docs/blob/cd91ee4e90cf0022e52f0024b6050838ba8e3339/research/reports/R01-upstream.md) の30 commits中UI20、desktop18、ui/lib 9、desktop/main 8。R01の他担当集計。
- E11: 90日窓の選択10 path の commits API をページング。ui/lib 414、desktop/main 337、core/lib 190返却、SDK author lib 7、host lib 23。詳しくは [PoC](R07/poc-evidence.md)。全path順位とは異なる。
- E12: 非重複区間 B→A 8 commits/96 files、A→H 21/124、32共通path。実ソース差分の投影Git replay 4回、独立追加2成功/同一hunk変更2競合。完全checkoutでない。
- E13: 合成Gitで exact-tree promotion、親履歴保持、stale ref拒否を試験。別ファイルの意味変更で cherry-pick成功にも関わらずcontract試験失敗するnegative fixtureを実行。
- E14（第2次時点）: 実 clone再試行もDNS failure。Rustのbuild/feature-on-off、実機性能、完全上流replay、競合修正工数は未実施。R07 statusはIN_PROGRESS。

### 再設計で解決する矛盾

stack manifest が自身のcommit SHAを含むと自己参照になる。stack/lock/approval を別のcontrol refまたは署名済みimmutable evidenceに置き、candidate tree digestと結合する。main に通常mergeしただけでcandidate tree一致と仮定しない。新しい main と candidate を親にした reviewed exact-tree integration を採用候補とし、branch protectionがそれを許さない場合は安全な停止と再設計を選ぶ。承認後のmain/stack移動はleaseで拒否し、atomic promotion/recoveryを必須にする。詳細はpatch-management/sync-workflow。

## R07終了条件の再判定（第2次時点の歴史的判定）

設計項目は7文書すべて記述、静的実証を追加。完全な実上流replay 2回、各OS build/test、feature-on/off、R06/R09承認、R08同条件実測、実修正時間が未達。EVIDENCE_READY/採用確定/merge-readyは主張しない。

## 第3次精査（GitHub Actions）
実上流の履歴取得・2区間3patchずつのreplay・Git tree rollback・90日全path集計を完了。非マージ1196 commits、2440変更path、6/6 replay成功、競合0、修正0分（競合修正のみ）。[第3次実証](R07/verification/actions-evidence.md) に固定run/job/ZIP digest・patch SHA・scopeを記録。R07の実上流clone NOT_RUN、90日全path未取得、実replay未実施との旧記載は歴史的観測に読み替える。当時のビルド/機能on-off・SDK host・依存監査・反復性能は未確定だった（R07-Bで旧結果と修正runを分離）。研究用workflowを追加（利用者承認済み）、本家・main・実装repoに変更なし。状態 IN_PROGRESS。

## R07-B 契約違反と再検証（2026-11-29 JST）
旧4 OSの両同期区間でcandidate-cache-onのみFAIL、11 pass / 1 fail、449 vs 498。旧追加SDK/perf/auditは3/3 PASS、ただし別gateであり契約FAILを覆さない。[失敗原因・修正・証拠](R07/verification/r07b-contract-failure.md)。修正HEAD d72c774156bf838af31f20ca9e53f1a5983f57b2、actual replay 6/6・exact-tree・Git rollback PASS。旧「実行中/未確定」は当時の状態で、旧runは終了済み。修正後先行4 OSと追加runは完了（4/4・3/3 PASS）。広範囲の4 OS契約と追加core auditは未確定。R07は保守設計・試験であり製品採用ではない。

最新の実行状況は [R07-B current evidence index](R07/verification/status.md)。backtrace専用run 46168829104 と実Rust API/依存drift負試験を追加。旧ログのbacktrace欠落を再現で補う。

R07-B先行検証は全4 OSで12/12 cache on/off (両区間)、旧backtrace再現、削除・実Rust API・依存負試験PASS。修正後SDK/性能/依存監査3/3 PASS。実上流履歴6/6 PASS。追加Core集約fixtureの500件前提を静的発見し別runで検証中。全結果は [status](R07/verification/status.md) / [JSON](R07/verification/r07b-verified-results.json)。
