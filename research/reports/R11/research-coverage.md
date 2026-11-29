# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 台帳対応
[source-coverage.csv](source-coverage.csv) と [source-coverage-summary.json](source-coverage-summary.json) は13 source inventory、5,527 recordsを保存。R02/R03/R04の1,196 commitとR15 commit-to-featureの集合差0、R04/R18 Modの937 source ID集合差0。R15の34 group/76 comparisons、R05 22、R14 647 heads、R16 24 gates、R09 38、R19 420を保存。重複する台帳のrowを合算しており5,527独立機能ではない。MAPPED 703、REJECTED 26、UNVERIFIED 4,798（初回生成時）。未確認を採用済と扱わない。原source SHA/blob/row/IDを保持し、選択候補は追加semantic/security/license evidenceを必須とする。
