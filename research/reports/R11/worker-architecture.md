# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## Conditional worker
PR-802は明示translationと必要なworkerをbundle選択。親子総memory/CPUとIPC複製コストを測定。既存in-process lifecycleが十分ならworkerを追加しない。authenticated peer、bounded schema/length、秘密をargv/envに置かない、process group/Job Object、cancel/drain/kill/wait、orphan=0。失敗時は保護なしdirect fallback禁止。account/generation/permission lease。
