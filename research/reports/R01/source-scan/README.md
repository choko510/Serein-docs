# R01 / Exhaustive non-vendor Rust source inventory

Pinned 6d1fa13f776545492a0250ca3973c54890d8a286; recursive tree SHA 3f7b8cde8c3ad1b07652fa1f9780dee9eff2d300. 606 expected non-vendor Rust blobs, 606 rows, 606 unique paths, 0 missing/mismatched, 0 malformed summary rows. Source text fetched and blob SHA compared for each. Vendor (320 Rust files) excluded from this first-party scan; tree and manifests tracked separately.

- 34 batch CSVs: batch-00 through batch-33; sorted path order, 18 per batch except final 12.
- [Summary 1](summary-1.csv), [Summary 2](summary-2.csv).
- `declarations` in each batch = line:kind:name, lexical, including private/test declarations and possible comment/string false matches. Not AST-complete, not necessarily callable public API; trait/macro-generated or multiline definitions may be absent.
- Numeric counts are matching lines, not invocation counts. Clone-like includes clone/to_owned/to_vec even in tests and comments; unsafe word may be comment/attribute; spawn/channel/cfg are lexical hints. No allocation/latency/risk measured. Split lines include terminal empty line. No per-function semantic review inferred.

| Group | Files | Bytes | Split lines | Declarations | Test attrs | Clone-like lines | Unsafe word | Spawn-like | Channel-like | Cfg attrs |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| apps/desktop | 80 | 1926641 | 61598 | 1892 | 257 | 1176 | 1 | 153 | 327 | 334 |
| crates/client-core | 55 | 1388346 | 47945 | 1816 | 233 | 499 | 0 | 0 | 382 | 55 |
| crates/deepfilternet | 4 | 26651 | 837 | 70 | 2 | 2 | 0 | 0 | 0 | 1 |
| crates/diagnostics | 1 | 33246 | 1174 | 90 | 13 | 14 | 1 | 1 | 0 | 14 |
| crates/discord-api | 36 | 555206 | 17637 | 604 | 102 | 155 | 0 | 63 | 40 | 60 |
| crates/discord-gateway | 14 | 385621 | 10750 | 340 | 68 | 88 | 0 | 3 | 54 | 38 |
| crates/discord-protocol | 47 | 554597 | 17915 | 1140 | 109 | 155 | 1 | 0 | 7 | 48 |
| crates/discord-voice | 60 | 965237 | 29679 | 1440 | 154 | 191 | 165 | 23 | 67 | 219 |
| crates/extensions | 23 | 314893 | 10253 | 394 | 50 | 101 | 0 | 0 | 6 | 5 |
| crates/local-store | 3 | 152272 | 4157 | 104 | 33 | 19 | 0 | 0 | 88 | 11 |
| crates/model | 42 | 322243 | 11155 | 1038 | 36 | 61 | 0 | 0 | 1 | 23 |
| crates/platform | 47 | 555613 | 18010 | 1113 | 82 | 148 | 227 | 21 | 21 | 322 |
| crates/session-cache | 1 | 56122 | 1722 | 56 | 11 | 26 | 0 | 0 | 0 | 1 |
| crates/test-support | 2 | 81218 | 2935 | 52 | 14 | 20 | 0 | 0 | 7 | 2 |
| crates/ui | 156 | 4727947 | 161344 | 4466 | 584 | 1633 | 2 | 2 | 348 | 276 |
| examples/extensions | 6 | 50906 | 1851 | 52 | 5 | 8 | 0 | 0 | 0 | 5 |
| extensions/plugins | 7 | 108335 | 3756 | 189 | 38 | 43 | 0 | 0 | 0 | 6 |
| extensions/sdk | 16 | 106257 | 3476 | 265 | 10 | 4 | 5 | 0 | 0 | 2 |
| fuzz/fuzz_targets | 2 | 12302 | 477 | 7 | 0 | 1 | 0 | 0 | 0 | 0 |
| tools/replay-bench | 2 | 18094 | 621 | 13 | 0 | 5 | 0 | 0 | 1 | 0 |
| tools/tray-debug | 1 | 11501 | 365 | 11 | 0 | 5 | 0 | 0 | 1 | 4 |
| tools/xtask | 1 | 16840 | 549 | 12 | 0 | 3 | 0 | 0 | 0 | 0 |
| Total | 606 | 12370088 | 408206 | 15164 | 1801 | 4357 | 402 | 266 | 1350 | 1426 |

## Largest files (bytes)
- [crates/ui/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs) — 390758 bytes, 12046 split lines
- [crates/ui/src/timeline.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/timeline.rs) — 354097 bytes, 11581 split lines
- [apps/desktop/src/main.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs) — 272740 bytes, 8289 split lines
- [crates/ui/src/voice.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/voice.rs) — 215702 bytes, 7187 split lines
- [crates/ui/src/markdown.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/markdown.rs) — 209652 bytes, 7065 split lines
- [crates/discord-gateway/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs) — 209410 bytes, 4879 split lines
- [crates/client-core/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs) — 197910 bytes, 6926 split lines
- [crates/ui/src/profiles.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/profiles.rs) — 190732 bytes, 6381 split lines
- [apps/desktop/src/connection.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/connection.rs) — 155516 bytes, 4421 split lines
- [crates/local-store/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/src/lib.rs) — 145827 bytes, 3940 split lines
- [crates/discord-api/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/lib.rs) — 142235 bytes, 4517 split lines
- [crates/discord-voice/src/transport.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/transport.rs) — 140432 bytes, 3519 split lines
- [crates/ui/src/extensions_ui.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extensions_ui.rs) — 138451 bytes, 4749 split lines
- [crates/ui/src/emoji_picker.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/emoji_picker.rs) — 121508 bytes, 4118 split lines
- [crates/ui/src/avatars.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/avatars.rs) — 121049 bytes, 3898 split lines

## Clone-like matching lines (screening, not proof of unnecessary copies)
- [crates/ui/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs) — 133
- [apps/desktop/src/main.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs) — 118
- [apps/desktop/src/extension_bridge.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs) — 113
- [apps/desktop/src/connection.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/connection.rs) — 107
- [crates/ui/src/avatars.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/avatars.rs) — 97
- [crates/ui/src/extensions_ui.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extensions_ui.rs) — 93
- [crates/ui/src/timeline.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/timeline.rs) — 90
- [crates/ui/src/markdown.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/markdown.rs) — 81
- [apps/desktop/src/avatars.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs) — 77
- [crates/client-core/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs) — 72
- [crates/client-core/src/user_actions.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/user_actions.rs) — 72
- [apps/desktop/src/game_activity.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/game_activity.rs) — 63
- [crates/ui/src/emoji_picker.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/emoji_picker.rs) — 56
- [crates/discord-gateway/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs) — 53
- [crates/ui/src/profiles.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/profiles.rs) — 53

## Spawn-like matching lines
- [apps/desktop/src/connection.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/connection.rs) — 36
- [crates/discord-api/src/lib.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/lib.rs) — 25
- [apps/desktop/src/game_activity.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/game_activity.rs) — 14
- [apps/desktop/src/avatars.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs) — 11
- [apps/desktop/src/uploads.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/uploads.rs) — 11
- [apps/desktop/src/updater.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/updater.rs) — 8
- [apps/desktop/src/downloads.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/downloads.rs) — 7
- [crates/discord-api/src/upload.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/upload.rs) — 7
- [apps/desktop/src/extension_bridge.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs) — 6
- [crates/discord-api/src/upload/external.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/upload/external.rs) — 5
- [crates/discord-voice/src/transport.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/transport.rs) — 5
- [apps/desktop/src/font_import.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/font_import.rs) — 4
- [apps/desktop/src/voice.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/voice.rs) — 4
- [crates/discord-api/src/forum.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/forum.rs) — 4
- [crates/discord-api/src/proxy_tests.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy_tests.rs) — 4

## Coverage check
All 606 expected paths and corresponding blob SHAs present in saved CSVs. No retrieval error or SHA mismatch in this scope.

This closes file discovery and lexical source inventory, not compiler analysis, semantic correctness, per-symbol churn or runtime verification.
