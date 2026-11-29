# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 最小の上流追従境界
固定上流6d1fa13f…のworkspace配置を維持し、新しい機能から必要性を逆算する。egui/wgpu、single-owner client-core::State、SQLite、DAVE境界を置換しない。既存WASM SDKを最初に利用し、不足するnative APIはhost-owned小型command/eventとcomposition rootで注入。private typeの大量公開・汎用trait群は禁止。独立crateが必要ならext/配下に統一し、cargo metadataで明示member/依存方向を検証する。実装前に7crateを一括生成しない。flagsはapp-local、adapterは実機能が必要な時だけ、modsはtrusted code、Force Syncは独立controller、workerは実測/隔離必要時、updaterは専用信頼境界、batch downloadは既存bounded実装優先。
Mandatory: crypto, credentials, account cache cleanup, redaction。Sに含めて撤回不可。optional: Force Sync, voice enhancements, PiP, NVENC, selected Mods, measured optimizations。X-offはS。PR-107はstate isolation/cleanup、PR-602はForce Syncのみ。保留機能は製品default/依存から排除。
