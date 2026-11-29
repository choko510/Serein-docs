# Bootstrap gate audit
Finding R12-01 (P0; confirmed). R11 acceptance-gates.md applies strict audit/deny, feature-off and two-interval replay to every implementation PR; PR-101 requires immutable baseline, PR-103 fixes vulnerable lock, PR-102 creates replay. Both depend on PR-101. An ordinary merge of PR-101 under the global gate is impossible.
## Proposed gate state machine
- RESEARCH: isolated synthetic data only, no product artifacts or credentials, report known failures, never treat security gate as PASS.
- BOOTSTRAP: protected non-distribution integration ref, exact upstream baseline, record vulnerability/license inventory and blocked OS matrix. No promotion, no real service, no public binary, no ordinary users. Explicit human scope and expiry; no advisory ignore.
- REMEDIATION: PR-102 tooling, PR-103 security fixes, PR-105 asset changes, PR-104 perf harness. Build artifacts private/ephemeral; record known blockers. Changes reviewed individually, serialize integration.
- PROMOTION: only after final integration SHA passes strict current AND pinned advisory database, deny, actual OS isolation, exact-tree and final-commit checks, security contracts, asset rights and policy approval. No known vulnerability exception.
- FEATURE: same security gates and applicable feature tests on exact integration SHA. No downgrade of security baseline.
- RELEASE: Phase 10 completed on exact candidate plus signatures, SBOM, package closure, rollback floor and human approval.
No product repository creation or approval is implied by this proposal. If even private baseline hosting is unacceptable due to assets, use authorized ephemeral checkout and only publish reports; no redistribution.
