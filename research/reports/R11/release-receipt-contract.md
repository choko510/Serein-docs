# R11-C — Release, Authorization & Evidence Receipt Contract (未承認)

正本: [`canonical-plan.json`](canonical-plan.json) (`schema_version: 3`, `policy_version: R11-C/1`)。R12-C監査 (`a0b12cfc78eaad12e86888840647615b972d1428`) に対する最小是正契約。本設計の自己試験は独立承認ではない。

## 1. Trusted Context Schema（厳格型・呼出元偽装禁止）
期待コンテキストは永続トランザクション状態から内部導出し、呼出元からの供給・欠落・余剰フィールド・型不一致・旧 `policy_version`・無効 `profile`/`target`/`operation` をすべて拒否する。
必須21キー: `repo_id`, `operation`, `epoch`, `upstream_sha`, `previous_main_sha`, `patch_stack_digest`, `manifest_digest`, `selection_digest`, `candidate_commit_sha`, `candidate_tree_oid`, `final_integration_commit_sha`, `final_integration_tree_oid`, `approval_target_sha`, `policy_version`, `target`, `profile`, `toolchain`, `fixture_digest`, `advisory_db_sha`, `artifact_set_digest`, `external_evidence_manifest_digest`。

## 2. 3種アーティファクトの厳格分離 (`R12C-01/03/07`)
1. **Immutable Reusable Execution Evidence (`kind: "EVIDENCE"`)**:
   - 信頼済み `isolated_runner` / `ci_app` 鍵で署名された正規化ペイロード（`authenticated: true` 自己申告は廃止）。
   - `command_results` 全件 `exit === 0 && status === "PASS"`、`artifact_digests`（SHA-256）照合、`external_evidence_manifest_digest`（封筒本体と `signature` を除外した外部マニフェストのハッシュ＝自己参照禁止）。
   - 同一の厳密コンテキストであれば複数遷移で再利用可能（再利用時も毎回再検証）。
2. **One-Time Work Authorization (`EV-HUMAN-WORK`, `operation: "WORK_AUTH"`)**: `human_approver` 署名・`epoch` 束縛・1回限り原子的消費。
3. **One-Time Promotion / Publication Approvals (`EV-HUMAN-BASELINE`, `EV-HUMAN-EXTEND`, `EV-HUMAN-PUBLISH`)**: 操作種別ごとに分離し、永続トランザクション内で1回限り原子的消費。任意nonce再発行・使い回しを禁止。

## 3. 永続状態・Crash Recovery・M-10 → M-11 Artifact不変性
- 状態・epoch・消費済み承認nonce・`pending_tx`・`m10_artifact_set_digest` を原子的永続ストアで管理。
- pre-commitクラッシュは状態と承認nonceをロールバック、post-pendingクラッシュはリモートref照合 (`reconcilePending`) 完了まで後続昇格・公開を fail-closed で遮断。
- `M-10` で確定した `artifact_set_digest` と `final_integration_commit_sha` を `M-11` (`PR-1102`) で1バイトも変更せず照合し、`EV-HUMAN-PUBLISH` を消費する。
- ※ `validate_r11.mjs` 内のHMAC鍵・ローカル永続ストアはPhase 1設計用の参照モデルであり、本番PKI/HSM署名およびサーバー側永続ストア実装は `PR-102` / `PR-201` の受入条件である。
