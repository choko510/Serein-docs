# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 正本と派生物
[canonical-plan.json](canonical-plan.json) がfeature/PR/phase/milestone/requirement/resource/ADR/blockerを定義する。[dependency-graph.json](dependency-graph.json) はfeature投影、[feature-adoption-matrix.csv](feature-adoption-matrix.csv) は調査メタデータを保持した投影、[pr-plan.csv](pr-plan.csv) は実装投影。F21という未定義aliasは存在しない。旧10 edgeは個別security/license requirementへ移した。hard dependency、requirement、milestone receipt、shared resource、conflict/couplingを別データとして表現。optionalは選択閉包を通じて評価する。conflict/couplingはhard DAGに混ぜない。候補群の同等性は別調査。
validatorはID参照、重複、self-loop、DAG、phase order、投影一致、選択閉包、非waivable gate、receiptの一致/失効を検査する。未定義をskipしない。
