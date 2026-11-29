# R04 — Native Mod Ecosystem Audit

状態: **PARTIAL / IN_PROGRESS — 静的台帳の全件突合済み、採用承認・実動作検証なし**。2026-11-28 JST。
Serein-docs baseline: c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec。AGENTS.md、README、docs/01-charter.md、docs/02-upstream-strategy.md、research/README.md、templates/research.mdを確認。R04専用ブランチの文書・証拠のみ変更。

| 対象 | 固定HEAD |
|---|---|
| dsrp | f5a8dfec0dfbfd345ad94dac980251783d90ac61 |
| Serein | 6d1fa13f776545492a0250ca3973c54890d8a286 |
| 共通祖先 | 0d9c677229d525b22d56af4cdbd765da5708d8e0 |
| Vencord | ff5810de5ac334c912321d7528d6d923d28c2db5 |
| Equicord | 8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c |
| BetterDiscord framework | 033d4cb1f6bb411130fa6f6271cd360d780e9624 |

## 1. 履歴・重複

共通祖先以降のdsrp 83コミットと上流360コミットを取得、集合交差0、dsrpのnet diff 180ファイル。直接cross-fork compareは404のため両者を祖先から比較。83/83のcommit APIレコード、396変更ファイル出現、うち16はpatch本文なし。PR #1の13/13ファイルpatch取得。全本文が読めたとはしない。 [commits.csv](R04/commits.csv) と commit-evidence-01..06.jsonl に各証拠と分類を保持。
- 同一テスト修正 786a780/95381e1 は重複。merge a1a0b3fc はAPI上の追加差分なし。全コミットのgit patch-id比較は未実施。
- リブランド/配布/バージョン更新/CI起動は機能移植から分離。上流の依存・セキュリティ修正を優先しR06/R09へ。
- Read-allの一連の改修を一機能として評価、個々の途中コミットを順に取り込まない。OLEDとentitlementの混在commit等は一括適用禁止。4KはR08で負荷測定、診断はR09で内容・秘密の記録を防止。
- [詳細と根拠](R04/deep-audit-v2.md)。全patchの意味的同値性は未確定。

## 2. dsrp 166件

catalog.rsの再集計: Native 19、NativeOptIn 8、Partial 4、Planned 128、Unsupported 7。設定付きはPartial 2を含む10件。31件の実装主張すべてに[個別静的レビュー](R04/mod-claim-audit.csv)を付与。残135件はカタログ表示上の未実装/非対応であり、存在しないことを独立証明してはいない。テスト実行は全件not run。

| 主な反証・発見 | 採否案 |
|---|---|
| AlwaysExpandRoles: dsrpは初期折りたたみ・行数制限、最新上流にExpandedRoles | 上流再利用 |
| NoTypingAnimation: 最新上流に該当機能とテスト | 上流再利用 |
| TypingIndicator: composer表示とchannel-list表示は別仕様 | 同名を同等と認定しない |
| WhoReacted: 詳細ダイアログとインラインavatarは別 | 延期、上流UIを優先 |
| RevealAllSpoilers: 個別regionと全メッセージ一括表示は別 | 延期、意図しない表示を防止 |
| ImageFilename: tooltip仕様が異なる | 要求から再定義 |
| CopyStickerLinks: dsrpにコードあり、現在のVencord同名ソースなし | 出典未確定、独立実装のみ |
| NoReplyMention: constructor初期値とcallsite上書きの全経路未確認 | 未確認 |
| FakeNitro / ShowHiddenChannels | プロジェクト方針により非採用 |

10設定のAppPreferences宣言・default false・UI・双方向変換・描画経路を静的調査。再起動の実際の永続化、複数ウィンドウでの分離は未実証。process-global flagの増殖を避ける。既存設定/APIの利用を最優先。

## 3. 外部候補台帳（937行、独立機能937件ではない）

| 出典 | 行数 | 証拠 |
|---|---:|---|
| dsrp | 166 | 全カタログと31主張の静的レビュー |
| Vencord | 174 | generatorの探索規則に合わせた固定HEADソース候補 |
| Equicord | 376 | 同上 |
| BetterDiscord | 221 | 公式公開一覧の表示名のみ |
| 合計 | 937 | [mod-catalog.csv](R04/mod-catalog.csv) |

Vencord/Equicordの550パスを491個のdistinct Git blobに集約、491/491を取得しSHA一致確認、取得失敗・台帳未突合0。重複blob群59。ソースの字句分類（patch/webpack/DOM/CSS/通信/保存/clipboard/write/credential/permission等）を保持。491 blob中、native再実装レビュー341、capability/policyレビュー118、SDK/nativeレビュー17、hold15。これはスクリーニングであり確定実現性や安全性ではない。13 core pathsは通常のoptional Modと区別。実際のAST generatorの実行・依存閉包・全候補の意味的同義性は未検証。
- [固定パス/HEAD/blob manifest](R04/generator-aligned-inventory.json)、[集計](R04/coverage-stats.json)、[source screening A](R04/source-screening-a.jsonl)、[B](R04/source-screening-b.jsonl)。各行は元ファイルURLへ追跡可能。正規化IDは候補検索のみ、同一blobも依存・設定を含む完全同等性ではない。
- BetterDiscordは公式公開一覧221表示名を収録。[台帳](R04/betterdiscord-visible-list.jsonl)。ストアAPIの取得失敗、個別ソース/ライセンスは未確認。AddonAnalyzerの11/23履歴（221 plugins/112 themes）は別日時の補助証拠であり全件同一性の保証ではない。
- 認証/権限/有料機能回避、非公開情報取得、監視用途は採用対象外。字句flagは精査対象であり個々の安全性を保証しない。

## 4. 移植支援・上流追従

[Mod Port Harness](R04/mod-port-harness.md) はdsrpの検証漏れ、絶対パス、固定166件、PR gateなし、非原子的scaffold、語彙一致依存を確認し、固定SHA/AST/証拠receipt/失敗注入/同期gateへ再設計。
[Extension architecture](R04/extension-architecture.md): 上流SDK/WASM→宣言UI→薄いadapter→必要な場合のみ信頼済みnative crate。第三者にtoken/cookie/任意FS/任意HTTPを渡さない。全面独自SDK、DOM/webpack再現、fork一括mergeは避ける。[Priority mods](R04/priority-mods.md) は検証順であり採用リストではない。上流同等なら独自patchを撤回。

## 5. ライセンス・R06引継ぎ

Vencord/Equicord root GPL-3.0、ソースheaderにはGPL-3.0-or-laterあり。Serein/dsrp Cargo.toml MIT OR Apache-2.0、BetterDiscord framework Apache-2.0（個別addonの許諾とは別）。GPLコード・説明文・素材の無断コピー禁止。機能要求の独立記述、由来/許諾/帰属/結合方式をR06で判断。名称と自作分類のみを新台帳へ、ライセンス結論は未決定。

## 6. 完了境界と再現

静的台帳、取得証拠、全31主張の判定、設計文書、Draft PRまで実施。ローカルgit cloneはDNS解決失敗。実行環境でgit patch-id、全patch本文（欠落16）、Rust/Node/CIテスト、設定保存/reload、feature-off baseline、全依存閉包・意味同義性、BetterDiscord個別ソース、上流replay 2回、性能/セキュリティは未検証。再現: compare APIページング、recursive treeのtruncated検査、source SHA一致、ID集合差、git merge-base/rev-list/patch-id、固定fixtureでテスト。証拠欠落は失敗/未確認として残す。実装・merge・外部repo書き込みなし。R01/R06/R07/R08/R09/R11へ引継ぎ、人間承認ADRを要する。
