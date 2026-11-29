# R11-C — Parallel Preparation & Serial Integration Resource Policy (未承認)

正本: [`canonical-plan.json`](canonical-plan.json) / [`shared-resource-ownership.csv`](shared-resource-ownership.csv) (`R11-C/1`)。R12C-08 の是正契約。

## 1. Topic編集パスとIntegrator生成パスの単一正本分離
全PRの編集権限を `canonical-plan.json` 上で `topic_allowed_paths`（並列AIが独立ブランチで編集可能）と `integrator_owned_paths`（`Cargo.toml`, `Cargo.lock`, 補助lock, `sync/patch-stack.toml`, `crates/ui/src/lib.rs`, `apps/desktop/src/main.rs`, 共通CI）へ明確分離し、`shared_resources` をパス規則から機械導出する。
- `PR-105` の `sync/patch-stack.toml` 登録、`PR-106`/`PR-108` の `apps/desktop/src/main.rs` (`DESKTOP`)、`PR-104` の `Cargo.toml`/`Cargo.lock` (`CARGO`/`LOCK`) を漏れなく正本に計上済み。
- `PR-103` の `cargo-deny` 違反（Serein付属GPL拡張グラフ）は `extensions/Cargo.toml` 等のパッケージング除外を `integrator_owned_paths` として明示配分（advisory ignoreは禁止）。

## 2. 短時間Critical Section LeaseとFencing（低速CI中のグローバルロック禁止）
- **並列準備**: 各トピックAIは固定ベース上でグローバルロックを保持せず並列実装・低速CI準備を行う。
- **短時間統合ロック**: 直列Integratorは高速な統合・lockfile再生成・`patch-stack.toml` 登録の間だけ `(base_sha, policy_version, manifest_digest, sorted_resources, expiry)` の短時間leaseを取得する。
- **Fencing & Rebase**: `main` の前進・manifest/policy変更・タイムアウトが発生した瞬間に旧leaseは無効化され、rebaseと新鮮な承認再取得を強制する（`validate_r11.mjs` の `lease-fencing-suite` でoverlap/expiry/drift検証済み）。
