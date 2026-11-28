# R19 — Japanese Localization, IME and Font Architecture Audit

- 状態: IN_PROGRESS / SOURCE_REVIEW_PARTIAL / RUNTIME_UNVERIFIED。2026-11-29 JST。
- docs base: c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec。README、AGENTS、charter、upstream strategy、performance、research README、template確認済み。
- 固定対象はR01〜R08と同じ。R10 #10 HEAD dc9baefda3e62f186c89b9ebeb909015e507d342 の主報告、R01〜R09のPR本文を確認。全報告の再読ではない。
- 手段: GitHub connector recursive tree, fetch_file, compare_commits, get_pr_info、公開 API 文書。全5 tree truncated=false、合計 12547 blobs。選択コード精査とファイル名スクリーニング。clone/build/GUI/実IME/計測は NOT_RUN。
- 共通祖先: R02記録 d9d87471f0ea2190da3f90db815e115045461703、BunsDev branch base baec1dfc7b5755b0f063a1ea16d05f81936d0dc0。その他のmerge-baseは再計算なし。YapFastは別系統。

| client | 固定 SHA | blobs | root lock |
|---|---|---:|---|
| Serein | [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286) | 1908 | egui/eframe 0.37.0 vendor, harfrust 0.15 |
| NuSerein | [d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3](https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) | 1837 | egui 0.36.2 rev 4821fc54, harfrust 0.12 |
| Nivra | [53f89bf4f7e2a64f3d57093ab505716ac163ae37](https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37) | 1424 | egui 0.36.2 vendor, harfrust 0.12 |
| dsrp | [f5a8dfec0dfbfd345ad94dac980251783d90ac61](https://github.com/projecthorizon993/dsrp/tree/f5a8dfec0dfbfd345ad94dac980251783d90ac61) | 1224 | egui 0.36.2 rev 18ab43ae, harfrust 0.12 |
| YapFast | [cfa11e7cad4849dd4b29307ef862ac4216deb6c7](https://github.com/yapfast/yapfast/tree/cfa11e7cad4849dd4b29307ef862ac4216deb6c7) | 6154 | iced 0.14.0, iced_winit 0.14.1, cosmic-text 0.15.0 vendor, fontdb 0.23, swash 0.2.10 |
全5 root lockに winit 0.30.13、unicode-segmentation 1.13.3。Nivra/YapFast に unicode-normalization 0.1.25/0.1.26。active feature graphや検索での使用は未確認。

## 結論
Sereinには既に日本語FTL、system-first CJK fallback、遅延展開、IME focus/undo patchが存在する。上流を残し、誤送信ゲート、日本語欠落キー、font/caret/accessibility parityを最優先する。fork丸ごと移植、iced全面移行は保留。以下CODEは実装読解、DOCは資料、TEST/MEASUREDは今回なし。

## IME証拠
| ID | 固定コード | 事実・リスク |
|---|---|---|
| E01 | [Serein composer](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs#L4060-L4121) | focus owner、空preedit除外、commitでactive解除、composition終了フレームのEnterを次フレームへreplay。韓国語入力向けのコメント。日本語IMEが確定用Enterを通した場合の誤送信、repeat、channel/focus切替のリスクを検証。再現済みではない。CODE |
| E02 | [BunsDev composer](https://github.com/BunsDev/serein/blob/2ba2a6c42bdefd95b3fe3c919248de41648d7225/crates/ui/src/lib.rs#L1835-L1854) / [tests](https://github.com/BunsDev/serein/blob/2ba2a6c42bdefd95b3fe3c919248de41648d7225/crates/ui/src/lib.rs#L3277-L3394) | R10 fix/linux-composer-enter。base baec1dfc...から2 commits/3 files、lib +140/-5。空preedit無視は現上流にも存在。後発focus owner/replayと意味差あり、cherry-pickしない。CODE |
| E03 | [egui TextEdit](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/egui/src/widgets/text_edit/builder.rs#L1039-L1071) / [event handling](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/egui/src/widgets/text_edit/builder.rs#L1389-L1490) | preedit描画、cursor rect、commit/delete surrounding。OS伝達/DPI未証明。CODE |
| E04 | [Serein composer_text](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/composer_text.rs#L295-L314) / [test](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/composer_text.rs#L1163-L1310) | grapheme単位のartwork、wire textを保持。mention/copy/undo、中国語「你」の合成IMEテスト。日本語実IMEではない。CODE |
| E05 | [NuSerein composer](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/ui/src/composer.rs#L820-L864) | IME event処理、undoer resetあり。現上流replayとの同等性未確定。CODE |
| E06 | [dsrp composer](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/composer_text.rs#L800-L945) | 合成IME/mention/copy/undo test。未実行。CODE |
| E07 | [YapFast field](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/src/field.rs#L1339-L1425) / [draft](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/src/field.rs#L101-L141) | custom Field。preeditはeditorに挿入しcommit前に除去、draft/coreへ公開しない。undo snapshots。実IME未確認、GPL系コード移植保留。CODE |
| E08 | [vendor patch notes](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/SEREIN-PATCH.md#L21-L51) | 0001 fullwidth、0002 baseline、0013/14 AccessKit、0017 keypad Enter、0021 focus、0023 color emoji、0026 atlas、0028 undo checkpoint。DOC |
| E09 | [winit 0.30.13 events](https://docs.rs/crate/winit/0.30.13/source/src/event.rs) / [window](https://docs.rs/crate/winit/0.30.13/source/src/window.rs) | Enabled/Preedit/Commit/Disabled、commit前の空preedit、cursor area。byte offsetとeditor indexの変換、物理/論理座標に注意。DOC |
| E10 | [iced 0.14 IME](https://docs.rs/iced/0.14.0/iced/advanced/input_method/enum.Event.html) / [#3258](https://github.com/iced-rs/iced/issues/3258) | Fcitx5候補窓位置の問題報告。YapFastで再現すると断定しない。DOC |

Nivra composerの個別意味レビューは残る。IME matrixの各OS/IME/renderer項目は全て未実行。変換中の文字列を外部送信・下書き永続化・undo履歴へ混入させない。focus ownerとchannel/draft世代に束縛し、commitは一回、明示送信のみ一回。OSからのEnter pass-throughと変換Enterの区別が曖昧なら誤送信防止優先。

## egui upstream
vendor元 c61b45f6570465f6445d6fc4251d1395db440223。2026-11-29 PR metadata:
| PR | 状態 | merge SHA | 提案 |
|---|---|---|---|
| [#8849](https://github.com/emilk/egui/pull/8849) | merged | 9849148fe0c7d73d0611c07b057703a5b13d97a6 | patch0001削除候補 |
| [#8804](https://github.com/emilk/egui/pull/8804) | merged | 90431d979ab1faae2de6d9f736e9d33ca0d31956 | patch0002削除候補 |
| [#8814](https://github.com/emilk/egui/pull/8814) | closed/unmerged | — | patch0021維持候補、後継調査 |
| [#8722](https://github.com/emilk/egui/pull/8722) | open/unmerged | — | patch0017維持候補 |
| [#5180](https://github.com/emilk/egui/pull/5180) | open/unmerged | — | patch0019維持候補 |
mergedと採用pinへの包含は別。R07でmerge-base --is-ancestor、patch-id、旧新の同一テスト、2区間replay。winit未取り込みPR全数・egui後継PR調査は未完。

## 日本語文字列と検索
[Serein UI search](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/search.rs#L243-L337) はwire filter解決後request、履歴完全一致、[候補](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/search.rs#L395-L475) はlowercase。[model query](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/src/search.rs#L10-L19) に256 scalar制限・制御文字拒否。NFC/NFKC対応の網羅証拠なし。サーバー検索とローカル履歴全文検索を区別し、全forkのローカル検索精査は未完。
[UAX15](https://unicode.org/reports/tr15/)、[UAX29](https://unicode.org/reports/tr29/)、[UAX14](https://unicode.org/reports/tr14/)に従い、原文は不変、検索用indexのみopt-in NFC/NFKC/casefold。が/結合濁点、ガ/半角ｶﾞ、全角ＡＢＣ、異体字、絵文字ZWJ/VS16、禁則、CRLF/LFをfixture化。normalized offsetから原文graphemeへ戻す。URL、Markdown、code、mention、ID、送信内容を一律変換しない。文字数UIはgrapheme、wireの制限は既存契約。日本語分かち書きは別候補、substring/n-gramとの比較後。index権限、容量、削除/logout purgeはR09。

## ローカライズ
| client | EN ID | ja ID | ENにありjaにない | coverage |
|---|---:|---:|---:|---:|
| Serein | 2819 | 2568 | 252 | 91.06% |
| NuSerein | 3633 | 3201 | 433 | 88.08% |
| Nivra | 269 | 0 | 269 | 0.00% |
| dsrp | 2396 | 2321 | 76 | 96.83% |
| YapFast | — | — | — | 未算出 |
行頭のASCII message IDと等号を正規表現抽出、集合の積集合 / EN集合。属性、term、変数、構文エラー、直書き、誤訳、利用状況を含まない。実翻訳率ではない。全missing/extra IDはCSV。Nivraはen/es/pt-BR各269、jaなし、辞書設計が異なる。YapFastはファイル名でlocale発見なし、全直書き走査未実施。
- [Serein i18n](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/i18n.rs#L190-L266) jaと英語fallback。L646 fallback test、L657 last catalog保持test。CODE
- [NuSerein](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/ui/src/i18n.rs#L181-L226)、[dsrp](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/i18n.rs#L179-L241) ja/fallback。CODE
- [Nivra](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/i18n.rs#L11-L13) と [render coverage](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/translation_coverage.rs#L39-L154)、描画でcoverage検査する手法を参考にする。
- Serein未訳: native-login、public-upload privacy/review、通知、検索日付、setup、font設定など。NuSereinは追加履歴、voice diagnostics、community等。dsrpはmods/upload等。認証・警告・同意を先行。短い「送信」「保存」「閉じる」を使い危険操作だけ理由。Fluent AST/variable/attribute parity、fallback count、レイアウト・読み上げを別ゲート。実画面未確認。

## 採否案
| ID | 区分 | 提案 | 撤回条件 |
|---|---|---|---|
| J01 | C | composer誤送信ゲート、失敗時だけ局所修正 | 上流同等修正で全OS pass |
| J02 | A/B | 既存ja補完、AST/coverage CI | 上流に同等翻訳 |
| J03 | B | system-first既存CJK維持、欠陥のみ補修 | 上流provider同等 |
| J04 | A/B | local normalized index opt-in | RAM/latency/offset/権限悪化でoff |
| J05 | B/C | CPU/GPU parityとAccessKit gate | GPU baselineへrollback |
| J06 | D | iced/custom field全面移行はdefer | 低侵襲案で対応可能なら不要 |
| J07 | B/C | Nivra system-only比較、未搭載OSを考慮 | 現方式で目標達成なら不要 |
R06ライセンス、R09ログ/権限、R08/R17実測、R07同期、R11/R12統合・独立監査。汎用修正は上流還元候補だが外部writeなし。既存SDKで不足する場合だけ薄いadapter。全候補未採用。

## 残件
Windows Microsoft/Google、Linux IBus/Fcitx5 X11/Wayland、macOS日本語入力は全てNOT_RUN。全platform adapter、winit PR全数、FTL AST/直書き/画面、フォント実物/ライセンス/メモリ、全文検索、renderer parity未確認。採用確定・EVIDENCE_READYではない。成果物は [IME matrix](R19/ime-matrix.csv)、[font](R19/font-strategy.md)、[localization](R19/localization-coverage.csv)、[test plan](R19/test-plan.md)。
