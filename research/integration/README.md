# Phase 0 統合台帳

18件の研究PR（#1–#10, #12–#19）を元HEADを親として保存。R13 / #11は継続中なので例外。元のファイルをコピーせずGit blob identityを保存し、研究workflow 24本は実行されない [archive](../archive/workflows/) へ移した。PR #11の11本を合わせると研究workflowは35本（以前の概算33本を訂正）。本体・外部repoへの変更なし。

| 調査 | 元PR | 原本 | 固定HEAD | 扱い |
|---|---|---|---|---|
| R01 | [#2](https://github.com/choko510/Serein-docs/pull/2) | [調査原本](../research/reports/R01-upstream.md) | `0cee2b3a950d` | SNAPSHOT |
| R02 | [#3](https://github.com/choko510/Serein-docs/pull/3) | [調査原本](../research/reports/R02-nuserein.md) | `2801dc815370` | SNAPSHOT |
| R03 | [#1](https://github.com/choko510/Serein-docs/pull/1) | [調査原本](../research/reports/R03-nivra.md) | `f1f247615ec2` | SNAPSHOT |
| R04 | [#5](https://github.com/choko510/Serein-docs/pull/5) | [調査原本](../research/reports/R04-dsrp.md) | `3c6f8a3166b9` | SNAPSHOT |
| R05 | [#4](https://github.com/choko510/Serein-docs/pull/4) | [調査原本](../research/reports/R05-yapfast.md) | `acecc7422b84` | SNAPSHOT |
| R06 | [#9](https://github.com/choko510/Serein-docs/pull/9) | [調査原本](../research/reports/R06-licenses.md) | `749f71874b06` | SNAPSHOT |
| R07 | [#8](https://github.com/choko510/Serein-docs/pull/8) | [調査原本](../research/reports/R07-upstream-sync.md) | `5a2eafb50956` | SNAPSHOT |
| R08 | [#6](https://github.com/choko510/Serein-docs/pull/6) | [調査原本](../research/reports/R08-benchmarks.md) | `2111436dfaaf` | SNAPSHOT |
| R09 | [#7](https://github.com/choko510/Serein-docs/pull/7) | [調査原本](../research/reports/R09-security.md) | `93424630598c` | SNAPSHOT |
| R10 | [#10](https://github.com/choko510/Serein-docs/pull/10) | [調査原本](../research/reports/R10-discovery.md) | `dc9baefda3e6` | SNAPSHOT |
| R11 | [#18](https://github.com/choko510/Serein-docs/pull/18) | [調査原本](../research/reports/R11-synthesis.md) | `40714dcc084b` | SNAPSHOT |
| R12 | [#19](https://github.com/choko510/Serein-docs/pull/19) | [調査原本](../research/reports/R12-review.md) | `2e1ea17431a3` | SNAPSHOT |
| R13 | [#11](https://github.com/choko510/Serein-docs/pull/11) | [継続調査・固定snapshot](https://github.com/choko510/Serein-docs/blob/0ce803004518a231c573930267ee4256ae4a37c9/research/reports/R13-build-verification.md) | `0ce803004518` | ACTIVE / PARTIAL |
| R14 | [#14](https://github.com/choko510/Serein-docs/pull/14) | [調査原本](../research/reports/R14-fork-closure.md) | `1d750578e598` | SNAPSHOT |
| R15 | [#15](https://github.com/choko510/Serein-docs/pull/15) | [調査原本](../research/reports/R15-semantic-diff.md) | `cfbecf32497e` | SNAPSHOT |
| R16 | [#16](https://github.com/choko510/Serein-docs/pull/16) | [調査原本](../research/reports/R16-compliance-closure.md) | `7b6a6f68caeb` | SNAPSHOT |
| R17 | [#13](https://github.com/choko510/Serein-docs/pull/13) | [調査原本](../research/reports/R17-memory-measurement.md) | `79ba790e9d93` | SNAPSHOT |
| R18 | [#12](https://github.com/choko510/Serein-docs/pull/12) | [調査原本](../research/reports/R18-mod-verification.md) | `5392ce5de3bf` | SNAPSHOT |
| R19 | [#17](https://github.com/choko510/Serein-docs/pull/17) | [調査原本](../research/reports/R19-japanese-support.md) | `5bfca847190c` | SNAPSHOT |

完全SHAは [source-prs.json](source-prs.json)。620個の原本blobのパス・mode・SHAは [part1](source-files-part1.json) / [part2](source-files-part2.json)。これらを統合CIで検証する。歴史的runは元PRと原本のrun/job/artifact IDに従う。研究用workflowは履歴保存であり、main上で自動実行しない。既存artifact全てのバイナリ永続化は未実施、有効期限に依存するものがある。R12-G最終artifactは別途 [監査証跡](../reports/R12/r12g-verification-results.json) にハッシュ/全結果を保存済み。原本と固定SHAを削除しない。

統合が採用、技術実証、Phase 1承認を意味しない。残作業は [docs/05](../../docs/05-remaining-gates.md) に集約。現在の設計入口は [docs/00](../../docs/00-current-plan.md)。
