# R12-F final minimal correction (only two start blockers)

1. R12F-01: lease acquisition updates transaction revision and trusted context epoch (or separately fenced resource revision). Pending blocks use, not just acquisition. Deterministic stale snapshot must fail. Retain existing lease token/TTL/identity checks. No actual distributed lock service required in Phase0.
2. R12F-02: bind evidence exactly to candidate generation, or record generation-start revision and enforce lower bound. Old generation after same-scope restore cannot reach M10; valid immutable evidence remains reusable throughout one generation. Keep approval revision and nonce distinct.
3. R12F-03: later secure-promotion gate PR102/201: actual next-upstream/patch/manifest identity must be trusted and updated, unsupported inputs rejected, evidence refreshed. Do not require real product synchronization/PKI/server tests before isolated Phase1.

Keep previous 104 expected outcomes and new distinct baseline/final chain and wrong manifest rejection. No new research, no general validator rewrite, no new infrastructure. After two contract corrections, bounded regression and human authorization, permit isolated Phase1 if no start blocker remains. Real runtime evidence remains later gates.
