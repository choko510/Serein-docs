# Phase 1 — 正式開始承認（2026-11-29 JST）

**HUMAN_APPROVED / PHASE1_AUTHORIZED**。対象： [choko510/Serein](https://github.com/choko510/Serein)（ID 1476553643、個人/Public）。Organization・追加プラン不要。

ユーザーの明示承認（原文）：

> ADR-001、ADR-002（個人リポジトリ対応改訂を含む）、ADR-005を承認します。choko510/SereinでのPhase 1の作業開始を正式に承認します。承認をdocsに記録し、各AI用の完全な独立実装プロンプトをすべて作成してください。

| 項目 | 状態 |
|---|---|
| 製品repo選択・Organization不要 | 決定済み |
| ADR-001 — upstream-first・隔離 | APPROVED |
| ADR-002 — exact CAS・個人所有者信頼モデル・独立証跡 | APPROVED（ADR-002-H込み） |
| ADR-005 — MIT OR Apache-2.0案・権利確認条件 | APPROVED（個別権利確認は後工程） |
| EV-HUMAN-WORK — Phase 1作業の人間承認 | HUMAN_AUTHORIZATION_RECORDED |

承認対象：上流/製品初期main `6d1fa13f776545492a0250ca3973c54890d8a286`、R11-D/1 + ADR-002-H、承認前docs `c8d710a2d951e283cd035aa8ba7a62d24d5a30e0`、PR-101〜105および単一Integrator/独立レビュー。詳細は [機械可読記録](phase1-work-authorization.json) と [ホスティング改訂](adr/ADR-002-H-personal-hosting.md)。

**技術的区別**：これは本人の同意を記録したもので、暗号署名済みEV-HUMAN-WORK receiptを発行・消費した証明ではない。信頼済みcontextに結合する真正receiptの発行/検証/一回限り消費はPR-101/Integratorの着手時処理。架空の鍵やnonceを発行しない。署名未発行でも承認された範囲の準備は可能。実行/状態遷移は必須ゲートに従う。Phase 1の開始承認はM-03製品昇格、公開バイナリ、実アカウント試験、release承認を含まない。

今すぐ [7担当の完全なプロンプト](phase1-prompts/README.md) のAI 01/06/07から準備開始。PR-101の有効な隔離receipt後、AI 02〜05を並列開始。R12-Gの旧監査原本は保存。新ホスティングの実サーバー検証はPR-102/201のゲート。

## 2026-11-29 追加決定 — 実装優先

[ADR-DEV-001](adr/ADR-DEV-001-practical-development.md) が上記の旧receipt・隔離・開始順序の条件を上書きする。人間承認は有効であり、全担当が即時に通常実装可能。機械receiptは未発行だが開発ブロッカーではない。旧記録を変更せず、実機フィードバック方式に移行する。
