# Native Mods & Extension System Architecture (R11 — ADR-004 / ADR-012)

R04・R18（31主張再分類・937行→560グループ正規化・28種negative mutation・Run `46170135330` 5/5 PASS）を基礎とする拡張設計。

## 1. 拡張方式の優先階層
1. **既存WASM SDK (`F02`, Type A — 最優先)**: SereinのWasmi 2.0.0サンドボックス（import禁止、10M fuel、256 KiB ABI、使い捨て実行）を保全。テーマ、宣言UI、テキスト変換、翻訳メニュー起動等に使用。
2. **独立した純粋Rust crate (`F16`, Type B)**: R18で確認されたSDK制約（DM順序変更不可、guild総数不可、生viewer zoom不可）に対し、ネットワーク/FS権限を持たない監査済み純粋Rust crate (`ext/serein-mods`)＋最小host hookで実装。
3. **外部プロセス (`F16.3`, Type A)**: 翻訳API連携・OS TTS等、外部I/Oが必要な機能は明示同意付き外部brokerへ分離。
4. **禁止事項**:
   - Native ModをWASMサンドボックスと同等の安全性とみなさない（同一プロセス全権限として監査）。
   - 任意のサードパーティNative DLL / FFIロードは**永久禁止** (R16 B08)。
   - DOM/Webpackエミュレーションおよび100種類以上のMod数目標は採用しない。
   - 権限・有料機能・セキュリティ警告回避系Mod (`FakeNitro`, `ShowHiddenChannels` 等) は永久非採用 (`F15.2`)。

## 2. 個別Modの必須契約（15項目）
すべての採用Modは以下をコードとテストで宣言し、カタログ表示のみで実装済みとみなさない：
`mod_id`, `settings_schema (default=false)`, `persistence (account-isolated SQLite)`, `startup_restore`, `actual_behavior_entrypoint`, `enable_disable_runtime`, `permissions (least privilege)`, `required_data`, `resource_budget`, `dependencies`, `license (MIT/Apache-2.0 clean-room)`, `upstream_overlap_check`, `unit_and_integration_tests`, `negative_mutation_tests`, `rollback_and_removal`。

## 3. R18改良版Mod検証ハーネスのPR品質ゲート組込み (`F15`)
R18で実証された改良版ハーネス (`tools/mod-verify`) を製品リポジトリの必須PRゲートへ組み込む：
- 元のdsrp `verify.mjs` の4つの欠陥（設定/UI欠落をエラーにしない、実行時on/off未検証、絶対パス依存、語彙一致のみ）を完全排除。
- **必須チェック**: (1) 固定IDセット・ライセンス由来検証、(2) SQLite保存→再オープン復元検証、(3) headless UI/実Rust動作のon/off差分検証、(4) **no-op mutation注入テスト**（設定を無視する破壊変更を必ずFAILさせる）、(5) 署名付き証拠receipt出力、(6) 上流同期時の自動再実行。
- 8分類された全Modバックログは [`mod-backlog.csv`](mod-backlog.csv) を正本とする。
