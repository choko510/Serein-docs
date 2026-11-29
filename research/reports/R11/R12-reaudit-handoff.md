# R11-C → R12 Targeted Recheck Handoff (Draft / NOT_READY)

- **監査対象元SHA**: `bad806fd23af31be924081712f048201a9d4a4d0`
- **参照したR12-C指摘SHA**: `a0b12cfc78eaad12e86888840647615b972d1428`（[PR #19](https://github.com/choko510/Serein-docs/pull/19)）
- **レビュー範囲**: 変更された契約・モデル・回帰のみ（新規fork調査・全2,533無関係レコードの再監査なし）

## 是正済み項目一覧 (`R12C-01` 〜 `R12C-10`)
- **A. Authorization & Lifecycle (`R12C-01/02/03/07`)**: `canonical-plan.json` (v3, `R11-C/1`), `bootstrap-state-machine.json`, `validate_r11.mjs`, `release-receipt-contract.md` — 21キー厳格型コンテキスト、信頼済み発行者鍵検証、外部マニフェストハッシュ（自己参照禁止）、再利用可能証跡と4種1回限り承認 (`EV-HUMAN-WORK/BASELINE/EXTEND/PUBLISH`) の分離、永続状態＋再帰マイルストーン閉包＋crash/pending復旧＋M10→M11不変性。R12-C実敵対的フィクスチャで `unexpected_accepts: 0`。
- **B. S0 & Emergency Scope (`R12C-04/05`)**: `canonical-plan.json`, `baseline-profiles.md`, `milestone-contracts.md` — `M-03` (`S0`) で `SEC-UPDATER-OFF` (`PR-106`), `SEC-WASM-OFF` (`PR-107`), `SEC-DLL` (`PR-108` Phase 3) を必須化。`PR-901` (IME S1) と `PR-902` (Busy/search OPTIONAL) を分離、`PR-401` を拡張選択時のみへ変更、緊急プロファイル `E`（セキュリティ/ライセンス免除0）を定義。
- **C. Exact Ref & Resource Policy (`R12C-06/08`)**: `upstream-sync-contract.md`, `git_contract.py`, `parallel-development-plan.md`, `shared-resource-ownership.csv` — Orgリポジトリ＋排他昇格App＋厳密expected-old CAS＋非スキップ検証Appを指定。`topic_allowed_paths` と `integrator_owned_paths` から `shared_resources` を機械導出し、短時間lease＋fencingを実証。
- **D. Non-Start Blockers (`R12C-09/10`)**: `generate_projections.py`, `validate_r11.mjs`, `source-to-feature-map.csv`, `mod-backlog.csv` — 決定論的投影生成でM-10表・F09.1の陳腐化を解消、ハードコード総数検証を独立セキュリティ不変条件へ置換、`match_type` を型付け。

> 自己検証のみであり独立承認ではない。R12の差分再検証と人間承認まで Draft / `NOT_READY` を維持する。
