# Automated Upstream Sync Workflow Contract (R11)

CI成功だけで自動マージせず、以下の16段階ゲートを厳格に実行する。

## 16段階 自動同期パイプライン
1. **Upstream HEAD取得**: `ViceVerse-cz/Serein` `main` の最新SHAをread-onlyで取得（日次定時＋手動＋セキュリティ通知トリガ）。
2. **固定SHA確認**: 現在の `pinned_upstream_sha` との祖先関係 (`merge-base --is-ancestor`) と差分コミット数・セキュリティ修正有無を確認。
3. **Candidate生成**: 使い捨てブランチ (`sync/candidate-<short_sha>`) 上で新上流SHAをチェックアウト。
4. **Patch Replay**: `sync/patch-stack.toml` のDAG順に `git cherry-pick -x` で全パッチを適用。
5. **Git競合検出**: 競合発生時はファイル・シンボル・該当 `patch_id`・`owner` を自動抽出し、自動解決せず停止（セキュリティ緊急時は競合パッチを自動除外した縮退candidateも並列生成）。
6. **Semantic Conflict検出**: Git競合が0件でも以下を自動検査：
   - Rustコンパイル・型/API変更 (`cargo check --all-targets`)
   - `git range-diff`・`patch-id` による上流同等実装の重複検出
   - 契約テスト（`State::apply` generation、cache invalidation、SDK wire golden、R18 28種negative mutation）
7. **Feature-On / Feature-Off試験**: 全独自feature有効時と `--no-default-features`（上流基準一致）の両方でテスト実行。
8. **Cross-OS Build / Test**: Linux / Windows x64 / Windows ARM64 / macOS ARM64 / macOS x64 の隔離ビルド・テスト実行。
9. **Security / License Gate**: 厳格 `cargo-audit` (ignore禁止)、`cargo-deny` (ライセンス・禁止crate・source)、SBOM差分検査。
10. **Performance Regression Gate**: R08準拠のreducer/soak＋主要ベンチマークで10%超悪化を検知。
11. **Exact-Tree確認**: 生成されたcandidateの `tree` SHA256/Git tree OIDと全テスト証跡artifact digestを固定記録。
12. **Draft同期PR作成**: 競合レポート、hotspot overlap、削除可能パッチ一覧、全ゲート証跡を記載したDraft PRを作成。
13. **人間による承認**: メンテナが差分・意味的整合・例外有無をレビューし明示承認（CI green自動マージ禁止）。
14. **承認対象SHAの再確認**: 反映直前に `main` と `candidate` のSHAが承認時点と一致することをlease検証。
15. **安全な反映**: 公開 `main` 履歴を書き換えず（force push禁止）、検証済み `candidate` と完全同一treeで統合。
16. **Rollback**: 異常検知時は直前の承認済みexact-treeへ即時ロールバックし、必要に応じて独立DBのpre-migrationスナップショットから復元。
