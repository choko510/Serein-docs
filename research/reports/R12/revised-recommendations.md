# R12 proposed corrections — not approved
The proposed PR plan and dependency graph are a scheduling correction, not a completed product design. Keep original R11 feature IDs; resolve the ten undefined F21 dependencies individually with typed security requirements rather than guessing aliases. The proposal adds PR-106 for credential fallback and PR-703 for optional NVENC, plus explicit milestones M-01, M-02, M-03, M-10. Retain 11 phases as follows.

| Phase | Entry | Exit |
|---|---|---|
| 1 | Human approval of corrected design, repo/name/scope | M-01: isolated bootstrap only, no product promotion |
| 2 | M-01 | M-02: exact final commit, replay and semantic checks |
| 3 | M-01 | M-03: credential and crypto contracts, strict audits, license and baseline evidence |
| 4 | M-02 and M-03 | Minimal extension boundary, no speculative public API |
| 5 | Phase 4 accepted | Paired low-intrusion optimization proof |
| 6 | Phase 4 accepted | Core/cache corrections; mandatory deletion remains independent of optional Force Sync |
| 7 | Required audio/core dependencies | Selected voice/PiP/capture; NVENC optional and separately gated |
| 8 | Phase 4 and security contracts | Selected mods proven; exclusions explicit |
| 9 | Phase 4 and localization preparation | Actual IME and accessibility acceptance |
| 10 | All selected Phase 4–9 PRs accepted or explicit verified exclusions | M-10 exact candidate; runtime, performance, isolation, soak and compliance receipts |
| 11 | M-10 | Packaging, signatures, SBOM, provenance and revalidation of final release candidate |

Parallel branches may prepare against pinned snapshots; only the integrator may update root manifest/lock, shared control, adapter contract and registration. A phase receipt is not a free-form Boolean: bind commit, tree, workflow, policy digest, dependencies, evidence digests, time, reviewer and scope; invalidated by changes. Conditional exclusion is permitted only for optional non-security features and must prove absence from default and dependent graph. Release remediation requires rerun on final candidate, not merely an earlier Phase 10 SHA. This proposal requires additional validation against all 48 feature dependencies and ADR/blocker references before approval.
