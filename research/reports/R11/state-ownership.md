# State Ownership & Lifecycle Model (R11)

## 1. 単一所有権モデルの維持
Serein本家の「UIスレッドが `client-core::State` を単一所有し、generation付き `Envelope` で非同期workerからの結果を `State::apply` で適用する」モデルを完全に維持する。

| 状態ドメイン | 正本所有者 | 永続化先 | 世代・アカウント分離 | 終了・ログアウト時ライフサイクル |
|---|---|---|---|---|
| **Discordコア状態** (guilds, channels, messages, voice) | `client-core::State` (UIスレッド) | 上流 `local-store` (SQLite v29) | `session_generation` 不一致イベントを拒否 | 上流ログアウト処理＋`F04.2` durable cleanup |
| **RAMタイムラインキャッシュ** | `crates/session-cache` | なし (RAMのみ) | チャンネル・権限変更時に無効化 | ログアウト時即時drop |
| **独自Mod設定・PinDMs等** | `ext/serein-mods` | 独立SQLite (`extensions_state.db`) | `account_id` 必須キー。他アカウント非可視 | アカウント切替で再ロード、削除でパージ |
| **Force Sync進捗・checkpoint** | `ext/serein-force-sync` | 独立SQLite (`force_sync.db`) | `account_id` + `channel_id` + 権限チェック | 権限失効・ログアウトでジョブ即時キャンセル＆破棄 |
| **画像・テクスチャキャッシュ** | `apps/desktop/src/avatars.rs` / `crates/ui` | 既存ディスクキャッシュ | token-free CDN URL + account分離 | 非表示時LRU解放 (`F19`)、ログアウト時パージ |
| **音声・映像セッション** | `crates/discord-voice` | なし | `call_generation` 束縛 | 切断・デバイス喪失時にデコーダ/キャプチャ即時停止 |
| **外部Workerプロセス** (任意) | `ext/serein-worker-supervisor` | なし | 親PID・process group / Windows Job Object | `cancel -> close pipe -> grace -> kill group -> wait` (orphan=0) |
| **資格情報・暗号鍵** | OS Keyring (`crates/platform/src/login_keyring.rs`) | OSセキュアストア（不可時はメモリ `session-only`） | `account_id` + 削除journal | ログアウト時メモリzeroize＋OS store削除確認 |
