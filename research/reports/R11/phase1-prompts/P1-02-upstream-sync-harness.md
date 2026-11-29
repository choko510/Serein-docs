# PR-102 — 同期基盤 (R11-B / NOT APPROVED)

> **R11-D/1 契約同期注記**: 最新のパス分離 (`topic_allowed_paths` / `integrator_owned_paths`)・ゲート定義 (`EV-HUMAN-WORK/BASELINE/EXTEND/PUBLISH`, `SEC-UPDATER-OFF`, `SEC-WASM-OFF`, `SEC-DLL`, `PR-108`, `PR-902`, `PR-401 OPTIONAL`) は [`canonical-plan.json`](../canonical-plan.json) (`R11-D/1`) が正本である。`PR-103` の `deny.toml` および `extensions/Cargo.toml` 除外は `integrator_owned_paths` に属し、advisory ignore は禁止する。


実行禁止: R12再監査・人間ADR/製品repo/scope承認完了まで。固定upstream SHA 6d1fa13f776545492a0250ca3973c54890d8a286、R11-B canonical planを再取得してpin。担当branchのみ。外部repo/main変更、実account、公開binary禁止。

## 前提
準備: PR-101。統合: PR-101。shared resources PATCH;CI;FIXTURES はIntegrator lease。独立topic準備と統合を区別。

## 実装要件
PR-101 receipt後。immutable patch ref、schema/owner/DAG、実上流2区間replay、exact C/parents/tree、stale main/candidate/manifest/receipt、nonFF、semantic conflict、withdrawal closure、security patch保全。PR-201で保護設定とU/S/Xを検証。mainへのpushは禁止。

## 変更許可
- sync/**
- .github/workflows/upstream-sync.yml
上記以外はscope変更承認。shared manifest/lock/patchはIntegratorのみ。

## 受入
- EV-SCHEMA: Patch ID DAG, schema and negative tests
個別command/exit/target/toolchain/SHA/tree/digest/run/job/artifact、FAIL/BLOCKED/NOT_RUN、rollbackを記録。private Draft PRのみ。製品promotionはM-03後。自己検証は独立承認ではない。
