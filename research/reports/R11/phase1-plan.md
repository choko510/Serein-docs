# Phase 1 Execution Plan (R11)

> **重要**: 本計画および `phase1-prompts/` 配下のプロンプトは設計提案であり、**R12独立監査および人間によるADR承認が完了するまで起動・実装してはならない**。

## Phase 1 の構成（計5 PR、Wave 1→Wave 2で4並列実行）
1. **`PR-101` (`phase1-prompts/P1-01-repo-baseline-ci.md`)**: 固定上流SHA (`6d1fa13f`) のベースライン取り込みとLinux/Windows/macOSのfail-closed隔離CI構築（Wave 1・単独先行）。
2. **`PR-102` (`phase1-prompts/P1-02-upstream-sync-harness.md`)**: R07-B準拠の `sync/patch-stack.toml`・2区間replay・hotspot overlap計測・exact-tree検証CI構築（Wave 2並列）。
3. **`PR-103` (`phase1-prompts/P1-03-crypto-security-audit-gate.md`)**: strict `cargo-audit`/`cargo-deny`（ignore禁止）・fuzz 4種常設・P0ブロッカー `crypto-bigint >=0.7.6` (`F21.1`) 解消パッチ＋上流PR準備（Wave 2並列）。
4. **`PR-104` (`phase1-prompts/P1-04-perf-harness-baseline.md`)**: `tools/perf-harness` とR17中立F1 fixture・R08 schema v1.1検証パイプライン構築（Wave 2並列）。
5. **`PR-105` (`phase1-prompts/P1-05-japanese-ftl-asset-compliance.md`)**: 日本語FTL不足252キー補完＋Fluent AST CI (`F20`)、およびP0ブロッカーB18未許諾通知音のCC0/MIT素材置換 (`F21.3`)（Wave 2並列）。

## Phase 1 出口条件
- 全5 PRが隔離CI・negative test・2区間replayをPASS。
- 上流無改変ベースラインに対して `strict cargo-audit` 脆弱性0件を達成（`PR-103`）。
- R08ベースライン計測jsonと日本語FTL 100%・許諾済み通知音manifestが揃い、Phase 2/4へ安全に進める状態。
