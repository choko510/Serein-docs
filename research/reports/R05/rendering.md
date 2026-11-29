# R05 — Rendering

## 確認した設計

- YapFast iced 0.14 の両 backend をビルドし、起動時設定で一方のみ有効化。[crates/yapfast-iced/Cargo.toml:33-48](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/Cargo.toml#L33-L48)、[crates/yapfast-iced/src/graphics.rs:25-42](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/graphics.rs#L25-L42)、[crates/yapfast-iced-kit/src/renderer.rs:13-24](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/src/renderer.rs#L13-L24)。CPU が標準（[docs/building.md:60-69](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/building.md#L60-L69) DOC）、GPU fail なら再起動で CPU へ。動的にフレーム毎切替する実装ではない。
- [crates/yapfast-iced/src/lib.rs:230-315](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/lib.rs#L230-L315) の run は画素形式選択、font、video hook、executor、daemon を準備。tray に閉じる際 window/renderer/widgets を落とす意図（コメント）。単に最小化する場合の全 OS 動作は未検証。
- [docs/building.md:103-136](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/building.md#L103-L136) は tiny-skia patch の rectangle clip、damage merge、背景再利用、glyph/picture の描画、libyuv video hook、wgpu patch の upload/corner、cosmic-text 未解決文字通知を説明する。vendor 実コード全量は未監査。damage tracking が RAM を必ず減らすとは限らず retained surface が増える場合もある。
- [crates/yapfast-iced-kit/src/fonts.rs:1-17](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/src/fonts.rs#L1-L17)、[crates/yapfast-iced-kit/src/fonts.rs:111-126](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/src/fonts.rs#L111-L126) は独自 font database、必要な system/script font の遅延読込方針。日本語 CJK、絵文字、結合文字、混在 script の glyph/atlas が上限内か別試験。既存 font mapping は RSS と private memory の差になる。
- [crates/yapfast-iced/src/pictures.rs:42-110](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/pictures.rs#L42-L110) pixel format を backend に合わせ、Bytes owner が Arc を保持。theme 処理などでは copy 経路もある。[crates/yapfast-iced/src/app/subscription.rs:183-219](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/app/subscription.rs#L183-L219) shown に依存する subscription が存在。[crates/yapfast-iced/src/animated.rs:105-141](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/animated.rs#L105-L141) 描画された animation のみ残す。全 subscription の inactivity は未確認。

## Serein 側の起点

[Cargo.toml:25-28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L25-L28) と [apps/desktop/src/main.rs:614-648](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L614-L648) は eframe/wgpu と repaint callback。[crates/ui/src/memory.rs:68-121](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/memory.rs#L68-L121) は textures 名別、atlas と CPU 側、重複排除した font bytes を報告する（OS/driver total ではない）。[crates/ui/src/fonts.rs:1-48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/fonts.rs#L1-L48) は bundled fallback/system fallback と custom font 上限 32 MiB。[crates/ui/src/timeline.rs:212-225](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/timeline.rs#L212-L225) は visible_range。ここに計測を追加し、既存機能を壊さない。Nivra は [Cargo.toml:23-26](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.toml#L23-L26) の wgpu_no_default_features を持つが有効 backend/driver の差は cargo tree で確認が必要。NuSerein も [Cargo.toml:23-26](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.toml#L23-L26) の異なる egui revision。数値比較なし。

## 選択肢

| 案 | 侵襲 | 期待/代償 | 判定 |
|---|---|---|---|
| 現行 wgpu、非表示時 animation・upload・repaint 停止 | B/C | CPU/GPU idle 抑制、texture retention は別 | 優先 |
| texture byte budget、font/atlas診断、viewport相当のdecode | C | resident peak 制御、再表示時 stutter | 優先 |
| 起動前 tray/headless・描画遅延 | C | window/GPU context の不必要な常駐回避、通知/再開遅延 | 要PoC |
| media GPU と UI GPU の lifecycle 分離 | C/D | idle codec allocation 回避、device 再作成費 | 条件付き |
| egui を維持する CPU raster backend | D | driver/GPU resource 回避可能、software raster の CPU・電力増、独自 backend 維持 | defer |
| iced全面移行 | D | YapFastと近づくが UI・SDK・IME・accesskit・同期面の再設計 | reject（初期） |

wgpu の software adapter (WARP/llvmpipe 等) は native CPU rasterizer と同義ではない。GPU backend selector で GPU context が消えるとは仮定しない。CPU backend の epaint mesh, clipping, texture delta, font sampling, blend, color space, DPI, IME, accessibility, multi-window, clipboard, drag/drop, video callback の等価性を PoC で確認するまで採用しない。

Framebuffer 仮説: 1920×1080×4 byte = 8,294,400 B (7.91 MiB) / 1面。2/3面なら 15.82/23.73 MiB の画素 payload（stride/driver/cache除外）。2倍DPIで画素数4倍。CPU backend の memory floor はゼロでない。swapchain depth、MSAA、atlas、staging、GPU shared/dedicated を計測し、別々に報告。

## Gate

既存 memory report に low-cardinality category (font, atlas, still, anim, video, staging) を追加する案。resize 100回、DPI 100/150/200%、日本語IME、スクロール、GIF 100件、minimize/tray 5分、復帰、通知/VC維持、GPU失敗・device loss を fixture 化。frame p95、入力p95、CPU時間、電力（可能なら）、private/commit/GPU の A/B 比較。feature-off は現行 eframe 経路に戻す。上流へ汎用診断/改善を提案し採用後 patch 削除。試験・同期 replay: not run。

## 第二次精査: vendor実コード

D01–D05, D15, D19–D20, D24を[反証台帳](deep-audit.md)参照。tiny-skiaのnative pixel path、damage age、optional backdrop、glyph cacheのentry制限（byte制限ではない）を確認。wgpu atlas2048² RGBA8は理論16MiB/layer、GL初期2層32MiB。atlas grow中の旧新重複・GPU fenceを測る。Sereinの既存GPU video in-place更新と次フレームfreeを維持する。YapFastのtrayはwindowを破棄するがSereinはhide/minimize経路を持つため、後者のresource evictionを先に測定してからwindow destroy PoCを検討。Nivraのbounded CJK scanを参考に日本語のglyph/page faultを測る。
