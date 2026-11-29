# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 独立した選択
既存DAVE/DSP維持。PR-701 voice recovery/notification routing/Soundboardは許可された挙動のみ、機種実音声・dropout・device loss・permission。PR-702単一PiPは既存decoder/streamで検証しNVENC依存なし。PR-703 native NVENC/capture残差はCONDITIONAL、上流PR #1190のmerge/HEADを実行時に再取得し機能実在/rights/driver/hardware検証。未採用でもPiPやreleaseを停止しない。4視聴、GPL FFmpeg全面置換、LavaSRv2、shaderは保留。
