# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 測定優先
R08の17シナリオ×5 client=85比較セル。新製品の17シナリオ×10ペア×2構成なら環境ごと340実行（適用範囲明示）。R17のreducer/synthetic結果は実機製品のRAM値ではない。U/S/Xのupstream SHA、candidate SHA、同一fixture/hardware/toolchain、Windows PWS/Private Bytes、Linux PSS、macOS footprint、GPU dedicated/shared、全子processを記録し共有memory二重計上を避ける。CPU/p95/p99/scroll/IME/GPU/quality/cache miss/network/audio dropout/powerも記録。30–50/100/200MBは探索目標のみ。PR-104 harness、PR-501/502 optional最適化。Arc、trim、repaint stop、decode/evictionは退行試験を伴う。workerは総コスト測定後のみ。CPU rendererはボトルネックが実測された時の別PoC。
