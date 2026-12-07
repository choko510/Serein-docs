# Proposed implementation delta (not canonical)

R20–R23 PRs absent at observation; existing authorization remains. No phase restart. Product main ffcf4ce369a3e9ee71365220eb1e882c8a8b9fbf is an ancestor of upstream e1b6e32facf34e40e3647d4df590e64d88073670 (41 commits). Product #1 closed, unmerged; do not mark PR-101 done. No open product PRs or phase1/integration branch observed; off-repo work unknown. Upstream features already present by ancestry are not product acceptance.

| Task | Proposed disposition | Owner / ordering |
|---|---|---|
| PR-101 | recover only useful bootstrap docs, re-pin after upstream sync; #1 not complete | AI01 with AI02 |
| PR-102 / 201 | lightweight sync / rollback; remove receipt and exact-CAS machinery from daily workflow per existing ADR | AI02, AI06 shares CI/patch |
| PR-103 / 106 / 107 / 108 / 402 | continue security, compare upstream residuals; no closure claimed | AI03, later owners per canonical |
| PR-104 | reuse upstream replay-bench/performance documentation; add only missing Windows measurements | AI04 |
| PR-105 | shrink FTL after #1311/#1335; independent asset rights still required | AI05 |
| PR-401 | shrink planned adapter/flags/harness if SDK covers use case | AI06 coordinates, selected feature owner |
| PR-501 / 502 | compare upstream improvements then small Nu residuals; no new renderer | AI04 |
| PR-601 / 602 | continue only missing recovery/force sync; never discard durable cleanup | respective topic owner; core overlap serialized |
| PR-701 | shrink reconnect/limiter; Soundboard separate; adaptive jitter isolated experiment | voice owner proposed via AI06 |
| PR-702 / 703 | retain separate PiP/encoding residual; no parallel stream engine | voice/video owner via AI06 |
| PR-801 / 802 / 803 | SDK-first, only approved residuals; translation explicit consent | extension owner via AI06 |
| PR-901 | upstream CJK/IME first; test Enter/preedit/undo/search and fill actual gaps | AI05 |
| PR-902 | defer broad UI; residual optional | UI owner via AI06 |
| PR-1101 / 1102 | retain release safety; no promotion approval | AI06/owner |

Existing authorized AI01–05 can proceed immediately, in parallel on current allowed paths. AI06 alone serializes Cargo/lock/CI/patch-stack; AI07 reviews in parallel. Suggested integration: upstream candidate on non-production branch → recover pin/bootstrap + sync → security and asset residuals, with independent measurement prepared concurrently → lightweight UI/performance residuals → voice and SDK experiments after overlap review. No new optional implementation authorized here. Before retiring a planned patch compare exact symbols, off behavior and targeted test; if absent patch never create it. No product patch deletion claimed. No blanket cancellation of PRs.

Conflict hotspots: desktop main/voice, client-core reducer/state, UI lib/egui, extensions bridge, Cargo and lock, shared CI. Assign one integrator; topic PRs keep their existing scope. No new receipt or all-OS gate. Existing source plan stays authoritative for unmodified scope.

R24 confirms no product patch stack or perf harness currently exists: reductions chiefly avoid planned code, not delete existing product code. PR-801 ClearURLs scope shrinks after native plugin contract review; PR-401 must not recreate api_proxy ABI. See https://github.com/choko510/Serein-docs/blob/889b09778ec93ff49cafbc5830c2243eddf61e41/research/reports/R24-product-rebaseline.md. F20/F17/F19/F10.1 classifications cover named subfeatures only.
