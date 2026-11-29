# Phase 1 実装プロンプト: PR-101: 固定上流Sereinベースライン初期化と多OSネットワーク隔離CI構築

> **実行制限**: 本プロンプトは **R12独立監査および人間によるADR承認が完了するまで起動・実装してはならない**。

## 1. 背景
Serein本家への継続的な上流追従性を最優先とする新RustネイティブDiscordクライアントのPhase 1基盤構築タスクである。

## 2. 対象リポジトリ
- 実装リポジトリ（未決定・人間承認後に指定）
- 管理・設計リポジトリ: `https://github.com/choko510/Serein-docs`

## 3. 担当範囲
固定上流 `ViceVerse-cz/Serein` main `6d1fa13f776545492a0250ca3973c54890d8a286` をread-only upstream refとして取り込み、Linux (x64)・Windows (x64/ARM64)・macOS (ARM64/x64) でネットワーク隔離されたビルド・テストCIを構築する。

## 4. 先行調査・必須入力SHA
- 参照調査: R01 (`0cee2b3a`), R13 (`0ce80300`), R11 `ADR-001`
- 固定上流 Serein main: `6d1fa13f776545492a0250ca3973c54890d8a286`
- 固定 Serein-docs main: `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`
- 固定 RustSec DB: `3eebb903ba6c43f60c57dc0e15fa61eef06231d1`

## 5. 技術・実装要件
1. `sync/upstream-pin.json` に上流URL・固定SHA・root lock SHA256を記録する。
2. 依存取得フェーズとオフライン実行フェーズを分離し、実行フェーズでは外部通信canaryテストが失敗（遮断確認）した場合のみ製品ビルド・テストへ進むfail-closed隔離CIを実装する（R13のmacOS/Windows隔離失敗を再発させない）。
3. Rust 1.99.1固定・`--locked`・`rustfmt --check`・`clippy`・既存workspaceテストを実行する。

## 6. 変更禁止領域
`apps/*`, `crates/*`, `vendor/*`, `extensions/*` のソースコードは一切変更禁止。

## 7. テスト・受入条件
- 外部通信canaryが通った場合に即FAILするnegative test。
- 全対象OSでの無改変ビルド・既存テストPASS。
- `git diff upstream/pinned -- apps crates vendor` が0行であること。

## 8. 成果物・PR条件
- 成果物: `.github/workflows/ci-isolated.yml`, `sync/upstream-pin.json`, `docs/ci-isolation.md`
- 専用ブランチでDraft PRを作成し、変更範囲・実行コマンド・全テスト証跡・artifact digest・rollback手順をPR本文に記載すること。
- 人間の承認なしに `main` へマージしないこと。

## 9. 上流追従要件
- `sync/patch-stack.toml` の保守予算（`patch-budget.md`）を遵守し、上流汎用修正は本家PR還元を前提に独立パッチ化すること。

## 10. 非目標
独自機能の追加、Cargo.lockの変更、外部リポジトリへの書き込み、リリース構築。
