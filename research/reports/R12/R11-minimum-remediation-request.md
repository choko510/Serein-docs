# R12-C → R11 minimum remediation request

Target audited SHA: bad806fd23af31be924081712f048201a9d4a4d0. Continue existing PR #18; do not add another research tree. Do not begin product work until the following contract changes and human approval. No further fork census or broad feature research.

## A. Authorization and lifecycle (R12C-01/02/03/07)
- Define trusted context schema, exact fields and typed scope. Separate immutable reusable evidence, work authorization and one-time promotion/publication approval; prohibit arbitrary reissue, stale approvals and context supplied by caller.
- Derive state and selected scope internally, recursively prove milestones, atomic nonce/epoch/promotion transaction, pending recovery, fail closed on crash, scope changes and competing operation. No signature/evidence self-reference. Scope-level gate producers and postconditions, not gate self-dependency.
- Re-run the actual R12-C adversarial fixtures with all formerly unexpected accepts rejected. Include the 7-transition chain using persistent state, reusable same-context evidence, explicit approvals, one-time atomic consume, failed/retry/withdrawal and M10→M11 artifact equality. A small reference model is enough for Phase1 design; production cryptographic and server implementations are PR-102/201 acceptance, not Phase1 start.
## B. S0 and emergency scope (R12C-04/05)
- M-03: mandatory security floor and capability allowlist. Disable unproven updater (including check/download/install/staged data) and extension paths or move minimum required controls to phase3; address platform DLL risk before enable. Distinguish normal S1/X, maintenance and emergency E. Product mandatory UX does not become mandatory security.
- Split PR-901 DLL from Busy/search/IME UX as appropriate. Remove unconditional extension adapter/harness work if no extension selected. Emergency E may omit nonessential functionality with explicit closure and regression scope; no security or license waiver. Actual target/runtime tests before enabled promotion/release.
## C. Exact ref and resource policy (R12C-06/08)
- Select feasible repository ownership/plan and protected exclusive writer/expected-old transaction; no broad force or admin bypass. Specify verified status issuer, check freshness and base/policy binding; server fixture is later promotion gate.
- Derive topic paths and integrator-generated paths/resources from one canonical source; patch registration, shared lockfile/manifest and desktop/UI hooks accounted for. Test overlap/rebase/fence; avoid global lock held during slow CI.
## D. Non-start blockers (R12C-09/10)
- Generate projections and remove stale policy descriptions before relevant feature work. Keep small independent security invariants. Verify selected source/path/contract/rights and uncertain candidate mapping before implementation; do not require all 2,533 unrelated records. Full real product runtime, hardware, license package, GitHub enforcement and OS isolation only at their assigned stage.
Review only changed contracts and regressions after correction. Do not claim independent approval from self-tests. Draft, NOT_READY until independent design recheck and human approval.
