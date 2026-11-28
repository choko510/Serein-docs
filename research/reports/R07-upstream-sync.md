# R07 — Upstream-first Maintainability Architecture

- 状態: IN_PROGRESS / 設計案提出、実上流 replay 未完了。採用・実装・マージ未承認。
- 観測日: 2026-11-28 JST / R07 調査担当
- 設計 repo: [main 固定 SHA c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec](https://github.com/choko510/Serein-docs/tree/c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec)
- 上流: [ViceVerse-cz/Serein main 6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/commit/6d1fa13f776545492a0250ca3973c54890d8a286)、観測時の最新 HEAD (2026-11-27 16:05:36 UTC)。
- 比較 base: e5fe9f0b58a53237a338aca36351d6325420199e、16b235feb309d6cf6071d19dfd939ea9af18b73f。compare は双方 behind=0。別 fork の merge-base は対象外。
- ツール: GitHub connector の branch/tree/file/compare API、Linux ローカル Git 2.47.3。再帰 tree 2252 entries / truncated=false。実 clone は DNS failure。29件の個別 commit 詳細の一括取得はツール上限で完遂せず、頻度の全数集計は未実施。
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

## 依存関係と未解決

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
