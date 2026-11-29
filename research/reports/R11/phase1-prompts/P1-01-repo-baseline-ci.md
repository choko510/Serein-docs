# PR-101 — 隔離基盤 (R11-B / NOT APPROVED)

実行禁止: R12再監査・人間ADR/製品repo/scope承認完了まで。固定upstream SHA 6d1fa13f776545492a0250ca3973c54890d8a286、R11-B canonical planを再取得してpin。担当branchのみ。外部repo/main変更、実account、公開binary禁止。

## 前提
準備: 人間承認。統合: 人間承認。shared resources CI;FIXTURES はIntegrator lease。独立topic準備と統合を区別。

## 実装要件
人間承認後、上流pinとUのdefault/targetを固定。network-enabled prefetchとoffline実行を分離しDNS/IPv6/child positive/negative canary、secretなし。隔離失敗はBLOCKED、専用runner案を記録。既知脆弱性を隠さず、product main/実account/公開binary禁止。後続PR成功やpatch-stackは要求しない。

## 変更許可
- .github/workflows/ci-isolated.yml
- sync/upstream-pin.json
- docs/ci-isolation.md
上記以外はscope変更承認。shared manifest/lock/patchはIntegratorのみ。

## 受入
- EV-ISOLATION: Supported native targets, DNS IPv6 child positive and negative canaries; private runner if needed
個別command/exit/target/toolchain/SHA/tree/digest/run/job/artifact、FAIL/BLOCKED/NOT_RUN、rollbackを記録。private Draft PRのみ。製品promotionはM-03後。自己検証は独立承認ではない。
