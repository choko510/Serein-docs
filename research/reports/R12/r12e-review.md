# R12-E — Bounded independent R11-D recheck

Target PR #18 @ 0759a13864d406e700c1251b2c32aa9fd3716e5a; prior R11-C 609e7f3a8bff9a9954b5d436a5c65859ed1bbee8; prior audit PR #19 @ 8a824e0fdf5c581051e7195498c93605dc3b1215. 27 changed files. Existing Draft #19 only.

## Result
Audit Completion COMPLETE (bounded recheck), Research Evidence Integrity PARTIAL (historical/product scope unchanged), Architecture Maintainability CONDITIONAL, Implementation Plan REQUIRES_REVISION, Phase1 NOT_READY. Of nine prior findings: 6 partially fixed, 1 verified fixed, 1 design fixed evidence pending, 1 deferred with gate. Five consolidated residual design findings, not an expanded research program.

## Independent evidence
Latest target CI [46247523360](https://github.com/choko510/Serein-docs/actions/runs/46247523360/job/141297928131) success. Independent [46247777513](https://github.com/choko510/Serein-docs/actions/runs/46247777513/job/141298728886) all seven commands exit0, self 16/16, Git15/15, two projection runs with zero diff. Adapted previous 86 cases 86/86 matched; standalone positive manifest was bound to trusted expected value and ABA test explicitly checks fresh token. 18 targeted additional cases: 2 match, 12 unexpected accepts and 4 unexpected rejects; 104 total / 88 match. 4096 inputs / 2304 unique selections; S0 only 10 phase1–3 PRs, U zero, E 12 without IME/perf. Actual artifact ZIP downloaded, SHA256 matches metadata, CRC and inner JSON checked. Counterexamples not product exploits.

## Residual
1. Restore bypass: research U and never-started E/S1 become APPROVED_PRODUCT_BASELINE; U publishes with just two synthetic approvals. Restrict restore precondition and persistent approved baseline.
2. Actual transition calls receipt with allowPerGateManifest:true; arbitrary signed per-gate manifest, unrelated git --version and wrong artifact pass. Standalone hardening not enough.
3. Pending withdrawal can resurrect feature on recovery. Pending revision not advanced, wrong-repo reopen and stale generation lease accepted. Existing CAS check-then-rename is not a cross-process atomic transaction (static, not stress-tested). Keep small serialized/transactional specification.
4. M03 approval does not update previous_main_sha, no separate final candidate identity lifecycle. Explicit trusted approved baseline and new candidate generation needed.
5. Validator accepts publication approval type downgrade, emergency cycle and forbidden operation. Prior seven mutations fixed; tighten small invariants.

Do not add new crates, broad research or production PKI/server implementation now. Fix these remaining bypasses, not historical 86 cases again alone. Real GitHub enforcement, OS isolation, performance, actual source rights and product security tests retain their previously assigned stage. Human authorization remains. No modifications to #18/main/product/external repo. 

[Prior findings recheck](r12e-remediation-verification.csv) · [Residual findings](r12e-findings.csv) · [Evidence](r12e-verification-results.json) · [Minimum correction](r12e-minimum-remediation.md).
