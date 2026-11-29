# R11-D/1 → R12 Bounded Recheck Handoff (Draft / NOT_READY)

- **監査対象元 SHA**: `609e7f3a8bff9a9954b5d436a5c65859ed1bbee8`
- **参照した R12-D 指摘 SHA**: `8a824e0` ([PR #19](https://github.com/choko510/Serein-docs/pull/19))
- **対象範囲**: 変更モデル・投影・是正済み契約のみ（追加fork調査・製品コード実装なし）

## 4受入グループ是正結果 (`R12D-01` 〜 `R12D-09`)
1. **Strict signed evidence (`R12D-01`)**: 標準 `node:crypto` + UTF-8へ置換（手書きSHA/HMAC完全撤去）。21キー固定スキーマ＋40/64-hex正規表現＋厳格envelope/command binary/argv/artifact/role/external manifest結合検証を実装。
2. **Profile/stage & lifecycle (`R12D-02/03/04/05`)**: `U`（0 PR・昇格不可）、`S0`（`F21.2` `stage_providers` 使用でPhase 1–3/M-03止まり・公開不可）、`S1`/`E`（任意要求拒否）、`PH-05..09` の `PH-03` 依存化、`E→S1/X` `restoreNormalProfile`。`candidate_generation`（不変証跡再利用）と `epoch`（1回限り承認CAS）を分離。`createStore` 再オープン保全、ディスクCASによる競合writer単一勝者、完全snapshot `pending_tx` 復旧＋未知remote遮断、withdrawalでのM-10失効、全遷移/Phase/緊急ゲート/投影等価性の独立不変条件を復元。
3. **Ownership/Git (`R12D-06/09`)**: 既知リソース・正のTTL・単調増加fencing token（ABA解消）・component-awareパス照合（`apps/desktop-malicious` 非一致）・`PR-103` `deny.toml` の `integrator_owned_paths` 移管。Org/expected-old/check issuer契約を維持（サーバー試験は `PR-102/201` ゲート）。
4. **Reproducible docs (`R12D-07/08`)**: `generate_projections.py` の2回実行0差分冪等化、`implementation-plan.md`/`acceptance-gates.md`/ADR/Phase 1プロンプトのR11-D/1同期、旧無効フィクスチャ主張の削除、`source-to-feature-map.csv` の既定 `COARSE_RELATED` 化および `mod-backlog.csv` (`memberCount`/`serverInfo` → `NEEDS_RESEARCH`)。
