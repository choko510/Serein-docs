# R18 — Native Mod Verification and Harness Hardening

Status: PARTIAL / independent synthetic contract tests executed, product runtime NOT RUN. 2026-11-29 JST. No adoption or product edits.

## Fixed inputs
- [R04 PR #5](https://github.com/choko510/Serein-docs/pull/5), HEAD 3c6f8a3166b94af908df9ca56d4dec3871c7cf81; main c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec. R04 remains unmerged; references intentionally use immutable SHA rather than stack/merge other task branches.
- dsrp f5a8dfec0dfbfd345ad94dac980251783d90ac61; Serein 6d1fa13f776545492a0250ca3973c54890d8a286; Vencord ff5810de5ac334c912321d7528d6d923d28c2db5; Equicord 8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c (R04 pins; not a claim of current latest upstream).
- Parsed R04 catalog and claim CSV: 937 rows / 31 claims; coverage JSON agrees (166 dsrp, 174 Vencord, 376 Equicord, 221 BD; 491 external blobs, 59 duplicate blob groups per R04). No runtime verification inherited.

## Reclassification
- partial_or_mismatch: 8
- upstream_reuse: 2
- upstream_overlap_review: 10
- static_candidate: 9
- reject: 2

Two upstream reuse decisions are supported by R04 static comparisons (expanded roles and static typing); not counted as new ports. Additional overlap candidates must be checked at the selected upstream SHA before implementation. Reject both policy exceptions regardless of code presence. All 31 runtime outcomes NOT_RUN; static evidence links inherited in [verified-mods.csv](R18/verified-mods.csv). R18 independently inspected enum/settings/store/desktop mapping, not every cited behavior body. Native labels do not prove full behavior; Partial requires explicit scope. No always-on behavior automatically becomes a new mod.

## Independent findings
1. [verify.mjs](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/verify.mjs) check 8 adds notes rather than failures for absent preference or UI. Check 9 only counts serde defaults. Neither tests runtime on/off or actual callsites. Module-global failures/notes leak between calls; status reports summary even on failures.
2. [catalog parser](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/lib/catalog.mjs) does not distinguish malformed setting from None; comment claims regeneration check that verify never performs. Hard-coded 166/15 rules should be replaced by pinned ID set and reviewed policy.
3. [generator](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/catalog/gen-catalog.mjs#L17) falls back to D:/project/vencord-plugins.json; CATALOG_OUT supported at L197. Input order affects bytes; no provenance/hash, and literal escaping is limited. Proposal scoring is lexical, not evidence; file traversal follows symlinks. No scaffold execution authorized.
4. [Setting enum](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/extensions/src/builtin_plugins/mod.rs) / [UI settings](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/settings.rs#L1169) / [preferences](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/local-store/src/lib.rs#L38) / [UI fields](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/lib.rs#L508): eight allowed opt-in fields present with default false. [Desktop mapping](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/apps/desktop/src/app_settings.rs#L56) and [restore](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/apps/desktop/src/app_settings.rs#L108) map all eight; [main](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/apps/desktop/src/main.rs#L5989) mirrors six through process-global setters. [UI](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/lib.rs#L3229) drives emoji filtering. Actual persistence invocation, multi-window leakage, restart, disabled baseline and folder consumer require execution/trace. Excluded two settings intentionally not followed through behavior.

## External normalization
[deduplicated-mods.csv](R18/deduplicated-mods.csv) preserves all 937 source rows, 560 provisional key groups; NOT unique semantic feature count. Same name/blob only groups for investigation; aliases explicitly partial or review. Vencord/Equicord VoiceDownload shares entrypoint blob per R04; dependency closure not proven. Priority user contracts in [priority-port-plan.md](R18/priority-port-plan.md). BetterDiscord 4 individual sources fetched via GitHub at b4e30ecb59a8a95ba81fe6d53ae1ae908bfbc214 (Translator, SpotifyControls, PinDMs, ImageUtilities); repo LICENSE GPL v2 text, BDFDB dependency and individual terms pending; no code copied. ImageUtilities is broader than ImageZoom; other entries remain unknown (not inferred unavailable). 221 listing coverage not full API proof. See [BD evidence](R18/betterdiscord-evidence.md).

## Closure
The local environment cannot resolve github.com (git ls-remote failed); GitHub connector supports source reads but not a shell. Synthetic JS tests executed independently; actual dsrp status/verify/propose/selftest/generator, Rust/GUI/restart, semantic full-catalog review, BD remaining source and R06/R09 gates remain open. See harness results. No merge, external writes, real account or credentials. R11 should consume provisional candidates, not treat them as verified ports.

## Continuation (2026-11-29 JST)
First Actions run completed on both OS: original commands ran successfully, but all four negative mutations were false passes on both OS. Reconstructed generator output is identical across both OS, not identical to original. See [execution logs and new gates](R18/harness-test-results.md). Source gate and actual SQLite/UI test jobs added; results pending. Product runtime remains NOT VERIFIED, all 31 original ledger runtime statuses remain unchanged. Static unindent UTF-8 and highlight-offset defect candidate; test-only duplicate helper cannot certify real renderer. No new product implementation or adoption.

### Additional continuation evidence and remaining boundaries

Fixed BetterDiscord tree mapping: 221 listing rows, 45 filename matches including library, 12 selected source bodies retrieved with matching blob metadata; 33 tree-only and 176 unmapped. See [source inventory](R18/betterdiscord-source-inventory.csv) and [SDK route constraints](R18/priority-port-plan.md). A new public store discovery job queries the official v3 endpoint, snapshots only public metadata, fetches only pinned raw GitHub files, computes content SHA-256 and Git blob SHA-1, records candidate root license texts by hash and exact source URL, and does not execute addons. Its result is pending; root license discovery never clears individual dependency or distribution terms. The frozen snapshot can be passed as third CLI argument for replay (no store request), and requires review before updating canonical input. Non-matching or ambiguous rows remain open. A real copy-emoji no-op mutation is added after successful headless Rust tests; only actual assertion failure counts as negative success, not compile failure. No real Discord account, product source edit, external repo write or merge.

### Observed closure progress

Both OS Rust SQLite + six existing headless tests completed (14/14 executions), corrected static source gate both OS green, source acquisition from public store 214/221 with 7 reviewed display-name aliases awaiting rerun; root-license candidates 148/214. Priority families tagged in 104/937 rows, not full semantic closure. See linked detailed ledgers and Actions evidence. R18 remains PARTIAL / product runtime NOT VERIFIED / no adoption.
