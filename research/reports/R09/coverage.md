# R09 — Coverage and closure ledger (Round 2)

## Inventory

GitHub recursive tree API, exact fixed HEAD; no truncation on all 5 responses. Compared blob path+SHA against Serein endpoint tree, not merge-base or commit lineage. Source/config heuristic: suffix rs/toml/yml/yaml/lock/c/cpp/h/mjs/sh, excluding vendor/assets/locales/translations/testdata; security candidate filename regex in source-inventory.csv (auth, credential, keyring, plaintext, session, protect, proxy, network, gateway, crypto, dave, diagnos, logg, privacy, cache, updat, runtime, permission, http, ipc, worker, release, audit, ffmpeg, clipboard, url, security, extension host/store/action). **Heuristic not exhaustive; identical blobs are not automatically safe.** Candidate count not files fully read.

| Repo | Truncated | Blobs | Source/config heuristic | identical | modified | added | absent vs baseline | selected candidate |
|---|---|---|---|---|---|---|---|---|
| Serein | false | 1908 | 677 | — | — | — | — | 84 |
| NuSerein | false | 1837 | 826 | 764 | 552 | 521 | 592 | 82 |
| Nivra | false | 1424 | 576 | 422 | 498 | 504 | 988 | 72 |
| dsrp | false | 1224 | 590 | 719 | 463 | 42 | 726 | 40 |
| YapFast | false | 6154 | 606 | 2 | 37 | 6115 | 1869 | 26 |

Total blobs 12547; source/config candidates 3275; selected security-path inventory 304. source-inventory.csv includes round2 evidence marks when exact selected path appears in E25–E55; other rows are inventory-only or covered in Round 1 (consult E01–E24). Evidence outside filename heuristic is in source-path-review.md. No percentage of full code audit is claimed. YapFast is independent; path comparison only descriptive, not upstream delta.

## Closure ledger

| item | status | remaining evidence / owner |
|---|---|---|
| fixed HEAD + tree list | COMPLETE static | none for this snapshot |
| merge-base | PARTIAL | NuSerein and Nivra acquired, dsrp 404; R01–R04/R07 full history and local merge-base |
| auth save/load/delete | PARTIAL | platform functions traced; UI defaults/config/migration and keyring providers, OS test G01 |
| session and protocol | PARTIAL | NuSerein selected REST and account checks; all gateway dispatch/sequence/retry/reconnect/TLS/Voice/DAVE/permissions |
| PROTECT | PARTIAL | major call sites, explicit updater route and host teardown; all transport owners + local packet tests G04 |
| extensions | PARTIAL | runtime + selected host grant checks; all native mods/external process/IPC/revoke/publisher update |
| media and input | PARTIAL | selected FFmpeg limits, compression; native binary loading, all image/GIF/font/parser/clipboard/URL/IPC, cancellation |
| dependencies | PARTIAL | 15 advisory IDs independently checked; all dependency/advisory DB intersections, all locks/targets/vendor/CI/fuzz/SBOM |
| privacy | PARTIAL | cache and log selected paths; full TTL, diagnostics ZIP, external translation, opt-in & erase tests |
| reliability and quality gates | DESIGNED NOT RUN | local synthetic fixtures, fuzz, soak, historical replay, OS matrix |
| publication | DOCUMENTATION ONLY | draft PR, no external write or merge |

Blockers: local shell GitHub DNS failure; cargo/cargo-audit unavailable; connector allows source reads but not execution or complete git checkout. Do not mislabel not-run as success. Scope includes all 8 requested topics but full audit not closed. R09 IN_PROGRESS; independent review R12 and accepted ADR still required. Continue on research/r09-security; do not change other task files.

## Round 2 extended coverage update

- Rust lock inventory and fixed DB exact-name candidate acquisition: COMPLETE for all 16 tracked Cargo.lock files; 267 IDs, 267 metadata records, 109 non-root matched occurrences. Version screen complete for stable versions, raw workspace-model collision corrected. Actual audit command, git/path provenance, target reachability, native and JS advisories remain PARTIAL.
- GitHub Actions: all 35 workflow files (5480 lines) retrieved and line-scanned; evidence JSON and supply-chain-audit.md. Semantic workflow execution, referenced scripts, settings/rulesets, actual signed binaries and installer execution remain PARTIAL.
- R09 findings 37. R09 IN_PROGRESS, not EVIDENCE_READY. Earlier ledger is historical where superseded by D07 and E56–E62.

## Priority-source screen closure

- 304/304 selected paths retrieved and screened, 172882 split-line records, 0 errors. Inventory identity/order matched; source blob SHA not independently recomputed. 17 JSON batches and summary: COMPLETE for selected lexical screening, not semantic audit.
- E63–E69 targeted manual code observations: archive defenses (four related clients), voice crypto safeguards (four), dsrp existing-install validation difference, YapFast worker stop. All remain static; follow-up tests required.
- Current findings 38 / source evidence 69 + D01–D07. G01–G11 NOT RUN. Overall IN_PROGRESS, not EVIDENCE_READY. Full semantic and history review / vendor, native, JS, actual release audit / offline fixture execution remain unresolved.
