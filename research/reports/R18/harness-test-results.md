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
