# 軽量化・性能評価

YapFast の低メモリ設計を参考にするが、異なる機能・描画方式・環境での公開値を直接比較しない。YapFast の正確なライセンス、依存・コード利用条件は調査対象。直接コピーと独立実装の違いを記録する。

## 仮説
1. UI とメディア GPU の初期化を分離し、GPU を必要時のみ初期化。egui を維持した CPU backend の試作は上流追従性・文字描画・DPI・IME・アクセシビリティと比較する。
2. 映像/AI/音声 worker のオンデマンド起動・停止によりメモリを返却。IPC 遅延・コピー・バッファ上限、親終了時の orphan 防止、クラッシュ復旧、機密情報の最小権限を確認。
3. ディスク履歴と RAM working set を分離。表示窓、LRU、byte budget、共有参照、遅延画像/GIF decode、GPU texture 解放、バックプレッシャーを評価。
4. snapshot clone、重複 string/ID、allocator、font atlas、network buffer を profiler で特定してから最適化する。Arc 導入だけでは改善としない。
5. トレイ・非表示時の repaint を抑制し、通知・音声は維持。AI モデルは任意機能で遅延ロード。

## 計測プロトコル
同一 PC/OS/driver、同じ release build と feature flags、同じ viewport・DPI・データ fixture、同一 workload。cold/warm、起動前後の条件を記録し最低5回、中央値とばらつき。合成 replay を既定とし、実アカウント試験には承認が必要。
Windows: private working set / private bytes を分け、全子プロセスを計測。Linux: PSS / private memory、macOS: physical footprint。GPU dedicated/shared memory を別記。working set と commit の混同や共有メモリの二重計上を避ける。
CPU時間、FPS、p95 frame/input latency、起動時間、音声ドロップ/遅延、peak RAM、steady RAM、終了後の回復を同時記録。24h soak は別枠。

| シナリオ | 測定条件 |
|---|---|
| 起動/アイドル | 5分安定後・cold/warm |
| 通常チャット | 固定1000件 fixture とスクロール |
| 画像 | 100枚、GIF と静止画を分離 |
| トレイ | 5分・通知あり/なし |
| VC | 4人相当の synthetic workload |
| 配信/視聴 | 1080p60、単一/複数、codec 固定 |
| 終了 | worker 停止60秒後・残存プロセス |
| 長時間 | 24h soak、増加傾向 |

暫定 aspirational target: idle 30–50 MB (lite), 通常 100 MB 以下, 1080p60 時 200 MB 以下。未測定・未保証。計測指標と機能条件を確定してから予算化。
CI は固定 fixture と記録可能な baseline で比較する。10% 超の増加は初期警戒値、ノイズ範囲・絶対増加・再測定を考慮し、人間が例外を承認。GPU/実機試験は専用 runner が必要な場合がある。

