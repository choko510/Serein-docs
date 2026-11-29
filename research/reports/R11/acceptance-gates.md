# R11-D/1 — Acceptance & Quality Gates (Supersedes R11-B — 未承認)

正本: [`canonical-plan.json`](canonical-plan.json) (`R11-D/1`) / [`milestone-contracts.md`](milestone-contracts.md)。

1. **Phase 1 開始ゲート（設計是正＋人間承認）**: R12独立設計再検証の完了、人間による必須ADR承認（`ADR-001`, `ADR-002`, `ADR-005`）、GitHub Organizationリポジトリ選定（`EV-HUMAN-WORK`）。製品ランタイム・実機GPU/IME・サーバー実ルールセット試験は後続ゲートに留める。
2. **S0 必須安全床ゲート (`M-03`)**: `SEC-CRYPTO`, `SEC-CREDENTIAL`, `SEC-CACHE`, `SEC-REDACTION`, `SEC-UPDATER-OFF`, `SEC-WASM-OFF`, `SEC-DLL`, `EV-AUDIT`, `EV-ISOLATION`, `EV-SYNC`, `EV-PROFILES`, `LIC-ASSETS`, `EV-PERF-HARNESS`, `EV-FTL`, `LIC-PROVENANCE`, `EV-HUMAN-BASELINE` が全件PASS。`U` は昇格不可、`S0` は `M-03` 止まり（公開不可）。
3. **最終候補ゲート (`M-10`)**: 通常 `S1`/`X` では全選択PR・ゲートに加え `EV-FINAL`, `EV-PERF`, `EV-IME`, `SEC-UPDATER`, `LIC-PACKAGE`, `EV-HUMAN-EXTEND` を満たし、`artifact_set_digest` と `final_integration_commit_sha` を固定。緊急 `E` では `emergency_gates`（全 `SEC-*`/`LIC-*` 維持・免除0件）を満たす。
4. **公開承認ゲート (`M-11` / `PR-1102`)**: `M-10` と1バイトも違わない `artifact_set_digest` と `final_integration_commit_sha` を照合し、`EV-RELEASE` と1回限り承認 `EV-HUMAN-PUBLISH` を原子的に消費する。
