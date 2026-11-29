# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 警戒値
R07-B 33.3% overlapは過去区間の報告値。分母=固定区間で直接変更した既存upstream pathのunique count（rename正規化）、分子=同じchurn window/hotspot集合との交差。test含む総数とtestのみ、新規/生成fileを別計上。分母0はN/A、小patchの比率不安定性を明示。新規crateで分母を膨らませない。changed symbol/API dependency、解消工数、CI時間、security lag、withdraw closureを追跡。25%/48hは実運用警戒値/目標であり保証・自動免除ではない。
