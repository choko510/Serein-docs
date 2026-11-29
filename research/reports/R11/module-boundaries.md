# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 最小境界
client-core::StateをUIスレッドが所有。adapterからprivate state/LocalStore内部DBへ直アクセス禁止。APIは選択済機能の実際のcommand/result/permission契約から導出し、必要以上の公開をしない。desktop composition rootから注入し、低レイヤが高レイヤを参照して循環しない。WASM/Nativeの権限区別、account/generation-bound callback、cancel→drain→drop、エラー時fail closed。診断はcoreへ逆依存せずtyped sinkでredact。各PRで cargo metadata, target tests, symbol-level churnを記録。
