# R05 — Dependency and repository inventory

## Method / coverage

2026-11-28 JST. Fixed SHA; full recursive Git trees (truncated=false) and complete Cargo.lock contents via GitHub API. Each blob inventory records path, object SHA, size (when supplied), mode and TREE_INDEX_ONLY; this means inventory, **not** content reviewed. Each package entry records name/version/source/checksum and LOCK_ENTRY_ONLY; this is not an active build graph or license attestation. Counts are Cargo.lock package blocks (multiple versions count separately). A path/workspace entry has no source attribute; some unused patch entries can occur in lockfiles outside package blocks and are not counted. Registry/git/path are not a dependency usage verdict. No actual cargo metadata/tree run.

| Repository | Blobs | Package entries | Unique names | Registry | Git | Path/workspace |
|---|---:|---:|---:|---:|---:|---:|
| yapfast/yapfast | 6154 | 1021 | 886 | 992 | 13 | 16 |
| ViceVerse-cz/Serein | 1908 | 889 | 803 | 850 | 9 | 30 |
| MCShotty/NuSerein | 1837 | 909 | 811 | 875 | 9 | 25 |
| vitorhubdev/Nivra | 1424 | 914 | 816 | 881 | 11 | 22 |
| Total | 11323 | 3733 | — | 3598 | 42 | 93 |

- yapfast/yapfast: [fixed tree](https://github.com/yapfast/yapfast/tree/cfa11e7cad4849dd4b29307ef862ac4216deb6c7), [Cargo.lock](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/Cargo.lock), [blob inventory](inventory/yapfast-tree.csv), [lock entries](inventory/yapfast-lock.csv). Tree entries including directories: 6347.
- ViceVerse-cz/Serein: [fixed tree](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286), [Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock), [blob inventory](inventory/serein-tree.csv), [lock entries](inventory/serein-lock.csv). Tree entries including directories: 2252.
- MCShotty/NuSerein: [fixed tree](https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3), [Cargo.lock](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.lock), [blob inventory](inventory/nuserein-tree.csv), [lock entries](inventory/nuserein-lock.csv). Tree entries including directories: 2143.
- vitorhubdev/Nivra: [fixed tree](https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37), [Cargo.lock](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.lock), [blob inventory](inventory/nivra-tree.csv), [lock entries](inventory/nivra-lock.csv). Tree entries including directories: 1647.

## Relevant version / feature differences

| Layer | YapFast | Serein | NuSerein | Nivra |
|---|---|---|---|---|
| UI | iced 0.14.0 | egui/eframe 0.37.0 path | egui/eframe 0.36.2 git | egui 0.36.2 path / eframe git |
| GPU | wgpu 27.0.1 | 30.0.1 | 30.0.2 | 30.0.1 |
| CPU renderer | iced_tiny_skia 0.14.1, softbuffer 0.4.8 | no equivalent verified | no equivalent verified | no equivalent verified |
| Tokio | 1.54.1 | 1.54.1 | 1.54.1 | 1.53.3 |
| WebSocket | tungstenite 0.26.2 patched plus 0.29.0 | 0.29.0 | 0.30.0, tokio wrapper patched | 0.30.0 |
| Image | image 0.25.10 / gif 0.14.2 | same | same | same |
| Voice / AI | deep_filter 0.5.7-pre / tract-core 0.23.10 / webrtc-sys 0.3.35 | deepfilternet local / nnnoiseless | LavaSR process implementation / nnnoiseless | deep_filter git 0.5.6 / tract-core 0.19.16 |
| DB | rusqlite 0.40.2 | 0.41.1 | 0.43.0 | 0.40.2 |

Do not infer resident RAM from package count, binary size or version. Matrix optional graph, dev deps, OS conditional features, static data/code and FFI may be present in lockfile while not initialized in default binary. Serein uses path patches for UI packages: manifest git declarations alone are insufficient to infer resolved source. Inspect `cargo metadata --locked --format-version 1 --filter-platform <target>` and `cargo tree --locked -e features --target <target>` for Windows x64 and Linux x64 with default and selected profiles. Count transitive duplicate versions; record feature graph and license/NOTICE/SBOM separately. Builds/metadata: not run (rustc/cargo missing and container GitHub DNS unavailable). Do not substitute package counts for measurements.

## YapFast vendor and workspace scope

- .cargo: 1 blobs
- .clang-format: 1 blobs
- .clangd: 1 blobs
- .config: 1 blobs
- .envrc: 1 blobs
- .gitattributes: 1 blobs
- .githooks: 1 blobs
- .github: 7 blobs
- .gitignore: 1 blobs
- AGENTS.md: 1 blobs
- CONTRIBUTING.md: 1 blobs
- Cargo.lock: 1 blobs
- Cargo.toml: 1 blobs
- LICENSE: 1 blobs
- README.md: 1 blobs
- build.rs: 1 blobs
- crates/yapfast-core: 217 blobs
- crates/yapfast-discord: 105 blobs
- crates/yapfast-iced-kit: 217 blobs
- crates/yapfast-iced: 200 blobs
- docs: 46 blobs
- flake.lock: 1 blobs
- flake.nix: 1 blobs
- nix: 5 blobs
- packaging: 12 blobs
- prek.toml: 1 blobs
- ruff.toml: 1 blobs
- rust-toolchain.toml: 1 blobs
- scripts: 28 blobs
- src: 34 blobs
- testing: 90 blobs
- themes: 7 blobs
- vendor/cosmic-text: 30 blobs
- vendor/davey: 22 blobs
- vendor/deep_filter: 21 blobs
- vendor/ffmpeg-src: 629 blobs
- vendor/iced_tiny_skia: 17 blobs
- vendor/iced_wgpu: 41 blobs
- vendor/matrix-rtc-livekit: 11 blobs
- vendor/tungstenite: 36 blobs
- vendor/twemoji: 4014 blobs
- vendor/webrtc-sys: 253 blobs
- vendor/x264-src: 92 blobs

Vendor includes 4,014 Twemoji asset blobs; counting them as Rust code is incorrect. Native x264/FFmpeg/webrtc source/build paths and GPL/LGPL obligations must be reviewed per package and selected build flags (R06); root GPL-3.0-or-later does not prove every vendored package shares that license. Serein-family root MIT OR Apache-2.0 likewise does not prove every extension/model/vendor file is permissive. No direct YapFast implementation copying; independently designed alternatives and upstream-first patches only, pending R06. Inventory files store metadata, not original source or secrets.

## Next gate

Compare the actual resolved graph against these snapshots; source licenses (including patched crate provenance, model weights, fonts/assets, codec flags), build outputs and platform behavior remain unverified. See [deep-audit](deep-audit.md) for line-specific code evidence and unresolved work.
