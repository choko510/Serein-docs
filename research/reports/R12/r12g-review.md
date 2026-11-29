# R12-G — Bounded closure of R12-F start blockers

Target PR #18 @ `40714dcc084b663d846c1dd2064f1986a4e431d3` (8 changed files since 1f8ae428); audit PR #19. Prior R12-F audit 8923613c508427f5607b05e9953c6c433305234a.

## Decision

- Bounded independent design audit: COMPLETE.
- R12-F design start blockers: **0 OPEN**; R12F-01 and R12F-02 VERIFIED_FIXED within single-writer executable specification.
- R12F-03 reference input validation/update VERIFIED_FIXED; actual upstream replay, real server CAS and secure promotion remain PR-102/201 gates, not start blockers.
- Architecture/implementation plan: accepted for **isolated Phase 1 subject to explicit human approval**, not production-ready.
- Phase 1 readiness: **AWAITING_HUMAN_APPROVAL** (NOT_READY until BLK-01 human component closed).
- Overall historical research/product evidence remains stage-specific; no blanket COMPLETE/production approval.

## Evidence

Target [CI 46250674595](https://github.com/choko510/Serein-docs/actions/runs/46250674595/job/141307961971): 32/32 self fixtures, 15/15 Git, twice generation zero diff. Independent [CI 46251180014](https://github.com/choko510/Serein-docs/actions/runs/46251180014/job/141309532969): all seven commands exit 0; unchanged R12-F suite **111/111** matches, unexpected accepts 0, unexpected rejects 0; 4096 selection inputs / 2304 distinct closures. Artifact 15306360927 downloaded and rehashed; SHA-256 matches, ZIP CRC and JSON verified. The unchanged suite's embedded target label is hardcoded to the old SHA; actual checkout/log git rev-parse proves the current audited SHA. Preserve both in evidence rather than rewriting output.

## Recheck

| ID | Result | Evidence |
|---|---|---|
| R12F-01 | VERIFIED_FIXED | Pending blocks existing lease use; lease acquisition increments revision; deterministic reentrant acquisition single winner; token/expiry and prior regressions pass. |
| R12F-02 | VERIFIED_FIXED | Persist generation_start_epoch and advance on withdrawal/restore/prepare; prior-generation same-scope evidence rejected; unchanged generation evidence and distinct baseline/final chain still succeed. |
| R12F-03 | DESIGN_FIXED_EVIDENCE_PENDING | New candidate upstream/patch/manifest identities reflected in reference case; actual trusted upstream sync, server and PKI tests remain later PR102/201 secure-promotion gates. |

No new tests or research scope added in this closure iteration. Prior historical evidence remains as recorded. The single-writer assumption is intentional; no OS multiprocess guarantee claimed.

## Human gate

See [approval packet](r12g-human-approval.md). ADR-001, ADR-002, ADR-005 and actual Organization repo/visibility/plan selection are not approved by this report. ADR-002's older R11-B text says ordinary FF only; the authoritative R11-D/1 upstream contract explicitly requires expected-old exact CAS and prohibits ordinary FF alone. Approve the latter and explicitly supersede the stale wording. No automatic approval, organization creation, merge, or implementation. Once human decisions recorded, isolated Phase 1 can begin with PR-101, not product promotion.
