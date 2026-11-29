# R12-D — Targeted independent recheck of R11-C

Target PR #18 @ `609e7f3a8bff9a9954b5d436a5c65859ed1bbee8`; prior target bad806fd23af31be924081712f048201a9d4a4d0; prior R12-C a0b12cfc78eaad12e86888840647615b972d1428. 22 changed files. Existing Draft PR #19 only.

## Decision
Audit Completion COMPLETE for the bounded changed-contract review, not all historical/product evidence. Research Evidence Integrity PARTIAL; Architecture Maintainability CONDITIONAL; Implementation Plan REQUIRES_REVISION; Phase1 NOT_READY. 10 earlier findings: 8 PARTIALLY_FIXED, 1 DESIGN_FIXED_EVIDENCE_PENDING, 1 REGRESSION. 9 consolidated follow-ups: 7 P1 start blockers, 2 P2 later gates. See CSVs. No new fork work.

## Independent execution
R11-C own CI [46244603395](https://github.com/choko510/Serein-docs/actions/runs/46244603395/job/141288780640) fails at non-idempotent generator diff before validator. Independent [final run 46245402188](https://github.com/choko510/Serein-docs/actions/runs/46245402188/job/141291296769) reproduces self 55/55, Git 15/15 (exit0), legacy negative script exit1: 47 cases, zero unexpected accepts but valid fixture rejects invalid kind and chain never starts. New signed fixture 86 cases: 51 match, 24 unexpected accepts, 11 unexpected rejects. Counterexamples, not production vulnerability count. 4096 optional/conditional inputs yield 2304 distinct closures (1792 duplicates), independently recomputed from fixed-point graph. Artifact 15303088721 actual ZIP downloaded SHA256 matches metadata, CRC verified, internal JSON and command logs parsed. Earlier two audit runs retained, harness corrections documented. CI green means evidence generated. Generator exit0, diff exit1 reproduced.

## Findings
- receipt: signature check is real within fixture, but trusted expected digests and strict schema/role/command/artifact binding incomplete. Signed counterexamples, not unsigned mutations. Custom crypto disagrees on non-BMP.
- S0 selects phase9/11 due to F21.2 provider union; U and S0 reach release. E normal chain accepts and omits EV-IME/EV-PERF, but scope transitions/explicit selection and restoration incomplete.
- self chain reissues signed receipts every step; same-evidence reuse fails. State reopen resets approvals, interleaving both commits, crash loses M10 lock, wrong remote clears pending, withdrawal keeps stale release state.
- validator accepts removed security/publish transition gates, state jump, unknown phase/emergency gate, drifted projections. Lease same-owner ABA, invalid resource/expiry and prefix collision.
- Git organization topology and local CAS are improvements; actual server operation remains later secure-promotion gate. Existing R12-C actual-history replay 6/6 remains representative evidence, no new product replay required for changed contracts. No product code or actual protected main changes.
- projection generator not idempotent; stale R11-B implementation-plan, acceptance-gates, ADR and prompts remain. Source map default EXACT_SEMANTIC unsupported. Only selected source requires semantic/rights closure.

[Recheck ledger](r12d-remediation-verification.csv), [findings](r12d-findings.csv), [results](r12d-verification-results.json), [minimal remediation](r12d-minimum-remediation.md).
