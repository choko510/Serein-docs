# R02 — Dependencies / license / deployment (PARTIAL)

固定HEAD: Nu d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3, upstream 6d1fa13f776545492a0250ca3973c54890d8a286. 依存はmanifest/lockと一部build説明の確認範囲。SBOM、license本文、全lock dependency graphは未監査。R06が配布判断。

| 項目 | NuSerein | Serein | 移植判断 |
|---|---|---|---|
| Rust | 1.98 | 1.99 | 上流を維持 |
| egui git | 4821fc54ae083ac516e137a61e70550330e55169 | c61b45f6570465f6445d6fc4251d1395db440223 | 型・GPU境界を再適合 |
| wgpu | 30.0.2 | 30.0.1 | backend ABI確認・lock全置換禁止 |
| HTTP | reqwest 0.13.5 | wreq 0.16.1 / wreq-util | 上流transport維持、互換adapter |
| websocket | tokio-tungstenite 0.30.0 | 0.29.0 | reconnect test移植、transport置換禁止 |
| SQLite | rusqlite 0.43.0 | 0.41.1 | schema/backup検証、上流を基本 |
| keyring-core | 1.1.0 | 1.0.0 | OS credential store境界維持 |
| crypto-bigint | 0.7.11 | 0.5.5 | 最優先上流修正候補。依存経路検証必須 |
| p256 | 0.14.0 | 0.13.2 | HPKE/OpenMLS adapter・wire互換確認 |
| davey / openmls | 0.1.4 / 0.8.1 | 同値 | 暗号必須性を維持 |
| DeepFilterNet | workspace crateなし | workspace crateあり | LavaSRとの比較、置換不可 |
| LavaSR | ort 2.0.0-rc.14, dynamic runtime, rustfft 6.4.1 | 同等機能未確認 | 独立helper、opt-in、release前R06 |

証拠: [Cargo.toml:6](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.toml#L6), [Cargo.toml:6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L6), [Cargo.lock:1302](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.lock#L1302), [Cargo.lock:1359](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock#L1359), [crates/platform/Cargo.toml:26](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/Cargo.toml#L26), [crates/discord-voice/Cargo.toml:19](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/Cargo.toml#L19)。

## FFmpeg / GPU

[packaging/ffmpeg/README.md:3](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/packaging/ffmpeg/README.md#L3) はFFmpeg 7.1.5 GPL-2.0-or-later build（avcodec,avutil,avformat,avfilter,swscale,swresample）と唯一のoutgoing encoder化を明記。[crates/platform/Cargo.toml:5](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/Cargo.toml#L5) は (MIT OR Apache-2.0) AND GPL-2.0-or-later。workspaceのMIT OR Apache-2.0だけで配布可能と判断しない。[crates/platform/src/video/denoise/gpu.rs:1](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/denoise/gpu.rs#L1) はFFmpeg由来GPL-2.0-or-later。独立crateやIPCを用いてもライセンス上の結論は自動ではない。R06で結合・配布・対応ソース・patent・notice・vendorのライセンスを確認。

native matrix [crates/platform/src/video/video_encode_ffmpeg.c:346](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/video_encode_ffmpeg.c#L346): H264=OpenH264/NVENC/VideoToolbox/AMF/QSV、HEVC=NVENC/VideoToolbox/AMF/QSV、AV1=NVENC/AMF/QSV（VideoToolbox欄NULL）。これはテーブル上の対応であり、実GPU対応・サービス交渉・OS互換・8K性能の証明ではない。FFmpegのメモリ上限3 GiBは実消費量ではなく防御上限。主クライアントの軽量化目標とは別に媒体予算を設定。Linux GStreamer/GTK/WebKit、Windows D3D/Media Foundation、macOS VideoToolboxの既存経路を保持。SDK・driver・native FFI・pkg-config/cc・CIの分離が必要。

## LavaSR

[packaging/lavasr/bundle.py:50](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/packaging/lavasr/bundle.py#L50) SHA-256/size検証、offline staging、ONNX Runtime 1.23.2 archive、LavaSR-ONNX-Embedded v1.0.0固定asset、対応ソース情報（L167-170）。[crates/discord-voice/src/audio/lavasr.rs:18](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/audio/lavasr.rs#L18) はinitialize 15s/process 500ms/input age 320ms/queue上限。モデル、ランタイム、MSVC再配布、音声の外部送信無しをR06/R09で確認。音声をネット送信しない設計を維持しworker停止でRAMを回収する。モデルライセンス本文未確認。

## データ移行

Nu schema 32 ([crates/local-store/src/lib.rs:30](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/lib.rs#L30))、upstream schema 29 ([crates/local-store/src/lib.rs:14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/src/lib.rs#L14))。同じ番号を機械的に再利用しない。fork DBを直接openしない。別DBまたは新schema version、backup、transaction、unknown newer schema拒否、account-scoped purge、permission revalidation、downgradeで標準DBを保つ。token/credentialは標準keyringから移さない。history/checkpoint/tombstoneは別責務。実DB migration test not run。

## セキュリティ優先

[#50](https://github.com/MCShotty/NuSerein/pull/50) はRUSTSEC-2026-0387対策とHPKE RFC 9180 vectorを主張。両lockに差があることは確認したが advisory本文、全feature graph、CI実行結果、vendor差分は未確認。上流に最小修正を提案する前に cargo tree -i crypto-bigint、cargo audit、HPKE tamper / DAVE MLS回帰、vendor provenanceを実行。監査除外や暗号無効化は不可。
