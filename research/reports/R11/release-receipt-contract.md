# R11-D/1 — Release, Authorization & Evidence Receipt Contract (未承認)

正本: [`canonical-plan.json`](canonical-plan.json) (`schema_version: 3`, `policy_version: R11-D/1`)。R12-F監査 (`8923613` / 対象 `1f8ae428affed1199d8c250b32096c9489d11225`) に対する最終最小是正契約。本設計の自己試験は独立承認ではない。

## 1. Trusted Context Schema（厳格型・呼出元偽装禁止）
期待コンテキストは永続トランザクション状態から内部導出し、呼出元からの供給・欠落・余剰フィールド・型不一致・旧 `policy_version`・無効 `profile`/`target`/`operation` をすべて拒否する。
必須21キー: `repo_id`, `operation`, `epoch`, `upstream_sha`, `previous_main_sha`, `patch_stack_digest`, `manifest_digest`, `selection_digest`, `candidate_commit_sha`, `candidate_tree_oid`, `final_integration_commit_sha`, `final_integration_tree_oid`, `approval_target_sha`, `policy_version`, `target`, `profile`, `toolchain`, `fixture_digest`, `advisory_db_sha`, `artifact_set_digest`, `external_evidence_manifest_digest`。

## 2. 3種アーティファクトの厳格分離と世代束縛 (`R12D-01` / `R12E-02` / `R12F-02`)
1. **Immutable Reusable Execution Evidence (`kind: "EVIDENCE"`)**:
   - 標準 `node:crypto` + UTF-8 によるHMAC-SHA256署名（参照フィクスチャ鍵のみ。本番PKI/HSMは `PR-102` / `PR-201` 受入条件）。
   - `authorizeTransition` にバイパスフラグを置かず、信頼済みストアの `trusted_gate_manifests`（不変マニフェストルート）または `trusted_context.external_evidence_manifest_digest`、検証コマンド許可リスト（`git --version` 拒否）、期待アーティファクト名・ダイジェスト（`unrelated.bin` 拒否）を実遷移時に厳格照合する。
   - **世代開始リビジョン下限 (`generation_start_epoch`)**: 同一 `candidate_generation` 内（`generation_start_epoch <= r.context.epoch <= st.epoch`）の同一コンテキストであれば不変証跡を再利用可能。`restoreNormalProfile`・`withdraw`・`prepareNextCandidate` で `candidate_generation` が進むと `generation_start_epoch` が新 `epoch` へ更新され、同一スコープ復帰後であっても旧世代証跡は拒否される。
2. **One-Time Work Authorization (`EV-HUMAN-WORK`, `operation: "WORK_AUTH"`)**: `human_approver` 署名・厳密 `epoch` 束縛・1回限り原子的消費。
3. **One-Time Promotion / Publication Approvals (`EV-HUMAN-BASELINE`, `EV-HUMAN-EXTEND`, `EV-HUMAN-PUBLISH`)**: 操作種別ごとに固定不変条件で検証し、厳密 `epoch`・一意 `nonce` で1回限り原子的消費。

## 3. 単一ライター参照モデル・Lease Revision CAS・候補ライフサイクル (`R12E-01/03/04` / `R12F-01/03`)
- **単一ライター実行可能仕様**: `validate_r11.mjs` の永続ストアは意図的な単一ライター参照モデル（直列化ミューテーション・`repo_id` 再オープン照合・リビジョンCAS・`pending_tx` ロック・一時ファイル原子的リネーム）であり、マルチプロセスOSディスクCAS並行性は主張しない（本番マルチライター永続ストアは `PR-102` / `PR-201` で実装）。
- **Lease Revision CAS & Pending遮断 (`R12F-01`)**: `acquireLease` を含むすべてのミューテーションが `epoch`（および `trusted_context.epoch`）を前進させ、古いスナップショットによる再入・上書きをCASで拒否する。`pending_tx` 存在中は新規lease取得だけでなく既存leaseの使用（`checkLease`）も拒否する。
- **承認済みベースラインと次期候補の分離 (`R12E-04` / `R12F-03`)**: `M-03` 昇格時に `approved_baseline_sha` / `approved_baseline_receipt` を記録して `trusted_context.previous_main_sha` を前進させる。`prepareNextCandidate` は承認済みベースへ異なる `final_integration_commit_sha`・新 `candidate_generation`・`generation_start_epoch` を束縛し、任意で供給された `upstream_sha`/`patch_stack_digest`/`manifest_digest`/`target`/`toolchain`/`fixture_digest`/`advisory_db_sha` を検証反映しつつ未対応入力を拒否する（実リポジトリでの上流同期・PKI・サーバー検証は `PR-102`/`PR-201` のセキュア昇格ゲート）。
- **Restore保護 (`R12E-01`)**: `restoreNormalProfile` は記録済みの承認済みベースライン/緊急リリース状態からのみ許可し、`U` および未開始 `E`/`S1` からのバイパスを拒否する。
