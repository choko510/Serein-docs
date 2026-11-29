# Phase 0 / R11 — Comprehensive Research Synthesis, Architecture and Implementation Planning

- **状態**: Draft / R12独立監査待ち（製品コード実装・mainマージ・採用確定なし）
- **作成日**: 2026-11-29 JST
- **基準管理リポジトリ**: `https://github.com/choko510/Serein-docs` (`main` @ `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`)
- **基準上流候補**: `https://github.com/ViceVerse-cz/Serein` (`main` @ `6d1fa13f776545492a0250ca3973c54890d8a286`)

## 1. 最終判定（3軸分離）
| 軸 | 判定 | 要約 |
|---|---|---|
| **Research Synthesis** | **`COMPLETE`** | 全17件の調査PR (#1–#17) の最新HEAD SHA・報告書・機械可読台帳・Actions実行証跡を統合完了（正本: [`R11/input-manifest.json`](R11/input-manifest.json)）。 |
| **Architecture Proposal** | **`REVIEW_READY`** | 上流追従性を最優先とする設計、Workspace構成、9技術領域仕様、16 ADR案、11 Phaseロードマップ、18 PR実装計画、Phase 1フルプロンプトを策定完了。 |
| **Phase 1 Readiness** | **`CONDITIONAL`** | R12独立監査と人間によるADR-001/002/005承認・製品名/実装repo決定 (`BLK-01`) が前提。Phase 1/3内でP0 `crypto-bigint >=0.7.6` (`BLK-02`) と隔離CI (`BLK-09`) を最優先解消する。 |

## 2. エグゼクティブ・サマリー
1. **推奨基盤 (`ADR-001`)**: `ViceVerse-cz/Serein` 最新main (`6d1fa13f`, MIT OR Apache-2.0, Rust 1.99.1, 18 workspace members) を唯一の基盤とする。fork全体の一括マージは319〜925パスの競合とGPL/セキュリティ負債を抱え込むため禁止する。
2. **上流追従方式 (`ADR-002`, `ADR-003`)**: Read-only upstream追跡ref ＋ `sync/patch-stack.toml` 管理済みPatch Stack ＋ 使い捨てCandidate生成 ＋ 検証済みExact-Tree統合PR（人間承認必須・CI自動マージ禁止）。R07-Bで観測されたhotspot overlap 33.3% (2/6) を教訓とし、テスト変更も予算に含め、独自コードは `ext/` 独立crateへ分離する。
3. **最終ライセンス案 (`ADR-005`)**: **案 A+C（本体 `MIT OR Apache-2.0` 維持＋互換局所差分＋GPL/AGPL機能のクリーンルーム独立実装）** を推奨。未許諾Discord通知音 (B18) の置換とGPL付属プラグイン・AGPL依存 (`matrix-rtc-livekit`) の排除を必須ゲートとする（最終決定は人間承認待ち）。
4. **軽量化戦略 (`ADR-006`, `ADR-007`, `ADR-008`, `ADR-013`)**: 既存 `egui/wgpu` (方式A) を維持し、`iced`/`GPUI` 移行 (方式D) は不採用。R17の140回合成試験で効果が確認された「非表示画像解放・縮小デコード・repaint抑制・遅延初期化・worker終了・不変共有」を計測基盤 (`P00/P21`) の上で段階導入する。CPU/PSSが悪化した「無条件scratch buffer再利用」は不採用。30–50MB / 100MB / 200MBは暫定目標とし、Windows x64 RTX 4060 Ti 8GB実機で検証する。
5. **セキュリティ・拡張・日本語 (`ADR-011`, `ADR-012`, `ADR-014`, `ADR-015`)**:
   - `crypto-bigint 0.5.5` (`RUSTSEC-2026-0387`) の `audit.toml` ignore隠蔽を禁じ、NuSerein参照の `>=0.7.6` 連動更新 (`F21.1`) を最優先で実施・上流PR還元する。
   - Nivra `PROTECT` (`F11`) は起動時fail-open欠陥 (B04) 解消まで **DEFER**。NuSerein GPL FFmpeg (`F06`) もB14解決まで **DEFER** し上流NVENC PR #1190 (`F06.1`) を優先待機。
   - `dsrp` 生成カタログ (`F15.1`)・回避系Mod (`F15.2`)・任意DLL (B08) は **REJECT**。既存Wasmi SDK (`F02`) を第一境界とし、R18改良版ハーネス (`F15`, 28種negative mutation) をPRゲートへ導入して厳選クリーンルームMod (`F16.1–16.3`) を実装する。
   - 日本語は上流Fluentの不足252キーを上流PR補完 (`F20`) し、IME確定Enter誤送信防止・原文不変NFC/NFKC検索 (`F20.1`) を実装して420ケース実機試験へ進める。

## 3. 成果物ナビゲーション（単一情報源インデックス）
| カテゴリ | ファイル | 内容 |
|---|---|---|
| **入力・証拠** | [`input-manifest.json`](R11/input-manifest.json), [`evidence-index.csv`](R11/evidence-index.csv), [`evidence-conflicts.md`](R11/evidence-conflicts.md), [`research-coverage.md`](R11/research-coverage.md) | 全17 PR固定SHA・Actions証跡・11件の矛盾台帳・証拠水準マトリクス |
| **機能統合** | [`feature-adoption-matrix.csv`](R11/feature-adoption-matrix.csv), [`feature-taxonomy.md`](R11/feature-taxonomy.md), [`source-to-feature-map.csv`](R11/source-to-feature-map.csv), [`rejected-features.md`](R11/rejected-features.md), [`deferred-features.md`](R11/deferred-features.md), [`mod-backlog.csv`](R11/mod-backlog.csv) | 48機能マトリクス・由来マップ・非採用/保留理由・8分類Modバックログ |
| **アーキテクチャ** | [`architecture.md`](R11/architecture.md), [`workspace-layout.md`](R11/workspace-layout.md), [`module-boundaries.md`](R11/module-boundaries.md), [`state-ownership.md`](R11/state-ownership.md), [`upstream-strategy.md`](R11/upstream-strategy.md), [`patch-budget.md`](R11/patch-budget.md), [`upstream-sync-contract.md`](R11/upstream-sync-contract.md), [`dependency-graph.md`](R11/dependency-graph.md), [`dependency-graph.json`](R11/dependency-graph.json) | 全体構造・`ext/` workspace・hook契約・上流同期16段階・無循環依存グラフ |
| **技術領域 (9文書)** | [`memory-architecture.md`](R11/memory-architecture.md), [`renderer-strategy.md`](R11/renderer-strategy.md), [`cache-strategy.md`](R11/cache-strategy.md), [`worker-architecture.md`](R11/worker-architecture.md), [`audio-video-architecture.md`](R11/audio-video-architecture.md), [`extension-architecture.md`](R11/extension-architecture.md), [`security-architecture.md`](R11/security-architecture.md), [`license-strategy.md`](R11/license-strategy.md), [`localization-strategy.md`](R11/localization-strategy.md) | メモリ・描画・キャッシュ・Worker・音映像・Mod・セキュリティ・ライセンス・日本語 |
| **実装計画** | [`implementation-plan.md`](R11/implementation-plan.md), [`pr-plan.csv`](R11/pr-plan.csv), [`parallel-development-plan.md`](R11/parallel-development-plan.md), [`acceptance-gates.md`](R11/acceptance-gates.md), [`phase1-plan.md`](R11/phase1-plan.md), [`phase1-prompts/`](R11/phase1-prompts/) | 11 Phase改訂ロードマップ・18 PR計画・並列AI運用・Phase 1フルプロンプト5本 |
| **意思決定 (16 ADR)** | [`adr-proposals/ADR-001.md`](R11/adr-proposals/ADR-001.md) 〜 [`ADR-016.md`](R11/adr-proposals/ADR-016.md) | 全件 `PROPOSED` または `CONDITIONAL`（人間承認待ち） |
| **残件・R12引継ぎ** | [`open-questions.md`](R11/open-questions.md), [`adoption-blockers.csv`](R11/adoption-blockers.csv), [`remaining-verification.md`](R11/remaining-verification.md), [`followup-prompts/`](R11/followup-prompts/), [`phase1-readiness.md`](R11/phase1-readiness.md), [`R12-handoff.md`](R11/R12-handoff.md) | 15件のブロッカー・追補プロンプト4本・R12反証依頼 |
