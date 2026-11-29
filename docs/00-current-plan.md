# Phase 0 統合版 — 現行の入口

**研究文書の統合** と **製品開発承認** を分離する。R11-D/1（固定監査HEAD `40714dcc084b663d846c1dd2064f1986a4e431d3`）を正本として参照し、R12-G（`2e1ea17431a3d7818f801f7910b5fca6ddddf04b`）の有界監査結果を利用する。R12-Gで確認した技術的な開始ブロッカー0（旧固定契約の結果）、状態は **PHASE1_AUTHORIZED / PR-101準備開始可能**。人間承認済み、実装・機械receipt・隔離実証は未着手。

**ホスティング改訂:** [ADR-002-H — 個人リポジトリ対応](adr/ADR-002-H-personal-hosting.md) が旧Organization必須条件を上書きする。製品repoは [choko510/Serein](https://github.com/choko510/Serein)（個人/Public）に決定。Organization移行・有償プラン・専用App必須条件を廃止。ADR-001/002/005とPhase 1作業を人間承認済み。後工程の技術ゲートは維持。

| 用途 | 正本 |
|---|---|
| 統合設計 | [canonical-plan.json](../research/reports/R11/canonical-plan.json) |
| 機能・PR・段階 | [実装計画](../research/reports/R11/implementation-plan.md) / [PR計画](../research/reports/R11/pr-plan.csv) / [ゲート](../research/reports/R11/acceptance-gates.md) |
| 上流同期・承認 | [exact expected-old CAS](../research/reports/R11/upstream-sync-contract.md) / [receipt契約](../research/reports/R11/release-receipt-contract.md) |
| Phase 1準備 | [Phase 1 plan](../research/reports/R11/phase1-plan.md) / [全7担当の完全な最新プロンプト](phase1-prompts/README.md) |
| 人間承認 | [現行承認パケット](phase1-approval.md) / [現行監査](../research/reports/R12/r12g-review.md) |
| 未完了事項 | [統合台帳](05-remaining-gates.md) |
| 過去調査 | [固定SHA索引](../research/integration/README.md) |

ADR-001/002/005は [正式承認済み](phase1-approval.md)。ADR-002の旧通常FF表記よりR11-D exact CAS契約を優先する。製品repoの選択は完了。PR-101の準備開始を許可。真正な機械receiptとEV-ISOLATIONを取得後に状態遷移し、後続4担当を並列化する。ホスティング条件はADR-002-Hを優先し、古いprivate PR要件は実行隔離と機密保護として読み替える。既存の古いチャーター、ロードマップ、調査原本は歴史資料。矛盾する場合は最新正本とR12-Gに従い、承認を推定しない。
