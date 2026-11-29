# Phase 1 実装プロンプト: PR-103: 厳格依存監査・Fuzz常設およびP0暗号依存(crypto-bigint >=0.7.6)更新

> **実行制限**: 本プロンプトは **R12独立監査および人間によるADR承認が完了するまで起動・実装してはならない**。

## 1. 背景
Serein本家への継続的な上流追従性を最優先とする新RustネイティブDiscordクライアントのPhase 1基盤構築タスクである。

## 2. 対象リポジトリ
- 実装リポジトリ（未決定・`PR-101` マージ後）
- 管理・設計リポジトリ: `https://github.com/choko510/Serein-docs`

## 3. 担当範囲
P0ブロッカー `B02/B03` (`crypto-bigint 0.5.5` / `RUSTSEC-2026-0387`) および補助lockの `url 2.5.8` (`RUSTSEC-2026-0592`) を解消し、ignore隠蔽を禁止したstrict `cargo-audit` / `cargo-deny` とfuzz 4ターゲットをCI常設する。

## 4. 先行調査・必須入力SHA
- 参照調査: R02 (`2801dc81`), R09 (`93424630`), R13 (`0ce80300`, Run `46169897302`), R16 (`7b6a6f68`, Run `46169210928`), R11 `ADR-014`, `ADR-005`
- 固定上流 Serein main: `6d1fa13f776545492a0250ca3973c54890d8a286`
- 固定 Serein-docs main: `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`
- 固定 RustSec DB: `3eebb903ba6c43f60c57dc0e15fa61eef06231d1`

## 5. 技術・実装要件
1. NuSerein (`d63ec3b7` `vendor/hpke-rs-0.8/SEREIN-PATCH.md`) を参照しつつ、`crypto-bigint >=0.7.6`・`elliptic-curve 0.14.x`・`p256 0.14.x`・`hpke-rs 0.8.1`・`davey` を最小連動更新する（独自暗号実装禁止）。
2. 補助lock (`examples/extensions`, `extensions`, `fuzz`) の `url` 脆弱性を解消し、GPLプラグイン (`external-search-tools` 等) を配布対象外へ分離する。
3. `deny.toml` を整備し、脆弱性ignoreを禁止、`unmaintained` は期限付き別管理とする。
4. R13 Run `46169897302` 準拠のwritable artifact-onlyマウントによる4ターゲットfuzz CIを常設する。
5. 本パッチを上流SereinへPR還元できる独立パッチとして `sync/patch-stack.toml` に登録する。

## 6. 変更禁止領域
`crates/ui/*`, `crates/local-store/*`, `apps/desktop/src/main.rs` への無関係な変更禁止。

## 7. テスト・受入条件
- `.cargo/audit.toml` へ脆弱性ignoreを追加した場合にCIがFAILするnegative test。
- `T01`: DAVE known-answer vectors、MLS epoch change/rekey/replay、nonce上限、Drop zeroization。
- strict `cargo-audit` 脆弱性0件、`cargo-deny` PASS、fuzz 4/4 PASS。

## 8. 成果物・PR条件
- 成果物: `Cargo.lock`, `vendor/hpke-rs-0.8/*`, `deny.toml`, `.github/workflows/security-audit.yml`, `.github/workflows/fuzz.yml`
- 専用ブランチでDraft PRを作成し、変更範囲・実行コマンド・全テスト証跡・artifact digest・rollback手順をPR本文に記載すること。
- 人間の承認なしに `main` へマージしないこと。

## 9. 上流追従要件
- `sync/patch-stack.toml` の保守予算（`patch-budget.md`）を遵守し、上流汎用修正は本家PR還元を前提に独立パッチ化すること。

## 10. 非目標
脆弱性のignore登録、PROTECTやFFmpegの導入、上流への無断push。
