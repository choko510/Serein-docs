# R10 — Technology candidates

状態: IN_PROGRESS。以下のSHAは調査時点の各branch、Sereinの依存バージョンではない。CODEは実装/テストソースを読んだだけ。測定/テスト実行は全件 not run。ライセンス表記は取得したrepo metadataまたは未確認。既存依存の更新・コピーはR06/R09/ADR必須。

| 領域 / repo | 固定実装位置 | 観測・採用方式 | リスク / 判定 |
|---|---|---|---|
| egui repaint / emilk/egui | [context.rs L101–183](https://github.com/emilk/egui/blob/de7af55b36227f87e307b4cae521d4056fbcaef6/crates/egui/src/context.rs#L101-L183) | repaint scheduling；既存APIを利用しトレイ時に要求発生源を計測 (B) | vendored revとのAPI差、通知/VC維持。R05重複。Apache-2.0 metadata |
| CPU raster / linebender/tiny-skia | [painter.rs L155](https://github.com/linebender/tiny-skia/blob/5d4754777746eef0828be166896eaf482c49f8f2/src/painter.rs#L155) | draw_pixmap、ソフト描画の構成要素。egui mesh/clip/texture/fontを変換するadapterのPoCのみ | D、完全backendでない。DPI/色/IME/AccessKit、CPU負荷を比較。BSD-3-Clause |
| GPU / gfx-rs/wgpu | [device.rs L110–130](https://github.com/gfx-rs/wgpu/blob/bfa9aff16046e7e248e58129369d4bffeeb33d8d/wgpu/src/api/device.rs#L110-L130), [L815](https://github.com/gfx-rs/wgpu/blob/bfa9aff16046e7e248e58129369d4bffeeb33d8d/wgpu/src/api/device.rs#L815) | Device::poll、limits、generate_allocator_report。診断を既存APIで試す (A/B) | backend依存・reportがNoneもあり、現在のpinを確認。license未確認 |
| IPC / servo/ipc-channel | [ipc.rs L70–114](https://github.com/servo/ipc-channel/blob/f1214051be070ee51fcf4b9550b7015b3b942899/src/ipc.rs#L70-L114), [L542–649](https://github.com/servo/ipc-channel/blob/f1214051be070ee51fcf4b9550b7015b3b942899/src/ipc.rs#L542-L649) | typed/bytes channels, shared memory。worker PoC adapter (B/C) | max bytes, handle ACL, peer identity, ownership, orphan/timeout。R05/R09。Apache-2.0 metadata |
| WASM / wasmi-labs/wasmi | [config.rs L366–470](https://github.com/wasmi-labs/wasmi/blob/91fdeee6df6d289b58c96274aeaca0d48b7bf467/crates/wasmi/src/engine/config.rs#L366-L470) | consume_fuel/enforced_limits。現hostを強化する参考、置換不要 | fuelだけではwall clock/host I/O/メモリを制限しない。R04/R09。Apache-2.0 |
| WASM alternative / bytecodealliance/wasmtime | [limits.rs L32–95](https://github.com/bytecodealliance/wasmtime/blob/b738a89287bb78e51c06ac9624014bbda3c1429f/crates/wasmtime/src/runtime/limits.rs#L32-L95), [L239–313](https://github.com/bytecodealliance/wasmtime/blob/b738a89287bb78e51c06ac9624014bbda3c1429f/crates/wasmtime/src/runtime/limits.rs#L239-L313) | ResourceLimiter/StoreLimitsBuilder。比較用、wasmi継続優先 | JIT・サイズ・portability、host権限。C/D defer。Apache-2.0 metadata |
| Image / image-rs/image | [limits.rs L32–70](https://github.com/image-rs/image/blob/e70e9fe5073f4b298a33b72993847241a8eaaca6/src/io/limits.rs#L32-L70) | decoder Limits。元の画像dimensions、byte caps、decode budgetを一元化 (B) | codecによってlimit support差。GIF/APNG/animated WebP総予算、並列負荷別計測。Apache-2.0 metadata |
| Heap profile / nnethercote/dhat-rs | [lib.rs L977–1031](https://github.com/nnethercote/dhat-rs/blob/30e041bbf5bc1d160366494a9489d0ca340db3a8/src/lib.rs#L977-L1031), [L1226](https://github.com/nnethercote/dhat-rs/blob/30e041bbf5bc1d160366494a9489d0ca340db3a8/src/lib.rs#L1226) | Profiler::new_heap/new_ad_hoc、Alloc。診断専用feature (A) | 計測自体のoverhead、PII無し、GPU/child/OS memory別。license未確認 |
| DSP / xiph/rnnoise | [denoise.c L457](https://github.com/xiph/rnnoise/blob/70f1d256acd4b34a572f999a05c87bf00b67730d/src/denoise.c#L457) | rnnoise_process_frame。既存音声処理の比較baseline、二重ノイズ抑制しない | R03/R05重複、音声遅延と品質、モデル帰属。license未確認 |
| Incremental state / salsa-rs/salsa | [lib.rs](https://github.com/salsa-rs/salsa/blob/3e75ada7d3f8c01686bd4eec59d90b5cf1569e6d/src/lib.rs) | ファイル取得のみ、具体的query実装未精査。全state移行はしない | D defer、局所derived state benchmarkのみ。license未確認 |
| Patch stack / stacked-git/stgit | [stack/mod.rs](https://github.com/stacked-git/stgit/blob/b284e3826e0314693e2f61039b9167ce1b2d7e1d/src/stack/mod.rs) | module入口取得のみ。Gitネイティブ管理を優先、開発時CLI比較候補 | GPL-2.0 metadata、配布物に含めない。R07、実コマンド未試験 |

## 追加候補（存在/HEAD確認のみ）
- AccessKit [0977e030f2c162d52ec844335a5ea454b2cb4326](https://github.com/AccessKit/accesskit/tree/0977e030f2c162d52ec844335a5ea454b2cb4326) BSD-3-Clause、winit [b1a0534633c3afffd604c8ed7156e7d8617b266d](https://github.com/rust-windowing/winit/tree/b1a0534633c3afffd604c8ed7156e7d8617b266d) Apache-2.0。想定pathの取得失敗、実装箇所未確認。Serein Cargoにaccesskit既存。日本語IMEはWindows TSF/IME、macOS、Linux IBus/Fcitxのpreedit/commit/候補位置をfixtureと実機で検証。新UI導入より既存vendor差分を調査。
- mimalloc [bc44251a1198409399bca17e319914795e8903d1](https://github.com/microsoft/mimalloc/tree/bc44251a1198409399bca17e319914795e8903d1) MIT、想定src/alloc.cが404。jemalloc [repo](https://github.com/jemalloc/jemalloc) metadataのみ、license NOASSERTION。採用なし。allocator A/Bはheap allocation実測後、same build flags、RSS/private bytes/peak/latency/idle purge、全OS確認。
- rust-av/av1-grain、rust-av/opus-rs、rust-lang/measureme、rust-lang/git2-rs はmetadataのみ、実装根拠なし。追加の動画decode候補は未調査、既存のhardware decode pathを先にR01/R05で確認。Zigの適切なクライアント未発見ではなく未調査。

## 比較方法
全候補で現行のvendored依存/lockfileを優先。更新は上流に還元可能な小さいpatchとする。計測R08 fixtureでbaseline/feature-off/on、5回、p50/p95、全子プロセス/OS/GPU、失敗注入を記録。security/credential境界とrollbackを明示。成熟度は上記観測SHAおよびrepo活動のみ、release cadence、issue、CI、依存詳細は未調査で採用ゲート未達。
