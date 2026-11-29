# Phase 1 実装プロンプト: PR-105: 日本語FTL不足252キー補完・Fluent AST検証および未許諾通知音(B18)置換

> **実行制限**: 本プロンプトは **R12独立監査および人間によるADR承認が完了するまで起動・実装してはならない**。

## 1. 背景
Serein本家への継続的な上流追従性を最優先とする新RustネイティブDiscordクライアントのPhase 1基盤構築タスクである。

## 2. 対象リポジトリ
- 実装リポジトリ（未決定・`PR-101` マージ後）
- 管理・設計リポジトリ: `https://github.com/choko510/Serein-docs`

## 3. 担当範囲
Serein日本語翻訳 (`crates/ui/locales/ja/main.ftl`) の不足252キーを100%補完して上流PR還元可能にし、同時にP0リリースブロッカーB18（再配布根拠のないDiscord公式通知音）をCC0/MIT独立許諾素材へ完全置換する。

## 4. 先行調査・必須入力SHA
- 参照調査: R06 (`749f7187`), R16 (`7b6a6f68` B18), R19 (`5bfca847`, Run `46169480119`), R11 `ADR-015`, `ADR-005`
- 固定上流 Serein main: `6d1fa13f776545492a0250ca3973c54890d8a286`
- 固定 Serein-docs main: `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`
- 固定 RustSec DB: `3eebb903ba6c43f60c57dc0e15fa61eef06231d1`

## 5. 技術・実装要件
1. `en-US/main.ftl` (2,819 keys) と `ja/main.ftl` (2,567 keys) の差分252キーを自然な日本語UI表現で補完する（変数・属性シグネチャ完全一致）。
2. `fluent.syntax` を用いたCI検証（構文エラー0、重複ID 0、変数シグネチャ一致、未翻訳キー検知）を追加する。
3. `assets/sounds/` 配下の未許諾懸念ファイルをCC0/MIT等の明示許諾済み通知音へ差し替え、SHA-256と原典ライセンスを記録した `assets/ASSETS_MANIFEST.json` とCIスキャンを追加する。

## 6. 変更禁止領域
`crates/client-core/*`, `crates/ui/src/lib.rs`, `Cargo.lock` の変更禁止。

## 7. テスト・受入条件
- 壊れたFTL構文・欠落変数・未登録assetバイナリでCIが必ずFAILするnegative test。
- Fluent AST 0エラー・ja充足率100%・asset manifest全件一致。

## 8. 成果物・PR条件
- 成果物: `crates/ui/locales/ja/main.ftl`, `assets/sounds/*`, `assets/ASSETS_MANIFEST.json`, `.github/workflows/i18n-assets.yml`
- 専用ブランチでDraft PRを作成し、変更範囲・実行コマンド・全テスト証跡・artifact digest・rollback手順をPR本文に記載すること。
- 人間の承認なしに `main` へマージしないこと。

## 9. 上流追従要件
- `sync/patch-stack.toml` の保守予算（`patch-budget.md`）を遵守し、上流汎用修正は本家PR還元を前提に独立パッチ化すること。

## 10. 非目標
IMEロジック変更（PR-901で実施）、直書き英語UIの大規模リファクタ、許諾不明音源の使用。
