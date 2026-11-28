# R08 CI & performance gates (proposal, no workflow changes)

| Tier | runner / trigger | hard gate | non-blocking until calibrated |
|---|---|---|---|
| T0 hosted PR | Linux/Windows/macOS matrix, existing release replay, soak5s, fixture hash/schema, bounds assertions, unit test | functional, safety, deterministic retained caps, missing required artifacts | wall timing/absolute RAM on noisy shared VM |
| T1 hosted nightly | fresh release, fixed paired reducer/navigation/wide/IME logical fixtures (no native IME claims), 120s core soak | correctness/bounds, protocol schema | paired timing until noise qualified |
| T2 dedicated | trusted Windows x64 RTX4060Ti, Linux baremetal/macOS separately; performance-sensitive PR & upstream sync | after baseline qualification paired memory/CPU/latency/quality gates, process lifecycle | provisional absolute target |
| T3 dedicated scheduled | native 24h weekly/release candidate, media repeated, no concurrent job | crash/hang/orphan, quality/functional, calibrated leak gate | uncalibrated slopes |
| T4 observational | official Discord/Vesktop pinned package, approved separate procedure only | no cross-client gate | descriptive, incomparable if workload mismatch |

Native compositor/OS IME/audio loopback/actual encoder/GPU dedicated runner. hosted GPU absence = unsupported not pass. T0/T1 not substitutes for T2/T3. Untrusted fork PR must not execute on persistent runner: maintainer reviewed SHA -> isolated ephemeral dedicated runner with no secrets, checkout read-only, approved artifact hash, outbound deny, runner clean image. Workflow permissions contents:read, pin actions by commit, immutable base fixture and evaluator from trusted revision. Candidate cannot silently change gate policy. Do not run pull_request_target with candidate executable. No Discord credentials. runner group access approval and separate artifact upload identity. Per-host mutex, timeout cleanup with orphan failure recorded.

## Baseline and pairing
Key = scenario/version+fixture hash+adapter hash/version+metric definition/collector version+host fingerprint(OS,CPU,GPU,driver,display/power)+build profile/features+quality/network lane. Baseline is last approved main SHA, binary hash, raw runs, signed/approved manifest; not rolling candidate. Comparison run fresh baseline same runner, historical baseline for drift only. Upstream sync four builds U0,F0,U1,F1 (same settings), compare F1/F0 actual user regression, U1/U0 inherited, F1/U1 and F0/U0 fork overhead. Regression inherited still fails unless scoped exception; feature off baseline compared to U1, on/off pair compare separate. Sync metadata links R07.

At least 5 valid paired blocks (10 native recommended, minimum 2 long soak pairs provisional), 1 warmup each, predetermined AB/BA order seed, ABBA balanced if even. Pair invalid if either arm invalid due to external noise, log both. No removing valid slow trials; max 2 replacement blocks due to predeclared environment invalidity; beyond = inconclusive. Crash, timeout, incorrect workload, dropped required metric by candidate not noise. No retry-until-green. Hosted timing is advisory unless environment qualified.

## Statistical decision
For each lower-is-better metric calculate paired d_i=C_i-B_i and r_i=d_i/max(B_i,floor), median delta D, median relative R, MAD/IQR. floor only to avoid near-zero ratio; absolute threshold always checked. Fixed seeded paired bootstrap resample blocks 10000 times, percentile95% CI on D; with fewer than 10 pairs descriptive low power, inconclusive if intervals overlap threshold. For FPS/quality convert sign so larger D = worse or compare explicit floor. Per trial frame p95/p99 computed before between-trial comparison; do not pool frames across runs. Minimum frame count 1000 for p99 gate else inconclusive. Baseline qualification 10 A/A pairs across >=2 days, median absolute paired noise N=median(abs(d)) and p95 abs noise; if N95 exceeds proposed threshold, mark noisy and repair runner (not relax automatically).

| metric | relative warning | absolute floor for hard threshold | near-zero denominator floor |
|---|---:|---:|---:|
| PWS/PSS/footprint/Private Bytes steady | 10% | 5MB | 10MB |
| peak memory / GPU dedicated/shared | 10% | 10MB | 10MB |
| CPU one-core pct | 10% | 0.2 percentage point idle / 2 pp active | 1 pp |
| startup / input / frame p95,p99 | 10% | 5ms startup/input, 1ms frame | 1ms |
| FPS decrease | 5% | 2 fps | 1 fps |
| audio latency p95 | 10% | 5ms | 1ms |
| network/disk bytes | 10% | 1MB per scenario | 1MB |

Hard decision: T=max(relative_threshold*median(B), absolute_floor, N95); FAIL if 95% CI lower bound of D > T and median D>T. PASS for metric if CI upper <= T and all quality/absolute guards pass; otherwise INCONCLUSIVE (including missing/noisy). Warning if relative >10% or absolute floor exceeded, even if not hard fail. For FPS use loss in fps. Baseline fixed floor formula avoids division by zero; r is diagnostic. No aggregate score. Report all regressions independently. Multiple metrics: gate-any with planned primary list, exploratory metrics advisory; review false positives across metrics during calibration, not silent post hoc filtering. Hard functional guards independent of statistics: expected event/row count, exact IME, no crash/hang/orphan, no unapproved renderer/codec fallback or resolution/frame rate downgrade, no unexpected audio drops in clean lane, video frame loss <=1% and actual FPS >=59 (60fps target lane), audio p95<=100ms and A/V absolute skew p95<=80ms provisional local loopback targets; do not compare across physical/virtual latency modes. S15/S17 and idle thresholds per budget, after calibration. Missing required metric/unsupported required scenario blocks gate as INCONCLUSIVE; explicit optional unsupported is never 0 or pass. Candidate crash = FAIL even if metrics absent.

Example (illustrative only): baseline100MB→106MB, 10% relative T≥10MB, warning may fire but not automatic hard fail. baseline100MB→120MB with CI [15,25]MB and N95≤10MB fails. CPU+3pp can fail despite memory -20MB. Values are test vectors, not client measurements.

## Exception protocol
Human approved ADR/issue: exact candidate/base SHA, host/lane/scenario/metric, measured delta/raw artifact, root cause, benefit and user impact, rollback/feature-off, expiry <=30 days or next release/sync whichever first, remediation owner. No global waive or auto baseline promotion. Hard safety/correctness/non-equivalent workload not waivable for performance claim. Expired approval fails; result remains regression with exception id (not clean pass). Baseline promotion requires reviewed artifact, same protocol version, A/A noise, authorized approval, prior baseline retained. Security fixes can use explicit risk approval and feature off, not falsified PASS. R07 merge remains human decision.

## Acceptance and status
Machine summary + raw artifact, schema validation and semantic validator cross-check (metric ids/units, required list, status, unique trial identity, hash provenance, finite numbers, no external data, complete coverage). CI must not accept manually fabricated results; trusted evaluator generates verdict and checks schema. No workflow or gate implementation in R08, not run.
