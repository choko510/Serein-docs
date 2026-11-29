# PR-104 — 性能ハーネス (R11-B / NOT APPROVED)

実行禁止: R12再監査・人間ADR/製品repo/scope承認完了まで。固定upstream SHA 6d1fa13f776545492a0250ca3973c54890d8a286、R11-B canonical planを再取得してpin。担当branchのみ。外部repo/main変更、実account、公開binary禁止。

## 前提
準備: PR-101。統合: PR-101。shared resources CI;FIXTURES はIntegrator lease。独立topic準備と統合を区別。

## 実装要件
PR-101後。neutral fixture hash、17 scenarios / 85 historical comparison cells。異なるcandidate SHAかつ同じupstream/config/hardware、10ペアなら340実行/環境。PWS/Private Bytes/PSS/VRAM/children、CPU/latency/IME/audio等。実機未実施はNOT_RUN。

## 変更許可
- tools/perf-harness/**
- .github/workflows/perf-baseline.yml
- docs/benchmark-runbook.md
上記以外はscope変更承認。shared manifest/lock/patchはIntegratorのみ。

## 受入
- EV-PERF-HARNESS: Schema, fixture hashes, metrics and paired comparison
個別command/exit/target/toolchain/SHA/tree/digest/run/job/artifact、FAIL/BLOCKED/NOT_RUN、rollbackを記録。private Draft PRのみ。製品promotionはM-03後。自己検証は独立承認ではない。
