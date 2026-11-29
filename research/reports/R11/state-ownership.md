# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 所有と世代
UI threadのState/reducerがcoreの正本。Worker/Mod/translation/downloadはaccount_id、session generation、permission revisionを持つ有限queue。switch/logout/revokeでcancel・遅延結果拒否・journalによるdurable cleanup。PR-106/107のcredential/cache保護はSに含める。Force Syncの独立controllerはcheckpoint/進捗のみ所有し、本家stateを書き換えない。runtime off・patch withdrawal後も必須cleanupは有効。別DB schemaは移行とrollback条件を記録し、他accountへの漏洩禁止。
