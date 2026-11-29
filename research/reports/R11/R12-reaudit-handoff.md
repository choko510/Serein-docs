# R11-D/1 (R12-E Final Bounded Correction) → R12 Recheck Handoff (Draft / NOT_READY)

- **監査対象元 SHA**: `0759a13864d406e700c1251b2c32aa9fd3716e5a`
- **参照した R12-E 指摘 SHA**: `ea18f7f` ([PR #19](https://github.com/choko510/Serein-docs/pull/19))
- **対象範囲**: 残差5件 (`R12E-01`..`R12E-05`) の3変更群のみ（追加fork調査・本番コントロールプレーン実装なし）

## 3変更群の是正結果 (`R12E-01` 〜 `R12E-05`)
1. **A. 公開エントリポイント防御 (`R12E-01/02/05`)**:
   - `restoreNormalProfile`: 記録済みの承認ベースライン/緊急リリース (`approved_baseline_sha` + `approved_baseline_receipt` かつ承認済み状態) からのみ復帰を許可。`U` および未開始 `E`/`S1` からのバイパスを拒否。
   - `authorizeTransition`: `allowPerGateManifest: true` バイパスを完全撤去。信頼済みストアに束縛された `trusted_gate_manifests`（不変マニフェストルート）または `trusted_context.external_evidence_manifest_digest`、検証コマンド許可リスト（`git --version` 拒否）、期待アーティファクト名・ダイジェスト（`unrelated.bin` 拒否）を実遷移時に厳格検証。
   - `validate`: 4種人間承認ゲート (`EV-HUMAN-WORK/BASELINE/EXTEND/PUBLISH`) の固定 `kind`/`issuer_role`/`operation`、緊急依存グラフの `dag()` 循環検査、全8状態の `roles`/`operations` 許可リストを強制。
2. **B. 単一トランザクションライフサイクル (`R12E-03/04`)**:
   - 意図的な **単一ライター実行可能仕様** であることを明記（OSマルチプロセスディスクCAS並行性は主張しない；本番マルチライターは `PR-102`/`PR-201` ゲート）。
   - `createStore` 再オープン時の `repo_id` 検証（別repo拒否）、`openStore` 分離、全ミューテーション（遷移・pending書込・`reconcilePending`・`withdraw`・`restoreNormalProfile`・`prepareNextCandidate`・`acquireLease`）の共通CAS化。
   - `pending_tx` 書込時に `epoch` を前進させ、pending中は `withdraw`/`restoreNormalProfile`/`prepareNextCandidate`/`acquireLease`/遷移をすべて fail-closed 遮断。
   - `M-03` 昇格時に `approved_baseline_sha` 記録と `trusted_context.previous_main_sha` 前進を実施し、`prepareNextCandidate` で承認済みベース＋異なる `final_integration_commit_sha`＋新 `candidate_generation`（旧lease失効・`M-10`→`M-11` アーティファクト不変性維持）を明示表現。
3. **C. 緑CI・簡潔正本ドキュメント整合**:
   - 残存 `R11-C` 見出し (`release-receipt-contract.md`, `phase1-readiness.md`, `baseline-profiles.md`, `upstream-sync-contract.md`, `parallel-development-plan.md`) を `R11-D/1` および単一ライター参照モデル仕様へ整合。
   - `generate_projections.py` 2回実行0差分、`validate_r11.py` 28/28 PASS (`unexpected_accepts=0`)、`git_contract.py` 15/15 PASS を確認。
