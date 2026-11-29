# R01 / Locked dependency closure

Pinned 6d1fa13f776545492a0250ca3973c54890d8a286. All four lockfiles were retrieved and lexically parsed into [lock-packages.csv](lock-packages.csv). Entries retain literal dependency strings including disambiguating versions/sources if Cargo provides them; not target/feature-resolved cargo metadata, not SBOM or vulnerability assessment. Cross-lock duplicates intentionally retained. Package line is the [[package]] header in pinned source.

| Lock | Packages | Dependency references | Registry | Git | Local/path |
|---|---:|---:|---:|---:|---:|
| [Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock) | 889 | 2976 | 850 | 9 | 30 |
| [extensions/Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/Cargo.lock) | 47 | 105 | 39 | 0 | 8 |
| [examples/extensions/Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/examples/extensions/Cargo.lock) | 46 | 99 | 39 | 0 | 7 |
| [fuzz/Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/fuzz/Cargo.lock) | 90 | 181 | 85 | 0 | 5 |

- Cargo.lock: blob 4806023f33a6beeec0e9b7ef2992aad8de6d584a; local/path = client-core, davey, deepfilternet, diagnostics, discord-api, discord-gateway, discord-protocol, discord-voice, eframe, egui, egui-wgpu, egui-winit, egui_system_font_provider, epaint, extensions, gpu-allocator, hpke-rs, local-store, model, platform, replay-bench, serein, serein-extension-sdk, session-cache, smithay-clipboard, test-support, tray-debug, ui, wry, xtask
- extensions/Cargo.lock: blob 67be3974ebb485337a8855579a77282e6baee2f1; local/path = api-proxy, custom-rpc, external-search-tools, message-delete-protector, offline-composer-tools, serein-extension-sdk, text-commands, view-raw-message
- examples/extensions/Cargo.lock: blob 7ff4bf4d79836734fd71b39821da75304747ce00; local/path = app-actions, app-toolbox, conversation-inspector, guild-inspector, message-counter, rgb-cycle, serein-extension-sdk
- fuzz/Cargo.lock: blob fdafcc133312aaed7021e5ca153c40a8c75f623f; local/path = client-core, discord-protocol, model, serein-fuzz, session-cache

Before implementation, preserve Cargo.lock and run cargo metadata --locked per workspace for each supported target/feature set, then cargo tree -e features and license/security checks. Existing upstream lockfiles may contain unused or platform-specific dependencies; package count is not runtime load or dependency count for any individual binary.
