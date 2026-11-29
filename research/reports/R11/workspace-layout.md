# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## Workspace規則
上流 apps/desktop, crates/*, tools/* および独立workspaceを保持。root Cargo.tomlはext/*を自動含まない。必要なcrateのみIntegratorが明示memberに追加しCargo.lockを再生成、target/package/featureを検証。ext/serein-ext-adapters, ext/serein-mods, ext/serein-force-sync, ext/serein-worker-supervisor, ext/serein-updater-verify, ext/serein-batch-dl は候補パスであり全部必須ではない。flags crateは共有policyの実証があるまで作らない。adapterをcrates/に重複作成しない。U/S/Xは [baseline-profiles.md](baseline-profiles.md)。
