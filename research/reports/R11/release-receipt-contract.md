# R11-D/1 — Release, Authorization & Evidence Receipt Contract (未承認)

正本: [`canonical-plan.json`](canonical-plan.json) (`schema_version: 3`, `policy_version: R11-D/1`)。R12-E監査 (`ea18f7f` / 対象 `0759a13864d406e700c1251b2c32aa9fd3716e5a`) に対する最終有界是正契約。本設計の自己試験は独立承認ではない。

## 1. Trusted Context Schema（厳格型・呼出元偽装禁止）
期待コンテキストは永続トランザクション状態から内部導出し、呼出元からの供給・欠落・余剰フィールド・型不一致・旧 `policy_version`・無効 `profile`/`target`/`operation` をすべて拒否する。
必須21キー: `repo_id`, `operation`, `epoch`, `upstream_sha`, `previous_main_sha`, `patch_stack_digest`, `manifest_digest`, `selection_digest`, `candidate_commit_sha`, `candidate_tree_oid`, `final_integration_commit_sha`, `final_integration_tree_oid`, `approval_target_sha`, `policy_version`, `target`, `profile`, `toolchain`, `fixture_digest`, `advisory_db_sha`, `artifact_set_digest`, `external_evidence_manifest_digest`。

## 2. 3種アーティファクトの厳格分離と実遷移エントリポイント検証 (`R12D-01` / `R12E-02`)
1. **Immutable Reusable Execution Evidence (`kind: "EVIDENCE"`)**:
   - 標準 `node:crypto` + UTF-8 によるHMAC-SHA256署名（参照フィクスチャ鍵のみ。本番PKI/HSMは `PR-102` / `PR-201` 受入条件）。
   - `authorizeTransition` にバイパスフラグ（`allowPerGateManifest`）を置かず、信頼済みストアに登録された `trusted_gate_manifests`（不変マニフェストルートに束縛）または `trusted_context.external_evidence_manifest_digest`、ゲート別検証コマンド許可リスト（`git --version` 等の無関係コマンド拒否）、および期待アーティファクト名・ダイジェスト（`unrelated.bin` 等拒否）を実遷移時に厳格照合する。
   - 同一の `candidate_generation` かつ同一コンテキストであれば複数遷移で再利用可能（再利用時も毎回再検証）。
2. **One-Time Work Authorization (`EV-HUMAN-WORK`, `operation: "WORK_AUTH"`)**: `human_approver` 署名・`epoch` 束縛・1回限り原子的消費。
3. **One-Time Promotion / Publication Approvals (`EV-HUMAN-BASELINE`, `EV-HUMAN-EXTEND`, `EV-HUMAN-PUBLISH`)**: 操作種別ごとに固定不変条件で検証し、1回限り原子的消費。任意nonce再発行・使い回しを禁止。

## 3. 単一ライター参照モデル・Crash Recovery・候補ライフサイクル (`R12E-01/03/04`)
- **単一ライター実行可能仕様**: `validate_r11.mjs` の永続ストアは意図的な単一ライター参照モデル（直列化ミューテーション・`repo_id` 再オープン照合・リビジョンCAS・`pending_tx` ロック・一時ファイル原子的リネーム）であり、マルチプロセスOSディスクCAS並行性は主張しない（本番マルチライター永続ストアは `PR-102` / `PR-201` でSQLite `BEGIN IMMEDIATE` またはサーバーDBを実装）。
- **Pending保護と復旧**: pre-commitクラッシュは状態と承認nonceをロールバック、post-pendingクラッシュは `epoch` を前進させたうえで全ミューテーション（遷移・撤回・`restoreNormalProfile`・`prepareNextCandidate`・lease取得）を `reconcilePending` 完了まで fail-closed 遮断する。未知リモートrefは遮断を維持。
- **承認済みベースラインと次期候補の分離**: `M-03` (`APPROVED_PRODUCT_BASELINE`) 昇格時に `approved_baseline_sha` / `approved_baseline_receipt` を記録し、`trusted_context.previous_main_sha` を承認済みコミットSHAへ前進させる。`prepareNextCandidate` は承認済みベースへ異なる `final_integration_commit_sha` と新 `candidate_generation` を明示束縛し、旧leaseを無効化しつつ `M-10` → `M-11` アーティファクト不変性を維持する。
- **Restore保護**: `restoreNormalProfile` は記録済みの承認済みベースライン/緊急リリース状態からのみ許可し、`U` および未開始 `E`/`S1` からのバイパスを拒否する。
