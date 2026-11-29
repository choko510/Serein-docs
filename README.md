# Serein-derived client — Research & Design

状態: Phase 0 統合版 / PHASE1_AUTHORIZED（全7担当が実装開始可能・実機フィードバック方式）。R13は継続検証。更新日: 2026-11-29

[実装優先の現行方針](docs/adr/ADR-DEV-001-practical-development.md)。

**現行の入口:** [統合設計・承認・実装計画](docs/00-current-plan.md) · [残作業台帳](docs/05-remaining-gates.md) · [固定SHA・研究索引](research/integration/README.md)。下記の初期文書は背景資料。

Serein の進化に追従できる軽量な Rust ネイティブ Discord クライアントを構想する。NuSerein、Nivra、dsrp、YapFast の有用な機能・設計を比較し、必要なものを選択的に取り入れる。製品実装先は [choko510/Serein](https://github.com/choko510/Serein)（個人/Public）。[Organization不要の改訂](docs/adr/ADR-002-H-personal-hosting.md)。ADR-001/002/005・Phase 1作業承認済み。[並列実装用7プロンプト](docs/phase1-prompts/README.md)。

最優先は長期保守性。上流追従を犠牲にした高機能化や軽量化は採用しない。既存機能を壊さず、同一条件の測定で性能を検証する。非公式クライアントに伴うアカウント制限リスクを明示し、認証・権限・サービス制限の回避は対象外とする。

## 調査参加者の入口

1. [AGENTS.md](AGENTS.md) — 全AI共通の作業規約
2. [プロジェクト方針](docs/01-charter.md) — 目的・非目標・優先順位
3. [上流追従設計](docs/02-upstream-strategy.md) — パッチ・拡張境界・同期ゲート
4. [軽量化・性能評価](docs/03-performance.md) — YapFast 由来の仮説と測定
5. [調査タスク台帳](research/README.md) — 並列調査の担当単位
6. [機能候補台帳](research/features.md) — 採用候補・未確認事項
7. [調査テンプレート](templates/research.md) — 証拠・依存関係・移植可否
8. [意思決定テンプレート](templates/adr.md) — 採否と撤回条件
9. [ロードマップ・品質ゲート](docs/04-roadmap.md)

## 調査対象

- [Serein](https://github.com/ViceVerse-cz/Serein) — 上流候補
- [NuSerein](https://github.com/MCShotty/NuSerein) — UI、映像、同期
- [Nivra](https://github.com/vitorhubdev/Nivra) — 音声、通信、診断
- [dsrp](https://github.com/projecthorizon993/dsrp) — ネイティブ Mod、移植支援
- [YapFast](https://github.com/yapfast/yapfast) — 低メモリ設計、描画、プロセス寿命

ここでの分類は調査仮説であり、採用決定・動作確認ではない。各AIは担当別の調査ファイルを PR で追加し、一次資料の固定コミット、実装箇所、テスト証拠、未確認点を記録する。既存の調査を無断で上書きしない。

このリポジトリは設計・調査専用。実装の開始、採用確定、マージは別途承認を必要とする。
