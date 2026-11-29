# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 実行順序
PR-101: 隔離canaryと上流pin、脆弱性の記録。修正PR成功の先取りをしない。
PR-102: PR-101 receipt後、patch schemaとreplayを作る。
PR-103: PR-101後に調査・修正案・試験を準備可能。統合とpatch-stack登録はPR-102 schema freeze後。
PR-104/105: PR-101後に並行準備し、PR-105のpatch登録はPR-102 schema完成後。CI・patchの統合はleaseで直列化。
M-01は全5 PRのprivate integration receiptを確認する。製品昇格はM-03。Phase 1のPRでSEC-CRYPTOなどの実証が揃わなければM-01を保留するが、PR-101の開始は阻害しない。
5本の実装promptは [phase1-prompts](phase1-prompts/) に置く。Phase 1着手はR12再監査と人間によるscope/ADR/対象リポジトリ/製品名承認後。現時点ではNOT_READY。
