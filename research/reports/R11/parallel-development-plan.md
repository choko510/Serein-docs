# R11-D/1 — Parallel Preparation & Serial Integration Resource Policy (未承認)

正本: [`canonical-plan.json`](canonical-plan.json) / [`shared-resource-ownership.csv`](shared-resource-ownership.csv) (`R11-D/1`)。R12C-08 / R12D-06 / R12E-03 の是正契約。

## 1. Topic編集パスとIntegrator生成パスの単一正本分離
全PRの編集権限を `canonical-plan.json` 上で `topic_allowed_paths`（並列AIが独立ブランチで編集可能）と `integrator_owned_paths`（`Cargo.toml`, `Cargo.lock`, `deny.toml`, 補助lock, `sync/patch-stack.toml`, `crates/ui/src/lib.rs`, `apps/desktop/src/main.rs`, 共通CI）へ明確分離し、`shared_resources` をcomponent-awareパス規則（`apps/desktop-malicious` 等のprefix衝突防止）から機械導出する。
- `PR-105` の `sync/patch-stack.toml` 登録、`PR-106`/`PR-108` の `apps/desktop/src/main.rs` (`DESKTOP`)、`PR-104` の `Cargo.toml`/`Cargo.lock` (`CARGO`/`LOCK`)、`PR-103` の `deny.toml` を漏れなく正本に計上済み。
- `PR-103` の `cargo-deny` 違反（Serein付属GPL拡張グラフ）は `extensions/Cargo.toml` 等のパッケージング除外を `integrator_owned_paths` として明示配分（advisory ignoreは禁止）。

## 2. 単一ライター直列統合・短時間LeaseとFencing
- **並列準備**: 各トピックAIは固定ベース上でグローバルロックを保持せず並列実装・低速CI準備を行う。
- **短時間統合ロック**: 直列Integratorは高速な統合・lockfile再生成・`patch-stack.toml` 登録の間だけ、既知リソース・正のTTL・単調増加fencing token（同一owner ABA防止）を持つ短時間leaseを取得する。
- **Fencing & Rebase**: `main` の前進・manifest/policy変更・`candidate_generation`/`selection_digest` 変化（`restoreNormalProfile`/`withdraw`/`prepareNextCandidate`）・`pending_tx` 発生・タイムアウトのいずれかで旧leaseは無効化され、rebaseと新鮮な承認再取得を強制する。
