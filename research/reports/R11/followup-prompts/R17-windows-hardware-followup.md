# R17 追補: Windows x64 RTX 4060 Ti 8GB 実機ベースライン測定 (Serein単独先行)

- **関連**: R17 (`79ba790e`), BLK-10, F17 / F19 / F23, Phase 5/10
- **目的**: 採用候補に直結する未解決検証のみを最小コストで閉じる（非採用技術・全fork網羅の再調査は禁止）。

## 実施内容
1. Windows x64 + RTX 4060 Ti 8GB 実機（または専用self-hosted runner）でSerein固定SHA (`6d1fa13f`) のR08主要シナリオ（起動/アイドル、通常チャット1000件、画像100枚/20GIF、トレイ5分、1080p60配信）を10+ペア測定する。
2. Private Working Set・Private Bytes・GPU Dedicated/Shared VRAM・全子プロセス合算・p95 latencyをR08 schema v1.1 JSONで記録する。

## 完了条件
実機WindowsベースラインJSON＋ノイズ認定レポート（5クライアント比較よりSerein自身の測定確立を最優先）。
