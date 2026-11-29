# R18 test results

Executed in JavaScript isolate during R18 authoring (no product code execution): 12/12 synthetic receipt cases passed.

| Case | Result | Detected failures |
|---|---|---|
| positive | PASS | none |
| no-op | PASS | behavior-on, behavior-reload |
| save-disconnected | PASS | behavior-reload |
| always-on | PASS | behavior-baseline, behavior-off |
| missing preference | PASS | wiring-preference |
| missing setting | PASS | missing-setting, behavior-always |
| wrong SHA | PASS | identity |
| empty receipt | PASS | missing-observations |
| policy reject | PASS | policy-license |
| unknown license | PASS | policy-license |
| duplicate phase | PASS | phase-set |
| partial unspecified | PASS | partial-scope |

Reproduce: `node research/reports/R18/harness/receipt-test.mjs`. Synthetic fixture exercises setting -> save -> reload -> observable effect and baseline restoration; does not establish dsrp wiring or authenticate evidence receipts. Production gate must bind observations to trusted test runner and immutable source/fixture digest, not accept claimed booleans from a manifest. Add no-op/removal mutations against actual code and compare rendered outputs, not strings.

Local `git ls-remote https://github.com/projecthorizon993/dsrp.git HEAD` exited 128 (Could not resolve host github.com); Node 22.16.0 installed. Original status, verify, propose, selftest, generator NOT_RUN locally. CI reproduction plan: isolated checkout at fixed SHA, run original commands, retain exit/stdout/stderr; reconstruct a generator fixture from parsed original catalog (not original Vencord input), set VENCORD_PLUGINS/CATALOG_OUT to explicit paths; generate twice in temp paths, compare bytes and original, report drift. Mutate isolated preference/consumer with no write to external repo; distinguish false-pass vs mutation failure. Run on Windows/Linux with pinned actions and read-only tokens, no secrets, no real Discord session. Original generator's historical JSON is missing; reconstruction cannot prove original provenance.

## Continuation: first Actions result (observed 2026-11-29 JST)

[Run 46168706423](https://github.com/choko510/Serein-docs/actions/runs/46168706423), R18 HEAD `9d4725573164ae3d45ebb39041070f6d541ca53c`, dsrp pin f5a8dfec0dfbfd345ad94dac980251783d90ac61. Independently read both job logs, not merely conclusions.

| Probe | Ubuntu [job](https://github.com/choko510/Serein-docs/actions/runs/46168706423/job/141051986385) | Windows [job](https://github.com/choko510/Serein-docs/actions/runs/46168706423/job/141051986615) |
|---|---|---|
| status/verify/propose/selftest | exit 0 each | exit 0 each |
| generator A/B | exit 0, equal | exit 0, equal |
| original match | false | false |
| missing-pref | false pass (0) | false pass (0) |
| missing-ui | false pass (0) | false pass (0) |
| unearned-native | false pass (0) | false pass (0) |
| consumer-removed | false pass (0) | false pass (0) |
| checkout restored | true | true |

Both reconstructed input hashes c5742d4734559c6bec80a5cf709ca77a3addc84c3d3c892bcccb0081cf47105b; generated A/B SHA-256 75dee21c254cbd527446a39aec4630ca59bb5a3bd8b45ba0dffd6fdc798aa762 on both OS. Original working-tree hashes differ (Ubuntu ca93c1cc9e99eba60606842cebfca35561c35bab58fde5d9b2f6c0ddd6d7ff9e; Windows 9a3ca025cb72b7ce37562bb9bb826414cccaff92c9be8eb6d337d59832f7255a); CRLF conversion is a hypothesis, not verified by this run. Artifact IDs 15272463598 and 15273026352. Measurement CI intentionally permits false passes, so green means probe ran, not that verifier is correct. Eight false passes observed across OS. Historic generator provenance remains unavailable.

New source gate checks the exact pinned catalog claim set, eight settings' declaration/default/observe/apply/switch and consumer anchors, and rejects missing preference, missing UI, unearned Native and disconnected consumer plus save/restore/consumer removal for each field. Canonical research inventory sorted by bytewise ID, explicit pin and LF; it does not regenerate dsrp's Rust source. This is deliberately a static pinned anchor check, not a Rust parser, proof of behavior or generic certification. New Rust job injects only a research integration test into a disposable clone. It toggles eight fields independently and reopens actual SQLite three times per field; six existing UI tests are filtered individually, with zero-test guard. No live account or product source changes. New CI outcome PENDING until logs retrieved.

Important static findings: the unindent test calls a test-only extract_display helper duplicating production logic; even PASS cannot establish real renderer output. Production slices UTF-8 strings using a count of whitespace characters (markdown.rs:1882–1900); multibyte whitespace can violate byte boundaries, and existing highlight segments may refer to pre-unindent offsets. Do not port this code directly. AppPreferences is explicitly device-local, not per-account; reopen is not full application restart. Existing emoji test exercises payload/flag rather than OS clipboard, folder test inspects egui shapes and verifies no commands, and fixCodeblockGap lacks a dedicated behavior test. Global flags require serial tests and multi-window coverage.

Run 46169511549 at 18e7529: Windows source gate failed at consumer plain_folder_icon because multiple production callsites share the same anchor; one removal was not caught by existence-only detection. Fixed to compare occurrence counts with pinned source, not to weaken the negative assertion. Windows SQLite integration step passed per job metadata; full Rust job not yet complete. Re-run required. See job 141054496619 log for failure.

## Observed Rust and corrected static gate

Run [46169511549](https://github.com/choko510/Serein-docs/actions/runs/46169511549), R18 head 18e7529fabb0d935a1746446b5c00f26abab922e, Rust 1.98.1. Both [Ubuntu job 141054496625](https://github.com/choko510/Serein-docs/actions/runs/46169511549/job/141054496625) and [Windows job 141054496375](https://github.com/choko510/Serein-docs/actions/runs/46169511549/job/141054496375) completed successfully; actual logs checked. 1 SQLite integration test (8 settings, independent on/off and reopen) plus 6 individually filtered ui lib tests on each OS, 14/14 test executions. No test count inferred from a green job alone. Unindent is test-helper only. See verified-mods.csv new evidence columns. Whole-product runtime/feature-off remains NOT_RUN. No live account.

Run [46169758297](https://github.com/choko510/Serein-docs/actions/runs/46169758297), head 30ec47aed64d90e9f152ad3f4a657c2f712a2b94: corrected source gate successful on both Ubuntu and Windows. Ubuntu job 141055287253 log reports 29 cases (1 baseline + 28 expected rejections), canonical SHA-256 75ec02cd3cdf8bdad14b7891479ab38ec829799330b34cd8aeaeff5f2cafd37f. Run 46169845271 at bcc6e4c also has both source-gate jobs successful; real behavior no-op mutation jobs still pending at observation. Static anchor gate is not a semantic compiler or test receipt authentication.
