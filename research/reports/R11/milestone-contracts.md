# R11-C — Milestone Contracts (Generated from canonical-plan.json — 未承認)

正本: [`canonical-plan.json`](canonical-plan.json) (`schema_version: 3`, `policy_version: R11-C/1`)。
本ファイルは `generate_projections.py` により正本から自動生成される。直接手編集しない。

## 6 Milestones（通常プロファイル S1/X）
| ID | Phase | 必須依存 (`requires`) | 必須ゲート (`gates`) | 意味 |
|---|---:|---|---|---|
| M-01 | 1 | `PR-101; PR-102; PR-103; PR-104; PR-105` | `EV-ISOLATION; EV-SCHEMA` | Private remediation baseline; audit results recorded; no promotion |
| M-02 | 2 | `M-01; PR-201` | `EV-SYNC; EV-PROFILES` | Sync and exact commit transaction proven |
| M-03 | 3 | `M-02; PR-106; PR-107; PR-108; PR-402` | `SEC-CRYPTO; SEC-CREDENTIAL; SEC-CACHE; SEC-REDACTION; SEC-UPDATER-OFF; SEC-WASM-OFF; SEC-DLL; EV-AUDIT; EV-ISOLATION; EV-SYNC; EV-PROFILES; LIC-ASSETS; EV-PERF-HARNESS; EV-FTL; LIC-PROVENANCE; EV-HUMAN-BASELINE` | S0 minimal secure baseline promotion: unproven updater & extensions disabled; DLL/crypto/keyring/cache/redaction proven |
| M-04 | 4 | `M-03; PR-401` | `EV-MOD-HARNESS` | Minimal tested extension integration boundary (required ONLY when extension/Mod PRs are selected) |
| M-10 | 10 | `M-03; PR-901; PR-1101` | `EV-FINAL; EV-PERF; EV-IME; EV-AUDIT; EV-ISOLATION; EV-SYNC; SEC-CRYPTO; SEC-CREDENTIAL; SEC-CACHE; SEC-REDACTION; SEC-UPDATER; SEC-DLL; LIC-ASSETS; LIC-PACKAGE; LIC-PROVENANCE; EV-PROFILES; EV-HUMAN-EXTEND` | All selected PRs and mandatory tests on exact final candidate; any change invalidates receipt |
| M-11 | 11 | `M-10; PR-1102` | `EV-RELEASE; EV-HUMAN-PUBLISH` | Same tested artifact digests and final commit; no source changes |

## 緊急セキュリティリリースプロファイル E (`M-10` 緊急閉包)
- **`emergency_requires`**: `M-03; PR-1101`（`PR-901` 日本語IME UX・任意UX `PR-902`・任意拡張 `PR-401`/`PR-8xx` を逆閉包で撤回可能）
- **`emergency_gates`**: `EV-FINAL; EV-AUDIT; EV-ISOLATION; EV-SYNC; SEC-CRYPTO; SEC-CREDENTIAL; SEC-CACHE; SEC-REDACTION; SEC-UPDATER; SEC-DLL; LIC-ASSETS; LIC-PACKAGE; LIC-PROVENANCE; EV-PROFILES; EV-HUMAN-EXTEND`（**セキュリティ・ライセンスゲートの免除は0件**。24h soak・ハードウェア最適化・IME一括ゲートのみ緊急スコープ外とし、通常プロファイル復帰時に再実行する）
- **M-10 → M-11 Artifact不変契約**: `M-10` が確定した `artifact_set_digest` および `final_integration_commit_sha` を `M-11` (`PR-1102`) が1バイトも変更せず照合し、`EV-HUMAN-PUBLISH` を1回限り消費する。
