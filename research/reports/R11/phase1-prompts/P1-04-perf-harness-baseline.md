# Phase 1 実装プロンプト: PR-104: R08/R17準拠の独立性能計測ハーネス・中立F1 Fixture基盤構築

> **実行制限**: 本プロンプトは **R12独立監査および人間によるADR承認が完了するまで起動・実装してはならない**。

## 1. 背景
Serein本家への継続的な上流追従性を最優先とする新RustネイティブDiscordクライアントのPhase 1基盤構築タスクである。

## 2. 対象リポジトリ
- 実装リポジトリ（未決定・`PR-101` マージ後）
- 管理・設計リポジトリ: `https://github.com/choko510/Serein-docs`

## 3. 担当範囲
`tools/perf-harness` を独立ツールとして構築し、R08 result-schema v1.1出力・全子プロセス計測（Windows PWS/Private Bytes, Linux PSS, macOS Footprint, VRAM）・R17中立F1 fixture生成を自動化する。

## 4. 先行調査・必須入力SHA
- 参照調査: R08 (`2111436d`), R17 (`79ba790e`, Runs `46169203227`, `46170243669`), R11 `ADR-013`
- 固定上流 Serein main: `6d1fa13f776545492a0250ca3973c54890d8a286`
- 固定 Serein-docs main: `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`
- 固定 RustSec DB: `3eebb903ba6c43f60c57dc0e15fa61eef06231d1`

## 5. 技術・実装要件
1. R08 `result-schema.json` (v1.1) バリデータと10+ペア比較・中央値/IQR・10%回帰検知ロジックを実装する。
2. R17 `fixture_f1.py` 相当の中立fixture（text small/large, 100 images, 20 GIFs, 4x330s audio, 1080p/4K video）をSHA-256 manifest付きで再現生成する。
3. CI向けに `tools/replay-bench` (reducer/wide/soak) のベースライン記録ジョブを構築し、実機Windows RTX 4060 Ti 8GB用の手動/self-hosted実行スクリプトを整備する。

## 6. 変更禁止領域
`apps/*`, `crates/*`, `vendor/*` の製品ロジック変更禁止（計装追加は最小限のread-onlyカウンタのみ別PR）。

## 7. テスト・受入条件
- 必須メトリクス欠損・9回以下の試行での合格判定・非同一SHA比較を拒否するnegative test。
- R08 schema shape test PASS、reducer 5回×3モード安定実行PASS。

## 8. 成果物・PR条件
- 成果物: `tools/perf-harness/*`, `.github/workflows/perf-baseline.yml`, `docs/benchmark-runbook.md`
- 専用ブランチでDraft PRを作成し、変更範囲・実行コマンド・全テスト証跡・artifact digest・rollback手順をPR本文に記載すること。
- 人間の承認なしに `main` へマージしないこと。

## 9. 上流追従要件
- `sync/patch-stack.toml` の保守予算（`patch-budget.md`）を遵守し、上流汎用修正は本家PR還元を前提に独立パッチ化すること。

## 10. 非目標
本体への最適化パッチ混入、根拠のないRAM目標値のハードコード、実Discordアカウントへの接続。
