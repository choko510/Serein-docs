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

## Fixed upstream SDK constraints (R18 continuation)

Source pin: Serein 6d1fa13f776545492a0250ca3973c54890d8a286. [app.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/app.rs), [message_action.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/message_action.rs), [interface_ui.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/interface_ui.rs), [member_details.rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/member_details.rs). Static SDK surface, host authorization/ABI test remains pending.

| Candidate | Concrete limitation / route revision |
|---|---|
| MemberCount / MemberCounter | MembersSnapshot items capped (100 app members), truncated flag; MemberDetailsSnapshot capped 20, neither is guild total. GuildSnapshot only id/name/icon. Do not count cached members as total. Native host-provided count if already available, otherwise unavailable. |
| ServerInfo / ServerDetails | SDK GuildSnapshot basic name/id/icon and bounded visible channels; not a full server info view (owner/creation/count/boost absent from this snapshot). SDK subset or narrow host adapter; unknown remains unknown. |
| BetterFolders / ServerFolders | ExtendedAppInvocation exposes GuildFoldersSnapshot, interface dock items can have guild_id. A separate SDK panel does not equal native rail replacement. Reuse upstream folder state; local hook only for proven missing affordances. |
| Translate / Translator | Selected-message reference and composer data available via capability-scoped invocation; output replacement exists. No arbitrary network effect in inspected HostEffect. Explicit provider broker and preview, never automatic message transmission. |
| PinDMs | SDK has bounded channel directory and Navigate effect, no native ordering effect in inspected HostEffect. A pin panel is a subset; native list ordering requires local hook. |
| QuickReply / DoubleClickToReply | Message action/menu types and double_clicked field exist; composer target/reply focus behavior must be traced in host. Local hook if existing actions cannot express interaction. Do not auto-send. |
| ImageZoom / ImageUtilities | Native viewer zoom subset only, not gallery/reverse image search. No raw renderer hooks established by declarative interface API. |
| MessageLinkEmbeds / PeekMessageLinks | SDK rich message summaries bounded; do not infer access to arbitrary message ID or fetch authority. Local authorized loaded-message lookup only; missing permissions disable preview. |
| VoiceDownload | AttachmentSnapshot contains metadata (id/name/size/type/spoiler), not raw data or URL. Use existing user-initiated native save path. |
| VcNarrator | VoiceSnapshot roster cap 128; only loaded visible participants and event scope. OS TTS adapter; no arbitrary process effect in inspected HostEffect. |
| SpotifyControls | No Spotify playback effect in inspected HostEffect. External official OAuth broker, explicit user actions, no Discord token. |
| ClearURLs / LinkCleaner | Pure explicit URL transform; signed/auth-bearing URL exact preservation, do not imply all cleaners are equivalent. |
| ShikiCodeblocks / enhancecodeblocks | Native highlighting, preserve source and bounded memory. Name association only for BD candidate; scope differs. |

Do not promote a feature to SDK-compatible until capability declaration, host data availability, revocation, off-baseline and synthetic host invocation tests are tied to the same upstream SHA. These are route constraints, not product implementation.

## Priority feature normalization evidence

104 of 937 rows assigned to 15 explicit priority contract families or related-but-not-equivalent candidates in deduplicated-mods.csv. All other rows retain UNREVIEWED_SEMANTIC and original grouping keys; no rows dropped, no new global distinct-feature count. Vencord fixed entrypoints for 13 priority features independently fetched again (same SHA refs as R04). QuickReply includes edit navigation in addition to reply; ImageZoom is lens magnification with adjustable radius and sampling, not merely fit-to-window; BetterFolders includes multiple open/close policies, not only folder expansion; MemberCount includes online/total/voice count and tooltip/list surfaces; Translate includes multiple providers and settings; ShikiCodeblocks is a highlighting engine, not spacing. Those semantics motivate contract splitting. Equicord fixed entrypoint refetch encountered a 404 in batched request; R04 prior blob evidence retained, independent complete V/E behavioral equivalence still open. Do not conflate exact entrypoint blob with dependency closure. BDFDB plugins have separate license, runtime and external-library review. No implementation/adoption.
