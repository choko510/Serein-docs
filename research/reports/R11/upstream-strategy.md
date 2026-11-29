# Upstream-First Strategy & Git Operations (R11)

R07 / R07-B（実Serein履歴 2区間×3パッチ 6/6 replay PASS、4 OS契約試験 `46168492059` PASS）の実証に基づき、本プロジェクトのGit運用・上流同期方式を確定案として定義する（詳細ADR: `ADR-002`, `ADR-003`）。

## 1. Git運用方式の比較と選定
| 方式 | 評価 | 判定 |
|---|---|---|
| 通常の長期fork (merge運用) | 300+パス競合が蓄積し、NuSerein (319競合)・Nivra (477独自commit) 同様に追従不能化 | **非採用** |
| Submodule / Subtree | Rust workspace・Cargo.lock・vendorパッチとの統合が破綻しやすい | **非採用** |
| 独立workspace (本体コピー) | 上流セキュリティ修正の取り込みと差分追跡が困難 | **非採用** |
| **Upstream read-only ref + 管理済みPatch Stack + Candidate Exact-Tree Integration + Extension中心構成** | 公開 `main` の履歴を書き換えず、固定上流SHA＋順序付きpatch stackから使い捨てcandidateを生成・検証し、承認後にexact-treeで反映。二重手動管理を排除 | **採用案 (ADR-002)** |

## 2. 二重手動管理と自己参照SHAの排除（R07教訓の反映）
- パッチファイル (`.patch`) とGitコミットを手動で二重管理しない。固定ベース (`upstream-pinned`) と管理されたコミット列（または `sync/patch-stack.toml` が参照するimmutable commit/tree）からcandidateを自動生成する。
- **自己参照の解消**: `patch-stack.toml` や承認記録に自身のcommit SHAを埋め込まない。制御メタデータ・承認署名・`candidate_tree_digest` は独立した制御ref (`refs/sync/control`) またはCI署名済みartifactに分離する。
- **Exact-Tree一致保証**: 通常の `git merge` が自動マージ結果を変えてしまう問題を防ぐため、検証済みcandidateの `tree` オブジェクトと完全に一致する統合コミット（親に旧 `main` と `candidate` を保持し履歴を破壊しない）を原子的に反映する。承認後に `main` や上流refが動いていた場合はlease検証で拒否する。

## 3. パッチの責務定義（1 Patch = 1 Feature / 1 契約）
複数の独立機能を1つの巨大パッチにまとめない。すべてのパッチは `sync/patch-stack.toml` に以下14項目を登録する（未登録コミットや `owner = UNASSIGNED` はCIで即FAIL）：
1. `patch_id` (永続ID、replayで不変)
2. `feature_id` (`feature-adoption-matrix.csv` のID)
3. `purpose` (1行目的)
4. `upstream_base_sha`
5. `touched_paths_and_symbols`
6. `depends_on_patches` (DAG)
7. `verification_tests` (機能・回帰・negative test ID)
8. `why_upstream_change_needed` (A/Bで不可な理由)
9. `alternative_considered`
10. `upstream_pr_url` (還元先またはN/A理由)
11. `owner`
12. `feature_off_behavior` (off時に上流基準へ戻る証明)
13. `removal_procedure` (コンパイル時・実行時・migration撤回手順)
14. `deletion_condition` (上流取込・性能悪化・同期阻害時の自動削除条件)

## 4. 独自機能の撤回とセキュリティ更新優先原則
- **セキュリティ更新最優先**: 上流にセキュリティ修正が入った際、ある独自パッチが競合して同期を阻害する場合は、**その独自パッチの修正完了を待たずに当該パッチを一時停止・取り外して上流セキュリティ修正を先行反映**する。
- **コンパイル時競合の撤回**: 実行時feature flagだけでは防げないAPI破壊・依存衝突に対し、patch stackからの単体除外＋Cargo feature解除＋独立DBの非破壊維持で確実にビルド可能状態へ戻せる設計を必須とする。
- **保護機能の縮退禁止**: セキュリティ/通信保護パッチを停止する場合、無言で保護なし通信 (fail-open) に落とさず、当該機能を明示停止またはユーザー確認を要求する。
