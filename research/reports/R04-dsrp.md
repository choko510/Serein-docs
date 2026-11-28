# R04 — Native Mod Ecosystem Audit

- 状態: PARTIAL / IN_PROGRESS（採用未確定、実機・CI未実行）
- 観測日: 2026-11-28 JST。Serein-docs main: c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec
- dsrp main: f5a8dfec0dfbfd345ad94dac980251783d90ac61; Serein main: 6d1fa13f776545492a0250ca3973c54890d8a286; merge-base: 0d9c677229d525b22d56af4cdbd765da5708d8e0
- Vencord main: ff5810de5ac334c912321d7528d6d923d28c2db5; Equicord main: 8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c; BetterDiscord development: 033d4cb1f6bb411130fa6f6271cd360d780e9624
- 共通規約: AGENTS.md、README、docs/01-charter.md、docs/02-upstream-strategy.md、research/README.md、templates/research.md 確認。既存 Issue/PR と R04 branch を確認し開始。共通文書変更なし。

## 1. 履歴

GitHub Compare API により共通祖先以降の dsrp 83件、Serein 360件（4ページ）を取得。両集合の交差0、dsrp net diff 180ファイル。PR 一覧1件、[PR #1](https://github.com/projecthorizon993/dsrp/pull/1) は merged、13ファイル。比較先の現在HEADと直接 cross-fork compare は404のため、双方の祖先比較と集合の交差検査で確認。83件のコミット台帳は commits.csv に収録。全件のパッチ内容までは未読、分類は件名由来の暫定分類。リブランド、配布、依存更新、機能、テストを分離して採否を判断すること。merge commit、同一patch、取り消しの厳密判定は未完。

## 2. Mod カタログ

https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/extensions/src/builtin_plugins/catalog.rs を独立して解析。166行、Native 19、NativeOptIn 8、Partial 4、Planned 128、Unsupported 7。設定付きはPartial 2件を含む10件。31件の実装ラベルは検証済み件数ではない。台帳に catalog_claim と audit_state を別々に保持。コード確認済みは静的証拠のみ、テスト実行は全て not run。設定の共通経路: https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/local-store/src/lib.rs#L94（フィールド/false default）、https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/settings.rs#L1174（switch）、https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/apps/desktop/src/app_settings.rs#L56 と #L108（双方向変換）、https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/apps/desktop/src/main.rs#L5970（同期）。保存から再起動の全経路の動作は未確認。

### 確認した変更と反証

| 機能 | 証拠/判定 | 低侵襲案 |
|---|---|---|
| 静的タイピング | https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/typing.rs#L401 最新上流に同等テスト | SDK/既存設定を使い独自差分を撤回 |
| typingIndicator | 同上、既存の表示とMod全仕様は別 | 新規移植しない |
| 正確な相対時刻 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/local_time.rs#L167 テストソース、最新上流 formatter は変更済み | 局所純粋関数、既存ローカライズを維持 |
| 絵文字コピー/サーバー絵文字候補/フォルダー | [1ae2819](https://github.com/projecthorizon993/dsrp/commit/1ae281907ff759585e7e50843f4c5d66b127a64d) 3件のテストソース | 許可済み対象の既存UI hook |
| Reply timestamp | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/timeline.rs#L2597、6857テスト、キャッシュ内のみ | 表示データ拡張、追加fetch禁止 |
| Codeblock gap / unindent | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/markdown.rs#L1929、5864 unindent test | 表示専用・原文保持。gap専用テスト未発見 |
| User URL / sticker URL | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/user_menu.rs#L158、https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/stickers.rs#L284、560テスト | 既存コンテキストメニュー、実clipboard試験 |
| read-all | [071fc76](https://github.com/projecthorizon993/dsrp/commit/071fc7640e4296cb72507473d31ef6eab87495ea) 失敗対処の変更。全数成功や同等UI未確認 | 既存権限・レート制限尊重、確認UI・部分失敗表示、初期採用しない |
| fakeNitro / hidden channels | カタログPartial; 認証・有料機能・権限回避は非採用 | 正規の権限表示・安全なテーマのみ |

README が記す過去の90/166、81スイッチは作者報告であり独立実証していない。現行のカタログをNative表示だけで証明としない。残り実装ラベルはコード・設定・テスト・上流同等性の個別追跡が未完。

## 3. 外部候補台帳

mod-catalog.csv は dsrp 166件、Vencord/Equicord の固定HEADの直下プラグインディレクトリ（内部モジュールも含み得る）と BetterDiscord 公開一覧から読めた 217 表示名を収録。正規化IDは重複候補であり、意味同等の確定ではない。分類は名前による初期仮説。個々のTS/JSソース・依存・ライセンスは未確認。BetterDiscord ストア API の直接取得は DNS 制限で失敗。公式 AddonAnalyzer の [11/23集計](https://github.com/BetterDiscord/AddonAnalyzer/blob/7bb35a0890f0e4f6c803a73ecedf926870b21599/history/2026-11-23.json) は221 plugins/112 themes。観測日が異なるため差を欠落数と断定しない。全ストア台帳の完全性は未証明。

## 4. 上流追従とライセンス

現行SDKを最初に評価。拡張境界と検証の詳細は R04/extension-architecture.md と mod-port-harness.md。GPL由来コード・説明文・素材はコピーしない。Vencord/Equicord/BetterDiscord の固定HEAD LICENSE、個別プラグインのライセンス、派生物/配布方式はR06で確認。GPLの適用範囲は結合・配布の具体条件次第であり独立実装と同一視しない。dsrp カタログ generator が原説明を取り込むこと自体が出典/ライセンス監査対象。新台帳はID/自作分類のみ。

## 5. 残作業・再現

GET /repos/{owner}/{repo}/compare/{base}...{head}、上流は per_page=100&page=1..4、GET git/trees/{tree}?recursive=1。ローカル再現時は git merge-base、git rev-list upstream..fork、git log --format、git patch-id、git diff --name-status を照合。全83パッチ・個別PR差分、31ラベルすべての挙動/永続化、外部全プラグインの実現性・同義統合、ライセンス、ハーネス実行、上流 replay 2回、性能、Discord利用規約、R09境界レビューは未完。実装・マージ・外部書き込みなし。R01/R06/R07/R09/R11へ引継ぎ。採用は人間承認ADRのみ。
