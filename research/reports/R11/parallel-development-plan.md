# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 準備と統合を分ける
| PR | 準備前提 | 統合前提 | 共有資源 |
| --- | --- | --- | --- |
| PR-101 | 承認 | 承認 | CI;FIXTURES |
| PR-102 | PR-101 | PR-101 | PATCH;CI;FIXTURES |
| PR-103 | PR-101 | PR-102 | CARGO;LOCK;AUXLOCK;PATCH;CI |
| PR-104 | PR-101 | PR-101 | CI;FIXTURES |
| PR-105 | PR-101 | PR-101;PR-102 | CI;PATCH |
| PR-201 | M-01 | M-01 | PATCH;CI;FIXTURES |
| PR-106 | M-01 | M-02;PR-103 | PATCH;SCHEMA;LOCK |
| PR-107 | M-01 | PR-106 | PATCH;SCHEMA;LOCK;CORE |
| PR-402 | M-01 | PR-106 | PATCH;LOCK;CORE |
| PR-401 | M-03 | M-03 | CARGO;LOCK;PATCH;ADAPTER;FLAGS;UI;DESKTOP;CI;FIXTURES |
| PR-501 | M-04 | M-04 | ADAPTER;UI;DESKTOP;PATCH;FLAGS |
| PR-502 | M-04 | M-04 | ADAPTER;UI;DESKTOP;PATCH;FLAGS |
| PR-601 | M-04 | M-04 | CORE;PATCH;FIXTURES |
| PR-602 | M-04 | M-04;PR-107 | SCHEMA;CORE;PATCH;FLAGS;LOCK |
| PR-701 | M-04 | M-04 | ADAPTER;DESKTOP;PATCH;FLAGS;LOCK |
| PR-702 | M-04 | M-04 | UI;DESKTOP;PATCH;FLAGS |
| PR-703 | M-04 | M-04 | DESKTOP;PATCH;FLAGS;LOCK;CARGO |
| PR-801 | M-04 | M-04;PR-105 | ADAPTER;UI;PATCH;FLAGS;LOCK |
| PR-802 | M-04 | M-04 | ADAPTER;PATCH;FLAGS;LOCK;CARGO |
| PR-803 | M-04 | M-04 | ADAPTER;PATCH;FLAGS;LOCK |
| PR-901 | M-04 | M-04;PR-105 | ADAPTER;UI;PATCH;FLAGS;CORE;LOCK |
| PR-1101 | M-04 | M-04 | CARGO;LOCK;PATCH;CI;DESKTOP |
| PR-1102 | M-10 | M-10 | CI;RELEASE |

正本のshared resourcesは[shared-resource-ownership.csv](shared-resource-ownership.csv)。Integratorは一名/サービスアカウントの責任ロール。実人員・権限は人間が指定。並列AIは固定baseのtopic branch上で調査、fixture、API案、パッチ準備だけ行う。共有Cargo.toml/Cargo.lock、auxiliary locks、patch-stack、schema、UI/lib.rs、desktop/main.rs、adapter/flags、CI/fixturesはsorted resource IDsの排他leaseを取得する単一integratorが統合する。変更パスの重複なしでも同じAPI/schemaは競合扱い。
Lease = previous main SHA + candidate SHA + manifest/policy digest + owner + resource set + expiry/nonce。統合直前に再読込、任意の差異・未完の依存・許可外パスを拒否。rebaseは新candidateを作り、旧receiptを失効、依存全試験を再実行。共有ファイルへの追加書込は計画に明示し、担当外変更はscope変更承認を要する。lockfileはintegratorが再解決し差分・graph・licenseを検査。衝突時は停止して依存順序を再定義。PR-103は未作成schemaへ登録しない。
