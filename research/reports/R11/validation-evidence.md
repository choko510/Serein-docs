# R11-D/1 (R12-F Final Minimal Correction) Validation Evidence (Self-Test Only — Not Independent Approval)

- **基準監査SHA**: `1f8ae428affed1199d8c250b32096c9489d11225` (R12-F指摘: `8923613` / [PR #19](https://github.com/choko510/Serein-docs/pull/19))
- **注意**: 以下はR11作成者による自己検証結果であり、R12独立再検証や人間による承認の代替ではない。PR #18は **Draft / `NOT_READY`** を維持する。

## 実行結果サマリ
| 検証項目 | コマンド | 結果 | 備考 |
|---|---|---|---|
| **投影冪等性** | `python3 research/reports/R11/generate_projections.py` × 2回 | **PASS (0 diff)** | 1回目と2回目の実行間で差分0バイト |
| **設計モデル＋自己フィクスチャ** | `python3 research/reports/R11/validate_r11.py` | **32/32 PASS (`unexpected_accepts=0`)** | 出力: [`validation-results.json`](validation-results.json)。R12F-01/02/03の正例・負例を含む |
| **Git Exact Ref CAS 契約** | `python3 research/reports/R11/git_contract.py` | **15/15 PASS** | 合成ローカルGit試験（本番GitHub Rulesets試験は `PR-102`/`PR-201` ゲート） |
| **未改変 `r12f-recheck.mjs` 照合** | `node r12f-recheck.mjs research/reports/R11` | **111/111 一致 (`unexpected_accepts=0, unexpected_rejects=0`)** | 既存104件＋R12-F追加7件の全件一致（独立再検証はR12側で再実行される前提） |

## スコープ境界（隔離Phase 1着手前に要求しない項目）
- 実GitHub App / PKI / サーバー側永続ストア / 実ランナー隔離 / 実上流同期反映 (`R12F-03`): `PR-102` / `PR-201` のセキュア昇格ゲート
- 選択済み機能のソースレベル採用証跡: 各機能PR実装時の受入条件
- 追加のfork調査・全般書き換え・本番コントロールプレーン実装・製品コード着手: 未実施
