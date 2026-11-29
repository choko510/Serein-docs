# Audio & Video Integration Architecture (R11 — ADR-009 / ADR-010)

## 1. 共通メディアライフサイクル
Serein本家の `crates/discord-voice`（RTP/DAVE暗号/DeepFilterNet/RNNoise/WebRTC）を唯一の基盤とし、以下の状態機械を単一契約として管理する：
`Idle -> DeviceProbe -> Connecting (DAVE handshake) -> Active (Single DSP + Optional Video) -> Reconnecting (generation-gated) -> Teardown (Stop Capture/Encode/Decode -> Release VRAM/Buffers -> Idle)`

## 2. 音声処理設計 (`ADR-009`)
- **単一DSP排他原則**: WebRTC NS / RNNoise / DeepFilterNet / (将来LavaSRv2) を**同時に複数常駐させない**。未選択エンジンのモデル・バッファはメモリから解放する。
- **処理段順序**: `Mic Capture (48kHz) -> AEC -> Single Active NS (DeepFilterNet/RNNoise/WebRTC) -> Gain/VAD -> Opus Encode -> DAVE E2EE -> RTP`。上流のDAVE暗号境界の前後関係を絶対に変更しない。
- **デバイス復旧 (`F10.1`)**: `SergioJuniorCE/Serein` の `revision-gated reopen` と `Nivra` 局所復旧残差を参考に、マイク抜去・OSデバイス切替時の自動再オープン＋retry上限＋キャンセルを実装。
- **通知出力先選択 (`Soiree` 由来)**: 通話用出力デバイスへの通知ルーティングを狭域実装。ただしデバイス喪失時にヘッドセットから外部スピーカーへ無断出力されるプライバシーリスク（R14指摘）を防ぐため、フォールバック挙動を設定で明示選択させる。
- **Soundboard (`F09`)**: `NuSerein` の権限/call再検査 (`SPEAK`/`USE_SOUNDBOARD`) と `Nivra` の有界キャッシュ (16 guild / 1 MiB)＋stage拒否を統合。異常volume値は安全側である **`Nivra` 方式の拒否 (reject)** を採用する。
- **LavaSRv2 (`F08`)**: モデル重み・ONNX Runtimeのライセンス閉包 (B17) が完了し、DeepFilterNetとの同一音声fixture比較で優位性が実証されるまで保留。

## 3. 映像・FFmpeg設計 (`ADR-010`)
- **FFmpeg全面置換 (`F06`) の見送り**: NuSereinのFFmpeg 7.1.5は `GPL-2.0-or-later` 動的結合であり、MIT/Apache本体と法的衝突 (B14) し、voice 34パスの高競合を生む。初期設計では採用しない。
- **HWエンコード (`F06.1`)**: Serein本家で活発に開発中の **PR #1190 (`koloved/Serein` NVENC `5bec49ac`)** の上流取り込みを最優先待機する。AMF/QSV/VideoToolboxは上流の `VideoEncoder` 境界が固まった後に能力交渉 (`video_capabilities`) とフォールバック契約付きで段階導入する。
- **画面共有 (`F07`)**: 上流 `#1093`/`#1168` の権限停止保証を維持し、Windows D3D11 staging再利用 (`P20`) をRTX 4060 Ti実機で計測後に適用。
- **PiP (`F12.1`) vs 複数視聴 (`F12`)**: 4ストリーム同時視聴 (`F12`) は単一 `active.watching` 構造への大規模Type D変更となるため保留し、まず**単一ストリーム向けegui PiPビューポート (`F12.1`)** を低侵襲に再実装する。非表示時のデコード・色変換停止を必須とする。
