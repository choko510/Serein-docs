# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## SDK first
既存Wasmi limits/import denialを保全。native純Rustは同一process全権限で信頼済codeのみ、任意DLL/FFIロード禁止。PR-401は最小host boundaryとtest harness、PR-801 selected ClearURLs/PinDMs/QuickReply/ImageZoom、PR-802 translation、PR-803 download。個別permission/account/restart/persistence/actual on/off/GUI/negative mutation/供給元を証明。R18 28 mutationや限定証拠を全937候補に一般化しない。権限・有料機能・警告回避は禁止。
