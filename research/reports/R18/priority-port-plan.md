# Priority port plan — hypotheses, no adoption

Prefer upstream existing features; WASM only where existing import-free typed interface permits; Native trusted pure crate for transformations, minimal hook for UI, external process only for explicit scoped service. Never emulate DOM/webpack or import GPL code. Each candidate: R06 license and dependency closure, R09 permission/security review, R08 performance budget, R07 two upstream replays, off-baseline, restart and account isolation. A = independent/SDK, B = native adapter, C = local hook. No unapproved private data, entitlement bypass or automated bulk actions.

| User feature | Priority / route | Contract and test |
|---|---|---|
| Translate | P2 external process + SDK menu if supported | explicit selected visible text, provider confirmation, timeout/cancel, no auto transmission; no outgoing rewrite without preview; off=no traffic |
| SpotifyControls | P3 external broker / local UI hook | official OAuth playback scope, user-initiated action, revocation, no restrictions bypass; no Discord token |
| BetterFolders | P2 local hook | per-account folder expansion, preserve default navigation, collapse/off and restart; compare upstream folder capabilities |
| PinDMs | P1 Native + local list hook | persist ordered visible DM IDs per account; stale/delete and off original order; no hidden channel |
| QuickReply | P1 local composer hook | select existing visible reply target, preserve IME/focus/mention choice; never auto-send |
| ImageZoom | P1 local viewer hook | zoom/pan existing decoded image, clamp, keyboard accessibility and bounded memory; reset/off |
| ShikiCodeblocks | P2 Native renderer | syntax color for loaded code, preserve raw copy, bounded highlight, fallback and grammar license; no JS runtime required |
| MemberCount | P1 SDK declarative UI if supported, otherwise local hook | server-provided visible counts with stale/approximate label; no enumeration |
| MessageLinkEmbeds | P3 scoped local hook | existing authorized message only; permission invalidation, no fetch amplification, cache eviction, off no request |
| ServerInfo | P1 SDK if typed visible fields exist, otherwise local hook | display accessible metadata only; missing fields stay unknown; no extra privilege |
| ClearURLs | P1 Native pure function | explicit allowlist of tracking keys; keep signed/auth URLs untouched, preview and off exact original; no network |
| VoiceDownload | P2 Native existing attachment save | explicit user action for authorized voice-message file, path safety, no recording calls, bounded download |
| VcNarrator | P2 external OS TTS adapter | consent, current visible voice events, no capture/recording, coalesce and cancel; disable silent |
| Notifications | P1 upstream reuse first | gain and per-account preferences; no duplicates, mute respects system, restart/off |
| Input / accessibility | P0 upstream improvements | reduced motion, IME, keyboard focus/contrast, screen-reader labels; no forced animation |

Prioritize upstream reuse (ExpandedRoles/static typing) and low-intrusion fixture prototypes (ClearURLs, visible metadata, reply interaction), not feature count. SDK claims require capability contract proof; none are verified here. R04 source IDs/URLs retained in CSV, alias groups provisional.
