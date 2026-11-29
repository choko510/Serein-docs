# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 状態別ゲート
[bootstrap-state-machine.json](bootstrap-state-machine.json) は8状態・7遷移。UPSTREAM_PINNEDでpinとcanary準備のみ。隔離canary合格後ISOLATED_BOOTSTRAP。PR-101には後続PR成功やaudit合格を要求しない。既知脆弱性は記録し、未修正binaryは非配布・実アカウント禁止。SECURITY_REMEDIATIONでは必須パッチを登録し試験する。SECURE_CANDIDATEには暗号・資格情報・cache・redaction・audit・asset gateが必要。APPROVED_PRODUCT_BASELINEはM-03と人間承認、exact commitが必要。EXTENDED_CANDIDATEは選択閉包に従う。RELEASE_CANDIDATEはM-10、RELEASE_APPROVEDはM-11と署名承認。同一final commitの保護mainへの昇格・同一artifactのreleaseのみ。全段階で実サービス・実アカウントは別の明示承認がない限り禁止。
| Gate | 種類 | 証拠担当/契約 |
| --- | --- | --- |
| SEC-CRYPTO | SECURITY | T01; resolved target graph; fixed/current DB; KAT, MLS/rekey/replay, nonce/zeroization, interoperability |
| SEC-CREDENTIAL | SECURITY | T06; OS store or session-only; no plaintext; logout and generation race |
| SEC-CACHE | SECURITY | T11; account/epoch/AAD, durable cleanup and revocation, no optional toggle |
| SEC-REDACTION | SECURITY | T05; all sinks and sentinel leakage |
| SEC-ROUTE | SECURITY | T02-T04; deferred PROTECT, not selectable in this plan |
| SEC-DOWNLOAD | SECURITY | T12; path, redirect, limit, authorization and cancellation |
| SEC-BROKER | SECURITY | T07/T08; explicit consent, revocation, no direct fallback |
| SEC-WORKER | SECURITY | T09; bounded IPC and orphan checks |
| SEC-UPDATER | SECURITY | T10; signature, channel, rollback floor, pre-extraction safety |
| LIC-ASSETS | LICENSE | Exact assets manifest, rights, hashes; no unlicensed notifications |
| LIC-CODEC | LICENSE | Target SDK, codec patent and package rights; no GPL copying |
| LIC-MODEL | LICENSE | Deferred model weight provenance; not selectable |
| LIC-PROVENANCE | LICENSE | Review source rights and clean-room provenance; per selected source and package |
| LIC-PACKAGE | LICENSE | Exact package SBOM, notices, SDK, model/font and asset closure |
| EV-ISOLATION | EVIDENCE | Supported native targets, DNS IPv6 child positive and negative canaries; private runner if needed |
| EV-SCHEMA | EVIDENCE | Patch ID DAG, schema and negative tests |
| EV-AUDIT | EVIDENCE | Pinned and latest DB, deny, classified failures; no ignore |
| EV-PERF-HARNESS | EVIDENCE | Schema, fixture hashes, metrics and paired comparison |
| EV-FTL | EVIDENCE | Fluent AST and human review |
| EV-SYNC | EVIDENCE | Real upstream replay, semantic conflict, exact final SHA, protection and stale lease |
| EV-PROFILES | EVIDENCE | U/S/X per target/package feature/link proof |
| EV-MOD-HARNESS | EVIDENCE | Negative mutation and actual behavior test harness |
| EV-PERF | EVIDENCE | Final paired hardware evidence; 17 scenarios, 10 pairs where applicable, 24h soak |
| EV-CORE | EVIDENCE | Each applicable PR supplies scoped atomicity/regression evidence; no dependency on optional PR-601 for PR-901 |
| EV-FORCE-SYNC | EVIDENCE | Rate limits, cancellation, permission revocation, off |
| EV-AUDIO | EVIDENCE | Real device, permission, audio dropout |
| EV-VIDEO | EVIDENCE | Each selected PiP or encoder/capture PR supplies actual GPU/GUI and lifecycle evidence independently; no dependency of PR-703 on PR-702 |
| EV-MOD | EVIDENCE | Each selected mod/download/broker PR supplies its own behavior, account, off/restart and permission tests |
| EV-IME | EVIDENCE | Real OS IME; no accidental send; localization/accessibility |
| EV-FINAL | EVIDENCE | Exact final commit and all selected scope acceptance; no stale receipts |
| EV-RELEASE | EVIDENCE | Exact package digest, signatures and trusted provenance; post-merge SHA recheck |
| EV-HUMAN | EVIDENCE | Human signed scope/ADR/commit approval; independent audit not self-approval |

安全ゲートは適用範囲に対して非waivable。DEFERRED gateは製品選択できない機能に紐付く。非選択のOPTIONAL機能のゲートは不適用でありPASSではない。結果不明・古いreceipt・欠損・環境差・未承認はBLOCKED。CI conclusionと個別command exitを区別。固定DBは再現、最新DBはpromotionで必須。既知脆弱性ignore禁止。失敗時は安全な前commit維持、forward fixのみ。
