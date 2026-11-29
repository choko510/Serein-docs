# R09 priority-source screening summary

- Inventory identity check (repo, pinned commit, path, listed blob SHA, ordering): PASS.
- Retrieved 304/304 selected paths; 0 retrieval errors; 172882 split-line records (includes blank lines/trailing newline; not unique LOC).
- 17 numbered JSON batches under [source-scan/](source-scan/), each retaining the total matches and first 12 line indices per indicator. No source excerpts/secret values retained in these scan artifacts.
- Blob SHA is inventory metadata, not independently recomputed from connector text. Screening is lexical, not semantic review; test code, comments, false positives (including substrings such as `tar::` inside another identifier), and duplicate fork code are included. No inference of exploitability, absence of vulnerabilities, or complete repository coverage is allowed.

| Repository | Paths | Split lines | Errors |
|---|---:|---:|---:|
| Serein | 84 | 37400 | 0 |
| NuSerein | 82 | 57586 | 0 |
| Nivra | 72 | 36768 | 0 |
| dsrp | 40 | 25207 | 0 |
| YapFast | 26 | 15921 | 0 |

| Indicator | Files matching | Matching lines (nonexclusive) |
|---|---:|---:|
| archive | 13 | 34 |
| auth_secret | 93 | 840 |
| epoch | 111 | 1403 |
| explicit_direct | 12 | 27 |
| files | 91 | 499 |
| integrity | 63 | 549 |
| logs | 115 | 576 |
| panic | 210 | 11050 |
| permissions | 150 | 2447 |
| process | 33 | 157 |
| proxy_route | 31 | 265 |
| redaction_zeroize | 59 | 327 |
| resource_limits | 232 | 2978 |
| retirement | 134 | 1252 |
| retry | 67 | 455 |
| tests | 203 | 1371 |
| timeouts | 116 | 1109 |
| unbounded | 51 | 117 |
| unsafe_ffi | 19 | 61 |
| worker | 78 | 449 |

Explicit TLS bypass lexical matches: 0. This is not a TLS verification proof: indirect APIs, config, native libraries, and unselected paths require separate analysis.

## Follow-up queue

| Priority | Repository | Source | Indicators (first line) |
|---|---|---|---|
| manual | Serein | `apps/desktop/src/updater.rs` | archive: L856 |
| manual | Serein | `apps/desktop/src/updater_install.rs` | unsafe_ffi: L430; archive: L436 |
| manual | Serein | `crates/diagnostics/src/lib.rs` | unsafe_ffi: L354 |
| manual | Serein | `crates/discord-voice/examples/voice_diagnostics.rs` | archive: L126 |
| manual | Serein | `crates/discord-voice/src/audio/permission_macos.rs` | unsafe_ffi: L19 |
| manual | Serein | `crates/discord-voice/src/crypto.rs` | archive: L556 |
| manual | Serein | `extensions/sdk/tests/authoring.rs` | unsafe_ffi: L29 |
| manual | NuSerein | `apps/desktop/src/updater.rs` | archive: L893 |
| manual | NuSerein | `apps/desktop/src/updater_install.rs` | unsafe_ffi: L443; archive: L449 |
| manual | NuSerein | `crates/discord-voice/src/audio/permission_macos.rs` | unsafe_ffi: L19 |
| manual | NuSerein | `crates/discord-voice/src/crypto.rs` | archive: L532 |
| manual | NuSerein | `crates/platform/src/video/ffmpeg.rs` | unsafe_ffi: L245 |
| manual | NuSerein | `crates/platform/src/video/ffmpeg/audio.rs` | unsafe_ffi: L19 |
| manual | NuSerein | `crates/platform/src/video/ffmpeg/decode.rs` | unsafe_ffi: L19 |
| manual | NuSerein | `crates/platform/src/video/ffmpeg/media.rs` | unsafe_ffi: L23 |
| manual | NuSerein | `crates/platform/src/video/video_encode_ffmpeg.h` | unsafe_ffi: L13 |
| manual | NuSerein | `extensions/sdk/tests/authoring.rs` | unsafe_ffi: L54 |
| manual | Nivra | `apps/desktop/src/updater.rs` | archive: L835 |
| manual | Nivra | `apps/desktop/src/updater_install.rs` | unsafe_ffi: L380; archive: L386 |
| manual | Nivra | `crates/discord-voice/src/audio/permission_macos.rs` | unsafe_ffi: L19 |
| manual | Nivra | `crates/discord-voice/src/crypto.rs` | archive: L526 |
| manual | Nivra | `examples/extensions/sdk/tests/authoring.rs` | unsafe_ffi: L27 |
| manual | dsrp | `apps/desktop/src/updater.rs` | archive: L914 |
| manual | dsrp | `apps/desktop/src/updater_install.rs` | unsafe_ffi: L445; archive: L451 |
| manual | dsrp | `crates/discord-voice/src/audio/permission_macos.rs` | unsafe_ffi: L19 |
| manual | dsrp | `crates/discord-voice/src/crypto.rs` | archive: L512 |
| manual | YapFast | `crates/yapfast-core/src/stream_worker.rs` | unsafe_ffi: L251 |
| manual | YapFast | `crates/yapfast-discord/src/service/session.rs` | unsafe_ffi: L300 |

Remaining: manual dataflow and lifetime review, cross-file call graph, all other paths and full fork history, offline synthetic transport/credential/plugin/media/installer tests, native and JS dependency scanning, signed release evidence. Do not mark EVIDENCE_READY on the basis of this lexical screen.
