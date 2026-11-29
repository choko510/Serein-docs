# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 6 milestones
| ID | Phase | 固定依存 | 必須gate | 意味 |
| --- | --- | --- | --- | --- |
| M-01 | 1 | PR-101;PR-102;PR-103;PR-104;PR-105 | EV-ISOLATION;EV-SCHEMA | Private remediation baseline; audit results recorded; no promotion |
| M-02 | 2 | M-01;PR-201 | EV-SYNC;EV-PROFILES | Sync and exact commit transaction proven |
| M-03 | 3 | M-02;PR-106;PR-107;PR-402 | SEC-CRYPTO;SEC-CREDENTIAL;SEC-CACHE;SEC-REDACTION;EV-AUDIT;EV-ISOLATION;EV-SYNC;EV-PROFILES;LIC-ASSETS;EV-PERF-HARNESS;EV-FTL;LIC-PROVENANCE;EV-HUMAN | Secure product baseline promotion |
| M-04 | 4 | M-03;PR-401 | EV-MOD-HARNESS | Minimal tested integration boundary |
| M-10 | 10 | M-04;PR-901;PR-1101 | EV-FINAL;EV-PERF;EV-IME;EV-AUDIT;EV-ISOLATION;EV-SYNC;SEC-CRYPTO;SEC-CREDENTIAL;SEC-CACHE;SEC-REDACTION;SEC-UPDATER;LIC-ASSETS;LIC-PACKAGE;LIC-PROVENANCE | All selected PRs and mandatory tests on exact final candidate; any change invalidates receipt |
| M-11 | 11 | M-10;PR-1102 | EV-RELEASE;EV-HUMAN | Same tested artifact digests and final commit; no source changes |

M-10 requiresは最低条件。選択済みPhase 5–9全PR、PRのgate、feature requirementのunionを加える。REQUIREDは常に含む。選択PRの全機能を閉包に追加し、CONDITIONAL承認を求める。M-10のreceiptはfinal candidate SHA/tree/package hashes、selection digest、policy/patch manifest、target/feature/toolchain、evidence digestを束縛する。PR-1102はソースを変えず同じ配布物を承認する。package再buildを含む差異でM-10失効。
PR-1101をPhase 11に残す方式はコードが変わり再試験が必要になるため不採用。Phase 9でcode完成、Phase 10で正確なpackageを作成して検証し、Phase 11は署名/承認/配布のreceiptのみ（署名によってartifact bytesが変わる場合はPhase 10で署名済artifactを作って検証）。
