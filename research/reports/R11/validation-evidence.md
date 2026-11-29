# R11-C Self-Validation Evidence (NOT Independent Approval)

- `python3 research/reports/R11/generate_projections.py` — exit 0（全投影CSV/JSON/MDを `canonical-plan.json` から決定論的に再生成）
- `python3 research/reports/R11/validate_r11.py` — exit 0（`55/55 PASS`, `unexpected_accepts: 0`, 7遷移永続チェーン・再利用証跡・1回限り消費・crash rollback・pending復旧・M10→M11不変性・S0/S1/X/E分離・lease fencing全PASS）
- `node r12c-adversarial.mjs research/reports/R11` (R12-C `a0b12cfc` 実敵対的スクリプト) — **`unexpected_accepts: 0 / 47 cases`**, `combination_count: 4096`, `combination_failures: 0`
- `python3 research/reports/R11/git_contract.py` — exit 0（`15/15 PASS`, 通常FFの中間祖先受理再現＋厳密expected-old CAS拒否を含む）

> 本結果はR11側の自己検証であり、独立承認またはPhase 1開始許可を意味しない。Draft / `NOT_READY` を維持する。
