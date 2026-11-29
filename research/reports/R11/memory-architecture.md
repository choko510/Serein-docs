# Low-Memory & High-Performance Architecture (R11)

R05 (YapFast P00–P21 & D01–D25)、R08 (測定契約)、R17 (60回reducer実測・140回合成メカニズム試験・preview) を統合した軽量化設計。

## 1. 既存Sereinのメモリ消費内訳と既実装最適化の整理（重複実装禁止）
R05・R17により、Serein本家が**既に保有している最適化**を正確に特定した：
- Linux/glibc allocator tuning (`mallopt` 等)
- `session-cache` のRAM履歴上限（500件/4 MiB推定）と `client-core/src/resident.rs` 予算
- 画像/テクスチャのidle eviction (`crates/ui/src/memory.rs`, `apps/desktop/src/avatars.rs` `FIT_BYTES`/`TEXTURE_BYTES`)
- GPU videoテクスチャのin-place更新およびmediaスレッドteardown
- system-first CJKフォント遅延展開

### コンポーネント別メモリ評価
| 領域 | 現状の課題・特徴 | 採用する軽量化策 | 根拠 |
|---|---|---|---|
| **Core state / メッセージ・メンバー** | 10万event reducerで約432 KB推定 (R17)。UIが `&mut State` 参照 | 不変データ共有 (`Arc`)・不要clone削減（プロファイル根拠必須）。構造書換はしない | R05/R17 |
| **アバター・画像・GIF** | 非表示画像・原寸デコードが最大のRAM/VRAM消費源 | **最優先**: 非表示画像解放 (`P01/P18`) + 表示サイズ別整数縮小デコード (`myamusashi` `downscale_rgba`) + GIF非表示停止 (`P02`) | R14/R17 140回試験 |
| **フォント / Glyph Atlas** | 10-face CFF TTC (R19確認)。文字種増加でatlas肥大 | system-first遅延ロード維持＋atlas上限監視 (`P03`)。CJK/IME品質を損なわない | R19/R05 |
| **GPU Texture / wgpu Driver** | 1920×1080 RGBA8 1枚=8.29 MB、3枚=24.88 MB。ドライバ常駐分が大きい | 既存in-place更新維持＋非表示時texture解放 (`P06`)。GPU遅延初期化はPoC (`F17.1`) | R17/R05 |
| **ネットワークバッファ** | Gateway圧縮/展開に上限とshrink実装済み | 既存shrink計測後、残余のみ調整 (`P07`)。無条件scratch再利用 (`F19.1`) は**非採用**（R17でCPU/PSS悪化実証） | R09/R17 |
| **音声・映像・AIモデル** | 複数DSP常駐・未解放デコーダ・AI重みが肥大要因 | 単一DSP選択・非通話時完全解放・AIモデルopt-in遅延ロード (`F08/F10`) | R02/R03/R05 |
| **Worker / Allocator** | 既存glibc trimあり。別プロセス化はIPC・重複コストあり | まず既存allocator返却 (`P14`) とin-process teardownを実測し、残余時のみworker分離 (`F18`) | R05/R17 |

## 2. メモリ削減の実行優先順序（段階的ゲート）
1. **Stage 0 (Phase 3)**: `P00/P21` 全子プロセス計測基盤（PWS / Private Bytes / PSS / VRAM / CPU / p95 latency）の確立。
2. **Stage 1 (Phase 5前半)**: `P01/P18` 非表示画像解放、`P02` 非表示/トレイ時repaint・アニメーション抑制、`myamusashi` 整数縮小デコード、`P14` allocator返却確認。
3. **Stage 2 (Phase 5後半)**: `P04` resident/queue予算の残余調整、`P06` textureライフサイクル、`P03` glyph atlas上限、`P20` D3D11 staging再利用（RTX 4060 Ti実機）。
4. **Stage 3 (Phase 7/条件付き)**: `P08–P10/P16/P19` 重い任意処理（AI音声・外部翻訳等）のオンデマンドworker分離 (`F18`)。
5. **Stage 4 (任意PoCのみ)**: Stage 1–3で目標未達の場合のみ `P11/P12/P17` (GPU遅延初期化・egui CPU backend PoC `F17.1`) を実機比較。

## 3. 性能予算（暫定目標とR08測定契約）
- **暫定目標 (Exploratory Targets — 未保証)**: Idle 30–50 MB (lite)、通常チャット ≤ 100 MB、1080p60配信 ≤ 200 MB。
- **厳格計測ルール**: 根拠のない削減率を推定確定しない。Windows (Private Working Set / Private Bytes分離)、Linux (PSS)、macOS (Physical Footprint)、GPU Dedicated/Shared VRAM、全子プロセス合算、CPU、p95 frame/input latency、音声ドロップ、画質をR08契約（10+ペア・中立F1 fixture）で同時管理する。
- **主要実機検証環境候補**: Windows x64 + NVIDIA RTX 4060 Ti 8GB（GitHub Actionsでは物理GPU・実音声デバイス・Windows実IME・24h soakを代替不可）。
