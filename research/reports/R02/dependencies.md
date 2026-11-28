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

## Follow-up: Cargo.lock full package and edge comparison

Fixed lockfile snapshots: [Nu](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.lock), [upstream](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock). Package identity=(name,version,source), absent source labeled workspace/path. Includes all lock entries, not only active target/feature set. Lock graph is not a license or vulnerability verdict. Parse counts: {"nu":909,"up":889,"nuOnly":271,"upOnly":251,"shared":638,"sharedEdgeChange":124,"unresolved":[{"total":0,"amb":0},{"total":0,"amb":0}]}. Dependency references with omitted version resolve by name only if unique; ambiguity and unresolved counts above. The workspace/path versions may differ simply due to rebranding/version bumps.

### crypto-bigint reverse paths (workspace/path roots, maximum 50, depth 12)

Nu:
```text
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
davey@0.1.4 → p256@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_basic_credential@0.5.0 → p256@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → p256@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
davey@0.1.4 → p256@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_basic_credential@0.5.0 → p256@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → p256@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
davey@0.1.4 → p256@0.14.0 → ecdsa@0.17.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_basic_credential@0.5.0 → p256@0.14.0 → ecdsa@0.17.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → p256@0.14.0 → ecdsa@0.17.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → k256@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → k256@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p384@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p384@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
davey@0.1.4 → p256@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_basic_credential@0.5.0 → p256@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → p256@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p384@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p384@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
davey@0.1.4 → p256@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_basic_credential@0.5.0 → p256@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → p256@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
davey@0.1.4 → p256@0.14.0 → ecdsa@0.17.0 → rfc6979@0.6.0 → crypto-bigint@0.7.11
openmls_basic_credential@0.5.0 → p256@0.14.0 → ecdsa@0.17.0 → rfc6979@0.6.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → p256@0.14.0 → ecdsa@0.17.0 → rfc6979@0.6.0 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → ecdsa@0.17.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → ecdsa@0.17.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → k256@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → k256@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p384@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p384@0.14.0 → primeorder@0.14.0 → elliptic-curve@0.14.3 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → k256@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → k256@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p384@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → p384@0.14.0 → primeorder@0.14.0 → primefield@0.14.0 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → k256@0.14.0 → wnaf@0.14.1 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.8.0 → k256@0.14.0 → wnaf@0.14.1 → primefield@0.14.0 → crypto-bigint@0.7.11
davey@0.1.4 → p256@0.14.0 → primeorder@0.14.0 → wnaf@0.14.1 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_basic_credential@0.5.0 → p256@0.14.0 → primeorder@0.14.0 → wnaf@0.14.1 → primefield@0.14.0 → crypto-bigint@0.7.11
openmls_rust_crypto@0.5.1 → p256@0.14.0 → primeorder@0.14.0 → wnaf@0.14.1 → primefield@0.14.0 → crypto-bigint@0.7.11
hpke-rs@0.8.1 → hpke-rs-rust-crypto@0.8.0 → p256@0.14.0 → ecdsa@0.17.0 → rfc6979@0.6.0 → crypto-bigint@0.7.11
```

Upstream:
```text
davey@0.1.4 → p256@0.13.2 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → p256@0.13.2 → ecdsa@0.16.9 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
hpke-rs@0.6.1 → hpke-rs-rust-crypto@0.6.1 → k256@0.13.4 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
hpke-rs@0.6.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_basic_credential@0.5.0 → p256@0.13.2 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_basic_credential@0.5.0 → p256@0.13.2 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → p256@0.13.2 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → p256@0.13.2 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
hpke-rs@0.6.1 → hpke-rs-rust-crypto@0.6.1 → p384@0.13.1 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → p256@0.13.2 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
hpke-rs@0.6.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → ecdsa@0.16.9 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_basic_credential@0.5.0 → p256@0.13.2 → ecdsa@0.16.9 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_basic_credential@0.5.0 → p256@0.13.2 → ecdsa@0.16.9 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → p256@0.13.2 → ecdsa@0.16.9 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → p256@0.13.2 → ecdsa@0.16.9 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → k256@0.13.4 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → k256@0.13.4 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p384@0.13.1 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p384@0.13.1 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
hpke-rs@0.6.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_basic_credential@0.5.0 → p256@0.13.2 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_basic_credential@0.5.0 → p256@0.13.2 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → p256@0.13.2 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → p256@0.13.2 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
hpke-rs@0.6.1 → hpke-rs-rust-crypto@0.6.1 → p384@0.13.1 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → ecdsa@0.16.9 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → ecdsa@0.16.9 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p256@0.13.2 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
davey@0.1.4 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p384@0.13.1 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
discord-voice@0.1.0 → openmls_rust_crypto@0.5.1 → hpke-rs-rust-crypto@0.6.1 → p384@0.13.1 → primeorder@0.13.6 → elliptic-curve@0.13.8 → crypto-bigint@0.5.5
```

This is static lock graph reachability, not runtime feature activation or exploitability. Use cargo tree --locked --target <target> -e features and cargo audit before adoption; no execution here. Verify patched vendor package origins separately.

### Nu-only package identities (271)

```tsv
name	version	source	deps
aead	0.6.1	registry+https://github.com/rust-lang/crates.io-index	crypto-common 0.2.2;inout 0.2.6
aes	0.9.4	registry+https://github.com/rust-lang/crates.io-index	cipher 0.5.2;cpubits;cpufeatures 0.3.1
aes-gcm	0.11.1	registry+https://github.com/rust-lang/crates.io-index	aead 0.6.1;aes 0.9.4;cipher 0.5.2;ctr 0.10.1;ctutils;ghash 0.6.0
arc-swap	1.9.5	registry+https://github.com/rust-lang/crates.io-index	rustversion
async-compression	0.4.52	registry+https://github.com/rust-lang/crates.io-index	compression-codecs;compression-core;pin-project-lite;tokio
async-executor	1.14.1	registry+https://github.com/rust-lang/crates.io-index	async-task;concurrent-queue;fastrand;futures-lite;pin-project-lite;slab
async-lock	3.5.0	registry+https://github.com/rust-lang/crates.io-index	event-listener;event-listener-strategy;pin-project-lite
async-recursion	1.2.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10
aws-lc-rs	1.19.0	registry+https://github.com/rust-lang/crates.io-index	aws-lc-sys;zeroize
aws-lc-sys	0.47.0	registry+https://github.com/rust-lang/crates.io-index	cc;cmake;dunce;fs_extra;pkg-config
base16ct	1.0.0	registry+https://github.com/rust-lang/crates.io-index	
base64	0.23.1	registry+https://github.com/rust-lang/crates.io-index	
bumpalo	3.20.4	registry+https://github.com/rust-lang/crates.io-index	
bytes	1.12.2	registry+https://github.com/rust-lang/crates.io-index	
cairo-rs	0.22.11	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;cairo-sys-rs;glib;libc
calloop	0.14.5	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;polling;rustix 1.1.6;tracing
cc	1.11.3	registry+https://github.com/rust-lang/crates.io-index	find-msvc-tools;jobserver;libc;shlex
cfg-expr	0.20.11	registry+https://github.com/rust-lang/crates.io-index	smallvec;target-lexicon
chacha20	0.10.2	registry+https://github.com/rust-lang/crates.io-index	cfg-if;cipher 0.5.2;cpufeatures 0.3.1;rand_core 0.10.1
chacha20poly1305	0.11.0	registry+https://github.com/rust-lang/crates.io-index	aead 0.6.1;chacha20 0.10.2;cipher 0.5.2;poly1305 0.9.1
client-core	0.1.1-nightly.20261118.1	workspace/path	model;session-cache;thiserror 2.0.21;zeroize
combine	4.6.9	registry+https://github.com/rust-lang/crates.io-index	bytes;memchr
compression-codecs	0.4.48	registry+https://github.com/rust-lang/crates.io-index	compression-core;flate2;memchr
compression-core	0.4.34	registry+https://github.com/rust-lang/crates.io-index	
const-oid	0.10.3	registry+https://github.com/rust-lang/crates.io-index	
constant_time_eq	0.6.1	registry+https://github.com/rust-lang/crates.io-index	rustversion
crc32fast	1.5.5	registry+https://github.com/rust-lang/crates.io-index	cfg-if
crypto-bigint	0.7.11	registry+https://github.com/rust-lang/crates.io-index	cpubits;ctutils;getrandom 0.4.3;hybrid-array;num-traits;rand_core 0.10.1;subtle;zeroize
ctr	0.10.1	registry+https://github.com/rust-lang/crates.io-index	cipher 0.5.2
ctutils	0.4.8	registry+https://github.com/rust-lang/crates.io-index	cmov;subtle
curve25519-dalek	5.0.0	registry+https://github.com/rust-lang/crates.io-index	cfg-if;cpufeatures 0.3.1;curve25519-dalek-derive;fiat-crypto 0.3.0;rustc_version;subtle;zeroize
der	0.8.3	registry+https://github.com/rust-lang/crates.io-index	const-oid 0.10.3;pem-rfc7468;zeroize
deranged	0.5.9	registry+https://github.com/rust-lang/crates.io-index	
discord-api	0.1.1-nightly.20261118.1	workspace/path	base64 0.22.1;client-core;discord-protocol;futures-util;local-store;model;reqwest;serde;serde_json;tokio;zeroize
discord-gateway	0.1.1-nightly.20261118.1	workspace/path	client-core;discord-protocol;flate2;futures-util;model;serde;serde_json;tokio;tokio-tungstenite;url;zeroize
discord-protocol	0.1.1-nightly.20261118.1	workspace/path	base64 0.22.1;model;serde;serde_json;serde_path_to_error;thiserror 2.0.21;time;url
discord-voice	0.1.1-nightly.20261118.1	workspace/path	block2 0.6.2;chacha20poly1305 0.10.1;client-core;cpal;davey;dispatch2;flate2;futures-util;getrandom 0.4.3;gstreamer;gstreamer-app;gstreamer-video;image;libc;libpulse-sys;model;nnnoiseless;objc2 0.6.4;objc2-av-foundation;objc2-core-foundation;objc2-core-media;objc2-core-video;objc2-foundation 0.3.2;openh264;openmls;openmls_basic_credential;openmls_rust_crypto;openmls_traits;opus2;platform;rayon;rtrb;screencapturekit;serde_json;sonora;tokio;tokio-tungstenite;tracing;url;windows 0.61.3;windows-capture;windows-core 0.61.2;windows-core 0.62.2;zbus 5.19.0;zeroize
doom-fish-utils	0.4.3	registry+https://github.com/rust-lang/crates.io-index	
ecdsa	0.17.0	registry+https://github.com/rust-lang/crates.io-index	der 0.8.3;digest 0.11.3;elliptic-curve;rfc6979;signature 3.0.0;spki 0.8.1;zeroize
ecolor	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	bytemuck;emath
eframe	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	ahash;bytemuck;document-features;egui;egui-wgpu;egui-winit;egui_glow;egui_system_fonts;glutin;glutin-winit;image;js-sys;log;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-foundation 0.3.2;parking_lot;percent-encoding;pollster 1.0.3;profiling;raw-window-handle;send_wrapper;static_assertions;wasm-bindgen;web-sys;web-time;wgpu;windows-sys 0.61.2;winit
egui	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	accesskit;ahash;bitflags 2.13.2;emath;epaint;itertools;log;nohash-hasher;profiling;smallvec;unicode-segmentation;web-sys
egui-wgpu	0.36.2	workspace/path	ahash;bytemuck;document-features;egui;epaint;log;profiling;thiserror 2.0.21;type-map;web-time;wgpu;winit
egui-winit	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	accesskit_winit;arboard;block2 0.6.2;bytemuck;egui;log;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-foundation 0.3.2;objc2-ui-kit 0.3.2;profiling;raw-window-handle;smithay-clipboard;web-time;webbrowser;windows-sys 0.61.2;winit
egui_glow	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	bytemuck;egui;glow;log;profiling;winit
egui_system_fonts	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	epaint;fontique;log;poll-promise;skrifa 0.44.0;sys-locale;unicode-script
either	1.19.0	registry+https://github.com/rust-lang/crates.io-index	
elliptic-curve	0.14.3	registry+https://github.com/rust-lang/crates.io-index	base16ct;crypto-bigint;crypto-common 0.2.2;digest 0.11.3;ff;group;hkdf 0.13.0;hybrid-array;pem-rfc7468;pkcs8 0.11.0;rand_core 0.10.1;sec1;subtle;zeroize
emath	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	bytemuck
epaint	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	ahash;bytemuck;ecolor;emath;epaint_default_fonts;font-types;harfrust;log;nohash-hasher;parking_lot;profiling;self_cell;skrifa 0.44.0;smallvec;unicode-general-category;unicode-properties;unicode-segmentation;vello_cpu
epaint_default_fonts	0.36.2	git+https://github.com/emilk/egui?rev=4821fc54ae083ac516e137a61e70550330e55169#4821fc54ae083ac516e137a61e70550330e55169	
equivalent	1.0.3	registry+https://github.com/rust-lang/crates.io-index	
errno	0.3.15	registry+https://github.com/rust-lang/crates.io-index	libc;windows-sys 0.61.2
extensions	0.1.1-nightly.20261118.1	workspace/path	serde;serde_json;serein-extension-sdk;thiserror 2.0.21;url;wasmi;wat
fearless_simd	0.4.1	registry+https://github.com/rust-lang/crates.io-index	
ff	0.14.0	registry+https://github.com/rust-lang/crates.io-index	rand_core 0.10.1;subtle
fiat-crypto	0.3.0	registry+https://github.com/rust-lang/crates.io-index	
find-msvc-tools	0.1.15	registry+https://github.com/rust-lang/crates.io-index	
fixedbitset	0.5.9	registry+https://github.com/rust-lang/crates.io-index	
flate2	1.1.11	registry+https://github.com/rust-lang/crates.io-index	crc32fast;miniz_oxide 0.9.1;zlib-rs
gdk-pixbuf	0.22.11	registry+https://github.com/rust-lang/crates.io-index	gdk-pixbuf-sys;gio;glib;libc
ghash	0.6.0	registry+https://github.com/rust-lang/crates.io-index	polyval 0.7.3
gio	0.22.11	registry+https://github.com/rust-lang/crates.io-index	futures-channel;futures-core;futures-io;futures-util;gio-sys;glib;libc;pin-project-lite;smallvec
gio-sys	0.22.11	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gobject-sys;libc;system-deps 9.0.1;windows-sys 0.61.2
glib	0.22.11	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;futures-channel;futures-core;futures-executor;futures-task;futures-util;gio-sys;glib-macros;glib-sys;gobject-sys;libc;memchr;smallvec
glib-macros	0.22.11	registry+https://github.com/rust-lang/crates.io-index	heck;proc-macro2;quote;syn 3.0.10
glib-sys	0.22.11	registry+https://github.com/rust-lang/crates.io-index	libc;system-deps 9.0.1
glifo	0.3.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;foldhash 0.2.0;hashbrown 0.17.1;log;peniko;png;skrifa 0.44.0;smallvec;vello_common
group	0.14.0	registry+https://github.com/rust-lang/crates.io-index	ff;rand_core 0.10.1;subtle
gstreamer	0.25.4	registry+https://github.com/rust-lang/crates.io-index	cfg-if;futures-channel;futures-core;futures-util;glib;gstreamer-sys;itertools;kstring;libc;muldiv;num-integer;num-rational;option-operations;pastey;pin-project-lite;smallvec;thiserror 2.0.21
gstreamer-app-sys	0.25.4	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gstreamer-base-sys;gstreamer-sys;libc;system-deps 9.0.1
gstreamer-base	0.25.4	registry+https://github.com/rust-lang/crates.io-index	atomic_refcell;cfg-if;glib;gstreamer;gstreamer-base-sys;libc
gstreamer-base-sys	0.25.4	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gobject-sys;gstreamer-sys;libc;system-deps 9.0.1
gstreamer-sys	0.25.4	registry+https://github.com/rust-lang/crates.io-index	cfg-if;glib-sys;gobject-sys;libc;system-deps 9.0.1
gstreamer-video	0.25.4	registry+https://github.com/rust-lang/crates.io-index	cfg-if;futures-channel;glib;gstreamer;gstreamer-base;gstreamer-video-sys;libc;thiserror 2.0.21
gstreamer-video-sys	0.25.4	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gobject-sys;gstreamer-base-sys;gstreamer-sys;libc;system-deps 9.0.1
harfrust	0.12.0	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;bytemuck;read-fonts 0.41.0;smallvec
hpke-rs	0.8.1	workspace/path	hpke-rs-crypto;hpke-rs-rust-crypto;log;sha3;subtle;zeroize
hpke-rs-crypto	0.8.0	registry+https://github.com/rust-lang/crates.io-index	rand 0.10.4;zeroize
hpke-rs-rust-crypto	0.8.0	registry+https://github.com/rust-lang/crates.io-index	aes-gcm 0.11.1;chacha20poly1305 0.11.0;elliptic-curve;hkdf 0.13.0;hpke-rs-crypto;k256;p256;p384;rand 0.10.4;rand_chacha 0.10.0;rand_core 0.10.1;sha2 0.11.1;subtle;x25519-dalek
hyper	1.12.0	registry+https://github.com/rust-lang/crates.io-index	atomic-waker;bytes;futures-core;http;http-body;httparse;itoa;pin-project-lite;smallvec;tokio;want
hyper-rustls	0.27.10	registry+https://github.com/rust-lang/crates.io-index	http;hyper;hyper-util;rustls;tokio;tokio-rustls;tower-service
hyper-util	0.1.21	registry+https://github.com/rust-lang/crates.io-index	base64 0.23.1;bytes;futures-channel;futures-util;http;http-body;httparse;hyper;ipnet;libc;percent-encoding;pin-project-lite;socket2;tokio;tower-service;tracing
icu_collections	2.4.0	registry+https://github.com/rust-lang/crates.io-index	displaydoc;potential_utf;utf8_iter;yoke;zerofrom;zerovec
icu_locale_core	2.4.0	registry+https://github.com/rust-lang/crates.io-index	displaydoc;litemap;tinystr;writeable;zerovec
icu_normalizer	2.4.0	registry+https://github.com/rust-lang/crates.io-index	icu_collections;icu_normalizer_data;icu_properties;icu_provider;smallvec;zerovec
icu_normalizer_data	2.4.0	registry+https://github.com/rust-lang/crates.io-index	
icu_properties	2.4.0	registry+https://github.com/rust-lang/crates.io-index	displaydoc;icu_collections;icu_locale_core;icu_properties_data;icu_provider;zerotrie;zerovec
icu_properties_data	2.4.0	registry+https://github.com/rust-lang/crates.io-index	
icu_provider	2.4.0	registry+https://github.com/rust-lang/crates.io-index	displaydoc;icu_locale_core;writeable;yoke;zerofrom;zerotrie;zerovec
inout	0.2.6	registry+https://github.com/rust-lang/crates.io-index	block-padding;hybrid-array
itoa	1.0.19	registry+https://github.com/rust-lang/crates.io-index	
jiff	1.0.1	registry+https://github.com/rust-lang/crates.io-index	jiff-core;jiff-static;jiff-tzdb;log;portable-atomic;portable-atomic-util;serde_core
jiff-core	1.0.1	registry+https://github.com/rust-lang/crates.io-index	log
jiff-static	1.0.1	registry+https://github.com/rust-lang/crates.io-index	jiff-core;proc-macro2;quote;syn 3.0.10
jiff-tzdb	1.0.0	registry+https://github.com/rust-lang/crates.io-index	
js-sys	0.3.107	registry+https://github.com/rust-lang/crates.io-index	cfg-if;futures-util;wasm-bindgen
k256	0.14.0	registry+https://github.com/rust-lang/crates.io-index	cpubits;elliptic-curve;primeorder;wnaf
keyring-core	1.1.0	registry+https://github.com/rust-lang/crates.io-index	log
ksni	0.3.7	registry+https://github.com/rust-lang/crates.io-index	arc-swap;crossbeam-queue;futures-util;pastey;serde;tokio;zbus 5.19.0
kstring	2.0.5	registry+https://github.com/rust-lang/crates.io-index	static_assertions
lazy_static	1.5.1	registry+https://github.com/rust-lang/crates.io-index	
libc	0.2.191	registry+https://github.com/rust-lang/crates.io-index	
libloading	0.9.1	registry+https://github.com/rust-lang/crates.io-index	cfg-if;windows-link 0.2.1
libredox	0.1.25	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;libc;plain;redox_syscall 0.9.5
libsqlite3-sys	0.40.0	registry+https://github.com/rust-lang/crates.io-index	cc;pkg-config;vcpkg
litrs	1.0.1	registry+https://github.com/rust-lang/crates.io-index	
local-store	0.1.1-nightly.20261118.1	workspace/path	dirs;model;rusqlite;serde;serde_json
lru-slab	0.1.3	registry+https://github.com/rust-lang/crates.io-index	
matrixmultiply	0.3.11	registry+https://github.com/rust-lang/crates.io-index	autocfg;rawpointer
md4	0.11.0	registry+https://github.com/rust-lang/crates.io-index	digest 0.11.3
memmap2	0.9.12	registry+https://github.com/rust-lang/crates.io-index	libc
mio	1.2.5	registry+https://github.com/rust-lang/crates.io-index	libc;log;wasi;windows-sys 0.61.2
model	0.1.1-nightly.20261118.1	workspace/path	serde;zeroize
naga	30.0.2	registry+https://github.com/rust-lang/crates.io-index	arrayvec;bit-set 0.10.0;bitflags 2.13.2;cfg-if;cfg_aliases;codespan-reporting;half;hashbrown 0.17.1;indexmap;libm;log;naga-types;num-traits;once_cell;rustc-hash 1.1.0;spirv;thiserror 2.0.21;unicode-ident
naga-types	30.0.2	registry+https://github.com/rust-lang/crates.io-index	hashbrown 0.17.1;indexmap;rustc-hash 1.1.0;thiserror 2.0.21
ndarray	0.17.2	registry+https://github.com/rust-lang/crates.io-index	matrixmultiply;num-complex;num-integer;num-traits;portable-atomic;portable-atomic-util;rawpointer
nix	0.32.0	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;cfg-if;cfg_aliases;libc
notify-rust	4.19.0	registry+https://github.com/rust-lang/crates.io-index	futures-lite;log;mac-notification-sys;mac-usernotifications;serde;tauri-winrt-notification 0.8.1;zbus 6.5.0
num_threads	0.1.8	registry+https://github.com/rust-lang/crates.io-index	libc
objc2	0.5.3	registry+https://github.com/rust-lang/crates.io-index	objc-sys;objc2-encode
objc2	0.6.4	registry+https://github.com/rust-lang/crates.io-index	objc2-encode;objc2-exception-helper
openh264	0.9.10	registry+https://github.com/rust-lang/crates.io-index	openh264-sys2;wide
openh264-sys2	0.9.10	registry+https://github.com/rust-lang/crates.io-index	cc;nasm-rs;walkdir
openmls_basic_credential	0.5.0	workspace/path	ed25519-dalek;openmls_traits;p256;rand 0.10.4;rand 0.8.8;serde;tls_codec
openmls_rust_crypto	0.5.1	workspace/path	aes-gcm 0.10.3;chacha20poly1305 0.10.1;ed25519-dalek;hkdf 0.12.4;hmac 0.12.1;hpke-rs;hpke-rs-crypto;hpke-rs-rust-crypto;openmls_memory_storage;openmls_traits;p256;rand 0.10.4;rand 0.8.8;rand_chacha 0.3.1;serde;sha2 0.10.9;thiserror 2.0.21;tls_codec
openssl-probe	0.2.2	registry+https://github.com/rust-lang/crates.io-index	
ordered-float	5.5.1	registry+https://github.com/rust-lang/crates.io-index	num-traits
ort	2.0.0-rc.14	registry+https://github.com/rust-lang/crates.io-index	libloading 0.9.1;ndarray;ort-sys;smallvec;tracing
ort-sys	2.0.0-rc.14	registry+https://github.com/rust-lang/crates.io-index	
p256	0.14.0	registry+https://github.com/rust-lang/crates.io-index	ecdsa;elliptic-curve;primefield;primeorder;sha2 0.11.1
p384	0.14.0	registry+https://github.com/rust-lang/crates.io-index	elliptic-curve;fiat-crypto 0.3.0;primefield;primeorder
pango-sys	0.22.11	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gobject-sys;libc;system-deps 9.0.1
pem-rfc7468	1.0.0	registry+https://github.com/rust-lang/crates.io-index	base64ct
pin-project	1.2.0	registry+https://github.com/rust-lang/crates.io-index	pin-project-internal
pin-project-internal	1.2.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10
pin-project-lite	0.2.18	registry+https://github.com/rust-lang/crates.io-index	
pkcs8	0.11.0	registry+https://github.com/rust-lang/crates.io-index	der 0.8.3;spki 0.8.1
platform	0.1.1-nightly.20261118.1	workspace/path	ashpd;cc;client-core;dirs;flate2;futures-lite;futures-util;getrandom 0.4.3;global-hotkey;gstreamer;gstreamer-app;gstreamer-video;gtk4;hex;image;keyring;keyring-core;ksni;mac-usernotifications;model;notify-rust;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-core-media;objc2-core-video;objc2-foundation 0.3.2;objc2-video-toolbox;ort;pkg-config;pollster 1.0.3;rfd;rustfft;serde_json;sha2 0.11.1;symphonia;tauri-winrt-notification 0.7.3;tempfile;tokio;url;wayland-backend;wayland-client;wayland-protocols;webkit6;wgpu;windows 0.61.3;windows-core 0.61.2;winit;wry;x11-dl;zbus 5.19.0;zbus-secret-service-keyring-store;zeroize
pollster	1.0.3	registry+https://github.com/rust-lang/crates.io-index	
poly1305	0.9.1	registry+https://github.com/rust-lang/crates.io-index	cpufeatures 0.3.1;universal-hash 0.6.1
polyval	0.7.3	registry+https://github.com/rust-lang/crates.io-index	cpubits;cpufeatures 0.3.1;universal-hash 0.6.1
powerfmt	0.2.1	registry+https://github.com/rust-lang/crates.io-index	
primefield	0.14.0	registry+https://github.com/rust-lang/crates.io-index	crypto-bigint;crypto-common 0.2.2;ff;rand_core 0.10.1;subtle;zeroize
primeorder	0.14.0	registry+https://github.com/rust-lang/crates.io-index	elliptic-curve;once_cell;primefield;serdect;wnaf
pulseaudio	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;byteorder;enum-primitive-derive;futures;log;mio;num-traits;thiserror 1.0.69
quinn	0.11.12	registry+https://github.com/rust-lang/crates.io-index	bytes;cfg_aliases;pin-project-lite;quinn-proto;quinn-udp;rustc-hash 2.1.3;rustls;socket2;thiserror 2.0.21;tokio;tracing;web-time
quinn-proto	0.11.19	registry+https://github.com/rust-lang/crates.io-index	aws-lc-rs;bytes;getrandom 0.4.3;lru-slab;rand 0.10.4;rand_pcg;ring;rustc-hash 2.1.3;rustls;rustls-pki-types;slab;thiserror 2.0.21;tinyvec;tracing;web-time
quinn-udp	0.5.16	registry+https://github.com/rust-lang/crates.io-index	cfg_aliases;libc;once_cell;socket2;tracing;windows-sys 0.61.2
rand	0.10.4	registry+https://github.com/rust-lang/crates.io-index	chacha20 0.10.2;getrandom 0.4.3;rand_core 0.10.1
rand_chacha	0.10.0	registry+https://github.com/rust-lang/crates.io-index	ppv-lite86;rand_core 0.10.1
rand_pcg	0.10.3	registry+https://github.com/rust-lang/crates.io-index	rand_core 0.10.1
rawpointer	0.2.1	registry+https://github.com/rust-lang/crates.io-index	
read-fonts	0.47.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;foldhash 0.2.0;font-types;once_cell;smallvec;yoke
realfft	3.5.1	registry+https://github.com/rust-lang/crates.io-index	rustfft
redox_syscall	0.9.5	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2
regex	1.13.2	registry+https://github.com/rust-lang/crates.io-index	aho-corasick;memchr;regex-automata;regex-syntax
regex-automata	0.4.19	registry+https://github.com/rust-lang/crates.io-index	aho-corasick;memchr;regex-syntax
regex-syntax	0.8.12	registry+https://github.com/rust-lang/crates.io-index	
replay-bench	0.1.1-nightly.20261118.1	workspace/path	client-core;model;test-support
reqwest	0.13.5	registry+https://github.com/rust-lang/crates.io-index	base64 0.23.1;bytes;futures-core;futures-util;http;http-body;http-body-util;hyper;hyper-rustls;hyper-util;js-sys;log;percent-encoding;pin-project-lite;quinn;rustls;rustls-pki-types;rustls-platform-verifier;serde;serde_json;sync_wrapper;tokio;tokio-rustls;tokio-util;tower;tower-http;tower-service;url;wasm-bindgen;wasm-bindgen-futures;wasm-streams;web-sys
resvg	0.50.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;log;pico-args;rgb;svgtypes;tiny-skia 0.12.0;usvg
rfc6979	0.6.0	registry+https://github.com/rust-lang/crates.io-index	crypto-bigint;hmac 0.13.0
ring	0.17.14	registry+https://github.com/rust-lang/crates.io-index	cc;cfg-if;getrandom 0.2.17;libc;untrusted;windows-sys 0.52.0
roxmltree	0.21.2	registry+https://github.com/rust-lang/crates.io-index	memchr
rtrb	0.4.1	registry+https://github.com/rust-lang/crates.io-index	
rusqlite	0.43.0	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;fallible-iterator;fallible-streaming-iterator;hashlink;libsqlite3-sys;smallvec
rustls	0.23.46	registry+https://github.com/rust-lang/crates.io-index	aws-lc-rs;once_cell;rustls-pki-types;rustls-webpki;subtle;zeroize
rustls-native-certs	0.8.5	registry+https://github.com/rust-lang/crates.io-index	openssl-probe;rustls-pki-types;schannel;security-framework
rustls-pki-types	1.16.0	registry+https://github.com/rust-lang/crates.io-index	web-time;zeroize
rustls-platform-verifier	0.7.1	registry+https://github.com/rust-lang/crates.io-index	core-foundation 0.10.1;core-foundation-sys;jni 0.22.4;log;once_cell;rustls;rustls-native-certs;rustls-platform-verifier-android;rustls-webpki;security-framework;security-framework-sys;webpki-root-certs;windows-sys 0.61.2
rustls-platform-verifier-android	0.2.0	registry+https://github.com/rust-lang/crates.io-index	
rustls-webpki	0.103.17	registry+https://github.com/rust-lang/crates.io-index	aws-lc-rs;ring;rustls-pki-types;untrusted
schannel	0.1.30	registry+https://github.com/rust-lang/crates.io-index	windows-sys 0.61.2
sec1	0.8.1	registry+https://github.com/rust-lang/crates.io-index	base16ct;ctutils;der 0.8.3;hybrid-array;subtle;zeroize
serde_json	1.0.154	registry+https://github.com/rust-lang/crates.io-index	itoa;memchr;serde;serde_core;zmij
serde_spanned	1.1.3	registry+https://github.com/rust-lang/crates.io-index	serde_core
serdect	0.4.3	registry+https://github.com/rust-lang/crates.io-index	base16ct;serde
serein	0.1.1-nightly.20261118.1	workspace/path	arboard;ash;client-core;cpal;discord-api;discord-gateway;discord-protocol;discord-voice;eframe;egui-winit;extensions;find-msvc-tools;fontique;futures-util;getrandom 0.4.3;hex;html5ever;image;libc;local-store;log;md4;model;objc2-metal 0.3.2;opus2;platform;png;rasterlottie;reqwest;resvg;rtrb;semver;serde;serde_json;sha2 0.11.1;symphonia;test-support;time;tokio;tokio-tungstenite;ui;url;winit;zeroize;zip
session-cache	0.1.1-nightly.20261118.1	workspace/path	model
sha1	0.11.0	registry+https://github.com/rust-lang/crates.io-index	cfg-if;cpufeatures 0.3.1;digest 0.11.3
sha2	0.11.1	registry+https://github.com/rust-lang/crates.io-index	cfg-if;cpufeatures 0.3.1;digest 0.11.3
signature	3.0.0	registry+https://github.com/rust-lang/crates.io-index	digest 0.11.3;rand_core 0.10.1
siphasher	1.0.4	registry+https://github.com/rust-lang/crates.io-index	
skrifa	0.44.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;read-fonts 0.41.0
skrifa	0.50.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;once_cell;read-fonts 0.47.0;smallvec;yoke
smallvec	1.16.6	registry+https://github.com/rust-lang/crates.io-index	
smithay-clipboard	0.7.3	registry+https://github.com/rust-lang/crates.io-index	libc;smithay-client-toolkit 0.20.0;wayland-backend
spki	0.8.1	registry+https://github.com/rust-lang/crates.io-index	base64ct;der 0.8.3
svgtypes	0.16.2	registry+https://github.com/rust-lang/crates.io-index	kurbo;siphasher
syn	3.0.10	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;unicode-ident
system-deps	9.0.1	registry+https://github.com/rust-lang/crates.io-index	cfg-expr;heck;pkg-config;toml;version-compare
tauri-winrt-notification	0.8.1	registry+https://github.com/rust-lang/crates.io-index	thiserror 2.0.21;windows 0.62.2;windows-version
test-support	0.1.1-nightly.20261118.1	workspace/path	client-core;model
thiserror	2.0.21	registry+https://github.com/rust-lang/crates.io-index	thiserror-impl 2.0.21
thiserror-impl	2.0.21	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10
tinystr	0.8.5	registry+https://github.com/rust-lang/crates.io-index	displaydoc;serde_core;zerovec
tinyvec	1.13.3	registry+https://github.com/rust-lang/crates.io-index	
tokio-rustls	0.26.6	registry+https://github.com/rust-lang/crates.io-index	rustls;tokio
tokio-tungstenite	0.30.0	workspace/path	futures-util;log;rustls;rustls-pki-types;tokio;tokio-rustls;tungstenite;webpki-roots
tokio-util	0.7.20	registry+https://github.com/rust-lang/crates.io-index	bytes;futures-core;futures-sink;pin-project-lite;tokio
toml	1.2.2+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	indexmap;serde_core;serde_spanned;toml_datetime;toml_parser;toml_writer;winnow
toml_datetime	1.1.3+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	serde_core
toml_edit	0.25.20+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	indexmap;toml_datetime;toml_parser;winnow
toml_parser	1.1.6+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	winnow
toml_writer	1.2.0+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	
tower-http	0.6.11	registry+https://github.com/rust-lang/crates.io-index	async-compression;bitflags 2.13.2;bytes;futures-core;futures-util;http;http-body;http-body-util;pin-project-lite;tokio;tokio-util;tower;tower-layer;tower-service;url
tray-debug	0.1.1-nightly.20261118.1	workspace/path	egui;image;ksni;platform;tokio;winit;zbus 5.19.0
tungstenite	0.30.0	registry+https://github.com/rust-lang/crates.io-index	bytes;data-encoding;http;httparse;log;rand 0.10.4;rustls;rustls-pki-types;sha1;thiserror 2.0.21
typed-path	0.13.0	registry+https://github.com/rust-lang/crates.io-index	
ui	0.1.1-nightly.20261118.1	workspace/path	bytemuck;client-core;egui;extensions;fluent-templates;iana-time-zone;image;jiff;local-store;model;pulldown-cmark;ruzstd;skrifa 0.50.0;sys-locale;test-support;time;unicode-bidi;unicode-segmentation;url;zeroize
unicase	2.10.0	registry+https://github.com/rust-lang/crates.io-index	
unicode-ident	1.0.27	registry+https://github.com/rust-lang/crates.io-index	
unicode-width	0.2.3	registry+https://github.com/rust-lang/crates.io-index	
universal-hash	0.6.1	registry+https://github.com/rust-lang/crates.io-index	crypto-common 0.2.2;ctutils
untrusted	0.9.0	registry+https://github.com/rust-lang/crates.io-index	
usvg	0.50.0	registry+https://github.com/rust-lang/crates.io-index	data-url;imagesize;kurbo;log;pico-args;roxmltree;simplecss;siphasher;strict-num;svgtypes;tiny-skia-path 0.12.0
utf8_iter	1.1.0	registry+https://github.com/rust-lang/crates.io-index	utf_types
utf_types	1.0.0	registry+https://github.com/rust-lang/crates.io-index	
uuid	1.29.3	registry+https://github.com/rust-lang/crates.io-index	getrandom 0.4.3;js-sys;serde_core;wasm-bindgen
vello_common	0.2.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;fearless_simd;guillotiere;log;peniko;png;smallvec;thiserror 2.0.21
vello_cpu	0.2.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;glifo;hashbrown 0.17.1;png;vello_common
walkdir	2.5.1	registry+https://github.com/rust-lang/crates.io-index	same-file;winapi-util
want	0.3.2	registry+https://github.com/rust-lang/crates.io-index	try-lock
wasm-bindgen	0.2.130	registry+https://github.com/rust-lang/crates.io-index	cfg-if;rustversion;wasm-bindgen-macro;wasm-bindgen-shared
wasm-bindgen-futures	0.4.80	registry+https://github.com/rust-lang/crates.io-index	js-sys;tokio;wasm-bindgen
wasm-bindgen-macro	0.2.130	registry+https://github.com/rust-lang/crates.io-index	quote;wasm-bindgen-macro-support
wasm-bindgen-macro-support	0.2.130	registry+https://github.com/rust-lang/crates.io-index	bumpalo;proc-macro2;quote;syn 3.0.10;wasm-bindgen-shared
wasm-bindgen-shared	0.2.130	registry+https://github.com/rust-lang/crates.io-index	unicode-ident
wasm-encoder	0.263.0	registry+https://github.com/rust-lang/crates.io-index	leb128fmt;wasmparser 0.263.0
wasm-streams	0.5.0	registry+https://github.com/rust-lang/crates.io-index	futures-util;js-sys;wasm-bindgen;wasm-bindgen-futures;web-sys
wasmi	2.0.3	registry+https://github.com/rust-lang/crates.io-index	spin;wasmi_collections;wasmi_core;wasmi_ir;wasmparser 0.228.0
wasmi_collections	2.0.3	registry+https://github.com/rust-lang/crates.io-index	string-interner
wasmi_core	2.0.3	registry+https://github.com/rust-lang/crates.io-index	libm
wasmi_ir	2.0.3	registry+https://github.com/rust-lang/crates.io-index	wasmi_core
wasmparser	0.263.0	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;indexmap;semver
wast	263.0.0	registry+https://github.com/rust-lang/crates.io-index	bumpalo;leb128fmt;memchr;unicode-width;wasm-encoder
wat	1.263.0	registry+https://github.com/rust-lang/crates.io-index	wast
web-sys	0.3.107	registry+https://github.com/rust-lang/crates.io-index	js-sys;wasm-bindgen
webbrowser	1.2.7	registry+https://github.com/rust-lang/crates.io-index	jni 0.22.4;log;ndk-context;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-foundation 0.3.2;url;web-sys
webpki-root-certs	1.0.12	registry+https://github.com/rust-lang/crates.io-index	rustls-pki-types
webpki-roots	1.0.12	registry+https://github.com/rust-lang/crates.io-index	rustls-pki-types
wgpu	30.0.2	registry+https://github.com/rust-lang/crates.io-index	arrayvec;bitflags 2.13.2;bytemuck;cfg-if;cfg_aliases;document-features;hashbrown 0.17.1;js-sys;log;naga;parking_lot;portable-atomic;profiling;raw-window-handle;smallvec;static_assertions;wasm-bindgen;wasm-bindgen-futures;web-sys;wgpu-core;wgpu-hal;wgpu-types
wgpu-core	30.0.2	registry+https://github.com/rust-lang/crates.io-index	arrayvec;bit-set 0.10.0;bit-vec 0.9.1;bitflags 2.13.2;bytemuck;cfg_aliases;document-features;hashbrown 0.17.1;indexmap;log;naga;naga-types;once_cell;parking_lot;portable-atomic;profiling;raw-window-handle;rustc-hash 1.1.0;smallvec;thiserror 2.0.21;wgpu-core-deps-apple;wgpu-core-deps-emscripten;wgpu-core-deps-wasm;wgpu-core-deps-windows-linux-android;wgpu-hal;wgpu-naga-bridge;wgpu-types
wgpu-core-deps-apple	30.0.2	registry+https://github.com/rust-lang/crates.io-index	wgpu-hal
wgpu-core-deps-emscripten	30.0.2	registry+https://github.com/rust-lang/crates.io-index	wgpu-hal
wgpu-core-deps-wasm	30.0.2	registry+https://github.com/rust-lang/crates.io-index	wgpu-hal
wgpu-core-deps-windows-linux-android	30.0.2	registry+https://github.com/rust-lang/crates.io-index	wgpu-hal
wgpu-hal	30.0.2	registry+https://github.com/rust-lang/crates.io-index	android_system_properties;arrayvec;ash;bit-set 0.10.0;bitflags 2.13.2;block2 0.6.2;bytemuck;cfg-if;cfg_aliases;glow;glutin_wgl_sys;gpu-allocator;hashbrown 0.17.1;js-sys;khronos-egl;libc;libloading 0.8.9;log;naga;naga-types;ndk-sys;objc2 0.6.4;objc2-core-foundation;objc2-core-graphics;objc2-foundation 0.3.2;objc2-metal 0.3.2;objc2-quartz-core 0.3.2;once_cell;ordered-float;parking_lot;portable-atomic;portable-atomic-util;profiling;range-alloc;raw-window-handle;raw-window-metal;renderdoc-sys;smallvec;static_assertions;thiserror 2.0.21;wasm-bindgen;wayland-sys;web-sys;wgpu-naga-bridge;wgpu-types;windows 0.62.2;windows-core 0.62.2;windows-result 0.4.1
wgpu-naga-bridge	30.0.2	registry+https://github.com/rust-lang/crates.io-index	naga;wgpu-types
wgpu-types	30.0.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;bytemuck;js-sys;log;naga-types;raw-window-handle;static_assertions;web-sys
winnow	1.0.5	registry+https://github.com/rust-lang/crates.io-index	memchr
wl-clipboard-rs	0.9.5	registry+https://github.com/rust-lang/crates.io-index	libc;log;os_pipe;rustix 1.1.6;thiserror 2.0.21;tree_magic_mini;wayland-backend;wayland-client;wayland-protocols;wayland-protocols-wlr
wnaf	0.14.1	registry+https://github.com/rust-lang/crates.io-index	ff;group;hybrid-array;primefield
x25519-dalek	3.0.0	registry+https://github.com/rust-lang/crates.io-index	curve25519-dalek 5.0.0;rand_core 0.10.1;zeroize
xtask	0.1.1-nightly.20261118.1	workspace/path	client-core;model;serde_json;test-support
yoke	0.8.4	registry+https://github.com/rust-lang/crates.io-index	stable_deref_trait;yoke-derive;zerofrom
zbus	6.5.0	registry+https://github.com/rust-lang/crates.io-index	async-trait;bitflags 2.13.2;endi;futures-core;hex;libc;ordered-stream;rustix 1.1.6;serde;serde_repr;socket2;uds_windows;uuid;windows-sys 0.61.2;winnow;zbus_macros 6.5.0;zbus_utils;zcheapstr;zruntime
zbus_macros	6.5.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10;zbus_utils
zbus_names	4.3.5	registry+https://github.com/rust-lang/crates.io-index	serde;winnow;zvariant
zbus_utils	6.1.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;serde;syn 3.0.10;winnow
zcheapstr	1.4.0	registry+https://github.com/rust-lang/crates.io-index	serde
zerocopy	0.8.64	registry+https://github.com/rust-lang/crates.io-index	zerocopy-derive
zerocopy-derive	0.8.64	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 2.0.119
zeroize	1.9.2	registry+https://github.com/rust-lang/crates.io-index	zeroize_derive
zerovec	0.11.9	registry+https://github.com/rust-lang/crates.io-index	serde;yoke;zerofrom;zerovec-derive
zerovec-derive	0.11.7	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10
zip	9.8.1	registry+https://github.com/rust-lang/crates.io-index	constant_time_eq;crc32fast;flate2;getrandom 0.4.3;indexmap;libc;memchr;nix;typed-path;windows-sys 0.61.2;zeroize
zruntime	0.2.4	registry+https://github.com/rust-lang/crates.io-index	futures-core;futures-io;rustix 1.1.6;socket2;windows-sys 0.61.2
zvariant	5.15.1	registry+https://github.com/rust-lang/crates.io-index	endi;enumflags2;serde;winnow;zcheapstr;zvariant_derive;zvariant_utils
zvariant_derive	5.15.1	registry+https://github.com/rust-lang/crates.io-index	proc-macro-crate;proc-macro2;quote;syn 3.0.10;zvariant_utils
```

### Upstream-only package identities (251)

```tsv
name	version	source	deps
aes	0.9.3	registry+https://github.com/rust-lang/crates.io-index	cipher 0.5.2;cpubits;cpufeatures 0.3.1
alloc-no-stdlib	2.0.4	registry+https://github.com/rust-lang/crates.io-index	
alloc-no-stdlib	3.0.0	registry+https://github.com/rust-lang/crates.io-index	
alloc-stdlib	0.2.4	registry+https://github.com/rust-lang/crates.io-index	alloc-no-stdlib 2.0.4
alloc-stdlib	0.3.0	registry+https://github.com/rust-lang/crates.io-index	alloc-no-stdlib 3.0.0
async-compression	0.4.48	registry+https://github.com/rust-lang/crates.io-index	compression-codecs;compression-core;pin-project-lite;tokio
async-executor	1.14.0	registry+https://github.com/rust-lang/crates.io-index	async-task;concurrent-queue;fastrand;futures-lite;pin-project-lite;slab
async-lock	3.4.2	registry+https://github.com/rust-lang/crates.io-index	event-listener;event-listener-strategy;pin-project-lite
async-recursion	1.1.1	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 2.0.119
base16ct	0.2.0	registry+https://github.com/rust-lang/crates.io-index	
bindgen	0.72.1	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;cexpr;clang-sys;itertools 0.13.0;proc-macro2;quote;regex;rustc-hash 2.1.3;shlex 1.3.0;syn 2.0.119
brotli	8.0.4	registry+https://github.com/rust-lang/crates.io-index	alloc-no-stdlib 2.0.4;alloc-stdlib 0.2.4;brotli-decompressor 5.0.3
brotli	9.1.3	registry+https://github.com/rust-lang/crates.io-index	alloc-no-stdlib 3.0.0;alloc-stdlib 0.3.0;brotli-decompressor 6.3.2
brotli-decompressor	5.0.3	registry+https://github.com/rust-lang/crates.io-index	alloc-no-stdlib 2.0.4;alloc-stdlib 0.2.4
brotli-decompressor	6.3.2	registry+https://github.com/rust-lang/crates.io-index	alloc-no-stdlib 3.0.0;alloc-stdlib 0.3.0
btls	0.5.6	git+https://github.com/0x676e67/btls?rev=129887582a538b8f4dcf371d15c953335312ca37#129887582a538b8f4dcf371d15c953335312ca37	bitflags 2.13.2;btls-sys;foreign-types;libc;openssl-macros
btls-sys	0.5.6	git+https://github.com/0x676e67/btls?rev=129887582a538b8f4dcf371d15c953335312ca37#129887582a538b8f4dcf371d15c953335312ca37	bindgen;cmake;fs_extra;fslock
bumpalo	3.20.3	registry+https://github.com/rust-lang/crates.io-index	
bytes	1.12.1	registry+https://github.com/rust-lang/crates.io-index	
cairo-rs	0.22.9	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;cairo-sys-rs;glib;libc
calloop	0.14.4	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;polling;rustix 1.1.6;slab;tracing
cc	1.4.6	registry+https://github.com/rust-lang/crates.io-index	find-msvc-tools;jobserver;libc;shlex 2.0.1
cexpr	0.6.0	registry+https://github.com/rust-lang/crates.io-index	nom 7.1.3
cfg-expr	0.20.9	registry+https://github.com/rust-lang/crates.io-index	smallvec;target-lexicon
chromium-roots	0.1.3	registry+https://github.com/rust-lang/crates.io-index	rustls-pki-types
clang-sys	1.9.1	registry+https://github.com/rust-lang/crates.io-index	glob;libc;libloading
client-core	0.1.0	workspace/path	getrandom 0.4.3;iana-time-zone;model;session-cache;sys-locale;thiserror 2.0.20;tokio-tungstenite;wreq;wreq-util;zeroize
combine	4.6.8	registry+https://github.com/rust-lang/crates.io-index	bytes;memchr
compression-codecs	0.4.43	registry+https://github.com/rust-lang/crates.io-index	brotli 8.0.4;compression-core;flate2;memchr;zstd;zstd-safe
compression-core	0.4.33	registry+https://github.com/rust-lang/crates.io-index	
const-oid	0.10.2	registry+https://github.com/rust-lang/crates.io-index	
crc32fast	1.5.2	registry+https://github.com/rust-lang/crates.io-index	cfg-if
crypto-bigint	0.5.5	registry+https://github.com/rust-lang/crates.io-index	generic-array;rand_core 0.6.4;subtle;zeroize
ctutils	0.4.6	registry+https://github.com/rust-lang/crates.io-index	cmov
deepfilternet	0.1.0	workspace/path	bytemuck;realfft
deranged	0.5.8	registry+https://github.com/rust-lang/crates.io-index	
diagnostics	0.1.0	workspace/path	rustix 1.1.6;serde;tempfile;time
discord-api	0.1.0	workspace/path	bytes;client-core;discord-protocol;futures-util;model;serde;serde_json;tokio;url;wreq;wreq-util;zeroize
discord-gateway	0.1.0	workspace/path	btls;client-core;discord-protocol;flate2;futures-util;model;serde;serde_json;tokio;tokio-tungstenite;url;zeroize
discord-protocol	0.1.0	workspace/path	base64;model;serde;serde_json;serde_path_to_error;thiserror 2.0.20;time;url
discord-voice	0.1.0	workspace/path	block2 0.6.2;chacha20poly1305;client-core;cpal;davey;deepfilternet;dispatch2;futures-util;getrandom 0.4.3;gstreamer;gstreamer-app;gstreamer-video;image;libc;libpulse-sys;model;nnnoiseless;objc2 0.6.5;objc2-av-foundation;objc2-core-foundation;objc2-core-media;objc2-core-video;objc2-foundation 0.3.2;objc2-video-toolbox;openh264;openmls;openmls_basic_credential;openmls_rust_crypto;opus2;platform;rtrb;screencapturekit;serde_json;sha3;sonora;tokio;tokio-tungstenite;tracing;url;windows 0.61.3;windows-capture;windows-core 0.61.2;windows-future 0.2.1;wreq;zbus;zeroize
doom-fish-utils	0.4.0	registry+https://github.com/rust-lang/crates.io-index	crossbeam-queue;futures-util
ecdsa	0.16.9	registry+https://github.com/rust-lang/crates.io-index	der;digest 0.10.7;elliptic-curve;rfc6979;signature;spki
ecolor	0.37.0	git+https://github.com/emilk/egui?rev=c61b45f6570465f6445d6fc4251d1395db440223#c61b45f6570465f6445d6fc4251d1395db440223	bytemuck;emath
eframe	0.37.0	workspace/path	ahash;bytemuck;document-features;egui;egui-wgpu;egui-winit;egui_glow;egui_system_font_provider;glutin;glutin-winit;image;js-sys;log;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-foundation 0.3.2;parking_lot;percent-encoding;pollster 1.0.1;profiling;raw-window-handle;send_wrapper;static_assertions;wasm-bindgen;web-sys;web-time;wgpu;windows-sys 0.61.2;winit
egui	0.37.0	workspace/path	accesskit;ahash;bitflags 2.13.2;emath;epaint;itertools 0.15.0;log;nohash-hasher;profiling;smallvec;unicode-segmentation;web-sys
egui-wgpu	0.37.0	workspace/path	ahash;bytemuck;document-features;egui;epaint;log;profiling;thiserror 2.0.20;type-map;web-time;wgpu;winit
egui-winit	0.37.0	workspace/path	accesskit_winit;arboard;block2 0.6.2;bytemuck;egui;image;log;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-foundation 0.3.2;objc2-ui-kit 0.3.2;profiling;raw-window-handle;smithay-clipboard;web-time;webbrowser;windows-sys 0.61.2;winit
egui_glow	0.37.0	git+https://github.com/emilk/egui?rev=c61b45f6570465f6445d6fc4251d1395db440223#c61b45f6570465f6445d6fc4251d1395db440223	bytemuck;egui;glow;log;profiling;winit
egui_system_font_provider	0.37.0	workspace/path	epaint;fontique 0.13.0;log;poll-promise;skrifa;sys-locale;unicode-script
either	1.18.0	registry+https://github.com/rust-lang/crates.io-index	
elliptic-curve	0.13.8	registry+https://github.com/rust-lang/crates.io-index	base16ct;crypto-bigint;digest 0.10.7;ff;generic-array;group;hkdf 0.12.4;pem-rfc7468;pkcs8;rand_core 0.6.4;sec1;subtle;zeroize
emath	0.37.0	git+https://github.com/emilk/egui?rev=c61b45f6570465f6445d6fc4251d1395db440223#c61b45f6570465f6445d6fc4251d1395db440223	bytemuck
epaint	0.37.0	workspace/path	ahash;bytemuck;ecolor;emath;epaint_default_fonts;font-types;harfrust;log;nohash-hasher;parking_lot;profiling;self_cell;skrifa;smallvec;unicode-general-category;unicode-properties;unicode-segmentation;vello_cpu
epaint_default_fonts	0.37.0	git+https://github.com/emilk/egui?rev=c61b45f6570465f6445d6fc4251d1395db440223#c61b45f6570465f6445d6fc4251d1395db440223	
equivalent	1.0.2	registry+https://github.com/rust-lang/crates.io-index	
errno	0.3.14	registry+https://github.com/rust-lang/crates.io-index	libc;windows-sys 0.52.0
extensions	0.1.0	workspace/path	serde;serde_json;serein-extension-sdk;thiserror 2.0.20;url;wasmi;wat
fearless_simd	1.2.0	registry+https://github.com/rust-lang/crates.io-index	
fearless_simd_macros	0.1.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.6
ff	0.13.1	registry+https://github.com/rust-lang/crates.io-index	rand_core 0.6.4;subtle
find-msvc-tools	0.1.12	registry+https://github.com/rust-lang/crates.io-index	
fixedbitset	0.5.7	registry+https://github.com/rust-lang/crates.io-index	
flate2	1.1.10	registry+https://github.com/rust-lang/crates.io-index	crc32fast;miniz_oxide 0.9.1;zlib-rs
fnv	1.0.7	registry+https://github.com/rust-lang/crates.io-index	
fontique	0.13.0	registry+https://github.com/rust-lang/crates.io-index	hashbrown 0.17.1;linebender_resource_handle;memmap2;objc2 0.6.5;objc2-core-foundation;objc2-core-text;objc2-foundation 0.3.2;parlance;read-fonts 0.46.0;roxmltree;smallvec;windows 0.62.2;windows-core 0.62.2;yeslogic-fontconfig-sys
fslock	0.2.1	registry+https://github.com/rust-lang/crates.io-index	libc;winapi
gdk-pixbuf	0.22.0	registry+https://github.com/rust-lang/crates.io-index	gdk-pixbuf-sys;gio;glib;libc
gio	0.22.9	registry+https://github.com/rust-lang/crates.io-index	futures-channel;futures-core;futures-io;futures-util;gio-sys;glib;libc;pin-project-lite;smallvec
gio-sys	0.22.9	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gobject-sys;libc;system-deps 9.0.0;windows-sys 0.52.0
glib	0.22.9	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;futures-channel;futures-core;futures-executor;futures-task;futures-util;gio-sys;glib-macros;glib-sys;gobject-sys;libc;memchr;smallvec
glib-macros	0.22.9	registry+https://github.com/rust-lang/crates.io-index	heck;proc-macro2;quote;syn 3.0.6
glib-sys	0.22.9	registry+https://github.com/rust-lang/crates.io-index	libc;system-deps 9.0.0
glifo	0.5.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;foldhash 0.2.0;hashbrown 0.17.1;log;peniko;png;skrifa;smallvec;vello_common
glob	0.3.4	registry+https://github.com/rust-lang/crates.io-index	
group	0.13.0	registry+https://github.com/rust-lang/crates.io-index	ff;rand_core 0.6.4;subtle
gstreamer	0.25.3	registry+https://github.com/rust-lang/crates.io-index	cfg-if;futures-channel;futures-core;futures-util;glib;gstreamer-sys;itertools 0.15.0;kstring;libc;muldiv;num-integer;num-rational;option-operations;pastey;pin-project-lite;smallvec;thiserror 2.0.20
gstreamer-app-sys	0.25.0	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gstreamer-base-sys;gstreamer-sys;libc;system-deps 7.0.8
gstreamer-base	0.25.3	registry+https://github.com/rust-lang/crates.io-index	atomic_refcell;cfg-if;glib;gstreamer;gstreamer-base-sys;libc
gstreamer-base-sys	0.25.3	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gobject-sys;gstreamer-sys;libc;system-deps 7.0.8
gstreamer-sys	0.25.2	registry+https://github.com/rust-lang/crates.io-index	cfg-if;glib-sys;gobject-sys;libc;system-deps 7.0.8
gstreamer-video	0.25.3	registry+https://github.com/rust-lang/crates.io-index	cfg-if;futures-channel;glib;gstreamer;gstreamer-base;gstreamer-video-sys;libc;thiserror 2.0.20
gstreamer-video-sys	0.25.3	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gobject-sys;gstreamer-base-sys;gstreamer-sys;libc;system-deps 7.0.8
harfrust	0.15.0	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;bytemuck;read-fonts 0.46.0;smallvec;yoke
hpke-rs	0.6.1	workspace/path	hpke-rs-crypto;hpke-rs-rust-crypto;log;rand_core 0.9.5;serde;sha3;subtle;tls_codec;zeroize
hpke-rs-crypto	0.6.1	registry+https://github.com/rust-lang/crates.io-index	rand_core 0.9.5;zeroize
hpke-rs-rust-crypto	0.6.1	registry+https://github.com/rust-lang/crates.io-index	aes-gcm;chacha20poly1305;hkdf 0.12.4;hpke-rs-crypto;k256;p256;p384;rand 0.8.8;rand_chacha 0.3.1;rand_core 0.10.1;rand_core 0.6.4;sha2 0.10.9;subtle;x25519-dalek;zeroize
http2	0.5.20	registry+https://github.com/rust-lang/crates.io-index	atomic-waker;bytes;fnv;futures-core;futures-sink;http;indexmap;slab;smallvec;tokio;tokio-util
icu_collections	2.3.0	registry+https://github.com/rust-lang/crates.io-index	displaydoc;potential_utf;utf8_iter;yoke;zerofrom;zerovec
icu_locale_core	2.3.0	registry+https://github.com/rust-lang/crates.io-index	displaydoc;litemap;tinystr;writeable;zerovec
icu_normalizer	2.3.0	registry+https://github.com/rust-lang/crates.io-index	icu_collections;icu_normalizer_data;icu_properties;icu_provider;smallvec;zerovec
icu_normalizer_data	2.3.0	registry+https://github.com/rust-lang/crates.io-index	
icu_properties	2.3.0	registry+https://github.com/rust-lang/crates.io-index	displaydoc;icu_collections;icu_locale_core;icu_properties_data;icu_provider;zerotrie;zerovec
icu_properties_data	2.3.0	registry+https://github.com/rust-lang/crates.io-index	
icu_provider	2.3.1	registry+https://github.com/rust-lang/crates.io-index	displaydoc;icu_locale_core;writeable;yoke;zerofrom;zerotrie;zerovec
inout	0.2.2	registry+https://github.com/rust-lang/crates.io-index	block-padding;hybrid-array
itertools	0.13.0	registry+https://github.com/rust-lang/crates.io-index	either
itoa	1.0.18	registry+https://github.com/rust-lang/crates.io-index	
js-sys	0.3.105	registry+https://github.com/rust-lang/crates.io-index	cfg-if;futures-util;wasm-bindgen
k256	0.13.4	registry+https://github.com/rust-lang/crates.io-index	cfg-if;elliptic-curve
keyring-core	1.0.0	registry+https://github.com/rust-lang/crates.io-index	log
ksni	0.3.6	registry+https://github.com/rust-lang/crates.io-index	futures-util;pastey;serde;tokio;zbus
kstring	2.0.4	registry+https://github.com/rust-lang/crates.io-index	static_assertions
lazy_static	1.5.0	registry+https://github.com/rust-lang/crates.io-index	
libc	0.2.189	registry+https://github.com/rust-lang/crates.io-index	
libredox	0.1.24	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;libc;plain;redox_syscall 0.9.4
libsqlite3-sys	0.39.1	registry+https://github.com/rust-lang/crates.io-index	cc;pkg-config;vcpkg
litrs	1.0.0	registry+https://github.com/rust-lang/crates.io-index	
local-store	0.1.0	workspace/path	diagnostics;dirs;model;rusqlite;serde;serde_json
lru	0.18.5	registry+https://github.com/rust-lang/crates.io-index	hashbrown 0.17.1
md4	0.10.2	registry+https://github.com/rust-lang/crates.io-index	digest 0.10.7
memmap2	0.9.11	registry+https://github.com/rust-lang/crates.io-index	libc
minimal-lexical	0.2.1	registry+https://github.com/rust-lang/crates.io-index	
mio	1.2.3	registry+https://github.com/rust-lang/crates.io-index	libc;log;wasi;windows-sys 0.61.2
model	0.1.0	workspace/path	serde;zeroize
naga	30.0.1	registry+https://github.com/rust-lang/crates.io-index	arrayvec;bit-set 0.10.0;bitflags 2.13.2;cfg-if;cfg_aliases;codespan-reporting;half;hashbrown 0.17.1;indexmap;libm;log;naga-types;num-traits;once_cell;rustc-hash 1.1.0;spirv;thiserror 2.0.20;unicode-ident
naga-types	30.0.1	registry+https://github.com/rust-lang/crates.io-index	hashbrown 0.17.1;indexmap;rustc-hash 1.1.0;thiserror 2.0.20
nix	0.31.3	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;cfg-if;cfg_aliases;libc
nom	7.1.3	registry+https://github.com/rust-lang/crates.io-index	memchr;minimal-lexical
notify-rust	4.18.0	registry+https://github.com/rust-lang/crates.io-index	futures-lite;log;mac-notification-sys;mac-usernotifications;serde;tauri-winrt-notification;zbus
num_threads	0.1.7	registry+https://github.com/rust-lang/crates.io-index	libc
objc2	0.5.2	registry+https://github.com/rust-lang/crates.io-index	objc-sys;objc2-encode
objc2	0.6.5	registry+https://github.com/rust-lang/crates.io-index	objc2-encode;objc2-exception-helper
openh264	0.9.8	registry+https://github.com/rust-lang/crates.io-index	openh264-sys2;wide
openh264-sys2	0.9.8	registry+https://github.com/rust-lang/crates.io-index	cc;nasm-rs;walkdir
openmls_basic_credential	0.5.0	registry+https://github.com/rust-lang/crates.io-index	ed25519-dalek;openmls_traits;p256;rand 0.8.8;serde;tls_codec
openmls_rust_crypto	0.5.1	registry+https://github.com/rust-lang/crates.io-index	aes-gcm;chacha20poly1305;ed25519-dalek;hkdf 0.12.4;hmac 0.12.1;hpke-rs;hpke-rs-crypto;hpke-rs-rust-crypto;openmls_memory_storage;openmls_traits;p256;rand 0.8.8;rand_chacha 0.3.1;serde;sha2 0.10.9;thiserror 2.0.20;tls_codec
openssl-macros	0.1.1	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 2.0.119
ordered-float	5.5.0	registry+https://github.com/rust-lang/crates.io-index	num-traits
p256	0.13.2	registry+https://github.com/rust-lang/crates.io-index	ecdsa;elliptic-curve;primeorder;sha2 0.10.9
p384	0.13.1	registry+https://github.com/rust-lang/crates.io-index	elliptic-curve;primeorder
pango-sys	0.22.9	registry+https://github.com/rust-lang/crates.io-index	glib-sys;gobject-sys;libc;system-deps 9.0.0
pem-rfc7468	0.7.0	registry+https://github.com/rust-lang/crates.io-index	base64ct
pin-project	1.1.13	registry+https://github.com/rust-lang/crates.io-index	pin-project-internal
pin-project-internal	1.1.13	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 2.0.119
pin-project-lite	0.2.17	registry+https://github.com/rust-lang/crates.io-index	
platform	0.1.0	workspace/path	ashpd;block2 0.6.2;client-core;cpal;dirs;futures-lite;futures-util;getrandom 0.4.3;global-hotkey;gstreamer;gstreamer-app;gstreamer-video;gtk4;image;keyring;keyring-core;ksni;mac-usernotifications;model;notify-rust;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-core-media;objc2-core-video;objc2-foundation 0.3.2;objc2-io-surface;objc2-metal 0.3.2;objc2-user-notifications 0.3.2;objc2-video-toolbox;objc2-web-kit;rfd;serde_json;symphonia;tauri-winrt-notification;tempfile;tokio;url;wayland-backend;wayland-client;wayland-protocols;webkit6;wgpu;windows 0.61.3;windows-core 0.61.2;winit;wry;x11-dl;zbus;zbus-secret-service-keyring-store;zeroize
pollster	1.0.1	registry+https://github.com/rust-lang/crates.io-index	
powerfmt	0.2.0	registry+https://github.com/rust-lang/crates.io-index	
primeorder	0.13.6	registry+https://github.com/rust-lang/crates.io-index	elliptic-curve
pulseaudio	0.3.1	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;byteorder;enum-primitive-derive;futures;log;mio;num-traits;thiserror 1.0.69
qrcodegen	1.8.0	registry+https://github.com/rust-lang/crates.io-index	
rand	0.9.5	registry+https://github.com/rust-lang/crates.io-index	rand_chacha 0.9.0;rand_core 0.9.5
rand_chacha	0.9.0	registry+https://github.com/rust-lang/crates.io-index	ppv-lite86;rand_core 0.9.5
rand_core	0.9.5	registry+https://github.com/rust-lang/crates.io-index	getrandom 0.3.4
read-fonts	0.46.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;foldhash 0.2.0;font-types;once_cell;smallvec;yoke
realfft	3.5.0	registry+https://github.com/rust-lang/crates.io-index	rustfft
redox_syscall	0.9.4	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2
regex	1.13.1	registry+https://github.com/rust-lang/crates.io-index	aho-corasick;memchr;regex-automata;regex-syntax
regex-automata	0.4.18	registry+https://github.com/rust-lang/crates.io-index	aho-corasick;memchr;regex-syntax
regex-syntax	0.8.11	registry+https://github.com/rust-lang/crates.io-index	
replay-bench	0.1.0	workspace/path	client-core;model;test-support
resvg	0.48.1	registry+https://github.com/rust-lang/crates.io-index	bytemuck;log;pico-args;rgb;svgtypes;tiny-skia 0.12.0;usvg
rfc6979	0.4.0	registry+https://github.com/rust-lang/crates.io-index	hmac 0.12.1;subtle
roxmltree	0.21.1	registry+https://github.com/rust-lang/crates.io-index	memchr
rtrb	0.4.0	registry+https://github.com/rust-lang/crates.io-index	
rusqlite	0.41.1	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;fallible-iterator;fallible-streaming-iterator;hashlink;libsqlite3-sys;smallvec
rustls-pki-types	1.15.1	registry+https://github.com/rust-lang/crates.io-index	
sec1	0.7.3	registry+https://github.com/rust-lang/crates.io-index	base16ct;der;generic-array;pkcs8;subtle;zeroize
serde_json	1.0.151	registry+https://github.com/rust-lang/crates.io-index	itoa;memchr;serde;serde_core;zmij
serde_spanned	1.1.1	registry+https://github.com/rust-lang/crates.io-index	serde_core
serein	0.1.0	workspace/path	arboard;client-core;cpal;diagnostics;discord-api;discord-gateway;discord-protocol;discord-voice;eframe;egui-winit;extensions;find-msvc-tools;fontique 0.11.1;futures-util;getrandom 0.4.3;image;local-store;log;md4;model;opus2;platform;png;qrcodegen;rasterlottie;resvg;rtrb;semver;serde;serde_json;sha2 0.10.9;symphonia;test-support;time;tokio;tokio-tungstenite;ui;url;winit;wreq;zeroize;zip
session-cache	0.1.0	workspace/path	model
sha1	0.10.7	registry+https://github.com/rust-lang/crates.io-index	cfg-if;cpufeatures 0.2.17;digest 0.10.7
sha2	0.11.0	registry+https://github.com/rust-lang/crates.io-index	cfg-if;cpufeatures 0.3.1;digest 0.11.3
shlex	1.3.0	registry+https://github.com/rust-lang/crates.io-index	
siphasher	1.0.3	registry+https://github.com/rust-lang/crates.io-index	
skrifa	0.49.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;once_cell;read-fonts 0.46.0;smallvec;yoke
smallvec	1.16.5	registry+https://github.com/rust-lang/crates.io-index	
smithay-clipboard	0.7.3	workspace/path	libc;smithay-client-toolkit 0.20.0;wayland-backend
svgtypes	0.16.1	registry+https://github.com/rust-lang/crates.io-index	kurbo;siphasher
symphonia-bundle-flac	0.6.1	registry+https://github.com/rust-lang/crates.io-index	log;symphonia-common;symphonia-core;symphonia-metadata
symphonia-codec-alac	0.6.1	registry+https://github.com/rust-lang/crates.io-index	log;symphonia-common;symphonia-core
symphonia-format-isomp4	0.6.1	registry+https://github.com/rust-lang/crates.io-index	log;symphonia-common;symphonia-core;symphonia-metadata
syn	3.0.6	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;unicode-ident
system-deps	9.0.0	registry+https://github.com/rust-lang/crates.io-index	cfg-expr;heck;pkg-config;toml;version-compare
test-support	0.1.0	workspace/path	client-core;model
thiserror	2.0.20	registry+https://github.com/rust-lang/crates.io-index	thiserror-impl 2.0.20
thiserror-impl	2.0.20	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.6
tinystr	0.8.4	registry+https://github.com/rust-lang/crates.io-index	displaydoc;serde_core;zerovec
tokio-btls	0.5.6	git+https://github.com/0x676e67/btls?rev=129887582a538b8f4dcf371d15c953335312ca37#129887582a538b8f4dcf371d15c953335312ca37	btls;tokio
tokio-tungstenite	0.29.0	registry+https://github.com/rust-lang/crates.io-index	futures-util;log;tokio;tungstenite
tokio-util	0.7.19	registry+https://github.com/rust-lang/crates.io-index	bytes;futures-core;futures-sink;libc;pin-project-lite;tokio
toml	1.1.6+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	indexmap;serde_core;serde_spanned;toml_datetime;toml_parser;toml_writer;winnow
toml_datetime	1.1.1+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	serde_core
toml_edit	0.25.15+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	indexmap;toml_datetime;toml_parser;winnow
toml_parser	1.1.3+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	winnow
toml_writer	1.1.2+spec-1.1.0	registry+https://github.com/rust-lang/crates.io-index	
tower-http	0.7.1	registry+https://github.com/rust-lang/crates.io-index	async-compression;bitflags 2.13.2;bytes;futures-core;http;http-body;http-body-util;percent-encoding;pin-project-lite;tokio;tokio-util;tower-layer;tower-service
tray-debug	0.1.0	workspace/path	egui;image;ksni;platform;tokio;winit;zbus
tungstenite	0.29.0	registry+https://github.com/rust-lang/crates.io-index	bytes;data-encoding;http;httparse;log;rand 0.9.5;sha1;thiserror 2.0.20
typed-builder	0.23.2	registry+https://github.com/rust-lang/crates.io-index	typed-builder-macro
typed-builder-macro	0.23.2	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 2.0.119
typed-path	0.12.3	registry+https://github.com/rust-lang/crates.io-index	
ui	0.1.0	workspace/path	bytemuck;client-core;diagnostics;egui;extensions;fluent-templates;image;model;pulldown-cmark;ruzstd;skrifa;sys-locale;test-support;time;unicode-bidi;unicode-segmentation;url;zeroize
unicase	2.9.0	registry+https://github.com/rust-lang/crates.io-index	
unicode-ident	1.0.26	registry+https://github.com/rust-lang/crates.io-index	
unicode-width	0.2.2	registry+https://github.com/rust-lang/crates.io-index	
usvg	0.48.1	registry+https://github.com/rust-lang/crates.io-index	data-url;imagesize;kurbo;log;pico-args;roxmltree;simplecss;siphasher;strict-num;svgtypes;tiny-skia-path 0.12.0
utf8_iter	1.0.4	registry+https://github.com/rust-lang/crates.io-index	
uuid	1.26.1	registry+https://github.com/rust-lang/crates.io-index	getrandom 0.4.3;js-sys;serde_core;wasm-bindgen
vello_common	0.4.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;fearless_simd;fearless_simd_macros;guillotiere;log;peniko;png;smallvec;thiserror 2.0.20
vello_cpu	0.4.0	registry+https://github.com/rust-lang/crates.io-index	bytemuck;fearless_simd;fearless_simd_macros;glifo;hashbrown 0.17.1;png;vello_common
walkdir	2.5.0	registry+https://github.com/rust-lang/crates.io-index	same-file;winapi-util
want	0.3.1	registry+https://github.com/rust-lang/crates.io-index	try-lock
wasm-bindgen	0.2.128	registry+https://github.com/rust-lang/crates.io-index	cfg-if;once_cell;rustversion;wasm-bindgen-macro;wasm-bindgen-shared
wasm-bindgen-futures	0.4.78	registry+https://github.com/rust-lang/crates.io-index	js-sys;wasm-bindgen
wasm-bindgen-macro	0.2.128	registry+https://github.com/rust-lang/crates.io-index	quote;wasm-bindgen-macro-support
wasm-bindgen-macro-support	0.2.128	registry+https://github.com/rust-lang/crates.io-index	bumpalo;proc-macro2;quote;syn 3.0.6;wasm-bindgen-shared
wasm-bindgen-shared	0.2.128	registry+https://github.com/rust-lang/crates.io-index	unicode-ident
wasm-encoder	0.245.1	registry+https://github.com/rust-lang/crates.io-index	leb128fmt;wasmparser 0.245.1
wasmi	2.0.0	registry+https://github.com/rust-lang/crates.io-index	spin;wasmi_collections;wasmi_core;wasmi_ir;wasmparser 0.228.0
wasmi_collections	2.0.0	registry+https://github.com/rust-lang/crates.io-index	string-interner
wasmi_core	2.0.0	registry+https://github.com/rust-lang/crates.io-index	libm
wasmi_ir	2.0.0	registry+https://github.com/rust-lang/crates.io-index	wasmi_core
wasmparser	0.245.1	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;indexmap;semver
wast	245.0.1	registry+https://github.com/rust-lang/crates.io-index	bumpalo;leb128fmt;memchr;unicode-width;wasm-encoder
wat	1.245.1	registry+https://github.com/rust-lang/crates.io-index	wast
web-sys	0.3.105	registry+https://github.com/rust-lang/crates.io-index	js-sys;wasm-bindgen
webbrowser	1.2.4	registry+https://github.com/rust-lang/crates.io-index	jni 0.22.4;log;ndk-context;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-foundation 0.3.2;url;web-sys
wgpu	30.0.1	registry+https://github.com/rust-lang/crates.io-index	arrayvec;bitflags 2.13.2;bytemuck;cfg-if;cfg_aliases;document-features;hashbrown 0.17.1;js-sys;log;naga;parking_lot;portable-atomic;profiling;raw-window-handle;smallvec;static_assertions;wasm-bindgen;wasm-bindgen-futures;web-sys;wgpu-core;wgpu-hal;wgpu-types
wgpu-core	30.0.1	registry+https://github.com/rust-lang/crates.io-index	arrayvec;bit-set 0.10.0;bit-vec 0.9.1;bitflags 2.13.2;bytemuck;cfg_aliases;document-features;hashbrown 0.17.1;indexmap;log;naga;naga-types;once_cell;parking_lot;portable-atomic;profiling;raw-window-handle;rustc-hash 1.1.0;smallvec;thiserror 2.0.20;wgpu-core-deps-apple;wgpu-core-deps-emscripten;wgpu-core-deps-wasm;wgpu-core-deps-windows-linux-android;wgpu-hal;wgpu-naga-bridge;wgpu-types
wgpu-core-deps-apple	30.0.1	registry+https://github.com/rust-lang/crates.io-index	wgpu-hal
wgpu-core-deps-emscripten	30.0.1	registry+https://github.com/rust-lang/crates.io-index	wgpu-hal
wgpu-core-deps-wasm	30.0.1	registry+https://github.com/rust-lang/crates.io-index	wgpu-hal
wgpu-core-deps-windows-linux-android	30.0.1	registry+https://github.com/rust-lang/crates.io-index	wgpu-hal
wgpu-hal	30.0.1	registry+https://github.com/rust-lang/crates.io-index	android_system_properties;arrayvec;ash;bit-set 0.10.0;bitflags 2.13.2;block2 0.6.2;bytemuck;cfg-if;cfg_aliases;glow;glutin_wgl_sys;gpu-allocator;hashbrown 0.17.1;js-sys;khronos-egl;libc;libloading;log;naga;naga-types;ndk-sys;objc2 0.6.5;objc2-core-foundation;objc2-core-graphics;objc2-foundation 0.3.2;objc2-metal 0.3.2;objc2-quartz-core 0.3.2;once_cell;ordered-float;parking_lot;portable-atomic;portable-atomic-util;profiling;range-alloc;raw-window-handle;raw-window-metal;renderdoc-sys;smallvec;static_assertions;thiserror 2.0.20;wasm-bindgen;wayland-sys;web-sys;wgpu-naga-bridge;wgpu-types;windows 0.62.2;windows-core 0.62.2;windows-result 0.4.1
wgpu-naga-bridge	30.0.1	registry+https://github.com/rust-lang/crates.io-index	naga;wgpu-types
wgpu-types	30.0.1	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;bytemuck;js-sys;log;naga-types;raw-window-handle;static_assertions;web-sys
winnow	1.0.4	registry+https://github.com/rust-lang/crates.io-index	memchr
wl-clipboard-rs	0.9.3	registry+https://github.com/rust-lang/crates.io-index	libc;log;os_pipe;rustix 1.1.6;thiserror 2.0.20;tree_magic_mini;wayland-backend;wayland-client;wayland-protocols;wayland-protocols-wlr
wreq	0.16.1	git+https://github.com/0x676e67/wreq?rev=cd76bcdf1307153de289d34e072528bdf0510a3b#cd76bcdf1307153de289d34e072528bdf0510a3b	btls;btls-sys;bytes;chromium-roots;cookie;futures-util;http;http-body;http-body-util;http2;httparse;ipnet;libc;lru;percent-encoding;pin-project-lite;serde;serde_json;socket2;sync_wrapper;tokio;tokio-btls;tokio-tungstenite;tokio-util;tower;tower-http;url;wreq-proto;wreq-rt
wreq-proto	0.2.6	registry+https://github.com/rust-lang/crates.io-index	bytes;futures-channel;futures-util;http;http-body;http2;httparse;pin-project-lite;smallvec;tokio;tokio-util;want
wreq-rt	0.2.2-rc.4	registry+https://github.com/rust-lang/crates.io-index	pin-project-lite;tokio;wreq-proto
wreq-util	0.2.0	git+https://github.com/0x676e67/wreq-util?rev=917d2581d6761a94db66466caa6c2eb4d4cdbd43#917d2581d6761a94db66466caa6c2eb4d4cdbd43	brotli 9.1.3;flate2;typed-builder;wreq;zstd
x25519-dalek	2.0.1	registry+https://github.com/rust-lang/crates.io-index	curve25519-dalek;rand_core 0.6.4;serde;zeroize
xtask	0.1.0	workspace/path	client-core;model;serde_json;test-support
yoke	0.8.3	registry+https://github.com/rust-lang/crates.io-index	stable_deref_trait;yoke-derive;zerofrom
zbus_names	4.3.4	registry+https://github.com/rust-lang/crates.io-index	serde;winnow;zvariant
zcheapstr	1.1.0	registry+https://github.com/rust-lang/crates.io-index	serde
zerocopy	0.8.57	registry+https://github.com/rust-lang/crates.io-index	zerocopy-derive
zerocopy-derive	0.8.57	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 2.0.119
zeroize	1.9.0	registry+https://github.com/rust-lang/crates.io-index	zeroize_derive
zerovec	0.11.8	registry+https://github.com/rust-lang/crates.io-index	serde;yoke;zerofrom;zerovec-derive
zerovec-derive	0.11.6	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.6
zip	9.0.5	registry+https://github.com/rust-lang/crates.io-index	crc32fast;flate2;indexmap;memchr;nix;typed-path
zstd	0.14.3	registry+https://github.com/rust-lang/crates.io-index	zstd-safe
zstd-safe	8.2.0	registry+https://github.com/rust-lang/crates.io-index	zstd-sys
zstd-sys	2.1.2+zstd.1.5.7	registry+https://github.com/rust-lang/crates.io-index	cc;pkg-config
zvariant	5.15.0	registry+https://github.com/rust-lang/crates.io-index	endi;enumflags2;serde;winnow;zcheapstr;zvariant_derive;zvariant_utils
zvariant_derive	5.15.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro-crate;proc-macro2;quote;syn 3.0.6;zvariant_utils
```

### Shared identity, different lock edges (124)

```tsv
name	version	source	nu_deps	upstream_deps
accesskit_ios	0.2.2	registry+https://github.com/rust-lang/crates.io-index	accesskit;accesskit_consumer;hashbrown 0.17.1;objc2 0.5.3;objc2-foundation 0.2.2;objc2-ui-kit 0.2.2	accesskit;accesskit_consumer;hashbrown 0.17.1;objc2 0.5.2;objc2-foundation 0.2.2;objc2-ui-kit 0.2.2
accesskit_macos	0.27.2	registry+https://github.com/rust-lang/crates.io-index	accesskit;accesskit_consumer;hashbrown 0.17.1;objc2 0.5.3;objc2-app-kit 0.2.2;objc2-foundation 0.2.2	accesskit;accesskit_consumer;hashbrown 0.17.1;objc2 0.5.2;objc2-app-kit 0.2.2;objc2-foundation 0.2.2
accesskit_unix	0.24.1	registry+https://github.com/rust-lang/crates.io-index	accesskit;accesskit_atspi_common;async-channel;async-executor;async-task;atspi;futures-lite;futures-util;serde;zbus 5.19.0	accesskit;accesskit_atspi_common;async-channel;async-executor;async-task;atspi;futures-lite;futures-util;serde;zbus
aes-gcm	0.10.3	registry+https://github.com/rust-lang/crates.io-index	aead 0.5.2;aes 0.8.4;cipher 0.4.4;ctr 0.9.2;ghash 0.5.1;subtle	aead;aes 0.8.4;cipher 0.4.4;ctr;ghash;subtle
android-activity	0.6.1	registry+https://github.com/rust-lang/crates.io-index	android-properties;bitflags 2.13.2;cc;jni 0.22.4;libc;log;ndk;ndk-context;ndk-sys;num_enum;thiserror 2.0.21	android-properties;bitflags 2.13.2;cc;jni 0.22.4;libc;log;ndk;ndk-context;ndk-sys;num_enum;thiserror 2.0.20
arboard	3.7.0	registry+https://github.com/rust-lang/crates.io-index	clipboard-win;image;log;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-core-graphics;objc2-foundation 0.3.2;parking_lot;percent-encoding;windows-sys 0.61.2;wl-clipboard-rs;x11rb	clipboard-win;image;log;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-core-graphics;objc2-foundation 0.3.2;parking_lot;percent-encoding;windows-sys 0.52.0;wl-clipboard-rs;x11rb
ash	0.38.0+1.3.281	registry+https://github.com/rust-lang/crates.io-index	libloading 0.8.9	libloading
ashpd	0.13.13	registry+https://github.com/rust-lang/crates.io-index	enumflags2;futures-util;getrandom 0.4.3;serde;tokio;zbus 5.19.0	enumflags2;futures-util;getrandom 0.4.3;serde;serde_repr;tokio;zbus
async-trait	0.1.92	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
atspi-common	0.13.0	registry+https://github.com/rust-lang/crates.io-index	enumflags2;serde;static_assertions;zbus 5.19.0;zbus-lockstep;zbus-lockstep-macros;zbus_names;zvariant	enumflags2;serde;static_assertions;zbus;zbus-lockstep;zbus-lockstep-macros;zbus_names;zvariant
atspi-proxies	0.13.0	registry+https://github.com/rust-lang/crates.io-index	atspi-common;serde;zbus 5.19.0	atspi-common;serde;zbus
block2	0.5.1	registry+https://github.com/rust-lang/crates.io-index	objc2 0.5.3	objc2 0.5.2
block2	0.6.2	registry+https://github.com/rust-lang/crates.io-index	objc2 0.6.4	objc2 0.6.5
bytemuck_derive	1.12.1	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
cairo-sys-rs	0.22.9	registry+https://github.com/rust-lang/crates.io-index	glib-sys;libc;system-deps 9.0.1	glib-sys;libc;system-deps 9.0.0
calloop-wayland-source	0.4.1	registry+https://github.com/rust-lang/crates.io-index	calloop 0.14.5;rustix 1.1.6;wayland-backend;wayland-client	calloop 0.14.4;rustix 1.1.6;wayland-backend;wayland-client
chacha20poly1305	0.10.1	registry+https://github.com/rust-lang/crates.io-index	aead 0.5.2;chacha20 0.9.1;cipher 0.4.4;poly1305 0.8.0;zeroize	aead;chacha20;cipher 0.4.4;poly1305;zeroize
cipher	0.5.2	registry+https://github.com/rust-lang/crates.io-index	block-buffer 0.12.1;crypto-common 0.2.2;inout 0.2.6	crypto-common 0.2.2;inout 0.2.2
cpal	0.18.2	registry+https://github.com/rust-lang/crates.io-index	alsa;block2 0.6.2;coreaudio-rs;dasp_sample;futures;jni 0.22.4;js-sys;libc;mach2;ndk;ndk-context;num-derive;num-traits;objc2 0.6.4;objc2-audio-toolbox;objc2-avf-audio;objc2-core-audio;objc2-core-audio-types;objc2-core-foundation;objc2-foundation 0.3.2;portable-atomic;pulseaudio;web-sys;windows 0.62.2;windows-core 0.62.2	alsa;block2 0.6.2;coreaudio-rs;dasp_sample;futures;jni 0.22.4;js-sys;libc;mach2;ndk;ndk-context;num-derive;num-traits;objc2 0.6.5;objc2-audio-toolbox;objc2-avf-audio;objc2-core-audio;objc2-core-audio-types;objc2-core-foundation;objc2-foundation 0.3.2;portable-atomic;pulseaudio;web-sys;windows 0.62.2;windows-core 0.62.2
crypto-common	0.2.2	registry+https://github.com/rust-lang/crates.io-index	getrandom 0.4.3;hybrid-array;rand_core 0.10.1	hybrid-array
cssparser-macros	0.7.1	registry+https://github.com/rust-lang/crates.io-index	quote;syn 3.0.10	quote;syn 3.0.6
curve25519-dalek	4.1.3	registry+https://github.com/rust-lang/crates.io-index	cfg-if;cpufeatures 0.2.17;curve25519-dalek-derive;digest 0.10.7;fiat-crypto 0.2.9;rustc_version;subtle;zeroize	cfg-if;cpufeatures 0.2.17;curve25519-dalek-derive;digest 0.10.7;fiat-crypto;rustc_version;subtle;zeroize
davey	0.1.4	workspace/path	aead 0.5.2;aes 0.8.4;cipher 0.4.4;ctr 0.9.2;ghash 0.5.1;hex-literal;hmac 0.12.1;num-derive;num-traits;openmls;openmls_basic_credential;openmls_rust_crypto;p256;rand 0.10.4;scrypt;sha2 0.10.9;subtle;thiserror 2.0.21;tracing	aead;aes 0.8.4;cipher 0.4.4;ctr;ghash;hex-literal;hmac 0.12.1;num-derive;num-traits;openmls;openmls_basic_credential;openmls_rust_crypto;p256;rand 0.8.8;scrypt;sha2 0.10.9;subtle;thiserror 2.0.20;tracing
der	0.7.10	registry+https://github.com/rust-lang/crates.io-index	const-oid 0.9.6;zeroize	const-oid 0.9.6;pem-rfc7468;zeroize
digest	0.10.7	registry+https://github.com/rust-lang/crates.io-index	block-buffer 0.10.4;crypto-common 0.1.7;subtle	block-buffer 0.10.4;const-oid 0.9.6;crypto-common 0.1.7;subtle
digest	0.11.3	registry+https://github.com/rust-lang/crates.io-index	block-buffer 0.12.1;const-oid 0.10.3;crypto-common 0.2.2;ctutils	block-buffer 0.12.1;const-oid 0.10.2;crypto-common 0.2.2;ctutils
dispatch2	0.3.1	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.6.2;libc;objc2 0.6.4	bitflags 2.13.2;block2 0.6.2;libc;objc2 0.6.5
displaydoc	0.2.7	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
dlib	0.5.3	registry+https://github.com/rust-lang/crates.io-index	libloading 0.8.9	libloading
ed25519	2.2.3	registry+https://github.com/rust-lang/crates.io-index	pkcs8 0.10.2;signature 2.2.0	pkcs8;signature
ed25519-dalek	2.2.0	registry+https://github.com/rust-lang/crates.io-index	curve25519-dalek 4.1.3;ed25519;rand_core 0.6.4;serde;sha2 0.10.9;subtle;zeroize	curve25519-dalek;ed25519;rand_core 0.6.4;serde;sha2 0.10.9;subtle;zeroize
fluent-syntax	0.12.0	registry+https://github.com/rust-lang/crates.io-index	memchr;thiserror 2.0.21	memchr;thiserror 2.0.20
fluent-templates	0.15.1	registry+https://github.com/rust-lang/crates.io-index	fluent-bundle;fluent-langneg;fluent-syntax;fluent-template-macros;intl-memoizer;log;thiserror 2.0.21;unic-langid;walkdir	fluent-bundle;fluent-langneg;fluent-syntax;fluent-template-macros;intl-memoizer;log;thiserror 2.0.20;unic-langid;walkdir
fontique	0.11.1	registry+https://github.com/rust-lang/crates.io-index	hashbrown 0.17.1;linebender_resource_handle;memmap2;objc2 0.6.4;objc2-core-foundation;objc2-core-text;objc2-foundation 0.3.2;parlance;read-fonts 0.41.0;roxmltree;smallvec;windows 0.62.2;windows-core 0.62.2;yeslogic-fontconfig-sys	hashbrown 0.17.1;linebender_resource_handle;memmap2;objc2 0.6.5;objc2-core-foundation;objc2-core-text;objc2-foundation 0.3.2;parlance;read-fonts 0.41.0;roxmltree;smallvec;windows 0.62.2;windows-core 0.62.2;yeslogic-fontconfig-sys
foreign-types-macros	0.2.4	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
futures-macro	0.3.34	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
gdk-pixbuf-sys	0.22.9	registry+https://github.com/rust-lang/crates.io-index	gio-sys;glib-sys;gobject-sys;libc;system-deps 9.0.1	gio-sys;glib-sys;gobject-sys;libc;system-deps 9.0.0
gdk4-sys	0.11.5	registry+https://github.com/rust-lang/crates.io-index	cairo-sys-rs;gdk-pixbuf-sys;gio-sys;glib-sys;gobject-sys;libc;pango-sys;pkg-config;system-deps 9.0.1	cairo-sys-rs;gdk-pixbuf-sys;gio-sys;glib-sys;gobject-sys;libc;pango-sys;pkg-config;system-deps 9.0.0
generic-array	0.14.7	registry+https://github.com/rust-lang/crates.io-index	typenum;version_check	typenum;version_check;zeroize
getrandom	0.2.17	registry+https://github.com/rust-lang/crates.io-index	cfg-if;js-sys;libc;wasi;wasm-bindgen	cfg-if;libc;wasi
getrandom	0.4.3	registry+https://github.com/rust-lang/crates.io-index	cfg-if;js-sys;libc;r-efi 6.0.0;rand_core 0.10.1;wasm-bindgen	cfg-if;libc;r-efi 6.0.0
ghash	0.5.1	registry+https://github.com/rust-lang/crates.io-index	opaque-debug;polyval 0.6.2	opaque-debug;polyval
global-hotkey	0.8.0	registry+https://github.com/rust-lang/crates.io-index	crossbeam-channel;keyboard-types;objc2 0.6.4;objc2-app-kit 0.3.2;once_cell;thiserror 2.0.21;windows-sys 0.59.0;x11rb;xkeysym	crossbeam-channel;keyboard-types;objc2 0.6.5;objc2-app-kit 0.3.2;once_cell;thiserror 2.0.20;windows-sys 0.59.0;x11rb;xkeysym
glutin	0.32.3	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;cfg_aliases;cgl;dispatch2;glutin_egl_sys;glutin_glx_sys;glutin_wgl_sys;libloading 0.8.9;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-foundation 0.3.2;once_cell;raw-window-handle;wayland-sys;windows-sys 0.52.0;x11-dl	bitflags 2.13.2;cfg_aliases;cgl;dispatch2;glutin_egl_sys;glutin_glx_sys;glutin_wgl_sys;libloading;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-foundation 0.3.2;once_cell;raw-window-handle;wayland-sys;windows-sys 0.52.0;x11-dl
gobject-sys	0.22.9	registry+https://github.com/rust-lang/crates.io-index	glib-sys;libc;system-deps 9.0.1	glib-sys;libc;system-deps 9.0.0
gpu-allocator	0.28.0	workspace/path	ash;hashbrown 0.16.1;log;presser;thiserror 2.0.21;windows 0.62.2	ash;hashbrown 0.16.1;log;presser;thiserror 2.0.20;windows 0.62.2
graphene-sys	0.22.9	registry+https://github.com/rust-lang/crates.io-index	glib-sys;libc;system-deps 9.0.1	glib-sys;libc;system-deps 9.0.0
gsk4-sys	0.11.5	registry+https://github.com/rust-lang/crates.io-index	cairo-sys-rs;gdk4-sys;glib-sys;gobject-sys;graphene-sys;libc;pango-sys;system-deps 9.0.1	cairo-sys-rs;gdk4-sys;glib-sys;gobject-sys;graphene-sys;libc;pango-sys;system-deps 9.0.0
gtk4-macros	0.11.5	registry+https://github.com/rust-lang/crates.io-index	proc-macro-crate;proc-macro2;quote;syn 3.0.10	proc-macro-crate;proc-macro2;quote;syn 3.0.6
gtk4-sys	0.11.5	registry+https://github.com/rust-lang/crates.io-index	cairo-sys-rs;gdk-pixbuf-sys;gdk4-sys;gio-sys;glib-sys;gobject-sys;graphene-sys;gsk4-sys;libc;pango-sys;system-deps 9.0.1	cairo-sys-rs;gdk-pixbuf-sys;gdk4-sys;gio-sys;glib-sys;gobject-sys;graphene-sys;gsk4-sys;libc;pango-sys;system-deps 9.0.0
hybrid-array	0.4.15	registry+https://github.com/rust-lang/crates.io-index	subtle;typenum;zeroize	typenum
jni	0.22.4	registry+https://github.com/rust-lang/crates.io-index	cfg-if;combine;jni-macros;jni-sys 0.4.1;log;simd_cesu8;thiserror 2.0.21;walkdir;windows-link 0.2.1	cfg-if;combine;jni-macros;jni-sys 0.4.1;log;simd_cesu8;thiserror 2.0.20;walkdir;windows-link 0.2.1
khronos-egl	6.0.0	registry+https://github.com/rust-lang/crates.io-index	libc;libloading 0.8.9;pkg-config	libc;libloading;pkg-config
mac-notification-sys	0.6.15	registry+https://github.com/rust-lang/crates.io-index	cc;log;objc2 0.6.4;objc2-foundation 0.3.2;time;uuid	cc;log;objc2 0.6.5;objc2-foundation 0.3.2;time;uuid
mac-usernotifications	0.3.1	registry+https://github.com/rust-lang/crates.io-index	block2 0.6.2;futures-channel;futures-lite;futures-timer;log;objc2 0.6.4;objc2-core-foundation;objc2-foundation 0.3.2;objc2-user-notifications 0.3.2;thiserror 2.0.21	block2 0.6.2;futures-channel;futures-lite;futures-timer;log;objc2 0.6.5;objc2-core-foundation;objc2-foundation 0.3.2;objc2-user-notifications 0.3.2;thiserror 2.0.20
objc2-app-kit	0.2.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.5.1;libc;objc2 0.5.3;objc2-core-data;objc2-core-image;objc2-foundation 0.2.2;objc2-quartz-core 0.2.2	bitflags 2.13.2;block2 0.5.1;libc;objc2 0.5.2;objc2-core-data;objc2-core-image;objc2-foundation 0.2.2;objc2-quartz-core 0.2.2
objc2-app-kit	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.6.2;objc2 0.6.4;objc2-core-foundation;objc2-core-graphics;objc2-foundation 0.3.2	bitflags 2.13.2;block2 0.6.2;objc2 0.6.5;objc2-core-foundation;objc2-core-graphics;objc2-foundation 0.3.2
objc2-audio-toolbox	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;libc;objc2 0.6.4;objc2-core-audio;objc2-core-audio-types;objc2-core-foundation;objc2-foundation 0.3.2	bitflags 2.13.2;libc;objc2 0.6.5;objc2-core-audio;objc2-core-audio-types;objc2-core-foundation;objc2-foundation 0.3.2
objc2-av-foundation	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.6.2;dispatch2;objc2 0.6.4;objc2-core-media;objc2-foundation 0.3.2	bitflags 2.13.2;block2 0.6.2;dispatch2;objc2 0.6.5;objc2-core-media;objc2-foundation 0.3.2
objc2-avf-audio	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;objc2 0.6.4;objc2-foundation 0.3.2	bitflags 2.13.2;objc2 0.6.5;objc2-foundation 0.3.2
objc2-cloud-kit	0.2.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.5.1;objc2 0.5.3;objc2-core-location 0.2.2;objc2-foundation 0.2.2	bitflags 2.13.2;block2 0.5.1;objc2 0.5.2;objc2-core-location 0.2.2;objc2-foundation 0.2.2
objc2-contacts	0.2.2	registry+https://github.com/rust-lang/crates.io-index	block2 0.5.1;objc2 0.5.3;objc2-foundation 0.2.2	block2 0.5.1;objc2 0.5.2;objc2-foundation 0.2.2
objc2-core-audio	0.3.2	registry+https://github.com/rust-lang/crates.io-index	dispatch2;objc2 0.6.4;objc2-core-audio-types;objc2-core-foundation;objc2-foundation 0.3.2	dispatch2;objc2 0.6.5;objc2-core-audio-types;objc2-core-foundation;objc2-foundation 0.3.2
objc2-core-audio-types	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;objc2 0.6.4	bitflags 2.13.2;objc2 0.6.5
objc2-core-data	0.2.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.5.1;objc2 0.5.3;objc2-foundation 0.2.2	bitflags 2.13.2;block2 0.5.1;objc2 0.5.2;objc2-foundation 0.2.2
objc2-core-foundation	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.6.2;dispatch2;libc;objc2 0.6.4	bitflags 2.13.2;block2 0.6.2;dispatch2;libc;objc2 0.6.5
objc2-core-graphics	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;dispatch2;objc2 0.6.4;objc2-core-foundation;objc2-io-surface	bitflags 2.13.2;dispatch2;objc2 0.6.5;objc2-core-foundation;objc2-io-surface
objc2-core-image	0.2.2	registry+https://github.com/rust-lang/crates.io-index	block2 0.5.1;objc2 0.5.3;objc2-foundation 0.2.2;objc2-metal 0.2.2	block2 0.5.1;objc2 0.5.2;objc2-foundation 0.2.2;objc2-metal 0.2.2
objc2-core-location	0.2.2	registry+https://github.com/rust-lang/crates.io-index	block2 0.5.1;objc2 0.5.3;objc2-contacts;objc2-foundation 0.2.2	block2 0.5.1;objc2 0.5.2;objc2-contacts;objc2-foundation 0.2.2
objc2-core-location	0.3.2	registry+https://github.com/rust-lang/crates.io-index	objc2 0.6.4;objc2-foundation 0.3.2	objc2 0.6.5;objc2-foundation 0.3.2
objc2-core-media	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;dispatch2;objc2 0.6.4;objc2-core-audio;objc2-core-audio-types;objc2-core-foundation;objc2-core-video	bitflags 2.13.2;dispatch2;objc2 0.6.5;objc2-core-audio;objc2-core-audio-types;objc2-core-foundation;objc2-core-video
objc2-core-video	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;objc2 0.6.4;objc2-core-foundation;objc2-core-graphics;objc2-io-surface	bitflags 2.13.2;objc2 0.6.5;objc2-core-foundation;objc2-core-graphics;objc2-io-surface
objc2-foundation	0.2.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.5.1;dispatch;libc;objc2 0.5.3	bitflags 2.13.2;block2 0.5.1;dispatch;libc;objc2 0.5.2
objc2-foundation	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.6.2;libc;objc2 0.6.4;objc2-core-foundation	bitflags 2.13.2;block2 0.6.2;libc;objc2 0.6.5;objc2-core-foundation
objc2-io-surface	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;objc2 0.6.4;objc2-core-foundation	bitflags 2.13.2;objc2 0.6.5;objc2-core-foundation
objc2-link-presentation	0.2.2	registry+https://github.com/rust-lang/crates.io-index	block2 0.5.1;objc2 0.5.3;objc2-app-kit 0.2.2;objc2-foundation 0.2.2	block2 0.5.1;objc2 0.5.2;objc2-app-kit 0.2.2;objc2-foundation 0.2.2
objc2-metal	0.2.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.5.1;objc2 0.5.3;objc2-foundation 0.2.2	bitflags 2.13.2;block2 0.5.1;objc2 0.5.2;objc2-foundation 0.2.2
objc2-metal	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.6.2;objc2 0.6.4;objc2-foundation 0.3.2	bitflags 2.13.2;block2 0.6.2;objc2 0.6.5;objc2-foundation 0.3.2;objc2-io-surface
objc2-quartz-core	0.2.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.5.1;objc2 0.5.3;objc2-foundation 0.2.2;objc2-metal 0.2.2	bitflags 2.13.2;block2 0.5.1;objc2 0.5.2;objc2-foundation 0.2.2;objc2-metal 0.2.2
objc2-quartz-core	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;objc2 0.6.4;objc2-core-foundation;objc2-core-graphics;objc2-foundation 0.3.2;objc2-metal 0.3.2	bitflags 2.13.2;objc2 0.6.5;objc2-core-foundation;objc2-core-graphics;objc2-foundation 0.3.2;objc2-metal 0.3.2
objc2-symbols	0.2.2	registry+https://github.com/rust-lang/crates.io-index	objc2 0.5.3;objc2-foundation 0.2.2	objc2 0.5.2;objc2-foundation 0.2.2
objc2-ui-kit	0.2.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.5.1;objc2 0.5.3;objc2-cloud-kit;objc2-core-data;objc2-core-image;objc2-core-location 0.2.2;objc2-foundation 0.2.2;objc2-link-presentation;objc2-quartz-core 0.2.2;objc2-symbols;objc2-uniform-type-identifiers;objc2-user-notifications 0.2.2	bitflags 2.13.2;block2 0.5.1;objc2 0.5.2;objc2-cloud-kit;objc2-core-data;objc2-core-image;objc2-core-location 0.2.2;objc2-foundation 0.2.2;objc2-link-presentation;objc2-quartz-core 0.2.2;objc2-symbols;objc2-uniform-type-identifiers;objc2-user-notifications 0.2.2
objc2-ui-kit	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;objc2 0.6.4;objc2-core-foundation;objc2-foundation 0.3.2	bitflags 2.13.2;objc2 0.6.5;objc2-core-foundation;objc2-foundation 0.3.2
objc2-uniform-type-identifiers	0.2.2	registry+https://github.com/rust-lang/crates.io-index	block2 0.5.1;objc2 0.5.3;objc2-foundation 0.2.2	block2 0.5.1;objc2 0.5.2;objc2-foundation 0.2.2
objc2-user-notifications	0.2.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.5.1;objc2 0.5.3;objc2-core-location 0.2.2;objc2-foundation 0.2.2	bitflags 2.13.2;block2 0.5.1;objc2 0.5.2;objc2-core-location 0.2.2;objc2-foundation 0.2.2
objc2-user-notifications	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.6.2;objc2 0.6.4;objc2-core-location 0.3.2;objc2-foundation 0.3.2	bitflags 2.13.2;block2 0.6.2;objc2 0.6.5;objc2-core-location 0.3.2;objc2-foundation 0.3.2
objc2-video-toolbox	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;objc2 0.6.4;objc2-core-foundation;objc2-core-graphics;objc2-core-media;objc2-core-video	bitflags 2.13.2;objc2 0.6.5;objc2-core-foundation;objc2-core-graphics;objc2-core-media;objc2-core-video
objc2-web-kit	0.3.2	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;block2 0.6.2;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-foundation 0.3.2	bitflags 2.13.2;block2 0.6.2;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-foundation 0.3.2
openmls	0.8.1	registry+https://github.com/rust-lang/crates.io-index	log;openmls_traits;rayon;serde;serde_bytes;thiserror 2.0.21;tls_codec;zeroize	log;openmls_traits;rayon;serde;serde_bytes;thiserror 2.0.20;tls_codec;zeroize
openmls_memory_storage	0.5.0	registry+https://github.com/rust-lang/crates.io-index	log;openmls_traits;serde;serde_json;thiserror 2.0.21	log;openmls_traits;serde;serde_json;thiserror 2.0.20
os_pipe	1.2.3	registry+https://github.com/rust-lang/crates.io-index	libc;windows-sys 0.61.2	libc;windows-sys 0.45.0
pkcs8	0.10.2	registry+https://github.com/rust-lang/crates.io-index	der 0.7.10;spki 0.7.3	der;spki
poly1305	0.8.0	registry+https://github.com/rust-lang/crates.io-index	cpufeatures 0.2.17;opaque-debug;universal-hash 0.5.1	cpufeatures 0.2.17;opaque-debug;universal-hash
polyval	0.6.2	registry+https://github.com/rust-lang/crates.io-index	cfg-if;cpufeatures 0.2.17;opaque-debug;universal-hash 0.5.1	cfg-if;cpufeatures 0.2.17;opaque-debug;universal-hash
rasterlottie	0.2.2	registry+https://github.com/rust-lang/crates.io-index	rustc-hash 2.1.3;serde;serde_json;thiserror 2.0.21;tiny-skia 0.12.0	rustc-hash 2.1.3;serde;serde_json;thiserror 2.0.20;tiny-skia 0.12.0
raw-window-metal	1.1.0	registry+https://github.com/rust-lang/crates.io-index	objc2 0.6.4;objc2-core-foundation;objc2-foundation 0.3.2;objc2-quartz-core 0.3.2	objc2 0.6.5;objc2-core-foundation;objc2-foundation 0.3.2;objc2-quartz-core 0.3.2
redox_users	0.5.3	registry+https://github.com/rust-lang/crates.io-index	libredox;thiserror 2.0.21	libredox;thiserror 2.0.20
rfd	0.17.2	registry+https://github.com/rust-lang/crates.io-index	block2 0.6.2;dispatch2;js-sys;libc;log;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-foundation 0.3.2;percent-encoding;pollster 0.4.0;raw-window-handle;wasm-bindgen;wasm-bindgen-futures;wayland-backend;wayland-client;wayland-protocols;web-sys;windows-sys 0.61.2	block2 0.6.2;dispatch2;js-sys;libc;log;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-foundation 0.3.2;percent-encoding;pollster 0.4.0;raw-window-handle;wasm-bindgen;wasm-bindgen-futures;wayland-backend;wayland-client;wayland-protocols;web-sys;windows-sys 0.61.2
rustix	0.38.44	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;errno;libc;linux-raw-sys 0.4.15;windows-sys 0.59.0	bitflags 2.13.2;errno;libc;linux-raw-sys 0.4.15;windows-sys 0.52.0
rustix	1.1.6	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;errno;libc;linux-raw-sys 0.12.1;windows-sys 0.61.2	bitflags 2.13.2;errno;libc;linux-raw-sys 0.12.1;windows-sys 0.52.0
secret-service	5.2.0	registry+https://github.com/rust-lang/crates.io-index	aes 0.9.4;cbc;futures-util;getrandom 0.4.3;hkdf 0.13.0;hybrid-array;num;once_cell;serde;sha2 0.11.1;zbus 5.19.0	aes 0.9.3;cbc;futures-util;getrandom 0.4.3;hkdf 0.13.0;hybrid-array;num;once_cell;serde;sha2 0.11.0;zbus
serde_derive	1.0.229	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
serde_repr	0.1.21	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
signature	2.2.0	registry+https://github.com/rust-lang/crates.io-index	rand_core 0.6.4	digest 0.10.7;rand_core 0.6.4
smithay-client-toolkit	0.20.0	registry+https://github.com/rust-lang/crates.io-index	bitflags 2.13.2;calloop 0.14.5;calloop-wayland-source 0.4.1;cursor-icon;libc;log;memmap2;rustix 1.1.6;thiserror 2.0.21;wayland-backend;wayland-client;wayland-csd-frame;wayland-cursor;wayland-protocols;wayland-protocols-experimental;wayland-protocols-misc;wayland-protocols-wlr;wayland-scanner;xkeysym	bitflags 2.13.2;calloop 0.14.4;calloop-wayland-source 0.4.1;cursor-icon;libc;log;memmap2;rustix 1.1.6;thiserror 2.0.20;wayland-backend;wayland-client;wayland-csd-frame;wayland-cursor;wayland-protocols;wayland-protocols-experimental;wayland-protocols-misc;wayland-protocols-wlr;wayland-scanner;xkeysym
spki	0.7.3	registry+https://github.com/rust-lang/crates.io-index	base64ct;der 0.7.10	base64ct;der
symphonia	0.6.1	registry+https://github.com/rust-lang/crates.io-index	lazy_static;symphonia-bundle-mp3;symphonia-codec-aac;symphonia-codec-pcm;symphonia-codec-vorbis;symphonia-core;symphonia-format-ogg;symphonia-format-riff;symphonia-metadata	lazy_static;symphonia-bundle-flac;symphonia-bundle-mp3;symphonia-codec-aac;symphonia-codec-alac;symphonia-codec-pcm;symphonia-codec-vorbis;symphonia-core;symphonia-format-isomp4;symphonia-format-ogg;symphonia-format-riff;symphonia-metadata
synstructure	0.14.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
tauri-winrt-notification	0.7.3	registry+https://github.com/rust-lang/crates.io-index	thiserror 2.0.21;windows 0.61.3;windows-version	thiserror 2.0.20;windows 0.61.3;windows-version
tempfile	3.27.0	registry+https://github.com/rust-lang/crates.io-index	fastrand;getrandom 0.4.3;once_cell;rustix 1.1.6;windows-sys 0.61.2	fastrand;getrandom 0.4.3;once_cell;rustix 1.1.6;windows-sys 0.52.0
tokio-macros	2.7.2	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10	proc-macro2;quote;syn 3.0.6
tree_magic_mini	3.2.2	registry+https://github.com/rust-lang/crates.io-index	memchr;nom;petgraph	memchr;nom 8.0.0;petgraph
webview2-com-sys	0.39.1	registry+https://github.com/rust-lang/crates.io-index	thiserror 2.0.21;windows 0.62.2;windows-core 0.62.2	thiserror 2.0.20;windows 0.62.2;windows-core 0.62.2
winapi-util	0.1.11	registry+https://github.com/rust-lang/crates.io-index	windows-sys 0.61.2	windows-sys 0.52.0
windows-capture	2.0.1	registry+https://github.com/rust-lang/crates.io-index	parking_lot;rayon;thiserror 2.0.21;windows 0.62.2;windows-future 0.3.2	parking_lot;rayon;thiserror 2.0.20;windows 0.62.2;windows-future 0.3.2
winit	0.30.13	registry+https://github.com/rust-lang/crates.io-index	ahash;android-activity;atomic-waker;bitflags 2.13.2;block2 0.5.1;bytemuck;calloop 0.13.0;cfg_aliases;concurrent-queue;core-foundation 0.9.4;core-graphics;cursor-icon;dpi;js-sys;libc;memmap2;ndk;objc2 0.5.3;objc2-app-kit 0.2.2;objc2-foundation 0.2.2;objc2-ui-kit 0.2.2;orbclient;percent-encoding;pin-project;raw-window-handle;redox_syscall 0.4.1;rustix 0.38.44;sctk-adwaita;smithay-client-toolkit 0.19.2;smol_str;tracing;unicode-segmentation;wasm-bindgen;wasm-bindgen-futures;wayland-backend;wayland-client;wayland-protocols;wayland-protocols-plasma;web-sys;web-time;windows-sys 0.52.0;x11-dl;x11rb;xkbcommon-dl	ahash;android-activity;atomic-waker;bitflags 2.13.2;block2 0.5.1;bytemuck;calloop 0.13.0;cfg_aliases;concurrent-queue;core-foundation 0.9.4;core-graphics;cursor-icon;dpi;js-sys;libc;memmap2;ndk;objc2 0.5.2;objc2-app-kit 0.2.2;objc2-foundation 0.2.2;objc2-ui-kit 0.2.2;orbclient;percent-encoding;pin-project;raw-window-handle;redox_syscall 0.4.1;rustix 0.38.44;sctk-adwaita;smithay-client-toolkit 0.19.2;smol_str;tracing;unicode-segmentation;wasm-bindgen;wasm-bindgen-futures;wayland-backend;wayland-client;wayland-protocols;wayland-protocols-plasma;web-sys;web-time;windows-sys 0.52.0;x11-dl;x11rb;xkbcommon-dl
wry	0.57.0	workspace/path	base64 0.22.1;block2 0.6.2;cookie;crossbeam-channel;dirs;dom_query;dpi;dunce;http;jni 0.21.1;libc;ndk;objc2 0.6.4;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-foundation 0.3.2;objc2-ui-kit 0.3.2;objc2-web-kit;once_cell;raw-window-handle;sha2 0.10.9;tao-macros;thiserror 2.0.21;url;webview2-com;windows 0.62.2;windows-core 0.62.2;windows-version	base64;block2 0.6.2;cookie;crossbeam-channel;dirs;dom_query;dpi;dunce;http;jni 0.21.1;libc;ndk;objc2 0.6.5;objc2-app-kit 0.3.2;objc2-core-foundation;objc2-foundation 0.3.2;objc2-ui-kit 0.3.2;objc2-web-kit;once_cell;raw-window-handle;sha2 0.10.9;tao-macros;thiserror 2.0.20;url;webview2-com;windows 0.62.2;windows-core 0.62.2;windows-version
x11rb	0.13.2	registry+https://github.com/rust-lang/crates.io-index	as-raw-xcb-connection;gethostname;libc;libloading 0.8.9;once_cell;rustix 1.1.6;x11rb-protocol	as-raw-xcb-connection;gethostname;libc;libloading;once_cell;rustix 1.1.6;x11rb-protocol
yoke-derive	0.8.4	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10;synstructure	proc-macro2;quote;syn 3.0.6;synstructure
zbus	5.19.0	registry+https://github.com/rust-lang/crates.io-index	async-broadcast;async-executor;async-io;async-lock;async-process;async-recursion;async-task;async-trait;blocking;enumflags2;event-listener;futures-core;futures-lite;hex;libc;ordered-stream;rustix 1.1.6;serde;serde_repr;tokio;tracing;uds_windows;uuid;windows-sys 0.61.2;winnow;zbus_macros 5.19.0;zbus_names;zvariant	async-broadcast;async-executor;async-io;async-lock;async-process;async-recursion;async-task;async-trait;blocking;enumflags2;event-listener;futures-core;futures-lite;hex;libc;ordered-stream;rustix 1.1.6;serde;serde_repr;tokio;tracing;uds_windows;uuid;windows-sys 0.61.2;winnow;zbus_macros;zbus_names;zvariant
zbus-secret-service-keyring-store	1.0.1	registry+https://github.com/rust-lang/crates.io-index	keyring-core;secret-service;zbus 5.19.0	keyring-core;secret-service;zbus
zbus_macros	5.19.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro-crate;proc-macro2;quote;syn 3.0.10;zbus_names;zvariant;zvariant_utils	proc-macro-crate;proc-macro2;quote;syn 3.0.6;zbus_names;zvariant;zvariant_utils
zerofrom-derive	0.1.8	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;syn 3.0.10;synstructure	proc-macro2;quote;syn 3.0.6;synstructure
zvariant_utils	4.2.0	registry+https://github.com/rust-lang/crates.io-index	proc-macro2;quote;serde;syn 3.0.10;winnow	proc-macro2;quote;serde;syn 3.0.6;winnow
```

## Follow-up: advisory and CI policy verification (2026-11-28)

- [RUSTSEC-2026-0387](https://rustsec.org/advisories/RUSTSEC-2026-0387.html) issued 2026-10-23: secret-dependent timing variation in operations intended constant-time, fixed >=0.7.6. Nu lock 0.7.11 passes this version criterion; Serein lock 0.5.5 does not. Actual leakage/exploitability depends on algorithm/compiler/CPU and observation channel, not established for this application.
- Upstream [.cargo/audit.toml L16–22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.cargo/audit.toml#L16-L22) explicitly ignores 0387 (crypto-bigint), 0385 (ctutils), 0414 (pulldown-cmark), 0382/0383/0381 (TLS trust crates), 0386 (tokio). It also disables yanked checking L25–26. Nu [.cargo/audit.toml L1–16](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.cargo/audit.toml#L1-L16) lists only four other advisory exclusions, documented as unmaintained notices. A green audit is not evidence of absence of the explicitly ignored advisories. Do not silently propagate exceptions; each needs independent applicability, mitigation and expiry review. Other advisory bodies not individually validated in this pass.
- Nu [Cargo.toml L190–198](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.toml#L190-L198) patches OpenMLS credential, crypto provider, HPKE 0.8 and DAVE; upstream [Cargo.toml L229–235](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L229-L235) patches HPKE/DAVE but not the two OpenMLS crates. Static lock graph above distinguishes vendored identities from registry identities, making a blind lockfile swap insufficient. Keep patches narrow and track upstream crate releases. Upstream contribution candidate, not permission to write to upstream.
- Actual historical CI: [Nu PR50 initial native run](https://github.com/MCShotty/NuSerein/actions/runs/45064217558) at cb0989a7: security pass, production check failed across native platforms; [Windows job log](https://github.com/MCShotty/NuSerein/actions/runs/45064217558/job/137336639971) reports E0599 SigningKey::sign missing. Final [PR50 native run](https://github.com/MCShotty/NuSerein/actions/runs/45355853091) at 1b34841b: 13/13 success, including security, licenses, SDK, native 4 platforms, replay 3 platforms, fuzz; [security job](https://github.com/MCShotty/NuSerein/actions/runs/45355853091/job/138313495395) log confirms 909 dependency audit; Linux package 8/8 and Nix 2/2 success at same head. These are historical hosted results, not current-main independent testing. Nu current fixed HEAD native and Nix jobs all cancelled.
- Upstream [native security job](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496316) log confirms cargo-audit scan of 889 dependencies at 6d1fa13f and successful job; exception policy above explains why success cannot negate RustSec findings. No independent cargo-audit invocation in this task.

Recommendation: NS-13 is priority upstream remediation, not blanket adoption of vendor tree; validate cryptographic vectors, DAVE interoperability, target-specific features, reproducible vendor provenance, and absence of newly ignored advisories. R06/R09 cross-review required. No claims of an exploitable vulnerability in deployed Discord clients.
