# License & Distribution Compliance Strategy (R11 — ADR-005)

R06・R16の監査結果に基づき、**案 A+C（本体 `MIT OR Apache-2.0` 維持 ＋ 互換ライセンスの局所差分 ＋ GPL/AGPL由来機能のクリーンルーム独立実装）** を推奨案とする。最終ライセンスは人間の承認済みADRまで確定しない。

## 1. ライセンス方式の比較
| 方式 | 概要 | 上流PR還元 | 配布・法務コスト | 判定 |
|---|---|---|---|---|
| **案 A+C (推奨)** | 本体 `MIT OR Apache-2.0` 維持。互換コードのみ取込、GPL/AGPL機能は仕様ベースの独立実装 | **最適**（Serein本家へ全汎用修正を直接還元可能） | 低〜中（GPL結合・対応ソース提供義務を回避） | **推奨案 (`ADR-005`)** |
| **案 B (GPLv3切替)** | 製品全体をGPL-3.0-or-laterへ変更し、YapFast/Vencord/GPL FFmpegを直接移植 | **悪化**（GPL由来変更は本家MIT/Apacheへ還元不可） | 高（全配布物の対応ソース提供・AGPL混入回避・FFmpeg特許確認） | **代替案（GPL直接移植が不可欠な場合のみ別ADR）** |
| **境界頼みの混在** | 別プロセス化やWASM化だけでGPL義務が消えると仮定して同梱 | 不安定 | **法的リスク極大**（R06/R16で明示否定） | **非採用** |

## 2. コンポーネント・素材別の法的扱い（R06/R16閉包）
- **YapFast / Vencord / Equicord / larperCord / gravecord (GPL-3.0-or-later / AGPL-3.0-only)**: ソースコード・説明文 (`dsrp catalog.rs`)・素材の直接コピーを厳禁。特にYapFast `vendor/matrix-rtc-livekit` の `AGPL-3.0-only OR commercial` は初期構成から完全排除 (B22)。
- **Serein付属 `extensions/plugins/external-search-tools` / `text-commands`**: `GPL-3.0-or-later` 宣言のため、`cargo-deny` が拒否した (Run `46169210928`)。初期配布物へGPLプラグインを同梱しない（default offでも同梱＝配布とみなす）。
- **FFmpeg / コーデック (`F06`)**: NuSerein GPL FFmpeg (B14) は不採用。上流NVENC PR #1190を優先し、FFmpegが必要な場合のみLGPL構成 (B15)＋特許・OS SDK許諾 (B21) を法務確認する。
- **AIモデル・学習済み重み (`F08/F10`)**: LavaSRv2・DeepFilterNetの重みファイルとランタイム (ONNX Runtime) は原典ライセンスとSHA-256 manifest (B17) を確認するまで同梱禁止。
- **通知音・アイコン・フォント (`F21.3/F20`)**: 再配布根拠のないDiscord公式通知音 (B18) は**P0リリースブロッカー**としてCC0/MIT素材へ完全置換。OFLフォント・Twemoji (B19) はRFN・著作権表示・改変履歴を厳守し、OSシステムフォントの無断再配布を禁止。
- **配布物必須要件 (Phase 11)**: 全ターゲットビルドから自動生成した **SBOM (SPDX/CycloneDX)**、実リンク依存を網羅した **`THIRD_PARTY_NOTICES.md`**、ビルド **SLSA Provenance**、およびOSコード署名/minisign署名。
