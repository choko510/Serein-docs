# Deferred, Conditional & Experiment-Only Features (R11)

以下の機能は、現時点でセキュリティ・ライセンス・実機検証・上流動向のいずれかが未解決であるため **DEFER / CONDITIONAL / EXPERIMENT_ONLY** とする。

| Feature ID | 機能名 | 判定 | 主な保留理由 / ブロッカー | 解除・再評価条件 |
|---|---|---|---|---|
| **F11** | PROTECT / 内蔵WireGuard / 経路制御 (Nivra) | `DEFER` (`SECURITY_BLOCKED`) | B04: 起動時マーカー参照エラーが `false` に潰れ fail-open するP0リスク。IPv4限定、固定 `1.1.1.1` DNS、endpoint DNS例外、全egress経路の非漏洩未証明（R03/R09/R16）。 | tri-state起動 (`Off/On/Unknown`)、route lease+socket retire ACK、T02–T04パケット漏れ否定試験の完全合格とADR-011承認。 |
| **F06** | FFmpeg全面置換・8K配信エンコード (NuSerein) | `DEFER` (`LICENSE_BLOCKED`) | B14: FFmpeg 7.1.5 GPL-2.0-or-later動的結合がMIT/Apache本体と法的衝突。voice 34パスの高競合（R02/R06/R16）。 | 上流NVENC PR #1190 (`F06.1`) を優先。FFmpegが必要な場合のみLGPL構成(B15)の機能差測定またはGPLv3切替ADR＋法務確認。 |
| **F06.1** | HWエンコード能力交渉 (NVENC/AMF/QSV/VT) | `CONDITIONAL` (`HARDWARE_TEST_REQUIRED`) | 上流PR #1190 (`koloved/Serein` `5bec49ac`) が活発に進行中。実GPU・OS SDK許諾(B21)未検証。 | 上流PR #1190のマージ結果確認＋RTX 4060 Ti実機でのAV1/H.265/DAVE互換試験。 |
| **F07.1** | GPUカメラノイズ除去 (NuSerein) | `DEFER` (`LICENSE_BLOCKED`) | GPU shaderがGPL由来（R02/R06）。 | MIT互換shaderによるクリーンルーム再実装とGPU遅延・device loss実測。 |
| **F08** | LavaSRv2 音質改善 (NuSerein) | `DEFER` (`LICENSE_BLOCKED`) | B17: モデル重みとONNX Runtime配布許諾・ハッシュ閉包が未完。上流DeepFilterNetとの比較未測。 | B17ライセンス閉包、opt-in遅延ロード、DeepFilterNetとの同一音声fixture比較実測。 |
| **F12** | 複数配信同時視聴 (最大4ストリーム, Nivra) | `DEFER` (`HARDWARE_TEST_REQUIRED`) | 単一 `active.watching` からの構造変更(Type D)。PiP時に全stream可視扱いになる性能課題（R01/R03/R15）。 | 単一PiP (`F12.1`) 安定後、per-stream demand設計と4同時視聴VRAM/CPU実測、2区間上流replay合格。 |
| **F17.1** | egui software backend / GPU遅延初期化 (`P11/P12/P17`) | `EXPERIMENT_ONLY` (`HARDWARE_TEST_REQUIRED`) | CPU負荷・入力遅延・日本語IME・AccessKit・メディアGPU共存への影響が未実測（R05/R17/R19）。 | Phase 5の低侵襲最適化 (`F17`/`F19`) 実施後に目標未達の場合のみ独立PoCで実機比較。Phase 1ブロッカーにしない。 |
| **F18** | 音声・映像・AIの別プロセスWorker分離 (`P08–P10,P16,P19`) | `CONDITIONAL` (`REQUIRES_EVIDENCE`) | B11: 既存in-process teardown後の残余メモリが未実測。IPC/メモリ重複/orphan防止(T09)が前提。 | Phase 5計測でin-process解放不足が確認された場合のみ、T09合格済みの独立WorkerSupervisorを適用。 |
| **F02.1** | 拡張デコレーションキャッシュ (`HaraldErik`) | `CONDITIONAL` (`REQUIRES_EVIDENCE`) | R06ライセンス確認・描画負荷・account切替クリア未検証。 | ライセンス確認と既存SDK境界での必要性が確認された場合のみ。 |
| **F03.2** | Desktop Island オーバーレイ (`aurora`) | `DEFER` (`REQUIRES_EVIDENCE`) | 追加viewportのRSS/VRAM増と画面共有時の通知情報漏洩対策が未検証。 | Phase 9以降でopt-in＋privacy redaction付きで評価。 |
| **F14.1** | フォーラムギャラリー表示 (Nivra) | `DEFER` (`REQUIRES_EVIDENCE`) | DB変更の切り離しと100枚画像時の既存予算遵守が必要。 | Phase 9以降でUI表示モードのみ分離評価。 |
