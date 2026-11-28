# R01 / Root workspace manifest index (1/2)

Pinned 6d1fa13f776545492a0250ca3973c54890d8a286. Literal TOML section/declaration index; does not resolve conditional features, target cfg, lockfile or external transitive dependencies. Multiline values remain separate. See continuation for xtask and other workspaces.

## Cargo.toml
Blob 3ae08b2ecbd54536ecaa6b5f5a2c04e9951e9411. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L2) [workspace] `members = ["apps/desktop", "crates/*", "tools/*"]`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L3) [workspace] `default-members = ["apps/desktop"]`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L4) [workspace] `resolver = "3"`
- [L7](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L7) [workspace.package] `version = "0.1.0"`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L8) [workspace.package] `edition = "2024"`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L9) [workspace.package] `rust-version = "1.99"`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L10) [workspace.package] `license = "MIT OR Apache-2.0"`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L13) [workspace.dependencies] `diagnostics = { path = "crates/diagnostics" }`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L14) [workspace.dependencies] `extensions = { path = "crates/extensions" }`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L15) [workspace.dependencies] `discord-voice = { path = "crates/discord-voice" }`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L16) [workspace.dependencies] `deepfilternet = { path = "crates/deepfilternet" }`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L17) [workspace.dependencies] `model = { path = "crates/model" }`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L18) [workspace.dependencies] `client-core = { path = "crates/client-core" }`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L19) [workspace.dependencies] `discord-protocol = { path = "crates/discord-protocol" }`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L20) [workspace.dependencies] `discord-api = { path = "crates/discord-api" }`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L21) [workspace.dependencies] `discord-gateway = { path = "crates/discord-gateway" }`
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L22) [workspace.dependencies] `session-cache = { path = "crates/session-cache" }`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L23) [workspace.dependencies] `ui = { path = "crates/ui" }`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L24) [workspace.dependencies] `test-support = { path = "crates/test-support" }`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L25) [workspace.dependencies] `eframe = { git = "https://github.com/emilk/egui", rev = "c61b45f6570465f6445d6fc4251d1395db440223", default-features = false, features = ["wgpu", "default_fonts", "system_fonts", "accesskit", "wayland", "x11", "links", "clipboard"] }`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L26) [workspace.dependencies] `egui = { git = "https://github.com/emilk/egui", rev = "c61b45f6570465f6445d6fc4251d1395db440223", default-features = false, features = ["default_fonts"] }`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L27) [workspace.dependencies] `egui-winit = { git = "https://github.com/emilk/egui", rev = "c61b45f6570465f6445d6fc4251d1395db440223", default-features = false }`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L28) [workspace.dependencies] `tokio = { version = "1.50", features = ["rt-multi-thread", "macros", "sync", "time", "net", "io-util", "fs"] }`
- [L29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L29) [workspace.dependencies] `serde = { version = "1", features = ["derive"] }`
- [L30](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L30) [workspace.dependencies] `serde_json = { version = "1", features = ["raw_value"] }`
- [L34](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L34) [workspace.dependencies] `wreq = { version = "0.16.1", features = ["json", "stream", "gzip", "deflate", "brotli", "zstd", "ws", "cookies"] }`
- [L35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L35) [workspace.dependencies] `wreq-util = { git = "https://github.com/0x676e67/wreq-util", rev = "917d2581d6761a94db66466caa6c2eb4d4cdbd43", default-features = false, features = ["emulation"] }`
- [L37](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L37) [workspace.dependencies] `btls = "=0.5.6"`
- [L39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L39) [workspace.dependencies] `qrcodegen = "=1.8.0"`
- [L40](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L40) [workspace.dependencies] `rasterlottie = { version = "=0.2.2", default-features = false }`
- [L42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L42) [workspace.dependencies] `tokio-tungstenite = { version = "=0.29.0", default-features = false, features = ["connect"] }`
- [L43](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L43) [workspace.dependencies] `futures-util = { version = "0.3", default-features = false, features = ["sink", "std"] }`
- [L44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L44) [workspace.dependencies] `flate2 = "1"`
- [L45](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L45) [workspace.dependencies] `zeroize = "1.8"`
- [L46](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L46) [workspace.dependencies] `thiserror = "2"`
- [L47](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L47) [workspace.dependencies] `url = "2"`
- [L48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L48) [workspace.dependencies] `platform = { path = "crates/platform" }`
- [L49](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L49) [workspace.dependencies] `local-store = { path = "crates/local-store" }`
- [L50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L50) [workspace.dependencies] `rusqlite = { version = "=0.41.1", default-features = false, features = ["bundled", "cache"] }`
- [L51](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L51) [workspace.dependencies] `dirs = "=7.0.0"`
- [L52](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L52) [workspace.dependencies] `getrandom = "0.4"`
- [L53](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L53) [workspace.dependencies] `time = { version = "0.3", features = ["parsing"] }`
- [L54](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L54) [workspace.dependencies] `wry = { version = "=0.57.0", default-features = false, features = ["os-webview"] }`
- [L55](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L55) [workspace.dependencies] `keyring = "=4.2.0"`
- [L56](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L56) [workspace.dependencies] `keyring-core = "=1.0.0"`
- [L57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L57) [workspace.dependencies] `winit = { version = "0.30", default-features = false, features = ["rwh_06"] }`
- [L58](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L58) [workspace.dependencies] `global-hotkey = "=0.8.0"`
- [L61](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L61) [workspace.lints.rust] `unsafe_code = "forbid"`
- [L67](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L67) [profile.release] `lto = "fat"`
- [L68](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L68) [profile.release] `codegen-units = 1`
- [L69](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L69) [profile.release] `strip = "symbols"`
- [L70](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L70) [profile.release] `debug = "line-tables-only"`
- [L74](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L74) [profile.dev.package.sonora] `opt-level = 3`
- [L77](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L77) [profile.dev.package.sonora-aec3] `opt-level = 3`
- [L80](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L80) [profile.dev.package.sonora-common-audio] `opt-level = 3`
- [L83](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L83) [profile.dev.package.sonora-fft] `opt-level = 3`
- [L86](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L86) [profile.dev.package.sonora-simd] `opt-level = 3`
- [L91](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L91) [profile.dev.package.nnnoiseless] `opt-level = 3`
- [L95](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L95) [profile.dev.package.deepfilternet] `opt-level = 3`
- [L98](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L98) [profile.dev.package.easyfft] `opt-level = 3`
- [L101](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L101) [profile.dev.package.realfft] `opt-level = 3`
- [L104](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L104) [profile.dev.package.rustfft] `opt-level = 3`
- [L107](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L107) [profile.dev.package.num-complex] `opt-level = 3`
- [L112](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L112) [profile.dev.package.image] `opt-level = 3`
- [L115](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L115) [profile.dev.package.image-webp] `opt-level = 3`
- [L118](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L118) [profile.dev.package.gif] `opt-level = 3`
- [L121](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L121) [profile.dev.package.weezl] `opt-level = 3`
- [L124](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L124) [profile.dev.package.png] `opt-level = 3`
- [L127](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L127) [profile.dev.package.fdeflate] `opt-level = 3`
- [L130](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L130) [profile.dev.package.zune-jpeg] `opt-level = 3`
- [L133](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L133) [profile.dev.package.generic_singleton] `opt-level = 3`
- [L136](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L136) [profile.dev.package.libopus_sys] `opt-level = 3`
- [L139](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L139) [profile.dev.package.opus2] `opt-level = 3`
- [L144](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L144) [profile.dev.package.openh264-sys2] `opt-level = 3`
- [L148](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L148) [profile.dev.package.discord-voice] `opt-level = 3`
- [L151](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L151) [profile.dev.package.openh264] `opt-level = 3`
- [L154](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L154) [profile.dev.package.davey] `opt-level = 3`
- [L157](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L157) [profile.dev.package.chacha20] `opt-level = 3`
- [L160](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L160) [profile.dev.package.chacha20poly1305] `opt-level = 3`
- [L163](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L163) [profile.dev.package.poly1305] `opt-level = 3`
- [L166](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L166) [profile.dev.package.aes] `opt-level = 3`
- [L169](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L169) [profile.dev.package.aes-gcm] `opt-level = 3`
- [L172](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L172) [profile.dev.package.ghash] `opt-level = 3`
- [L175](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L175) [profile.dev.package.polyval] `opt-level = 3`
- [L178](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L178) [profile.dev.package.universal-hash] `opt-level = 3`
- [L181](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L181) [profile.dev.package.cipher] `opt-level = 3`
- [L184](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L184) [profile.dev.package.aead] `opt-level = 3`
- [L189](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L189) [profile.dev.package.platform] `opt-level = 3`
- [L192](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L192) [profile.dev.package.symphonia-codec-aac] `opt-level = 3`
- [L195](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L195) [profile.dev.package.symphonia-core] `opt-level = 3`
- [L200](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L200) [profile.dev.package.symphonia-bundle-mp3] `opt-level = 3`
- [L203](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L203) [profile.dev.package.symphonia-bundle-flac] `opt-level = 3`
- [L206](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L206) [profile.dev.package.symphonia-codec-alac] `opt-level = 3`
- [L209](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L209) [profile.dev.package.symphonia-codec-pcm] `opt-level = 3`
- [L212](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L212) [profile.dev.package.symphonia-codec-vorbis] `opt-level = 3`
- [L215](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L215) [profile.dev.package.symphonia-format-isomp4] `opt-level = 3`
- [L218](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L218) [profile.dev.package.symphonia-format-ogg] `opt-level = 3`
- [L221](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L221) [profile.dev.package.symphonia-format-riff] `opt-level = 3`
- [L224](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L224) [profile.dev.package.epaint] `opt-level = 3`
- [L227](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L227) [profile.dev.package.ecolor] `opt-level = 3`
- [L261](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L261) [profile.dev.package.sonora-ns] `opt-level = 3`
- [L264](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L264) [profile.dev.package.sonora-agc2] `opt-level = 3`

## apps/desktop/Cargo.toml
Blob 914d66767c1d378bfa42cedc1429029bacf62654. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L2) [package] `name = "serein"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L8) [features] `default = ["development-data"]`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L9) [features] `development-data = ["local-store/development-data", "platform/development-data"]`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L12) [features] `developer-session = []`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L13) [features] `demo = ["dep:test-support", "ui/demo"]`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L16) [dependencies] `diagnostics.workspace = true`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L17) [dependencies] `extensions.workspace = true`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L18) [dependencies] `serde.workspace = true`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L19) [dependencies] `serde_json.workspace = true`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L20) [dependencies] `discord-voice.workspace = true`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L21) [dependencies] `eframe.workspace = true`
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L22) [dependencies] `ui.workspace = true`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L23) [dependencies] `model.workspace = true`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L24) [dependencies] `client-core.workspace = true`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L25) [dependencies] `discord-api.workspace = true`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L26) [dependencies] `discord-gateway.workspace = true`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L27) [dependencies] `discord-protocol.workspace = true`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L28) [dependencies] `test-support = { workspace = true, optional = true }`
- [L29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L29) [dependencies] `tokio.workspace = true`
- [L30](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L30) [dependencies] `tokio-tungstenite.workspace = true`
- [L31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L31) [dependencies] `futures-util.workspace = true`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L32) [dependencies] `zeroize.workspace = true`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L33) [dependencies] `qrcodegen.workspace = true`
- [L34](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L34) [dependencies] `platform.workspace = true`
- [L35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L35) [dependencies] `local-store.workspace = true`
- [L36](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L36) [dependencies] `winit.workspace = true`
- [L37](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L37) [dependencies] `wreq.workspace = true`
- [L38](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L38) [dependencies] `rasterlottie.workspace = true`
- [L39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L39) [dependencies] `getrandom.workspace = true`
- [L40](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L40) [dependencies] `url.workspace = true`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L41) [dependencies] `time = { workspace = true, features = ["local-offset"] }`
- [L42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L42) [dependencies] `sha2 = "=0.10.9"`
- [L43](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L43) [dependencies] `md4 = "=0.10.2"`
- [L44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L44) [dependencies] `semver = "=1.0.28"`
- [L45](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L45) [dependencies] `zip = { version = "=9.0.5", default-features = false, features = ["deflate-flate2"] }`
- [L46](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L46) [dependencies] `cpal = { version = "=0.18.2", default-features = false }`
- [L47](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L47) [dependencies] `rtrb = "=0.4.0"`
- [L48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L48) [dependencies] `symphonia = { version = "=0.6.1", default-features = false, features = ["mp3", "pcm", "wav", "ogg", "vorbis", "isomp4", "aac", "alac", "flac"] }`
- [L49](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L49) [dependencies] `opus2 = { version = "=0.4.0", default-features = false, features = ["backend-libopus", "static", "bundled"] }`
- [L50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L50) [dependencies] `image = { version = "=0.25.10", default-features = false, features = ["png", "jpeg", "gif", "webp"] }`
- [L51](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L51) [dependencies] `png = "=0.18.1"`
- [L53](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L53) [dependencies] `resvg = { version = "=0.48.1", default-features = false }`
- [L54](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L54) [dependencies] `arboard = "=3.7.0"`
- [L56](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L56) [dependencies] `fontique = { version = "=0.11.1", default-features = false, features = ["system", "fontconfig-dlopen"] }`
- [L59](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L59) [dependencies] `log = { version = "=0.4.35", features = ["release_max_level_off"] }`
- [L63](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L63) [target.'cfg(target_os = "linux")'.dependencies] `winit = { workspace = true, features = ["wayland-csd-adwaita"] }`
- [L65](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L65) [target.'cfg(target_os = "linux")'.dependencies] `arboard = { version = "=3.7.0", features = ["wayland-data-control"] }`
- [L67](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L67) [target.'cfg(target_os = "linux")'.dependencies] `cpal = { version = "=0.18.2", default-features = false, features = ["pulseaudio"] }`
- [L71](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L71) [target.'cfg(target_os = "windows")'.dependencies] `egui-winit.workspace = true`
- [L74](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L74) [build-dependencies] `find-msvc-tools = "=0.1.12"`
- [L77](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/Cargo.toml#L77) [dev-dependencies] `test-support.workspace = true`

## crates/client-core/Cargo.toml
Blob 4d44cceb8694b8094c1f6b14c23f5c3c0eeb8a65. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L2) [package] `name = "client-core"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L8) [dependencies] `model.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L9) [dependencies] `session-cache.workspace = true`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L10) [dependencies] `zeroize.workspace = true`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L11) [dependencies] `thiserror.workspace = true`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L12) [dependencies] `sys-locale = "=0.3.2"`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L13) [dependencies] `iana-time-zone = "=0.1.65"`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L14) [dependencies] `getrandom.workspace = true`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L15) [dependencies] `wreq = { workspace = true, optional = true }`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L16) [dependencies] `wreq-util = { workspace = true, optional = true }`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L17) [dependencies] `tokio-tungstenite = { workspace = true, optional = true }`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L23) [target.'cfg(target_os = "linux")'.dependencies] `wreq = { workspace = true, optional = true, features = ["prefix-symbols"] }`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L26) [features] `default = ["transport"]`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/Cargo.toml#L28) [features] `transport = ["dep:wreq", "dep:wreq-util", "dep:tokio-tungstenite"]`

## crates/deepfilternet/Cargo.toml
Blob 0e1da358e1f448e181a7df1705a216322409a50a. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/deepfilternet/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/deepfilternet/Cargo.toml#L2) [package] `name = "deepfilternet"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/deepfilternet/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/deepfilternet/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/deepfilternet/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/deepfilternet/Cargo.toml#L8) [dependencies] `realfft = "=3.5.0"`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/deepfilternet/Cargo.toml#L9) [dependencies] `bytemuck = "=1.25.2"`

## crates/diagnostics/Cargo.toml
Blob d00d5ee14dc52f995eaa3f618f301c6df51355e3. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L2) [package] `name = "diagnostics"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L8) [dependencies] `serde.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L9) [dependencies] `time = { workspace = true, features = ["local-offset"] }`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L12) [target.'cfg(unix)'.dependencies] `rustix = { version = "=1.1.6", features = ["fs", "process"] }`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/Cargo.toml#L15) [dev-dependencies] `tempfile = "=3.27.0"`

## crates/discord-api/Cargo.toml
Blob 18e58e5cbff8e3d417c061f806d58e3a5a4d4376. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L2) [package] `name = "discord-api"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L8) [dependencies] `model.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L9) [dependencies] `client-core.workspace = true`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L10) [dependencies] `discord-protocol.workspace = true`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L11) [dependencies] `wreq.workspace = true`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L12) [dependencies] `wreq-util.workspace = true`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L13) [dependencies] `serde.workspace = true`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L14) [dependencies] `serde_json.workspace = true`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L15) [dependencies] `tokio = { workspace = true, features = ["test-util"] }`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L16) [dependencies] `zeroize.workspace = true`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L17) [dependencies] `futures-util.workspace = true`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L18) [dependencies] `url.workspace = true`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/Cargo.toml#L20) [dependencies] `bytes = "1"`

## crates/discord-gateway/Cargo.toml
Blob d8e10e08199c7f0a91182db801b253f6c0b3bb59. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L2) [package] `name = "discord-gateway"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L8) [dependencies] `model.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L9) [dependencies] `client-core.workspace = true`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L10) [dependencies] `discord-protocol.workspace = true`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L11) [dependencies] `tokio.workspace = true`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L12) [dependencies] `tokio-tungstenite.workspace = true`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L13) [dependencies] `futures-util.workspace = true`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L14) [dependencies] `serde_json.workspace = true`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L15) [dependencies] `serde.workspace = true`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L16) [dependencies] `flate2.workspace = true`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L17) [dependencies] `url.workspace = true`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L18) [dependencies] `zeroize.workspace = true`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L19) [dependencies] `btls.workspace = true`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/Cargo.toml#L25) [dev-dependencies] `tokio = { workspace = true, features = ["test-util"] }`

## crates/discord-protocol/Cargo.toml
Blob 95aea8b52ba3d701136aaec03f42c903a0c710dc. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L2) [package] `name = "discord-protocol"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L8) [dependencies] `base64 = "0.22.1"`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L9) [dependencies] `model.workspace = true`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L10) [dependencies] `url.workspace = true`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L11) [dependencies] `serde.workspace = true`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L12) [dependencies] `time = { workspace = true, features = ["formatting"] }`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L13) [dependencies] `serde_json.workspace = true`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L14) [dependencies] `serde_path_to_error = "0.1.20"`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/Cargo.toml#L15) [dependencies] `thiserror.workspace = true`

## crates/discord-voice/Cargo.toml
Blob e0367fc7db49d74a22ab33f7adc6c43150028f07. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L2) [package] `name = "discord-voice"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L8) [dependencies] `client-core.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L9) [dependencies] `model.workspace = true`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L10) [dependencies] `platform.workspace = true`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L11) [dependencies] `tokio.workspace = true`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L12) [dependencies] `tokio-tungstenite.workspace = true`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L13) [dependencies] `wreq.workspace = true`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L14) [dependencies] `futures-util.workspace = true`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L15) [dependencies] `serde_json.workspace = true`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L16) [dependencies] `zeroize.workspace = true`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L17) [dependencies] `url.workspace = true`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L18) [dependencies] `getrandom.workspace = true`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L19) [dependencies] `tracing = { version = "0.1", default-features = false, features = ["max_level_off", "release_max_level_off"] }`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L20) [dependencies] `davey = { version = "=0.1.4", default-features = false }`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L21) [dependencies] `openmls = { version = "=0.8.1", default-features = false }`
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L22) [dependencies] `chacha20poly1305 = { version = "=0.10.1", default-features = false, features = ["alloc"] }`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L23) [dependencies] `opus2 = { version = "=0.4.0", default-features = false, features = ["backend-libopus", "static", "bundled"] }`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L24) [dependencies] `rtrb = "=0.4.0"`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L25) [dependencies] `cpal = { version = "=0.18.2", default-features = false }`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L26) [dependencies] `sonora = { version = "=0.2.0", default-features = false }`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L27) [dependencies] `nnnoiseless = { version = "=0.5.2", default-features = false }`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L28) [dependencies] `deepfilternet.workspace = true`
- [L29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L29) [dependencies] `openh264 = "=0.9.8"`
- [L30](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L30) [dependencies] `image = { version = "=0.25.10", default-features = false }`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L33) [dev-dependencies] `sha3 = { version = "=0.10.9", default-features = false }`
- [L34](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L34) [dev-dependencies] `openmls_rust_crypto = "=0.5.1"`
- [L35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L35) [dev-dependencies] `openmls_basic_credential = "=0.5.0"`
- [L38](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L38) [target.'cfg(target_os = "macos")'.dependencies] `screencapturekit = { version = "=10.0.3", default-features = false, features = ["macos_14_0"] }`
- [L39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L39) [target.'cfg(target_os = "macos")'.dependencies] `libc = "=0.2.189"`
- [L40](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L40) [target.'cfg(target_os = "macos")'.dependencies] `objc2 = "=0.6.5"`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L41) [target.'cfg(target_os = "macos")'.dependencies] `block2 = "=0.6.2"`
- [L42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L42) [target.'cfg(target_os = "macos")'.dependencies] `objc2-av-foundation = { version = "=0.3.2", default-features = false, features = ["std", "AVCaptureDevice", "AVCaptureInput", "AVCaptureOutputBase", "AVCaptureSession", "AVCaptureSessionPreset", "AVCaptureVideoDataOutput", "AVMediaFormat", "AVVideoSettings", "block2", "dispatch2", "objc2-core-media"] }`
- [L43](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L43) [target.'cfg(target_os = "macos")'.dependencies] `objc2-foundation = { version = "=0.3.2", default-features = false, features = ["std", "NSDictionary", "NSObject", "NSString", "NSValue"] }`
- [L44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L44) [target.'cfg(target_os = "macos")'.dependencies] `objc2-core-media = { version = "=0.3.2", default-features = false, features = ["std", "bitflags", "objc2", "objc2-core-video", "CMBase", "CMTime", "CMBlockBuffer", "CMFormatDescription", "CMSampleBuffer"] }`
- [L45](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L45) [target.'cfg(target_os = "macos")'.dependencies] `objc2-core-video = { version = "=0.3.2", default-features = false, features = ["std", "bitflags", "objc2", "CVBase", "CVBuffer", "CVImageBuffer", "CVPixelBuffer", "CVReturn"] }`
- [L46](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L46) [target.'cfg(target_os = "macos")'.dependencies] `objc2-core-foundation = { version = "=0.3.2", default-features = false, features = ["std", "CFBase", "CFArray", "CFDictionary", "CFNumber", "CFString"] }`
- [L47](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L47) [target.'cfg(target_os = "macos")'.dependencies] `objc2-video-toolbox = { version = "=0.3.2", default-features = false, features = ["std", "bitflags", "objc2", "objc2-core-media", "objc2-core-video", "VTBase", "VTErrors", "VTSession", "VTCompressionProperties", "VTCompressionSession"] }`
- [L48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L48) [target.'cfg(target_os = "macos")'.dependencies] `dispatch2 = "=0.3.1"`
- [L55](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L55) [target.'cfg(target_os = "windows")'.dependencies] `windows-capture = "=2.0.1"`
- [L56](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L56) [target.'cfg(target_os = "windows")'.dependencies] `windows = { version = "=0.61.3", features = ["Win32_Media_MediaFoundation", "Win32_System_Com", "Win32_Media_DirectShow", "Win32_System_Com_StructuredStorage", "Win32_System_Diagnostics_ToolHelp", "Win32_System_Variant", "Win32_Graphics_Gdi", "Win32_System_Ole", "Win32_Media_Audio", "Win32_System_Threading", "Win32_Security", "Foundation", "Graphics_Capture", "Security_Authorization_AppCapabilityAccess", "Win32_System_WinRT"] }`
- [L57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L57) [target.'cfg(target_os = "windows")'.dependencies] `windows-core = "=0.61.2"`
- [L58](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L58) [target.'cfg(target_os = "windows")'.dependencies] `windows-future = "=0.2.1"`
- [L61](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L61) [target.'cfg(target_os = "linux")'.dependencies] `cpal = { version = "=0.18.2", default-features = false, features = ["pulseaudio"] }`
- [L62](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L62) [target.'cfg(target_os = "linux")'.dependencies] `libpulse-sys = "=1.23.0"`
- [L63](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L63) [target.'cfg(target_os = "linux")'.dependencies] `libc = "=0.2.189"`
- [L64](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L64) [target.'cfg(target_os = "linux")'.dependencies] `image = { version = "=0.25.10", default-features = false, features = ["jpeg"] }`
- [L65](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L65) [target.'cfg(target_os = "linux")'.dependencies] `gstreamer = "=0.25.3"`
- [L66](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L66) [target.'cfg(target_os = "linux")'.dependencies] `gstreamer-app = "=0.25.2"`
- [L67](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L67) [target.'cfg(target_os = "linux")'.dependencies] `gstreamer-video = "=0.25.3"`
- [L68](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/Cargo.toml#L68) [target.'cfg(target_os = "linux")'.dependencies] `zbus = { version = "=5.19.0", default-features = false, features = ["tokio"] }`

## crates/extensions/Cargo.toml
Blob 150fb6d284c9299c7aeed6a1efa5b4984976a955. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L2) [package] `name = "extensions"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L8) [dependencies] `serde.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L9) [dependencies] `serde_json.workspace = true`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L10) [dependencies] `thiserror.workspace = true`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L11) [dependencies] `url.workspace = true`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L12) [dependencies] `wasmi = { version = "=2.0.0", default-features = false, features = ["std", "validate", "stable", "portable-dispatch"] }`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L15) [dev-dependencies] `serein-extension-sdk = { path = "../../extensions/sdk" }`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L16) [dev-dependencies] `wat = "=1.245.1"`

## crates/local-store/Cargo.toml
Blob 0c78e60065b48a40bf258ca57978c595a352aa77. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L2) [package] `name = "local-store"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L8) [features] `default = []`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L9) [features] `development-data = []`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L12) [dependencies] `diagnostics.workspace = true`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L13) [dependencies] `model.workspace = true`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L14) [dependencies] `serde_json.workspace = true`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L15) [dependencies] `serde.workspace = true`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L16) [dependencies] `rusqlite.workspace = true`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/Cargo.toml#L17) [dependencies] `dirs.workspace = true`

## crates/model/Cargo.toml
Blob b2a6bd03cb74cc0503206d13aa6a92469ad1c40f. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml#L2) [package] `name = "model"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml#L8) [dependencies] `serde.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml#L9) [dependencies] `zeroize.workspace = true`

## crates/platform/Cargo.toml
Blob 59316ce1a02f5497643b219bd760316de8ca5374. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L2) [package] `name = "platform"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L8) [features] `default = []`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L9) [features] `development-data = []`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L12) [dependencies] `client-core.workspace = true`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L13) [dependencies] `cpal = { version = "=0.18.2", default-features = false }`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L14) [dependencies] `model.workspace = true`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L15) [dependencies] `serde_json.workspace = true`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L16) [dependencies] `tokio.workspace = true`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L17) [dependencies] `notify-rust = { version = "=4.18.0", features = ["preview-macos-un"] }`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L18) [dependencies] `winit.workspace = true`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L19) [dependencies] `global-hotkey.workspace = true`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L20) [dependencies] `keyring-core.workspace = true`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L21) [dependencies] `url.workspace = true`
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L22) [dependencies] `zeroize.workspace = true`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L23) [dependencies] `getrandom.workspace = true`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L24) [dependencies] `tempfile = "=3.27.0"`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L25) [dependencies] `rfd = { version = "=0.17.2", default-features = false, features = ["xdg-portal", "wayland"] }`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L26) [dependencies] `image = { version = "=0.25.10", default-features = false, features = ["png"] }`
- [L29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L29) [target.'cfg(not(target_os = "windows"))'.dependencies] `symphonia = { version = "=0.6.1", default-features = false, features = ["aac"] }`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L32) [target.'cfg(target_os = "linux")'.dependencies] `wayland-backend = { version = "=0.3.17", features = ["client_system", "dlopen"] }`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L33) [target.'cfg(target_os = "linux")'.dependencies] `wayland-client = "=0.31.15"`
- [L34](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L34) [target.'cfg(target_os = "linux")'.dependencies] `wayland-protocols = { version = "=0.32.13", features = ["client", "staging"] }`
- [L35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L35) [target.'cfg(target_os = "linux")'.dependencies] `x11-dl = "=2.21.0"`
- [L36](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L36) [target.'cfg(target_os = "linux")'.dependencies] `ksni = "=0.3.6"`
- [L37](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L37) [target.'cfg(target_os = "linux")'.dependencies] `zbus = { version = "=5.19.0", default-features = false, features = ["tokio", "blocking-api"] }`
- [L39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L39) [target.'cfg(target_os = "linux")'.dependencies] `zbus-secret-service-keyring-store = { version = "=1.0.1", features = ["crypto-rust"] }`
- [L40](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L40) [target.'cfg(target_os = "linux")'.dependencies] `ashpd = { version = "=0.13.13", default-features = false, features = ["tokio", "global_shortcuts", "inhibit", "settings"] }`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L41) [target.'cfg(target_os = "linux")'.dependencies] `futures-util.workspace = true`
- [L42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L42) [target.'cfg(target_os = "linux")'.dependencies] `gtk4 = { version = "=0.11.5", features = ["v4_10"] }`
- [L43](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L43) [target.'cfg(target_os = "linux")'.dependencies] `webkit6 = "=0.6.1"`
- [L50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L50) [target.'cfg(target_os = "windows")'.dependencies] `tauri-winrt-notification = "=0.7.3"`
- [L51](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L51) [target.'cfg(target_os = "windows")'.dependencies] `windows-core = "=0.61.2"`
- [L52](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L52) [target.'cfg(target_os = "windows")'.dependencies] `windows = { version = "=0.61.3", features = ["UI_Notifications", "Win32_Security_Authorization", "Win32_System_LibraryLoader", "Win32_System_Registry", "Win32_System_RemoteDesktop", "Win32_System_SystemInformation", "Win32_System_Threading", "Win32_UI_Input_KeyboardAndMouse", "Win32_UI_Shell", "Win32_UI_Shell_Common", "Win32_UI_WindowsAndMessaging", "Win32_Graphics_Gdi", "Win32_Graphics_Imaging", "Win32_Graphics_Dwm", "Win32_UI_Controls", "Win32_Graphics_Direct3D", "Win32_Graphics_Direct3D11", "Win32_Graphics_Dxgi_Common", "Win32_Media_MediaFoundation", "Win32_System_Com", "Win32_System_Com_StructuredStorage", "Win32_System_Variant"] }`
- [L55](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L55) [target.'cfg(target_os = "macos")'.dependencies] `dirs.workspace = true`
- [L56](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L56) [target.'cfg(target_os = "macos")'.dependencies] `objc2 = "=0.6.5"`
- [L57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L57) [target.'cfg(target_os = "macos")'.dependencies] `objc2-foundation = { version = "=0.3.2", default-features = false, features = ["std", "NSObject", "NSString", "NSData", "NSError", "NSGeometry", "NSURL", "objc2-core-foundation"] }`
- [L59](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L59) [target.'cfg(target_os = "macos")'.dependencies] `objc2-web-kit = { version = "=0.3.2", default-features = false, features = ["std", "objc2-app-kit", "WKWebView", "WKNavigation"] }`
- [L60](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L60) [target.'cfg(target_os = "macos")'.dependencies] `objc2-app-kit = { version = "=0.3.2", default-features = false, features = ["std", "objc2-core-foundation", "NSWindow", "NSApplication", "NSDockTile", "NSResponder", "NSStatusBar", "NSStatusItem", "NSStatusBarButton", "NSButton", "NSControl", "NSView", "NSMenu", "NSMenuItem", "NSImage", "NSVisualEffectView", "NSGraphics", "NSEvent"] }`
- [L61](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L61) [target.'cfg(target_os = "macos")'.dependencies] `futures-lite = "=2.6.1"`
- [L62](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L62) [target.'cfg(target_os = "macos")'.dependencies] `mac-usernotifications = "=0.3.1"`
- [L64](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L64) [target.'cfg(target_os = "macos")'.dependencies] `objc2-user-notifications = { version = "=0.3.2", default-features = false, features = ["std", "block2", "UNUserNotificationCenter"] }`
- [L65](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L65) [target.'cfg(target_os = "macos")'.dependencies] `block2 = "=0.6.2"`
- [L66](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L66) [target.'cfg(target_os = "macos")'.dependencies] `objc2-video-toolbox = { version = "=0.3.2", default-features = false, features = ["std", "bitflags", "objc2", "objc2-core-media", "objc2-core-video", "VTBase", "VTErrors", "VTSession", "VTDecompressionSession", "VTDecompressionProperties", "VTPixelTransferSession"] }`
- [L67](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L67) [target.'cfg(target_os = "macos")'.dependencies] `objc2-core-media = { version = "=0.3.2", default-features = false, features = ["std", "bitflags", "objc2", "objc2-core-video", "CMBase", "CMTime", "CMAttachment", "CMBlockBuffer", "CMFormatDescription", "CMSampleBuffer"] }`
- [L68](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L68) [target.'cfg(target_os = "macos")'.dependencies] `objc2-core-video = { version = "=0.3.2", default-features = false, features = ["std", "bitflags", "objc2", "objc2-io-surface", "CVBase", "CVBuffer", "CVImageBuffer", "CVPixelBuffer", "CVPixelBufferIOSurface", "CVReturn"] }`
- [L69](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L69) [target.'cfg(target_os = "macos")'.dependencies] `objc2-core-foundation = { version = "=0.3.2", default-features = false, features = ["std", "CFBase", "CFArray", "CFDictionary", "CFNumber", "CFString"] }`
- [L72](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L72) [target.'cfg(target_os = "macos")'.dependencies] `wgpu = { version = "=30.0.1", default-features = false, features = ["std", "metal"] }`
- [L73](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L73) [target.'cfg(target_os = "macos")'.dependencies] `objc2-metal = { version = "=0.3.2", default-features = false, features = ["std", "objc2-io-surface", "MTLAllocation", "MTLDevice", "MTLPixelFormat", "MTLResource", "MTLTexture"] }`
- [L74](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L74) [target.'cfg(target_os = "macos")'.dependencies] `objc2-io-surface = { version = "=0.3.2", default-features = false, features = ["std", "objc2", "objc2-core-foundation", "IOSurfaceRef"] }`
- [L77](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L77) [target.'cfg(target_os = "linux")'.dependencies.gstreamer] `version = "=0.25.3"`
- [L79](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L79) [target.'cfg(target_os = "linux")'.dependencies.gstreamer-app] `version = "=0.25.2"`
- [L81](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L81) [target.'cfg(target_os = "linux")'.dependencies.gstreamer-video] `version = "=0.25.3"`
- [L84](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L84) [target.'cfg(any(target_os = "windows", target_os = "macos"))'.dependencies] `wry.workspace = true`
- [L85](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L85) [target.'cfg(any(target_os = "windows", target_os = "macos"))'.dependencies] `keyring.workspace = true`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/Cargo.toml#L88) [dev-dependencies] `futures-util.workspace = true`

## crates/session-cache/Cargo.toml
Blob 76a213a3ee7d1e1472e7995326105a6c9d3bebf3. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/Cargo.toml#L2) [package] `name = "session-cache"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/Cargo.toml#L8) [dependencies] `model.workspace = true`

## crates/test-support/Cargo.toml
Blob c3543940429aad415b1e2aba9c9112c4a7b2f3e9. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/test-support/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/test-support/Cargo.toml#L2) [package] `name = "test-support"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/test-support/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/test-support/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/test-support/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/test-support/Cargo.toml#L8) [dependencies] `model.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/test-support/Cargo.toml#L9) [dependencies] `client-core.workspace = true`

## crates/ui/Cargo.toml
Blob 836ea8346e51e8cf8d40d40462d61587f52f7843. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L2) [package] `name = "ui"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L8) [features] `default = []`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L9) [features] `demo = []`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L12) [dependencies] `diagnostics.workspace = true`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L13) [dependencies] `extensions.workspace = true`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L14) [dependencies] `egui = { workspace = true, features = ["bytemuck"] }`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L15) [dependencies] `bytemuck = "=1.25.2"`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L16) [dependencies] `model.workspace = true`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L17) [dependencies] `client-core.workspace = true`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L18) [dependencies] `pulldown-cmark = { version = "=0.13.6", default-features = false }`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L19) [dependencies] `url.workspace = true`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L20) [dependencies] `zeroize.workspace = true`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L21) [dependencies] `time = { workspace = true, features = ["local-offset"] }`
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L22) [dependencies] `unicode-segmentation = "=1.13.3"`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L23) [dependencies] `unicode-bidi = "=0.3.18"`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L24) [dependencies] `fluent-templates = { version = "=0.15.1", default-features = false, features = ["macros", "walkdir"] }`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L25) [dependencies] `sys-locale = "=0.3.2"`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L26) [dependencies] `image = { version = "=0.25.10", default-features = false, features = ["png"] }`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L27) [dependencies] `ruzstd = { version = "0.9.1", default-features = false, features = ["std"] }`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L28) [dependencies] `skrifa = { version = "=0.49.0", default-features = false, features = ["std"] }`
- [L31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/Cargo.toml#L31) [dev-dependencies] `test-support.workspace = true`

## tools/replay-bench/Cargo.toml
Blob a257af57136656ecf72d1f57093e071857e2c65c. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml#L2) [package] `name = "replay-bench"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml#L5) [package] `license.workspace = true`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml#L8) [dependencies] `client-core.workspace = true`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml#L9) [dependencies] `model.workspace = true`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/Cargo.toml#L10) [dependencies] `test-support.workspace = true`

## tools/tray-debug/Cargo.toml
Blob c02de758e7c01c9a8a5fb10674a33d907c99ea93. [Manifest](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml)

- [L2](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L2) [package] `name = "tray-debug"`
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L3) [package] `version.workspace = true`
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L4) [package] `edition.workspace = true`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L5) [package] `license.workspace = true`
- [L6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L6) [package] `publish = false`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L9) [dependencies] `egui.workspace = true`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L10) [dependencies] `platform.workspace = true`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L13) [target.'cfg(target_os = "linux")'.dependencies] `tokio.workspace = true`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L14) [target.'cfg(target_os = "linux")'.dependencies] `winit = { workspace = true, features = ["x11", "wayland"] }`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L15) [target.'cfg(target_os = "linux")'.dependencies] `ksni = "=0.3.6"`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L16) [target.'cfg(target_os = "linux")'.dependencies] `image = { version = "=0.25.10", default-features = false, features = ["png"] }`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/tray-debug/Cargo.toml#L17) [target.'cfg(target_os = "linux")'.dependencies] `zbus = { version = "=5.19.0", default-features = false, features = ["tokio"] }`