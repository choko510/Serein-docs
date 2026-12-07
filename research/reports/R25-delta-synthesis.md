# R25 — Incremental Research Synthesis (partial, PROPOSED)

**PARTIAL_INPUTS_MISSING / NOT_READY_FOR_ADOPTION.** 2026-12-08 JST. R20–R23 research PRs/branches not found in observed docs lists. Their HEADs are null in [manifest](R25/input-manifest.json), never replaced with external repo heads. Direct evidence is useful but cannot be called complete synthesis. Existing ADR-DEV-001, approved Phase 1 work and R01–R19 original snapshots remain unchanged.

## Findings

Product main is exactly an ancestor of upstream: 41 upstream commits missing, zero unique commits by compare. Prior research baseline is 144 commits behind upstream. Nu has 45 commits since R02; Stereo 11 ahead/23 behind current upstream. Product #1 closed unmerged, only i18n side branch observed; no open product PRs in returned list. Source existence and commit ancestry are not runtime verification. [Manifest](R25/input-manifest.json) pins all observed sources and 19 historical PR heads. Compare results limited to API metadata and selected patches; not all hunks/OSS candidates audited.

Upstream can reduce planned work for Japanese catalog, hidden-window/chat performance, avatars, CJK/IME residuals, voice recovery, two streams, Stage, startup cache, native network routing and extension SDK. Prefer same upstream behavior, targeted tests and residual-only PRs. Do not treat two streams as four or PiP; translation Mod not established; assets/crypto/account isolation remain distinct. Nu performance and Stereo codec/jitter are experiments, not approved imports. Existing rejected bypass and full UI rewrite remain rejected. No feature or patch actually removed by this research.

## Deliverables

- [Feature delta](R25/feature-adoption-delta.csv), [patch reduction](R25/removed-or-reduced-patches.csv), [new candidates](R25/new-feature-candidates.csv)
- [Implementation delta](R25/revised-implementation-plan.md), [upstream update](R25/upstream-update-plan.md)
- [Performance](R25/performance-priority.md), [audio](R25/audio-architecture-delta.md), [security/license](R25/security-license-delta.md)
- [Agent supplements](R25/updated-agent-prompts/README.md), [change summary](R25/change-summary.md)

## Remaining before synthesis closure

Obtain actual R20–R23 PR HEADs, review complete candidate lists and reconcile every row with canonical Feature IDs and ownership; verify upstream/product residuals, additional OSS and translation Mod coverage. Update this same Draft; retain R13 independent exception. New candidates F24 family are proposed reservations only. No canonical replacement until inputs/review and human approval. Existing authorized implementation continues without these research dependencies. No product or external writes, main merge, build or native tests. Existing lightweight regression CI is appropriate; no new verification engine.

## R24 follow-up (pinned after initial submission)

[R24 #24](https://github.com/choko510/Serein-docs/pull/24) HEAD `889b09778ec93ff49cafbc5830c2243eddf61e41`, [report](https://github.com/choko510/Serein-docs/blob/889b09778ec93ff49cafbc5830c2243eddf61e41/research/reports/R24-product-rebaseline.md), status PARTIAL_SOURCE_AUDIT. Exact upstream/product pair matches. Full blob inventory: 360 changed paths (REST cap 300); 48 Feature IDs screened, not all semantically assessed. Japanese side branch merged upstream; no replay. ClearURLs exists, native proxy replaces SDK api_proxy output; avoid obsolete adapter. Rust 1.100.1/MSRV 1.100, schema stays 29 despite new startup_snapshots; test account separation/migration. Crypto graph unchanged (davey 0.1.4, hpke-rs 0.6.1, crypto-bigint 0.5.5, openmls 0.8.1); retain vendor patches. Two existing product main CI successes reported by R24 are not R25-executed checks or runtime proof. R20–23 remain missing. Classifications in the delta apply to named subfeatures only, not whole Feature ID acceptance.
