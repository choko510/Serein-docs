# R16 cargo-audit execution receipt
2026-11-29 JST. [Run 46168596478](https://github.com/choko510/Serein-docs/actions/runs/46168596478), job 141051639296, workflow commit 4cb0789817af2d74210695bfe5fa45b5c724ab35. [Raw ZIP 15273285813](https://github.com/choko510/Serein-docs/actions/runs/46168596478/artifacts/15273285813), 259081 bytes, locally recomputed SHA256 d906447b4297c1363d572b5f09afd58f912116f8cb01e54a25f45b519b8e29bc matches GitHub. cargo-audit 0.22.2 and cargo-deny 0.20.2 installed. Fixed RustSec DB 3eebb903ba6c43f60c57dc0e15fa61eef06231d1. Strict run from empty working directory; repository-configured run from lock parent. Both use same pinned database and --no-fetch.
| project | lock | strict vulnerabilities | repo policy vulnerabilities |
|---|---|---:|---:|
| Serein | root | 1 | 0 |
| Serein | examples/extensions | 1 | 1 |
| Serein | extensions | 1 | 1 |
| Serein | fuzz | 1 | 1 |
| NuSerein | root | 0 | 0 |
| NuSerein | examples/extensions | 0 | 0 |
| NuSerein | extensions | 0 | 0 |
| NuSerein | fuzz | 0 | 0 |
| Nivra | root | 7 | 5 |
| Nivra | examples/extensions | 0 | 0 |
| Nivra | fuzz | 0 | 0 |
| dsrp | root | 19 | 19 |
| dsrp | examples/extensions | 1 | 1 |
| dsrp | extensions | 1 | 1 |
| dsrp | fuzz | 1 | 1 |
| YapFast | root | 17 | 17 |
Total 50/47 vulnerability occurrences across 16 locks; duplicates across locks, NOT distinct CVEs or proved exploitation. Strict exit1=10, exit0=6; configured exit1=9, exit0=7. Root warnings strict/configured: Serein unmaintained 4/0; NuSerein unmaintained 4/0; Nivra unmaintained 6/0, unsound 11/10; dsrp unmaintained 4/3, unsound 2/2; YapFast unmaintained 12/12, unsound 1/1. Auxiliary Serein/dsrp examples/extensions and extensions each also have one yanked yoke-derive warning. JSON is authoritative.
- Serein strict RUSTSEC-2026-0387 crypto-bigint 0.5.5 is suppressed in repo policy; graph includes it 18/18 normal/build. Not fixed.
- Nivra strict 0594 cookie, 0387 crypto-bigint, 0459 libsqlite3-sys, 0433 pulldown-cmark, 0217 tract-nnef, 0592 url, 0548 zip (2026 IDs). Configured omits 0387, 0217 and unsound 0186 memmap2. Actual vulnerable operation remains unproved.
- NuSerein zero vulnerability findings at fixed DB does not certify code or eliminate unmaintained warnings.
- dsrp 19 root findings and YapFast 17 root findings unchanged by policy. Serein/dsrp auxiliary URL 0592 findings remain. The dsrp webpki-root-certs lock finding has no match in tested graph; do not equate it to runtime.
- First cargo-deny invocation failed for all 16 locks: fetch subcommand unexpected --config, check unexpected --disable-fetch. Strict deny advisory check not executed. Whole job conclusion failure. No clean deny claim; retry uses global --config and --offline, with pinned database and explicit dependency prefetch. See retry artifact and status separately.
- Cargo-audit is lock-level evidence only. Vendor, native libraries, binary package, OS-specific builds, model/asset grants and runtime reachability remain gates.

Per-finding machine-readable extract: [audit-findings.csv](audit-findings.csv) (50 strict vulnerability occurrences, 3 suppressed). Warnings remain in raw JSON and summary above. [Deny retry run](https://github.com/choko510/Serein-docs/actions/runs/46169210928) started, result pending at this checkpoint.
