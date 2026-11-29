# Japanese Localization, IME, Font & UI/UX Strategy (R11 — ADR-015)

R19（Fluent AST検証 `46169480119`・2,945ファイル字句census `46169876887`・247 winit IME PR調査）を基礎とする。

## 1. 日本語ローカライズ (`F20`)
- **現行充足率 (R19実測)**: Serein **91.06%** (2,567 / 2,819 keys, 252欠落)、NuSerein 88.08%、dsrp 96.83%、Nivra 0% (独自英語全文キーパーサ 1,818件)、YapFast 該当なし。
- **方針**: Serein標準の **Fluent (`crates/ui/locales/ja/main.ftl`)** を維持し、Nivra独自辞書は採用しない。
  1. 不足252キーを日本語補完し、上流SereinへPRとして直接還元する。
  2. CIに `fluent.syntax` AST検証を組み込み、構文エラー0件・英語正本との変数/属性シグネチャ一致・未翻訳キー増加検知を自動化する。
  3. 翻訳欠落時は英語 (`en-US`) へ安全にフォールバックし、直書きUI文字列（R19で290候補検出）を段階的にFTL化する。

## 2. 日本語IME・誤送信防止 (`F20.1`)
- **特定されたリスク (R19 E01)**: Serein `crates/ui/src/lib.rs:4060-4121` のcomposerは韓国語IME向けに「composition終了フレームのEnterを次フレームへreplayする」挙動を持つ。日本語IME（MS-IME / Google日本語入力 / IBus / Fcitx5 / macOS Kotoeri）で変換確定Enterが通過した場合、**意図しないメッセージ誤送信・二重送信**を起こすリスクがある。
- **設計要件**:
  1. `ImeCompositionGuard`: `preedit` が非空または当該フレームで `Commit` が発生したEnterは送信トリガとして消費しない（曖昧な場合は誤送信防止を最優先）。
  2. 変換中文字列 (`preedit`) を外部送信・下書きSQLite永続化・undo履歴へ混入させない。
  3. フォーカス所有者 (`focus_owner`) とチャンネル/下書き世代に束縛し、入力切替時の取りこぼし（`winit #4808` Kotoeri問題、`#4747` Wayland Fcitx5再接続問題）を実機420ケース試験で検証する。
  4. `BunsDev` の旧Enterパッチは現行上流と意味差があるためcherry-pickしない。

## 3. CJKフォント・絵文字・Unicode検索・UI/UX
- **フォント**: Serein既存の **system-first CJKフォールバック＋遅延展開**（10-face CFF静的TTC, R19確認済み）と絵文字フォールバック (`patch 0023`) を維持。OSフォントの再配布は行わない。描画方式変更 (`F17.1` PoC時) でCJK字形・ベースライン・候補窓座標・AccessKitを劣化させない。
- **Unicode検索正規化**: UAX #15/#29/#14に従い、**メッセージ原文は一切改変せず**、ローカル検索用インデックスのみ opt-in で NFC/NFKC/casefold 正規化を適用（`が`/`か+結合濁点`、`ガ`/`ｶﾞ`、`ＡＢＣ`/`ABC` を区別して試験）。
- **UI/UX原則**: 公式Discordに近い操作性・キーボードナビゲーション・AccessKitスクリーンリーダー互換を維持し、NuSerein Signal Deskの全面置換 (`F03`) や過剰な説明文・冗長カード・不要な常時アニメーションを排する（`reduced motion` 準拠の `F03.1` のみ採用）。
