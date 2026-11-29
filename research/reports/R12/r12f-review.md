# R12-F — Final bounded recheck of R11-D R12-E correction

Target PR #18 @ 1f8ae428affed1199d8c250b32096c9489d11225; preceding target 0759a13864d406e700c1251b2c32aa9fd3716e5a; prior audit PR #19 @ ea18f7f7a34045e93e8ebe16eb6652556b671f73. 11 changed files. Existing Draft PR #19 only.

## Decision
Audit Completion COMPLETE (bounded changed-contract recheck); Research Evidence Integrity PARTIAL (historical/product evidence remains stage-scoped); Architecture Maintainability CONDITIONAL; Implementation Plan REQUIRES_REVISION; Phase1 NOT_READY. Prior 5 findings: 3 VERIFIED_FIXED, 2 PARTIALLY_FIXED. Remaining start blockers are only two narrow reference-contract fixes, lease/revision and candidate evidence generation. Actual next-upstream binding assigned to secure-promotion gate, no new research.

## Independent execution
Target own [CI 46249790049](https://github.com/choko510/Serein-docs/actions/runs/46249790049/job/141305180698) succeeded, self 28/28 and Git15/15. Independent [final run 46250080448](https://github.com/choko510/Serein-docs/actions/runs/46250080448/job/141306120072) all seven commands exit0; twice generator zero diff; adapted prior 104/104 matched. First independent run 46249998867 103/104 due to audit-side assertion comparing updated previous_main to itself; corrected and reran. Additional 7 cases: 2 positive/negative controls matched, 5 mismatch (1 unexpected accept, 4 expectation failures). Overall 106/111 match. 4096 optional input combinations / 2304 unique closures preserved. Actual ZIP SHA256, CRC, internal JSON and command log verified. Research CI success means tests executed, not target security approval.

## Residual
- R12F-01: acquireLease doesn't advance revision; deterministic reentrant acquisition both succeed at same revision; checkLease permits existing token during pending. Keep single-writer contract, increment revision and reject pending lease use. No multiprocess claim.
- R12F-02: candidate_generation=1 after restore and transaction epoch=5, prior receipts at epoch4 remain in accepted range and reach M10 with fresh approvals; generation binding must be exact or use generation-start revision. Same candidate evidence reuse remains valid.
- R12F-03: distinct baseline/final candidate positive passed, but nextSpec upstream/patch/manifest change ignored. Explicit updated trusted identity required at actual PR102/201 sync/promotion gate; no Phase1-wide runtime requirement.

Do not expand this into production infrastructure or extra research. Keep 104 regression and distinct-candidate normal path. Human ADR, product scope and hosting approval still required. No actual GitHub protection or real product approval. See [prior recheck](r12f-remediation-verification.csv), [findings](r12f-findings.csv), [evidence](r12f-verification-results.json), [minimal correction](r12f-minimum-remediation.md).
