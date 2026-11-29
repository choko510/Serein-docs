# R09 — supply-chain workflow audit (Round 2)

Snapshot: same five pinned HEADs; all 35 tracked .github/workflows/*.yml files retrieved. 5480 source lines counted. Static line scan, not YAML execution or security proof. Full evidence: [workflow-audit-a.json](workflow-audit-a.json), [workflow-audit-b.json](workflow-audit-b.json), [workflow-audit-c.json](workflow-audit-c.json). Each record identifies exact source, line, trigger/permission/uses/audit/download indicators. Download indicators capped at 65 per workflow. No secrets or tokens retrieved. No workflow dispatch.

| Repo | workflows | source lines | mutable action refs (occurrences) | full SHA refs | local refs | workflows with explicit write permission |
|---|---:|---:|---:|---:|---:|---:|
| Serein | 6 | 960 | 58 | 0 | 2 | 3 |
| NuSerein | 7 | 1529 | 74 | 0 | 2 | 3 |
| Nivra | 13 | 1656 | 87 | 0 | 2 | 9 |
| dsrp | 7 | 981 | 59 | 0 | 1 | 3 |
| YapFast | 2 | 354 | 13 | 6 | 0 | 1 |
| total | 35 | 5480 | 291 | 6 | 7 | 19 |

Occurrences not distinct actions. Write scope itself is not a defect if required; assess least privilege/job isolation. No matched pull_request_target/workflow_run trigger in simple line scan, not proof that privileged dispatch cannot occur. Local reusable workflow references must be covered by same pinned source review. Tags/branches are mutable; pin external actions to verified full commit SHAs with version comments and update automation.

## E56–E62 release/security evidence

| ID | Evidence | Static observation |
|---|---|---|
| E56 | [Serein/.github/workflows/ci.yml:118-L136](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L118-L136); [Serein/.github/workflows/release.yml:159-L163](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/release.yml#L159-L163) | CI contains cargo audit; release publish needs prepare/build/linux, no explicit dedicated security job dependency in this workflow. External branch/ruleset gate not proven. |
| E57 | [NuSerein/.github/workflows/ci.yml:452-L470](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.github/workflows/ci.yml#L452-L470); [NuSerein/.github/workflows/release.yml:199-L203](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.github/workflows/release.yml#L199-L203) | CI audit exists, separate release publish needs prepare/build/linux; not proof audit covers actual artifact commit. |
| E58 | [Nivra/.github/workflows/release.yml:161-L192](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/release.yml#L161-L192) | Dedicated security job audits root and fuzz lockfiles; publish depends on security. Existing exceptions still apply, all locks/native binaries not covered. |
| E59 | [Nivra/.github/workflows/ci.yml:179-L185](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/ci.yml#L179-L185); [Nivra/.github/workflows/ci.yml:250-L267](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/ci.yml#L250-L267) | CI tag publish depends on native/SDK/security/license/fuzz jobs. Explicit release note says crypto-bigint affected and exception not fix. Positive transparency, not mitigation. |
| E60 | [dsrp/.github/workflows/ci.yml:125-L146](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.github/workflows/ci.yml#L125-L146); [dsrp/.github/workflows/release.yml:148-L176](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.github/workflows/release.yml#L148-L176) | CI audit exists, release publish depends on prepare/build/linux and uploads/releases. No explicit dedicated audit dependency in inspected release YAML. |
| E61 | [YapFast/.github/workflows/ci.yml:55-L57](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/.github/workflows/ci.yml#L55-L57) | cargo-audit lines are comments, including SQLite ignore example. No active audit command in two scanned workflow files. Other external checks unverified. |
| E62 | workflow audit JSON files, all 35 sources | 291 mutable refs, 6 full SHA refs (YapFast), 7 local refs; review write jobs and artifact download source. |

### Adoption decision

Use Nivra's explicit publish→security dependency as reference; improve to bind all checks to exact source/lock/binary artifact digest, all Rust/JS/native components, no bypass via tag/dispatch/nightly/release retry, versioned DB, exception expiry. Retain source signatures/attestations and artifact checks. A CI job on a different commit or skipped due to draft does not satisfy release gate. For Serein/NuSerein/dsrp inspect actual rulesets/reusable scripts and require an explicit artifact-bound gate before any combined release. For YapFast treat absence of active audit in scanned workflow as release design gap, not claim upstream never audits. Native dependencies require SBOM/CVE and signer verification, installer/DLL search path restrictions, update rollback/anti-downgrade, temp/extract safety. JS/Bun 4 locks need separate registry advisory review and reproducible build. No branch protection, secret configuration, actual CI runs, downloaded binary provenance or release signing verification established.
