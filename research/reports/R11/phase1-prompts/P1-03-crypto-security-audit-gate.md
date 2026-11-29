# PR-103 — 暗号と依存監査 (R11-B / NOT APPROVED)

> **R11-D/1 契約同期注記**: 最新のパス分離 (`topic_allowed_paths` / `integrator_owned_paths`)・ゲート定義 (`EV-HUMAN-WORK/BASELINE/EXTEND/PUBLISH`, `SEC-UPDATER-OFF`, `SEC-WASM-OFF`, `SEC-DLL`, `PR-108`, `PR-902`, `PR-401 OPTIONAL`) は [`canonical-plan.json`](../canonical-plan.json) (`R11-D/1`) が正本である。`PR-103` の `deny.toml` および `extensions/Cargo.toml` 除外は `integrator_owned_paths` に属し、advisory ignore は禁止する。


実行禁止: R12再監査・人間ADR/製品repo/scope承認完了まで。固定upstream SHA 6d1fa13f776545492a0250ca3973c54890d8a286、R11-B canonical planを再取得してpin。担当branchのみ。外部repo/main変更、実account、公開binary禁止。

## 前提
準備: PR-101。統合: PR-102。shared resources CARGO;LOCK;AUXLOCK;PATCH;CI はIntegrator lease。独立topic準備と統合を区別。

## 実装要件
PR-101後に準備、PR-102完成後にpatch-stack登録・統合。固定/最新DB、正確advisory range、target graph、vendor/MSRV/provenance、DAVE/MLS/KAT/nonce/zeroization/interop、aux locksとfuzz。ignore禁止、audit/deny失敗分類。PR-106/107/402は別必須。

## 変更許可
- Cargo.toml
- Cargo.lock
- extensions/**/Cargo.lock
- examples/extensions/**/Cargo.lock
- fuzz/Cargo.lock
- vendor/hpke-rs*/**
- vendor/davey*/**
- crates/discord-voice/Cargo.toml
- deny.toml
- .cargo/audit.toml
- .github/workflows/security-audit.yml
- .github/workflows/fuzz.yml
- sync/patch-stack.toml
上記以外はscope変更承認。shared manifest/lock/patchはIntegratorのみ。

## 受入
- SEC-CRYPTO: T01; resolved target graph; fixed/current DB; KAT, MLS/rekey/replay, nonce/zeroization, interoperability
- EV-AUDIT: Pinned and latest DB, deny, classified failures; no ignore
個別command/exit/target/toolchain/SHA/tree/digest/run/job/artifact、FAIL/BLOCKED/NOT_RUN、rollbackを記録。private Draft PRのみ。製品promotionはM-03後。自己検証は独立承認ではない。
