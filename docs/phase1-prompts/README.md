# Phase 1 — 7担当・実装優先版

**全担当開始可能。** [現行開発方針](../adr/ADR-DEV-001-practical-development.md)。各ファイルは共通指示を含む独立プロンプト。旧版はGit履歴に保存。

| 担当 | フルプロンプト | 状態 |
|---|---|---|
| AI 01 | [AI 01 / PR-101 — 上流pin・開発基盤](AI-01-PR-101-isolated-bootstrap.md) | 今すぐ開始 |
| AI 02 | [AI 02 / PR-102 — 上流同期・パッチ管理](AI-02-PR-102-upstream-sync.md) | 今すぐ開始 |
| AI 03 | [AI 03 / PR-103 — 暗号依存・セキュリティ](AI-03-PR-103-crypto-security.md) | 今すぐ開始 |
| AI 04 | [AI 04 / PR-104 — 性能計測基盤](AI-04-PR-104-performance.md) | 今すぐ開始 |
| AI 05 | [AI 05 / PR-105 — 日本語化・素材](AI-05-PR-105-japanese-assets.md) | 今すぐ開始 |
| AI 06 | [AI 06 / Integrator — 開発統合・通常CI](AI-06-integrator.md) | 今すぐ開始 |
| AI 07 | [AI 07 / Reviewer — 軽量コードレビュー](AI-07-independent-review.md) | 今すぐ開始 |

AI 06は共有CI/manifest/lock/patch-stackを直列統合。PR-102のschemaはpatch登録時に調整。実機はWindows x64優先、バグ発見後修正。製品main/正式releaseは別承認。