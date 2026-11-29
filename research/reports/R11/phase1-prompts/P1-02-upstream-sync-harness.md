# Phase 1 実装プロンプト: PR-102: Upstream-first自動同期・Patch Stack・Exact-Tree検証基盤構築

> **実行制限**: 本プロンプトは **R12独立監査および人間によるADR承認が完了するまで起動・実装してはならない**。

## 1. 背景
Serein本家への継続的な上流追従性を最優先とする新RustネイティブDiscordクライアントのPhase 1基盤構築タスクである。

## 2. 対象リポジトリ
- 実装リポジトリ（未決定・`PR-101` マージ後）
- 管理・設計リポジトリ: `https://github.com/choko510/Serein-docs`

## 3. 担当範囲
`sync/patch-stack.toml` スキーマ検証、日次/手動の自動上流replay、90日hotspot overlap算出（テストファイル含む）、exact-tree一致確認、Draft同期PR生成ワークフローを構築する。

## 4. 先行調査・必須入力SHA
- 参照調査: R07/R07-B (`5a2eafb5`, Run `46168492059`), R11 `ADR-002`, `ADR-003`
- 固定上流 Serein main: `6d1fa13f776545492a0250ca3973c54890d8a286`
- 固定 Serein-docs main: `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`
- 固定 RustSec DB: `3eebb903ba6c43f60c57dc0e15fa61eef06231d1`

## 5. 技術・実装要件
1. `sync/patch-stack.toml` バリデータを作成（14必須項目、永続Patch ID、DAG無循環、`owner != UNASSIGNED`、未登録commit拒否）。
2. 制御メタデータ・承認証跡を `refs/sync/control` またはCI artifactに分離し自己参照SHAを排除する。
3. 2区間（例: `16b235fe` → `e5fe9f0b` → `6d1fa13f`）の実履歴replay・exact-tree検証・Git tree rollbackスクリプトを実装する。
4. CI成功だけで自動マージせず、Draft同期PRを作成し人間承認後のref移動をlease検証で拒否する。

## 6. 変更禁止領域
`apps/*`, `crates/*`, `vendor/*` の製品コード変更禁止。

## 7. テスト・受入条件
- 未登録commit・UNASSIGNED owner・循環DAG・stale ref移動が必ずFAILするnegative test。
- 実Serein 2区間replay PASSおよびhotspot overlap算出の一致検証。

## 8. 成果物・PR条件
- 成果物: `sync/patch-stack.toml`, `sync/scripts/validate_stack.py`, `sync/scripts/replay_sync.py`, `.github/workflows/upstream-sync.yml`
- 専用ブランチでDraft PRを作成し、変更範囲・実行コマンド・全テスト証跡・artifact digest・rollback手順をPR本文に記載すること。
- 人間の承認なしに `main` へマージしないこと。

## 9. 上流追従要件
- `sync/patch-stack.toml` の保守予算（`patch-budget.md`）を遵守し、上流汎用修正は本家PR還元を前提に独立パッチ化すること。

## 10. 非目標
自動マージ機能の実装、製品機能パッチの追加、公開mainの履歴書き換え。
