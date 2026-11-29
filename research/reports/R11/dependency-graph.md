# Feature Dependency Graph & Conflict Zones (R11)

機械可読の正本は [`dependency-graph.json`](dependency-graph.json)（循環依存 0件を自動検証済み）。

## 1. 基盤・主要機能の依存関係図（Mermaid）

```mermaid
graph TD
    F01[F01 Serein Upstream Core]
    F22[F22 Upstream Sync & Patch Stack] --> F01
    F21_1[F21.1 crypto-bigint >=0.7.6 P0] --> F01
    F21_1 --> F22
    F21_2[F21.2 Strict Audit/SBOM/Updater] --> F01
    F21_2 --> F21_1
    F23[F23 Benchmark & Perf Gate] --> F01
    F23 --> F22

    F02[F02 Existing WASM SDK] --> F01
    F15[F15 R18 Mod Harness] --> F02
    F15 --> F22

    F17[F17 Keep egui/wgpu + Repaint Opt] --> F01
    F17 --> F23
    F19[F19 Visible Evict & Scaled Decode] --> F01
    F19 --> F23
    F18[F18 On-Demand Worker Supervisor] --> F01
    F18 --> F21_2
    F18 --> F23

    F04[F04 Upstream Cache/Resync] --> F01
    F04_2[F04.2 Durable Cache Cleanup] --> F04
    F04_1[F04.1 Force Sync Controller] --> F04

    F10[F10 Upstream Audio DSP] --> F01
    F10_1[F10.1 Mic Recovery & Output Route] --> F10
    F09[F09 Soundboard] --> F10
    F06_1[F06.1 NVENC PR #1190] --> F01
    F06_1 --> F23
    F12_1[F12.1 Single PiP Viewport] --> F06_1

    F20[F20 Japanese FTL +252 Keys] --> F01
    F20_1[F20.1 IME Enter Guard & Unicode Search] --> F20

    F16_1[F16.1 ClearURLs] --> F02
    F16_1 --> F15
    F16_2[F16.2 PinDMs/QuickReply/ImageZoom] --> F15
    F16_2 --> F20
    F16_3[F16.3 Explicit Local Translate] --> F02
    F16_3 --> F18
```

## 2. 排他関係・競合境界（並列AI開発の衝突防止）
| 共有資源 / 競合領域 | 関与Feature | 関係種別 | 統合ルール |
|---|---|---|---|
| `Cargo.toml` / `Cargo.lock` | `F21.1`, `F21.2`, 全新規crate | `shared_state` | Integration Leadが直列管理。`F21.1` (crypto-bigint) 確定前に他PRでlock変更を混ぜない |
| `crates/ui/src/lib.rs` | `F20.1`, `F16.2`, `F03.1` | `shared_upstream_hook` | 90日414回の最頻hotspot。共通composer/UI hookをPhase 4で1回だけ定義し、以後は独立crate側で実装 |
| `apps/desktop/src/main.rs` | `F03.2`, `F13.1`, `F14`, `F17` | `shared_upstream_hook` | 90日337回変更。composition rootへの登録行のみ許可 |
| `crates/local-store` (SQLite v29) | `F04`, `F04.1`, `F04.2`, `F16.2` | `shared_schema` | 上流SQLite schema v29を改変しない。独自永続状態は別SQLiteファイル（`extensions_state.db` / `force_sync.db`）へ分離 |
| `crates/discord-voice` | `F06.1`, `F09`, `F10.1`, `F12.1` | `shared_state` | DAVE暗号層を不変境界とし、音声・映像変更は順次統合 |
| Signal Desk (`F03`) vs Busy (`F03.1`) | `F03` vs `F03.1` | `mutually_exclusive` | `F03` REJECT、`F03.1` 採用 |
| egui (`F17`) vs iced/GPUI (`F17.2`) | `F17` vs `F17.2` | `mutually_exclusive` | `F17.2` REJECT、`F17` 採用 |
| GPL FFmpeg (`F06`) vs NVENC (`F06.1`) | `F06` vs `F06.1` | `mutually_exclusive` | `F06` DEFER、`F06.1` 優先 |
