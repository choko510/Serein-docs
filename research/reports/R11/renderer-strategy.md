# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## egui/wgpuを維持
方式Aの低侵襲最適化を優先するが削減保証はしない。GPU遅延初期化/CPU renderer (F17.1) はEXPERIMENT_ONLY、実機のメモリ原因とCPU/p95/p99/電力/画質/IME/a11y/audio/配信共存を比較後に別ADR。iced/GPUI全面移行は非採用。非表示repaint停止が通知・audioを止めないことを試験。
