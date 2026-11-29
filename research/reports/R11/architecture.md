# Target Architecture Proposal (R11)

基準上流: `ViceVerse-cz/Serein` main `6d1fa13f776545492a0250ca3973c54890d8a286` (Rust 1.99.1, edition 2024, MIT OR Apache-2.0)

## 1. アーキテクチャ設計原則
1. **Upstream-first・最小接触面**: Serein本家18 workspaceメンバーの責務・ディレクトリ・所有権モデルをそのまま維持し、独自機能は「既存WASM SDK (A) → 独立crate＋薄いadapter (B) → 局所上流変更＋上流PR還元 (C)」の順で配置する。
2. **全面置換の禁止**: `egui/wgpu`、31件のegui vendorパッチ、単一UIスレッド所有の `client-core::State`、SQLite `local-store` schema v29、DAVE暗号境界を丸ごと置き換えない。
3. **個別停止・撤回可能性**: すべての独自機能はコンパイル時 (`Cargo feature`) または実行時 (`Settings`) で個別無効化でき、上流セキュリティ修正の取り込みを妨げる場合は即座にpatch stackから取り外せる構造にする。
4. **Fail-Closed安全性**: セキュリティ・認証・暗号・通信保護機能は障害時に保護なし(fail-open)へフォールバックしない。

## 2. コンポーネント責務・依存方向・拡張境界

| レイヤー / 領域 | 実体（既存 / 新規） | 状態所有者 | 依存方向 | 変更方針 |
|---|---|---|---|---|
| **Upstream Core** | `crates/model`, `client-core`, `discord-protocol`, `discord-api`, `discord-gateway` | `Desktop` (UIスレッド単一所有の `client-core::State`, generation-tagged reducer) | `model` ← `protocol` ← `client-core` ← `api/gateway` | **そのまま維持**（汎用バグ修正・crypto更新は上流PR優先） |
| **Desktop Shell** | `apps/desktop` (`serein` binary), `crates/ui` | `apps/desktop/src/main.rs` (composition root), `MessagingUi::show(&mut State)` | 全crateを統合 | **最小限の登録hookのみ追加**（`ui/lib.rs` 414回/90日、`main.rs` 337回/90日の最頻hotspotへの直書き禁止） |
| **Existing WASM SDK** | `extensions/sdk` (API v1), `crates/extensions` (Wasmi 2.0.0, import禁止, 10M fuel) | `crates/extensions` host | `extensions` → `model`（SDKは独立workspace） | **第一拡張境界として維持**（テーマ、宣言UI、テキスト変換、明示翻訳メニュー） |
| **Compatibility Adapters** | `crates/serein-ext-adapters` (新規独立crate) | adapter内に閉じた状態のみ | `serein-ext-adapters` → `model`, `client-core` public型 | **独自crateに分離**（型変換・hook集約・feature-off時no-op） |
| **Native Mods** | `crates/serein-mods` (新規独立crate、監査済み純粋Rustのみ) | 別SQLite (`extensions_state.db`) + 独立preference struct | `serein-mods` → `serein-ext-adapters` | **任意DLL/FFI禁止**。ClearURLs/PinDMs/QuickReply/ImageZoom等をR18ハーネス付きで実装 |
| **Audio Processing** | `crates/discord-voice`, `crates/deepfilternet` | `discord-voice` RT音声スレッド | `discord-voice` → `model`, `platform`, `deepfilternet` | **上流DSP維持**。マイク再接続・通知出力先選択を狭域patch、LavaSRv2は保留 |
| **Media / Video** | `crates/discord-voice`, `crates/platform/src/video` | `discord-voice` / `platform` | `discord-voice` → `platform` | **上流PR #1190 (NVENC) 優先待機**。GPL FFmpeg全面置換は保留 |
| **Cache / Storage** | `crates/session-cache` (RAM), `crates/local-store` (SQLite v29) | `client-core` (RAM), cache worker (SQLite) | `session-cache` → `model`; `local-store` → `model`, `diagnostics` | **上流schema v29を維持**。Force Sync checkpoint等は別DB分離。`cache_cleanup` (F04.2) を局所採用 |
| **Diagnostics** | `crates/diagnostics` | 構造化bounded ring buffer | 独立leaf crate | **上流crate内へ中央typed redaction (F13) を拡張** |
| **Network Transport** | `crates/discord-api`, `discord-gateway`, `discord-voice` | `apps/desktop/src/connection.rs` | `connection` → `api/gateway` | **当面変更しない**（PROTECT F11はB04解消まで保留） |
| **Localization** | `crates/ui/locales/ja/main.ftl`, `crates/ui/src/fonts.rs` | `crates/ui` (Fluent + system-first CJK) | `ui` → `fluent` | **上流Fluent維持**。不足252キー補完を上流PR還元、IME誤送信防止とopt-in検索正規化を局所実装 |
| **Perf Instrumentation** | `tools/replay-bench` + `tools/perf-harness` (新規独立) | 外部計測プロセス（本体は最小カウンタのみ） | 外部harness → 製品バイナリ | **外部独立ツールとして分離**（R08 schema v1.1 + R17 F1中立fixture） |
| **Settings / Feature Flags** | `crates/serein-flags` (新規独立crate) + Cargo features | 独立設定ファイル / `AppPreferences` 拡張 | leaf crate | コンパイル時 (`--no-default-features`) + 実行時トグルの二層制御 |
| **Update / Rollback** | `apps/desktop/src/updater.rs` + `crates/serein-updater-verify` | updater worker | `updater` → `serein-updater-verify` | **minisign署名検証・security rollback floorを独立crate化** |

## 3. 領域分類サマリー
- **上流コードをそのまま使用**: `model`, `discord-protocol`, `discord-api`, `discord-gateway`, `deepfilternet`, `extensions/sdk`, `vendor/egui` (31 patches), `local-store` schema v29
- **既存SDKで実装**: テーマ、宣言UI拡張、テキスト変換、翻訳起動メニュー (`F02`, `F16.3`)
- **独自crateに分離**: `serein-ext-adapters`, `serein-mods`, `serein-flags`, `serein-worker-supervisor`, `serein-force-sync`, `serein-updater-verify`, `tools/perf-harness`, `tools/mod-verify`
- **上流に最小hookを追加**: `crates/ui` (composer IME guard / QuickReply / PinDMs / Busy), `apps/desktop` (composition root登録・DLL保護・PiP viewport), `crates/discord-voice` (マイク復旧・Soundboard再生)
- **上流へのPRを優先**: `F21.1` (`crypto-bigint >=0.7.6`), `F20` (日本語252キー補完), `F01.1` (Gateway回帰試験), `F01.2` (過大入力原子性), `F13.1` (Windows DLL保護)
- **当面変更しない**: `PROTECT` (`F11`), GPL FFmpeg全面置換 (`F06`), 4同時視聴 (`F12`), `egui` software backend (`F17.1`), `iced`/`GPUI` (`F17.2` 非採用)
