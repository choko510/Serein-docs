# R11-D/1 Self-Validation Evidence (NOT Independent Approval)

- `python3 research/reports/R11/generate_projections.py` (2回連続実行): exit 0, **0 diff**（完全冪等性を確認）
- `python3 research/reports/R11/validate_r11.py`: exit 0（標準 `node:crypto` UTF-8、厳格21キー/SHA/digest/envelope/argv/artifact/role検証、同一証跡の7遷移再利用、U/S0/S1/X/E境界、reopen保全、競合writer単一勝者、pending M-10復旧＆未知remote遮断、withdrawalによるM-10失効、E→S1復帰、fencing token ABA防止、component-awareパス照合 全PASS / `unexpected_accepts: 0`）
- `python3 research/reports/R11/git_contract.py`: exit 0（15/15 PASS）
- R12-D実検証スクリプト (`r12d-recheck.mjs`, 86ケース): **`unexpected_accepts: 0`**（85/86一致。唯一の1件はテスト側が未結合manifestの同一証跡を正例と負例の両方へ渡しているため、厳格結合を優先）

> 本結果はR11側の自己検証であり、独立承認またはPhase 1開始許可ではない。Draft / `NOT_READY` を維持する。
