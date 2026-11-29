# R11-D/1 — Upstream Promotion, Exact Ref CAS & Status Issuer Contract (未承認)

正本: [`canonical-plan.json`](canonical-plan.json) (`R11-D/1`)。R12C-06 / R12D-09 / R12E-04 の是正契約。

## 1. リポジトリ所有形態と保護された排他Writer
- **必須ホスティング要件**: 製品実装リポジトリは、Branch Rulesets / Push Actor Restriction をサポートする **GitHub Organization リポジトリ**（公開Freeまたは有償Team/Enterprise）とする。個人リポジトリではpush actor制限が機能しないため、条件未達の間は保護 `main` への昇格を **BLOCKED** とする。
- **排他昇格Writer**: 保護 `main` に対する `contents: write` は単一の直列化されたGitHub App昇格ワーカーのみに限定する。広範なforce push・ブランチ削除・管理者bypassを禁止する。

## 2. Exact Expected-Old Ref Transaction（通常FF pushの禁止）
- `git_contract.py` で再現済みのとおり、通常のfast-forward pushはリモートが中間祖先へ前進していても旧ベース承認コミットを受理してしまうため不十分である。
- 昇格は必ず **原子的な `expected_old == previous_main_sha` CAS** に加え、祖先関係 (`final^1 == previous_main_sha`, `final^2 == candidate_commit_sha`, `final^{tree} == candidate_tree_oid`) を検証してから反映する。
- `M-03` ベースライン昇格時に承認済み `main` SHAを記録・前進させ、後続候補 (`prepareNextCandidate`) はその新ベースと異なる `final_integration_commit_sha` へ明示束縛する。

## 3. 検証済みStatus Issuer（非スキップ必須チェック）
- 候補コードから隔離された専用GitHub Appが、必須チェックを必ず `success` または `failure` で発行する（`skipped` / `neutral` による必須チェック通過を禁止）。
- チェックは `policy_version`, `previous_main_sha`, `selection_digest`, 承認有効期限 (`expires_at`) の鮮度を検証する。
- ※ サーバー側の実GitHub Ruleset・競合push・admin bypass・merge queue負試験は `PR-102` / `PR-201` の昇格ゲートであり、Phase 1設計開始ブロッカーではない。
