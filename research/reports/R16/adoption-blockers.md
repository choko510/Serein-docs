# R16 adoption blockers and gates
状態: proposal / not approved. CLEARED=defined evidence closed for exact scope only; CONDITIONAL=conditions pending; BLOCKED=must not adopt until remedied; REJECTED=not in proposed architecture; LEGAL_REVIEW_REQUIRED=legal ambiguity prohibits distribution until approved. One negative condition is sufficient to block adoption; UNKNOWN fails closed. No product candidate CLEARED.

| ID | Candidate | Gate | Required fix / test / attribution and distribution | Owner / unblock |
|---|---|---|---|---|
| B01 | reuse fixed R06/R09 research facts, not source code | CLEARED | cite immutable report; retain uncertainty, no binary distribution | R16/R11 |
| B02 | Nu crypto dependency update | CONDITIONAL | lock >=0.7.6, full provider/source comparison, T01/T12, MPL source and registry grants | R01/R09/R13 |
| B03 | old crypto-bigint 0.5.5 branch | BLOCKED | remove affected source from production closure or independently prove fixed backport/exclusion; no ignored advisory counted | R09/R13 |
| B04 | Nivra PROTECT | BLOCKED | tri-state startup, route lease+atomic send and retirement, scope inventory, T02–04; BSD/0BSD provenance, no bypass features | R03/R09 |
| B05 | Nivra diagnostic export | BLOCKED | central typed scrub including raw stderr, T05 all sinks/ZIP and opt-in | R03/R09 |
| B06 | Linux plaintext fallback default | REJECTED | keyring/session-only; optional encrypted store only via new ADR and T06 | R09 |
| B07 | WASM SDK | CONDITIONAL | existing host seam, limits/revoke/signed manifest, T07/T12, per-plugin license review | R04/R07/R09 |
| B08 | unrestricted dynamic native mods | REJECTED | no arbitrary DLL or untrusted FFI; audited built-ins only | R04/R09 |
| B09 | dsrp catalog copy/ported GPL material | BLOCKED | independent descriptions + provenance; file-level license or GPL ADR; T08 | R04/R06/legal |
| B10 | permission/security warning bypass mods | REJECTED | charter non-goals; no redistribution | R04 |
| B11 | worker/supervisor design | CONDITIONAL | independent bounded IPC, descendants, T09, resource budget, source license per file | R05/R09/R08 |
| B12 | signed updater design | CONDITIONAL | T10 trust lifecycle, release artifact verification, no direct GPL code; OS signer entitlement | R05/R09 |
| B13 | account cache ideas | BLOCKED | authenticated account/epoch/key binding, T11, TTL/user consent, independent code | R05/R09 |
| B14 | GPL FFmpeg combined with dual-only core | LEGAL_REVIEW_REQUIRED | avoid GPL-only features initially; exact flags/link/source and patents, GPLv3 ADR or legal confirmation | R06/legal |
| B15 | LGPL FFmpeg alternative | CONDITIONAL | compare feature loss, prove flags, corresponding source/relink/license rights incl driver libs | R06/R13 |
| B16 | YapFast GPL/AGPL direct port | REJECTED | under dual-only proposed core; separate GPL architecture or independent spec; AGPL/commercial requires legal review | R05/R06 |
| B17 | LavaSR/DFN weights + runtime | BLOCKED | hash manifest and original license/weights; source and MSVC grant, verify bundled payload | R06/R13 |
| B18 | Discord assets with no grant | REJECTED | replace with independently licensed assets; artifact scan | R06 |
| B19 | OFL fonts/Twemoji | CONDITIONAL | exact files/hash/license, RFN/credits and modifications, no OS font copying | R06 |
| B20 | vendor patches | CONDITIONAL | original commit+blob diffs, patch author grant, MPL source/NOTICE, minimize and replay T12 | R06/R07 |
| B21 | native Apple/Windows/Linux dependencies | LEGAL_REVIEW_REQUIRED | platform agreement and redistribution matrix, linkage, signing, patent review | R06/legal |
| B22 | Matrix RTC AGPL/commercial | LEGAL_REVIEW_REQUIRED | exact graph incl optional matrix-sdk, license selection and rights; remove entirely for initial dual distribution | R06/legal |
| B23 | dependency graph, SBOM and release gate | BLOCKED | all locks/target/features, strict audit/deny, native/link inventory, no open advisory without approved time-bound disposition | R16/R13 |
| B24 | independent performance optimizations | CONDITIONAL | no GPL expression, upstream hook, R08 measurable gain and 2 R07 replays | R05/R07/R08 |

Closure protocol: candidate id → fixed source SHA/path+blob → change boundary → resolved graph target/feature → advisory disposition (fixed source/backport, excluded with evidence, approved risk w expiry; never ignore=fix) → test run receipt → file-specific grant & attribution → final packaged SBOM/hash and corresponding source → signed ADR. Require reviewer independent of implementer for license provenance and security. Record owner, deadline, rollback; expire when upstream SHA, dependency/feature, asset hash or packaging changes. P0/P1 unresolved blocks affected functionality/release; fail closed, do not silently disable protection to continue. Upstream security fix outranks new feature; remove patch if sync blocked. R07 replay evidence not product-level security test. No implementation or release authorized.

## R16 graph evidence update
B02/B03: actual normal/build graph 18/18 confirms old/new version. B04 direct startup marker source confirms error collapse; no packet test. B17 ORT source dependency observed, native binary not verified. B22 Matrix appears only all-feature graphs, x264 remains in all YapFast graphs; exclude at compile/package and verify SBOM. B23 graph portion verified (16 lock / 156 configs), audit/deny and artifact closure pending. Nivra tract-nnef and memmap2 old versions in 15/18 normal/build graphs require explicit upgrade or exclusion; leave gate BLOCKED.


## Audit execution update
[実行証拠](audit-evidence.md)：16 lock の strict/repo-policy audit を完了（50/47 occurrences）。Serein crypto-bigint と Nivra 2件の除外を実測。初回 deny は CLI エラー、修正版 workflow を別途実行。製品採用ゲートは変更しない。
