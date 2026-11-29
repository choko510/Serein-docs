# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## Upstream first
read-only upstream追跡、immutable pin/patch refs、semantic conflict、upstream同等採用時は独自patch撤回の依存閉包、実履歴replay。merge commitの祖先関係とexact tree/commitを検証。main保護、no force push、forward rollback、必須security撤回不可。詳しくは[upstream-sync-contract.md](upstream-sync-contract.md) と[patch-budget.md](patch-budget.md)。
