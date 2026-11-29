# Final bounded correction request — R12-E

Target R11-D 0759a13864d406e700c1251b2c32aa9fd3716e5a. Retain 86/86 regression and 16/16 self tests; no new research or production control plane. Five residual findings group into 3 small changes.

A. Guard public entrypoints (R12E-01/02/05): restore only from a recorded approved eligible baseline/release, no U/unstarted bypass; actual transition requires trusted per-gate manifest/commands/artifact identity, no allowPerGateManifest bypass; typed human approval and emergency/state policy mutations fail. Signed positives as well as negatives.

B. One transactional lifecycle (R12E-03/04): separate create/open identity, candidate generation and revision; all mutations serialize or transactional CAS, including pending write/reconcile, withdraw, restore, leases. Block mutation during pending, retain approved-main ref; new candidate explicitly binds base, distinct final SHA, evidence; M03 and M10/M11 normal chain with distinct commits, preserve immutable artifacts. No production database or multi-OS runtime required before Phase1. A simple SQLite or single-writer executable specification suffices; if intentionally single writer, state this and test ownership/failure semantics, not claim disk CAS concurrency.

C. Preserve green CI and concise canonical docs; align remaining receipt/readiness R11-C headings with D and actual reference semantics. All 104 previous expected outcomes should match after correction; independent positive controls mandatory. Real GitHub App/PKI/server/runner tests before promotion or relevant execution; selected source evidence at feature implementation. Human approval required. Do not require more fork research.
