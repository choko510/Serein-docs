# 現行開発方針 — Phase 1

**PHASE1_AUTHORIZED / ALL_TOPICS_READY**。製品: [choko510/Serein](https://github.com/choko510/Serein)。人間承認済み。2026-11-29のユーザー指示による [ADR-DEV-001 実装優先](adr/ADR-DEV-001-practical-development.md) が旧開始・試験・統合ゲートを上書きする。全担当が今すぐ実装可能。Windows x64中心、通常のビルド・実機修正。Organization、全OS隔離、機械receipt、独立監査の完了待ちは不要。

- [全7担当の最新プロンプト](phase1-prompts/README.md)
- [正式承認](phase1-approval.md)
- [実装計画・機能/パス範囲（旧研究正本）](../research/reports/R11/canonical-plan.json) / [PR計画](../research/reports/R11/pr-plan.csv)
- [残課題・旧研究ゲート](05-remaining-gates.md)
- [個人repoホスティング](adr/ADR-002-H-personal-hosting.md)

機能・上流追従・安全性/権利の考え方は維持。共有ファイルはAI 06が管理し、通常Gitでphase1/integrationへ統合。main昇格・正式公開は別承認。研究原本と旧監査は歴史資料として保存し、新方針が独立実証済みとは主張しない。

## R25-B 差分調査（入力統合完了・PROPOSED）

[差分統合](../research/reports/R25-delta-synthesis.md) / [48機能](../research/reports/R25/feature-adoption-delta.csv) / [25 PR](../research/reports/R25/pr-plan-rebaseline.csv) / [79候補](../research/reports/R25/candidate-crosswalk.csv) / [担当プロンプト案](../research/reports/R25/updated-agent-prompts/README.md)。R20〜R24の固定入力が揃った。意味的・実機検証は部分的。承認済み指示・ADR-DEV-001を優先。過去研究原本を維持し、R25案を承認前に実装命令としない。
