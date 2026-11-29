# Worker & IPC Architecture (R11 — ADR-008)

## 1. 基本方針：別プロセス化自体を目的にしない
R05・R17の分析により、Sereinは既にin-processのmediaスレッドteardownとLinux allocator tuningを持つ。別プロセス化はメモリ重複・バイナリ再ロード・IPCシリアライズ・ファイルハンドル管理のコストを伴うため、**実測でin-process解放が不十分と証明された重い任意処理のみ**を対象とする。

| 処理種別 | 初期配置 | 別プロセス化条件 | 根拠 |
|---|---|---|---|
| **通常チャット・UI・Gateway・REST** | メインプロセス (Tokio 2 workers + UI thread) | 分離しない | 低オーバーヘッド・上流所有権維持 |
| **通常音声通話・DeepFilterNet/RNNoise** | 既存 `discord-voice` RTスレッド | in-process維持（teardown後残余が実測で大きい場合のみ再評価） | RT遅延要件・DAVE暗号境界 |
| **外部翻訳連携 (`F16.3`)** | **別プロセス / 外部broker** | 初期から分離 | ネットワーク隔離・loopback限定・明示同意境界 |
| **LavaSRv2等AIモデル (`F08`, 保留)** | **別プロセス (opt-in起動)** | B17解決後、起動時のみspawn・停止時kill | 大容量モデル重みの確実なOS返却 |
| **重い映像エンコード/デコード (`F06`, 保留)** | 既存in-process維持 | 1080p60/4K終了後のメモリ非返却が実測された場合のみ | YapFast `stream_worker` のpipe stall欠陥(R05 D01–D25)回避 |

## 2. `ext/serein-worker-supervisor` 契約（R16 B11 / T09 必須要件）
1. **有界IPC**: 明示スキーマバージョン・最大フレーム長上限・キュー上限・タイムアウトを設定。画像/映像共有時は境界検証付きshared memory/mmapを使用。
2. **機密情報境界**: Discordトークン・Cookie・秘密鍵をコマンドライン引数・環境変数・workerプロセス空間へ一切渡さない。ローカルソケット/パイプはOS ACL＋peer PID/UID検証を必須とする。
3. **終了とOrphan防止**: `cancel -> close pipe -> grace timeout -> kill process group (Unix PGID) / Windows Job Object (KILL_ON_JOB_CLOSE) -> wait/join`。親プロセス強制終了（SIGKILL / TerminateProcess）時および100回連続起動・終了試験で残存子プロセス **0件** を必須ゲートとする。
4. **クラッシュ復旧**: worker異常終了時はメインプロセスを道連れにせず、遅延replyを破棄して当該機能のみ安全に停止・再起動可能とする。
