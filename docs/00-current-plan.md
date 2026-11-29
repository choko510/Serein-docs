# Phase 0 統合版 — 現行の入口

**研究文書の統合** と **製品開発承認** を分離する。R11-D/1（固定監査HEAD `40714dcc084b663d846c1dd2064f1986a4e431d3`）を正本として参照し、R12-G（`2e1ea17431a3d7818f801f7910b5fca6ddddf04b`）の有界監査結果を利用する。技術的な開始ブロッカー0、状態は **AWAITING_HUMAN_APPROVAL / NOT_READY**。Phase 1は未開始。

| 用途 | 正本 |
|---|---|
| 統合設計 | [canonical-plan.json](../research/reports/R11/canonical-plan.json) |
| 機能・PR・段階 | [実装計画](../research/reports/R11/implementation-plan.md) / [PR計画](../research/reports/R11/pr-plan.csv) / [ゲート](../research/reports/R11/acceptance-gates.md) |
| 上流同期・承認 | [exact expected-old CAS](../research/reports/R11/upstream-sync-contract.md) / [receipt契約](../research/reports/R11/release-receipt-contract.md) |
| Phase 1準備 | [Phase 1 plan](../research/reports/R11/phase1-plan.md) / [prompts](../research/reports/R11/phase1-prompts/) |
| 人間承認 | [承認パケット](../research/reports/R12/r12g-human-approval.md) / [現行監査](../research/reports/R12/r12g-review.md) |
| 未完了事項 | [統合台帳](05-remaining-gates.md) |
| 過去調査 | [固定SHA索引](../research/integration/README.md) |

ADR-001/002/005は提案。ADR-002の旧通常FF表記よりR11-D exact CAS契約を優先する。承認対象を確定するまでは製品repoを作成せず、PR-101に着手しない。既存の古いチャーター、ロードマップ、調査原本は歴史資料。矛盾する場合は最新正本とR12-Gに従い、承認を推定しない。
