# Renderer Strategy (R11 — ADR-006)

## 1. 4方式の比較評価
| 方式 | 概要 | 上流追従性 | RAM/VRAM期待 | CPU/遅延/IME/a11yリスク | 判定 |
|---|---|---|---|---|---|
| **方式A: 既存egui/wgpu維持＋最適化** | Sereinの `egui 0.37.0` + 31 vendor patchesを維持し、非表示repaint抑制・texture解放・画像予算を最適化 | **最高** (既存パッチ全維持) | 中〜高（未実測だが低侵襲） | **最小**（既存AccessKit/IME/絵文字維持） | **初期採用 (`F17`)** |
| **方式B: egui維持＋software backend実験** | `egui` を保ちつつCPUラスタライザPoCを別ブランチで実測 | 中（vendor/eframe境界に干渉） | 高（GPUドライバ常駐削減期待） | **高**（CPU負荷増・高DPI入力遅延・メディアGPU共存・IME/画質劣化懸念） | **実測PoCのみ (`F17.1`)** |
| **方式C: GPU初期化・リソース最小化** | 起動/トレイ時はGPU未初期化、表示時のみ確保・非表示時解放 | 中（eframeライフサイクル変更） | 高（トレイ時大幅削減期待） | 中（ウィンドウ復帰遅延・NVIDIAドライバ再初期化安定性要検証） | **実測PoCのみ (`F17.1`)** |
| **方式D: iced / GPUI 全面移行** | YapFast (`iced`) や BunsDev (`GPUI`) へUI層を全面置換 | **0% (破綻)** | 未実証 | 極大（31 eguiパッチ喪失・IME再実装・GPL抵触） | **非採用 (`F17.2`)** |

## 2. 方針
- Phase 1〜5では**方式Aのみ**を製品本流とする。
- `egui` vendorパッチのうち上流マージ済み候補（`#8849` patch0001、`#8804` patch0002 等、R19確認済み）は、Serein本家のegui更新に追従して自然削除されるのを待つ（独自にvendor eguiをforkしない）。
- 方式B/Cは、方式AのWindows実機測定結果が暫定目標を大きく下回った場合のみ、独立PoCとしてCPU・p95入力遅延・消費電力・日本語IME・AccessKit・1080p60配信との共存を同時実測し、別ADRで再審議する。
