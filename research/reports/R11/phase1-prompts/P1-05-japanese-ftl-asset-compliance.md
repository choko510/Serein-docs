# PR-105 — 日本語FTLと素材 (R11-B / NOT APPROVED)

> **R11-D/1 契約同期注記**: 最新のパス分離 (`topic_allowed_paths` / `integrator_owned_paths`)・ゲート定義 (`EV-HUMAN-WORK/BASELINE/EXTEND/PUBLISH`, `SEC-UPDATER-OFF`, `SEC-WASM-OFF`, `SEC-DLL`, `PR-108`, `PR-902`, `PR-401 OPTIONAL`) は [`canonical-plan.json`](../canonical-plan.json) (`R11-D/1`) が正本である。`PR-103` の `deny.toml` および `extensions/Cargo.toml` 除外は `integrator_owned_paths` に属し、advisory ignore は禁止する。


実行禁止: R12再監査・人間ADR/製品repo/scope承認完了まで。固定upstream SHA 6d1fa13f776545492a0250ca3973c54890d8a286、R11-B canonical planを再取得してpin。担当branchのみ。外部repo/main変更、実account、公開binary禁止。

## 前提
準備: PR-101。統合: PR-101;PR-102。shared resources CI;PATCH はIntegrator lease。独立topic準備と統合を区別。

## 実装要件
PR-101後に準備し、PR-102 schema完成後にpatch登録・統合。252歴史値を再計算、Fluent AST/attribute/variable/term/select、翻訳review。通知音等rightsとmanifest、正確package provenance。IMEロジックはPR-901。許諾不明assetを配布しない。

## 変更許可
- crates/ui/locales/ja/main.ftl
- assets/sounds/**
- assets/ASSETS_MANIFEST.json
- .github/workflows/i18n-assets.yml
上記以外はscope変更承認。shared manifest/lock/patchはIntegratorのみ。

## 受入
- LIC-ASSETS: Exact assets manifest, rights, hashes; no unlicensed notifications
- EV-FTL: Fluent AST and human review
個別command/exit/target/toolchain/SHA/tree/digest/run/job/artifact、FAIL/BLOCKED/NOT_RUN、rollbackを記録。private Draft PRのみ。製品promotionはM-03後。自己検証は独立承認ではない。
