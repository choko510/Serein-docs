# Phase 1 並列開発 — 7担当のフルプロンプト

承認済み製品repo： https://github.com/choko510/Serein  
[開始承認](../phase1-approval.md) / [現行設計](../00-current-plan.md)

各Markdownは共通命令を**全文内蔵**し、単独で別AIへそのまま渡せる。別の共通文を付け足す必要はない。計画ID PR-101などはGitHub実際のPR番号ではない。

| 担当 | フルプロンプト | 開始条件 |
|---|---|---|
| AI 01 | [PR-101 — Upstream pin / isolated bootstrap](AI-01-PR-101-isolated-bootstrap.md) | 今すぐ準備開始 |
| AI 02 | [PR-102 — Upstream replay / patch DAG](AI-02-PR-102-upstream-sync.md) | PR-101の有効な隔離receipt後 |
| AI 03 | [PR-103 — Crypto / strict audit](AI-03-PR-103-crypto-security.md) | PR-101の有効な隔離receipt後 |
| AI 04 | [PR-104 — Performance harness](AI-04-PR-104-performance.md) | PR-101の有効な隔離receipt後 |
| AI 05 | [PR-105 — Japanese Fluent / asset rights](AI-05-PR-105-japanese-assets.md) | PR-101の有効な隔離receipt後 |
| AI 06 | [INTEGRATOR — Serial integration / shared resources](AI-06-integrator.md) | 今すぐ準備開始 |
| AI 07 | [INDEPENDENT-REVIEW — Independent review / M-01](AI-07-independent-review.md) | 今すぐ準備開始 |

## 実行順序

1. AI 01（PR-101）、AI 06（単一Integrator）、AI 07（独立Reviewer）を同時に開始。AI 06のみ共有CIと非昇格統合refを管理。AI 07はPR-101から順次独立確認。
2. PR-101の有効なEV-ISOLATIONと作業状態遷移後、AI 02/03/04/05が独立topicで実装。待機中は資料確認・担当宣言のみ。
3. AI 02 schema freeze後、AI 03/05のpatch登録・統合を許可。AI 04はPR-101後に独立統合可能。
4. AI 06が直列で非昇格candidateへ統合、AI 07が固定SHAで独立検証。M-01判定まで。製品mainへのmerge・公開バイナリ配布は別段階。

一回の指示で実行可能な全工程を遂行する命令を各ファイルに含める。依存・権限・隔離が不足している場合は実行可能な部分まで完了し、証拠付きBLOCKEDを報告。未実行をPASSにしない。
