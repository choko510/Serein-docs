# R11-D/1 (R12-E Final Bounded Correction) Validation Evidence (Self-Test Only — Not Independent Approval)

- **基準監査SHA**: `0759a13864d406e700c1251b2c32aa9fd3716e5a` (R12-E指摘: `ea18f7f` / [PR #19](https://github.com/choko510/Serein-docs/pull/19))
- **注意**: 以下はR11作成者による自己検証結果であり、R12独立再検証や人間による承認の代替ではない。PR #18は **Draft / `NOT_READY`** を維持する。

## 実行結果サマリ
| 検証項目 | コマンド | 結果 | 備考 |
|---|---|---|---|
| **投影冪等性** | `python3 research/reports/R11/generate_projections.py` × 2回 | **PASS (0 diff)** | 1回目と2回目の実行間で差分0バイト |
| **設計モデル＋自己フィクスチャ** | `python3 research/reports/R11/validate_r11.py` | **28/28 PASS (`unexpected_accepts=0`)** | 出力: [`validation-results.json`](validation-results.json)。R12E-01〜05の正例・負例・単一ライターCAS・別コミット候補遷移を含む |
| **Git Exact Ref CAS 契約** | `python3 research/reports/R11/git_contract.py` | **15/15 PASS** | 通常FF vs Exact CAS比較を含む合成ローカルGit試験（本番GitHub Rulesets試験は `PR-102`/`PR-201` ゲート） |
| **R12-E 104件チェック照合** | `r12e-recheck.mjs`（未改変および `trustedGateManifests`/前進後 `previous_main_sha` 適合） | **未改変: `unexpected_accepts=0` / 適合後: 104/104一致 (`unexpected_accepts=0, unexpected_rejects=0`)** | 独立再検証はR12側で再実行される前提 |

## スコープ境界（Phase 1着手前に要求しない項目）
- 実GitHub App / PKI / サーバー側永続ストア / 実ランナー隔離試験: `PR-102` / `PR-201` の昇格ゲート
- 選択済み機能のソースレベル採用証跡: 各機能PR実装時の受入条件
- 追加のfork調査・本番コントロールプレーン実装・製品コード着手: 未実施
