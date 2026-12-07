# 現行開発方針 — Phase 1

**PHASE1_AUTHORIZED / ALL_TOPICS_READY**。製品: [choko510/Serein](https://github.com/choko510/Serein)。人間承認済み。2026-11-29のユーザー指示による [ADR-DEV-001 実装優先](adr/ADR-DEV-001-practical-development.md) が旧開始・試験・統合ゲートを上書きする。全担当が今すぐ実装可能。Windows x64中心、通常のビルド・実機修正。Organization、全OS隔離、機械receipt、独立監査の完了待ちは不要。

- [全7担当の最新プロンプト](phase1-prompts/README.md)
- [正式承認](phase1-approval.md)
- [実装計画・機能/パス範囲（旧研究正本）](../research/reports/R11/canonical-plan.json) / [PR計画](../research/reports/R11/pr-plan.csv)
- [残課題・旧研究ゲート](05-remaining-gates.md)
- [個人repoホスティング](adr/ADR-002-H-personal-hosting.md)

機能・上流追従・安全性/権利の考え方は維持。共有ファイルはAI 06が管理し、通常Gitでphase1/integrationへ統合。main昇格・正式公開は別承認。研究原本と旧監査は歴史資料として保存し、新方針が独立実証済みとは主張しない。

## R25 差分調査（PROPOSED・入力未揃い）

[差分統合レポート](../research/reports/R25-delta-synthesis.md)。本家更新で不要となり得る独自実装の整理案。R20–R23の研究PR固定・全候補照合は未完了。既存の承認済み担当プロンプト・canonical scopeは変更せず、R25を新しい正本や開始条件としない。

R24 #24 の固定原本を照合済み（部分監査）。R20–23は未取得。
