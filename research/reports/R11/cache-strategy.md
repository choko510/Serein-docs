# Cache & Storage Strategy (R11 — ADR-007)

## 1. 上流ストアの再利用原則
Serein本家の `crates/session-cache` (RAM) および `crates/local-store` (SQLite schema v29) をそのまま再利用し、NuSereinのschema v32への破壊的書き換えを行わない。

## 2. RAMとディスクの分離・予算設計
- **RAM working set (`session-cache`)**: 上流既定（500件/4 MiB推定）を維持（R07-Bの教訓により、定数書き換えによるhotspot 33.3%超過を避ける）。
- **画像デコードキャッシュ**: 可視領域外画像の積極解放 (`P01/P18`)、表示サイズ別整数縮小 (`myamusashi`)、単一画像oversize上限、token-free CDNキャッシュキー (`Rustcord` 概念参照)。
- **ディスクキャッシュと新規永続データ**:
  - 履歴本体は上流 `local-store` (v29) を維持し、上流 `#1167` (`wipes_history`: Resync/Resumed時は保持、権限剥奪・Forbidden時は破棄) を保全する。
  - **Force Sync (`F04.1`)**: 進捗checkpointは独立DB (`force_sync.db`) に分離し、上流schema migrationと衝突させない。
  - **Mod設定 (`F16.2`)**: 独立DB (`extensions_state.db`) に分離。
  - **Durable Cache Cleanup (`F04.2`)**: NuSereinの `cache_cleanup.rs` (128行単位・永続削除intent・アカウント分離) を採用し、ログアウトやクラッシュ再開時のデータ残留を防ぐ。

## 3. セキュリティ・整合性要件（R16 B13 / T11 準拠）
- **Account Isolation**: すべてのキャッシュキー・ディスクディレクトリ・SQLite行に `account_id` を強制。暗号化キャッシュを導入する場合は `account_id + session_epoch + schema_version + record_type` をAEAD AADに含め、鍵はOSセキュアストアで管理する。
- **Stale Response拒否**: `session_generation` 不一致の非同期レスポンスを破棄。
- **権限変更時無効化**: チャンネル閲覧権限剥奪・サーバー脱退・ログアウト時に即座にRAM解放＋ディスク削除intent発行。
- **Schema Migration & Rollback**: 独自DBはバージョン番号管理＋migration前バックアップによる原子的ロールバックを実装。
