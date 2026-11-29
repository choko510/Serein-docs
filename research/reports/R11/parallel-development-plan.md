# Multi-AI Parallel Development Plan (R11)

複数AIが並列実装しても `Cargo.toml` / `Cargo.lock` / `crates/ui/src/lib.rs` / `apps/desktop/src/main.rs` / `local-store` で衝突・手戻りを起こさないための分担計画。

## 1. 共有基盤の直列化ルール（絶対遵守）
1. **Wave 0 (`PR-101`) 完了前に下流PRを着手しない**（固定ベースラインと隔離CIが全PRの共通前提）。
2. **`Cargo.lock` 編集権の排他**: `PR-103` (`crypto-bigint >=0.7.6`) がマージされるまで、他の並列AIは `Cargo.lock` を変更しない。
3. **共通境界 (`PR-401`) 完了前に機能実装へ進まない**: `ext/serein-flags` と `ext/serein-ext-adapters` のtrait定義をPhase 4で確定してから、Phase 5〜9を並列展開する。
4. **Hotspot Integrator の設置**: `crates/ui/src/lib.rs`（90日414回）と `apps/desktop/src/main.rs`（337回）への登録行追加は、各機能AIが独立crateを完成させた後、統合担当が直列で接続する。

## 2. 並列作業グループ（AI割当単位）

| Wave | 並列実行可能なPR群 | AIロール分担 | 変更領域の非重複保証 |
|---|---|---|---|
| **Wave 1 (Phase 1基盤)** | `PR-101` (単独先行) | AI-Infra | ベースライン・隔離CI確立 |
| **Wave 2 (Phase 1–3並列)** | `PR-102` (同期), `PR-103` (暗号/監査), `PR-104` (性能), `PR-105` (日本語FTL/素材) | AI-Sync / AI-Sec / AI-Perf / AI-i18n (**4並列**) | `sync/` vs `Cargo.lock/vendor` vs `tools/perf-harness/` vs `locales/ja` & `assets/sounds` で完全分離 |
| **Wave 3 (Phase 2/4基盤)** | `PR-201` (意味競合CI), `PR-401` (拡張境界・R18ハーネス) | AI-Sync / AI-Arch (**2並列**) | `sync/` vs `ext/` & `tools/mod-verify/` で分離 |
| **Wave 4 (Phase 4–6並列)** | `PR-402` (診断redaction), `PR-501` (画像軽量化), `PR-502` (repaint最適化), `PR-601` (Gateway/Core修正), `PR-602` (Cache/Force Sync) | AI-Sec / AI-Perf1 / AI-Perf2 / AI-Core / AI-Storage (**最大5並列**) | `diagnostics/` vs `ui/avatars,resample` vs `main/memory` vs `gateway/client-core` vs `local-store/ext/force-sync` |
| **Wave 5 (Phase 7–9並列)** | `PR-701` (音声/Soundboard), `PR-801` (優先Mods), `PR-802` (翻訳/一括DL), `PR-901` (IME/検索/DLL保護) | AI-Audio / AI-Mods / AI-Worker / AI-i18n (**4並列**) | `discord-voice/` vs `ext/serein-mods/` vs `ext/worker,batch-dl/` vs `ui/search` & `platform/dll`（※`ui/lib.rs` hookは統合担当が直列適用） |
| **Wave 6 (Phase 7後半 & 11)** | `PR-702` (PiP/NVENC), `PR-1101` (署名Updater/SBOM) | AI-Video / AI-Release (**2並列**) | `desktop/pip` & `video_capabilities` vs `ext/updater-verify` & `release.yml` |
