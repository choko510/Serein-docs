# R09 Dependency security
状態: partial static inventory. advisory DB・cargo audit/deny実行・SBOM・vendor差分は not run。

- [Serein root Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock)
- [NuSerein root Cargo.lock](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.lock)
- [Nivra root Cargo.lock](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.lock)
- [dsrp root Cargo.lock](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/Cargo.lock)
- [YapFast root Cargo.lock](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/Cargo.lock)

| crate | Serein | NuSerein | Nivra | dsrp | YapFast |
|---|---|---|---|---|---|
| crypto-bigint | 0.5.5 | 0.7.11 | 0.5.5 | 0.5.5 | 0.5.5 |
| ctutils | 0.4.6 | 0.4.8 | 0.4.4 | 0.4.2 | 0.4.8 |
| davey | 0.1.4 | 0.1.4 | 0.1.4 | 0.1.4 | 0.1.4 |
| hpke-rs | 0.6.1 | 0.8.1 | 0.6.1 | 0.6.1 | 0.6.1 |
| tokio | 1.54.1 | 1.54.1 | 1.53.3 | 1.53.1 | 1.54.1 |
| pulldown-cmark | 0.13.6 | 0.13.6 | 0.13.5 | 0.13.4 | 0.13.6 |
| rustls-webpki | no exact name found | 0.103.17 | 0.103.16 | 0.103.15 | 0.103.17 |
| memmap2 | 0.9.11 | 0.9.12 | 0.5.10 / 0.9.11 | 0.9.11 | 0.9.12 |
| tract-nnef | no exact name found | no exact name found | 0.19.16 | no exact name found | 0.23.10 |
| wasmi | 2.0.0 | 2.0.3 | 2.0.0 | 2.0.0 | no exact name found |

バージョンはroot lockの名前一致行の観測。no exact name foundは機能不在/安全を意味しない。別名・vendor・native binary・target依存は別途監査。

| ID | 設定 | 観測 |
|---|---|---|
| D01 | [Serein audit](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.cargo/audit.toml#L1-L26) | 11件、yanked=false。0192/0370/0371/0372/0387/0385/0414/0382/0383/0381/0386（全2026）。存在しない依存への過去除外か否か未確認 |
| D02 | [NuSerein audit](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.cargo/audit.toml#L1-L16) | 4件、0192/0370/0371/0372。コメントは未保守informationalと説明。暗号依存更新と除外縮小の候補だが修正証明なし |
| D03 | [Nivra audit](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.cargo/audit.toml#L1-L46) / [deny](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/deny.toml#L6-L20) | 9件: 2026-0192/0217/0186/0319/0370/0371/0372/0387、2024-0436。denyは0217/0319のみ。tract-nnef非到達説明は独立検証未実施 |
| D04 | [dsrp audit](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.cargo/audit.toml#L1-L8) | 1件（2026-0192）。旧lockと例外少数は安全性保証ではない |
| D05 | YapFast | root lock取得済み。audit/deny設定の比較未完。署名検証実装はE23 |

## 修正 vs 除外
NuSereinはcrypto-bigint 0.7.11に更新、他4repoは0.5.5。Nivra設定はRUSTSEC-2026-0387のfixed line >=0.7.6と記載するがDB未照合。NuSereinが同advisoryを修正した可能性は高い候補、確定はDB rangeと実際のsource/patchを確認後。Serein/Nivraは同IDを除外。dsrp/YapFastは0.5.5の存在のみ確認で監査合否不明。Nivraのtract-nnef 0.19.16・memmap2 0.5.10は除外コメントとlockで一致、到達性・攻撃可能性未検証。IDごとのCVE、CVSS、修正commit、全vendor hashは未取得。

## 再現手順（すべて未実行）
隔離したread-only checkoutで各SHAを固定。advisory-db commit、cargo/cargo-audit/cargo-deny version、OS/target、feature集合、lock SHA256を記録。untrusted build scriptsの実行前にreview。実サービスへの接続はしない。
```sh
git rev-parse HEAD
git ls-files '*Cargo.lock' '*bun.lock' '*package-lock.json'
cargo metadata --locked --format-version 1
cargo tree --locked --all-features -i crypto-bigint
cargo audit --deny warnings --file Cargo.lock
cargo deny --all-features check advisories
```
audit DBは事前取得して固定し、offlineで実行する具体的CLIは使用versionに合わせて確認。例外設定ありの監査と、一時copyから全例外を除去した独立監査を両方保存。fuzz/extension/SDK、Windows DLL/FFmpeg、git dependencies、build dependencies、vendor、node/bun lockも別途記録。依存ごとにadvisory、affected range、fix version、source checksum、target/feature、reachability、例外owner/expiry、テスト、再評価時点を記録。CI greenを安全の証明にしない。

## release
E18はpublishがsecurity jobに依存しroot/fuzz監査する点を評価。E19のpolicy checkerは監査スキップを拒否するがaudit.tomlの例外正当性は別。release ActionはSHA固定、最小権限、untrusted PRとsecret job分離、artifact provenance、署名済みmanifest、hash、channel/tag binding、downgrade防止、DLL search path、installer rollbackのゲートを提案。E23 YapFast minisignは参考にするが鍵管理・rotation・install全経路未確認。R06とライセンス/配布物SBOMを共有。

## D06 — Round 2: fixed advisory database cross-check (2026-11-28)

Database: [rustsec/advisory-db @ 3eebb903ba6c43f60c57dc0e15fa61eef06231d1](https://github.com/rustsec/advisory-db/tree/3eebb903ba6c43f60c57dc0e15fa61eef06231d1). Retrieved the exact 15 IDs in the union of previously observed exceptions. Manual range comparison of the five root Cargo.lock files; **not cargo-audit execution and not exhaustive all-advisory evaluation**. A = at least one affected version range, F = version satisfies patched range, I = informational unmaintained, — = exact package name absent in root lock, A+F = multiple resolved versions. Columns S/Nu/Ni/D/Y refer to Serein/NuSerein/Nivra/dsrp/YapFast. No source checksum, vendored backport, target-feature reachability or runtime proof; aliases are not counted as separate bugs.

| Advisory | Crate | Fixed/criterion | S | Nu | Ni | D | Y | Note |
|---|---|---|---|---|---|---|---|---|
| [RUSTSEC-2026-0387](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/crypto-bigint/RUSTSEC-2026-0387.md) | crypto-bigint | ≥0.7.6 | A | F | A | A | A | crypto timing; NuSerein version meets range; effective source and reachable operations pending |
| [RUSTSEC-2026-0385](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/ctutils/RUSTSEC-2026-0385.md) | ctutils | ≥0.4.4 | F | F | F | A | F | Serein exclusion appears unnecessary for root lock |
| [RUSTSEC-2026-0414](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/pulldown-cmark/RUSTSEC-2026-0414.md) | pulldown-cmark | ≥0.13.5; <0.13.0 unaffected | F | F | F | A | F | affected only if wikilink option enabled; dsrp reachability pending |
| [RUSTSEC-2026-0382](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/rustls-webpki/RUSTSEC-2026-0382.md) | rustls-webpki | ≥0.103.16 in stable 0.103 line | — | F | F | A | F | Serein exact package absent; TLS alternative needs review |
| [RUSTSEC-2026-0383](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/webpki-root-certs/RUSTSEC-2026-0383.md) | webpki-root-certs | ≥1.0.10; 0.26.11 compatibility | — | F | F | A | F | root certificates; inspect resolved 1.x |
| [RUSTSEC-2026-0381](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/webpki-roots/RUSTSEC-2026-0381.md) | webpki-roots | ≥1.0.10; 0.26.11 compatibility | — | F | F | A | F | same trust family; not independent exploit count |
| [RUSTSEC-2026-0386](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/tokio/RUSTSEC-2026-0386.md) | tokio | ≥1.51.6,<1.52; ≥1.53.3 | F | F | F | A | F | informational unsound, AsyncFd; Serein exclusion appears stale |
| [RUSTSEC-2026-0217](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/tract-nnef/RUSTSEC-2026-0217.md) | tract-nnef | ≥0.21.16,<0.22; ≥0.22.2,<0.23; ≥0.23.1 | — | — | A | — | F | Nivra affected range; asserted unreachable not validated |
| [RUSTSEC-2026-0186](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/memmap2/RUSTSEC-2026-0186.md) | memmap2 | ≥0.9.11 | F | F | A+F | F | F | Nivra includes both old/new versions; unsound |
| [RUSTSEC-2026-0192](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/ttf-parser/RUSTSEC-2026-0192.md) | ttf-parser | unmaintained | I | I | I | I | I | informational |
| [RUSTSEC-2024-0436](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/paste/RUSTSEC-2024-0436.md) | paste | unmaintained | — | — | I | — | I | informational |
| [RUSTSEC-2026-0319](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/anymap2/RUSTSEC-2026-0319.md) | anymap2 | unmaintained | — | — | I | — | I | informational |
| [RUSTSEC-2026-0370](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/zvariant/RUSTSEC-2026-0370.md) | zvariant | unmaintained | I | I | I | I | I | informational |
| [RUSTSEC-2026-0371](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/zbus_names/RUSTSEC-2026-0371.md) | zbus_names | unmaintained | I | I | I | I | I | informational |
| [RUSTSEC-2026-0372](https://github.com/rustsec/advisory-db/blob/3eebb903ba6c43f60c57dc0e15fa61eef06231d1/crates/zvariant_derive/RUSTSEC-2026-0372.md) | zvariant_derive | unmaintained | I | I | I | I | I | informational |

### Exception versus remediation

- NuSerein crypto-bigint 0.7.11 satisfies ≥0.7.6 (Serein/Nivra/dsrp/YapFast lock 0.5.5 affected range). This promotes the dependency upgrade to high-priority candidate, not proven DAVE or crypto interoperability. ctutils 0.4.8 and wasm/HPKE update remain separate.
- Serein: of 11 root audit ignore entries, crypto-bigint is still affected by version; 4 unmaintained informational notices; 6 potentially stale exclusions (ctutils/pulldown-cmark/tokio fixed range and three webpki packages absent). Inspect fuzz and other lockfiles before removing. Do not claim TLS safe from crate absence.
- Nivra: 3 affected-range IDs (crypto-bigint, tract-nnef, memmap2); tract-nnef reachability justification not verified; memmap2 has both 0.5.10 and 0.9.11. 6 unmaintained informational exceptions. Root certificate packages satisfy advisory range, not necessarily all TLS implementations.
- dsrp: 7 affected-range IDs, including three related TLS trust advisories (same CVE alias CVE-2026-111943), crypto-bigint, ctutils, pulldown-cmark, tokio (unsound). Markdown issue depends on ENABLE_WIKILINKS, Tokio issue depends on API reachability. Do not claim seven independent exploitable vulnerabilities. A single audit exception is not evidence of cleanliness.
- YapFast: crypto-bigint range affected, tract-nnef 0.23.10 meets patched range, memmap2 0.9.12 meets patched range. Informational entries remain. Its audit configuration and full pipeline are not established.

The DB access blocker from Round 1 is partially resolved. Full audit still requires all lockfiles, complete advisory ranges, target graph, native SBOM, git/vendor source, exception-free run and reproducible report. No actual audit/deny run. Local shell cannot resolve GitHub DNS and has no cargo/audit binaries. Do not run untrusted build scripts without isolation. Prior hypothesis table remains historical; D06 supersedes it for these 15 root-lock comparisons.

## D07 — all tracked Rust locks / full name-matched RustSec metadata

D06 was restricted to 15 exception-related IDs. D07 expands to the **entire pinned advisory database tree**, exact crate-name intersection, all 16 tracked Cargo.lock files across the five repositories (5 root + 11 non-root). DB commit 3eebb903ba6c43f60c57dc0e15fa61eef06231d1, tree 2655 entries, recursive API truncated=false. Root lock packages: Serein 889, NuSerein 909, Nivra 914, dsrp 881, YapFast 1021 (4614 package occurrences). Non-root 551 additional occurrences. 267 unique advisory files across 141 matching crate names, all 267 fetched without metadata errors, 15 batches. Non-root matches 22 of the same 267 IDs, no additional IDs. Files:

- [advisory-candidates.json](advisory-candidates.json): all root name matches, SHA, source and locked version.
- [advisory-metadata/](advisory-metadata/): extracted advisory title, ranges, informational, withdrawn, aliases, CVSS when present, original pinned path. 267 unique records.
- [advisory-results.csv](advisory-results.csv): 267 rows with per-repository aggregate and per-version/source results.
- [nonroot-advisory-candidates.json](nonroot-advisory-candidates.json) and [nonroot-advisory-results.csv](nonroot-advisory-results.csv): all 11 non-root locks, 109 version/advisory/lock occurrences.

### Root lock range-screening result

| Repo | Non-informational affected IDs | Informational affected (raw) | Patched/unaffected range | Unknown (raw) | Withdrawn | Exact name absent |
|---|---:|---:|---:|---:|---:|---:|
| Serein | 1 | 5 | 131 | 0 | 4 | 126 |
| NuSerein | 0 | 4 | 159 | 1 | 5 | 98 |
| Nivra | 7 | 18 | 135 | 0 | 5 | 102 |
| dsrp | 19 | 7 | 135 | 0 | 5 | 101 |
| YapFast | 17 | 13 | 197 | 0 | 6 | 34 |

Raw rows sum to 267 per repo. Range match is not reachability, runtime exploit or independent CVE count. Informational unsound findings (such as tokio AsyncFd) remain important; do not omit from remediation. D06 included informational unsound in its smaller affected-range count, whereas D07 separates them. **Zero non-informational range matches for NuSerein is not proof of no vulnerabilities.**

### Source identity correction

RUSTSEC-2020-0140 applies to a registry crate named model, not automatically to each client workspace's own model crate. Verified path manifests: [Serein/crates/model/Cargo.toml:1-L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/Cargo.toml#L1-L9), [NuSerein/crates/model/Cargo.toml:1-L9](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/model/Cargo.toml#L1-L9), [Nivra/crates/model/Cargo.toml:1-L9](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/model/Cargo.toml#L1-L9), [dsrp/crates/model/Cargo.toml:1-L9](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/model/Cargo.toml#L1-L9); root manifests point at crates/model. Preserve raw evidence, disposition WORKSPACE_NAME_COLLISION (not applicable to local package identity). Corrected informational counts 4/4/17/6/13; NuSerein raw unknown becomes one source-identity rejection rather than unresolved version. No correction to the non-informational affected-range counts. Remaining nonregistry 24 root advisory/repo rows are nominally patched/unaffected, but source verification pending: vendored hpke-rs, git-pinned Matrix SDK, path tungstenite. Root manifest references [Serein/Cargo.toml:229-L235](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L229-L235), [NuSerein/Cargo.toml:190-L203](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.toml#L190-L203), [Nivra/Cargo.toml:284-L291](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.toml#L284-L291), [dsrp/Cargo.toml:192-L201](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/Cargo.toml#L192-L201). No assertion that declared package version proves the patch is present.

### All non-root lock results

109 matched occurrences: 99 patched range, 6 affected range, 3 informational raw, 1 unknown raw. The 4 model entries are the same workspace-name collision. The six affected entries are one ID RUSTSEC-2026-0592 (url 2.5.8), in Serein and dsrp each of examples/extensions/Cargo.lock, extensions/Cargo.lock, fuzz/Cargo.lock. Scope may be development/test/SDK only; actual dependency graph and binary inclusion unproven. Do not add the six occurrences to distinct root IDs. Across all tracked Rust locks, unique non-informational matched IDs per repo: Serein 2 (root crypto-bigint + non-root url), NuSerein 0, Nivra 7, dsrp 19 (url already counted root), YapFast 17. All four other tracked lockfiles are .github/release/bun.lock (Serein/NuSerein/dsrp same blob 2d522e61a1c24ca85fd6ad8014141c36ab0ec8d0; Nivra 5ac269d5f34561454bf74482a0ea07c6f41af12a). JS advisories not covered by RustSec.

### Remediation priority (version-screen findings)

- Serein: crypto-bigint 0.5.5 and non-root url 2.5.8. Maintain upstream-first; narrow dependency patches and require crypto/SDK/fuzz tests.
- NuSerein: nominally no non-informational matches; 4 informational notices and vendor/identity provenance still matter. Use targeted dependency changes, not lockfile wholesale copy.
- Nivra: seven root IDs across cookie, crypto-bigint, libsqlite3-sys, pulldown-cmark, tract-nnef, url, zip. Unsound/informational exceptions separate. E.g. inspect cookie feature/call site, SQLite build/source, Markdown flags, archive extraction and parser reachability. Existing exceptions not remediation.
- dsrp: 19 root IDs, including crypto-bigint/ctutils, cookie, SQLite, Markdown, QUIC, TLS trust family, url and zip. Require all matched ranges re-evaluated before taking older dependency graph.
- YapFast: 17 root IDs, including crypto-bigint, libcrux family, SQLite, ZIP and rsa. Matrix/Discord feature reachability distinct. Prefer isolated performance or update design imports over its dependency graph.

### Method and reproducibility limitation

The connector retrieved metadata from pinned files; a conservative JS SemVer screen used comma AND within each version requirement and OR across patched/unaffected lists, numeric stable versions, explicit inequality/exact/caret/tilde/wildcard comparators. Pre-release input or unrecognized syntax is UNKNOWN, not treated safe. Patched and unaffected ranges evaluated before informational and affected classification; withdrawn recorded separately. This was a custom static screen, not the actual RustSec crate or cargo-audit; independent reproduction with cargo audit, DB commit, all target features, actual sources and cargo tree is mandatory. No build, fuzz, external services or exploits executed. Full RustSec metadata collection and exact-name lock version screening are complete at this snapshot; native libraries, Bun/JS, vendor backports, transitive feature reachability, yanked checks and runtime/CI results remain open.
