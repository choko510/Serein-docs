# R19 — Japanese Localization, IME and Font Architecture Audit

- 状態: STATIC_CENSUS_COMPLETE / SELECTED_SEMANTIC_REVIEW / NATIVE_RUNTIME_NOT_RUN。2026-11-29 JST。
- docs base: c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec。README、AGENTS、charter、upstream strategy、performance、research README、template確認済み。
- 固定対象はR01〜R08と同じ。R10 #10 HEAD dc9baefda3e62f186c89b9ebeb909015e507d342 の主報告、R01〜R09のPR本文を確認。全報告の再読ではない。
- 手段: GitHub connector recursive tree, fetch_file, compare_commits, get_pr_info、公開 API 文書。全5 tree truncated=false、合計 12547 blobs。選択コード精査とファイル名スクリーニング。固定commitのbare fetch・blob hash検査は第四次精査で実行。クライアントbuild/GUI/実IME/計測は NOT_RUN。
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
Sereinには既に日本語FTL、system-first CJK fallback、遅延展開、IME focus/undo patchが存在する。上流を残し、誤送信ゲート、日本語欠落キー、font/caret/accessibility parityを最優先する。fork丸ごと移植、iced全面移行は保留。CODEは実装読解、DOCは資料。独立AST/asset/Unicode試験は第三次精査、クライアント実行・GUI・メモリ実測はなし。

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

Nivra composerの主要IME経路は第二次精査で追加確認。IME matrixの各OS/IME/renderer項目は全て未実行。変換中の文字列を外部送信・下書き永続化・undo履歴へ混入させない。focus ownerとchannel/draft世代に束縛し、commitは一回、明示送信のみ一回。OSからのEnter pass-throughと変換Enterの区別が曖昧なら誤送信防止優先。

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
| Nivra | 1818 | 0 | 1818 | 0.00% |
| dsrp | 2396 | 2321 | 76 | 96.83% |
| YapFast | — | — | — | 未算出 |
行頭のASCII message IDと等号を正規表現抽出、集合の積集合 / EN集合。属性、term、変数、構文エラー、直書き、誤訳、利用状況を含まない。実翻訳率ではない。全missing/extra IDはCSV。Nivraは独自のEnglish-text辞書形式（下記第三次精査で訂正）でen/es/pt-BR各1818 unique key、jaなし。YapFastはlocale候補ファイルなし、第一者Rust全字句走査は第四次精査。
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
Windows Microsoft/Google、Linux IBus/Fcitx5 X11/Wayland、macOS日本語入力は全てNOT_RUN。全platform adapterの動作、検索台帳の全PR意味精査、FTL実format/全直書きの意味判定/画面、フォント上流配布物provenance/メモリ、全文検索、renderer parity未確認（AST・asset検査は第三次精査で完了）。採用確定・EVIDENCE_READYではない。成果物は [IME matrix](R19/ime-matrix.csv)、[font](R19/font-strategy.md)、[localization](R19/localization-coverage.csv)、[test plan](R19/test-plan.md)。

## 第二次精査（2026-11-29 JST）
追加実施: 3組のja/en全FTLの字句シグネチャ比較、5クライアントのIME/検索主要経路、winit 0.30.13実コードと12 PRのmetadata、CJK asset blob照合、ローカルPython Unicode fixture。正式Fluent ASTは別独立検証。固定SHAは初回と同一。前回報告の残件を更新するが全実機検証の完了とはしない。

### IME — 追加反証と責任境界
- [Serein test L8109–8170](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/lib.rs#L8109-L8170): composer_enter_passed_on_after_composition_sends_next_frame は空preedit/空commit/非空commitとEnterを同フレームに入力し、同フレームの送信なし、次フレームのSendを期待する。Nix synthetic。現行仕様として明示されており誤送信の再現証拠ではない。日本語IMEでOSが確認キーを渡すか、別の意図的Enterを渡すかが重要。変換確定EnterがOSで消費されていればリスクは顕在化しない。
- [egui-winit Windows Process key](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/egui-winit/src/lib.rs#L689-L720): allow_ime時にNamedKey::Processを除外する。Windows IMEのすべての確定キーを判定できる証明ではない。
- [egui-winit L797–862](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/egui-winit/src/lib.rs#L797-L862): Enabled/Disabledは無視、Preedit byte rangeは安全なsliceからscalarへ変換、Windowsの0..0 cursor回避、Commit転送。Disabled単独で旧compositionが残らないかはfocus/cancel test対象。
- [egui-winit L1308–1362](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/egui-winit/src/lib.rs#L1308-L1362): allow toggle、composition interruptでoff/on、pixels_per_pointでphysical rect、rect変化またはinputありでcursor area更新。Wayland IBus再送loop、mixed DPI、同一focusへの再requestを測定。
- [NuSerein L1111–1121](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/ui/src/composer.rs#L1111-L1121)、[Nivra L3449–3459](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/lib.rs#L3449-L3459)、[dsrp L2994–3004](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/lib.rs#L2994-L3004): いずれも非空IME eventまたは既存activeをframe gateにする。現行Sereinのcomposer_imeによるfocus ownerとime_enter replayはこのブロックにない。旧挙動の盲目的移植は不可。Nivra L7011以降、dsrp L5918以降にidle preedit回帰test、両者にpicker focusおよび「語」のedit IME合成test（Nivra L7634–7687、dsrp L6733–6786）。未実行。
- YapFast fieldはpreedit削除・commit/undoの分離を維持。候補窓、アクセシビリティ、実機は未証明。CPU/GPU切替だけで入力契約が一致するとはいえない。

### winit exact tag / upstream比較
全5 lockのwinit 0.30.13に対応する公式 annotated tag object 45a6f047c7eb0d68f37138cbdd38eec9cd4c1575、commit [e9809ef54b18499bb4f2cac945719ecc2a61061b](https://github.com/rust-windowing/winit/tree/e9809ef54b18499bb4f2cac945719ecc2a61061b)。registry tarballのchecksum/実解決graphは別検証。
| platform | tag固定コード | 所見 |
|---|---|---|
| API | [event.rs L746–800](https://github.com/rust-windowing/winit/blob/e9809ef54b18499bb4f2cac945719ecc2a61061b/src/event.rs#L746-L800) | empty Preedit→Commitを契約例として明記 |
| Windows | [event_loop.rs L1513–1614](https://github.com/rust-windowing/winit/blob/e9809ef54b18499bb4f2cac945719ecc2a61061b/src/platform_impl/windows/event_loop.rs#L1513-L1614) / [ime.rs L76–141](https://github.com/rust-windowing/winit/blob/e9809ef54b18499bb4f2cac945719ecc2a61061b/src/platform_impl/windows/ime.rs#L76-L141) | WM_IME開始/終了、Hangul例外、空preedit、commit、GCS_CURSORPOS、cursor area |
| macOS | [view.rs L269–413](https://github.com/rust-windowing/winit/blob/e9809ef54b18499bb4f2cac945719ecc2a61061b/src/platform_impl/macos/view.rs#L269-L413) | setMarkedText/unmarkText/insertText、Preedit/Commit |
| Wayland | [text_input L101–147](https://github.com/rust-windowing/winit/blob/e9809ef54b18499bb4f2cac945719ecc2a61061b/src/platform_impl/linux/wayland/seat/text_input/mod.rs#L101-L147) | Disabled、空preedit、commit、preedit |
| X11 | [ime L193–197](https://github.com/rust-windowing/winit/blob/e9809ef54b18499bb4f2cac945719ecc2a61061b/src/platform_impl/linux/x11/ime/mod.rs#L193-L197) | spotとIME enable |

検索: IME 50、preedit 50、composition 42、candidate window 17、Fcitx 5、IBus 12 returned records（重複含む、先頭50 cap、全数censusでない）。12件のPR本文/metadata確認。下記は作者の報告とtag比較であり、Sereinでの再現ではない。
| PR | branch/state | 根拠と優先度 |
|---|---|---|
| [4862](https://github.com/rust-windowing/winit/pull/4862) | master open | Windows 11 Microsoft日本語IME初回Preedit後のRedrawRequested欠落。P1、first glyph/idle repaint test |
| [4798](https://github.com/rust-windowing/winit/pull/4798) | master open | IMM呼出中のlock/reentrancy懸念。P1、hang watchdog、0.30実装と差分照合 |
| [4746](https://github.com/rust-windowing/winit/pull/4746) | master open | Microsoft韓国語IME cursor、egui側0..0 workaroundあり。P1 |
| [4803](https://github.com/rust-windowing/winit/pull/4803) | v0.30.x open | X11 caret spot backport、IME候補窓。P1 |
| [4727](https://github.com/rust-windowing/winit/pull/4727) | master open | X11 context replacementでIBus focus/候補位置。P1 |
| [4650](https://github.com/rust-windowing/winit/pull/4650) | v0.30.x open | macOS unmarkText後のcommit欠落。P0候補 |
| [4759](https://github.com/rust-windowing/winit/pull/4759) | v0.30.x open | Apple韓国語初回keypress。JPだけでなくKR回帰防止 |
| [4576](https://github.com/rust-windowing/winit/pull/4576) | master open | macOS marked textなしCJK句読点commit欠落。P0候補 |
| [4768](https://github.com/rust-windowing/winit/pull/4768) | master merged 943fcf0a | empty Preedit before Commit廃止、API意味変更。0.30.13とdiverged (+140/-467) |
| [4596](https://github.com/rust-windowing/winit/pull/4596) | master merged 4ef144b5 | UTF-16 surrogate-safe cursor range。0.30.13とdiverged (+140/-403) |
| [4084](https://github.com/rust-windowing/winit/pull/4084) | master merged 77f1c73f | Wayland IBus再送loop回避。0.30.13とdiverged (+140/-181) |
| [4745](https://github.com/rust-windowing/winit/pull/4745) | master merged a2e81881 | disableでmarked text破棄。0.30.13とdiverged (+140/-469) |
比較APIはmerge SHAをbase、0.30.13 tag commitをhead、全4件common ancestor 1682703b5cb09095fcfb23fbf5f92827e99dda2a。merge SHAそのものはtagの祖先でない。backport同等性は未証明。master全面更新より0.30.xの公式修正を優先し、未マージPRの丸ごと採用・AI実装の無検証採用は禁止候補。実機failが確認されてから最小パッチ、上流レビュー、削除条件を設定。

### 検索と翻訳追加結果
| client | code | 観測 |
|---|---|---|
| Serein | [search L304–475](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/search.rs#L304-L475) | wire + lowercase |
| NuSerein | [search L321–569](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/ui/src/search.rs#L321-L569) | wire + lowercase |
| Nivra | [search L189–275](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/search.rs#L189-L275) | trim query、username lowercase substring |
| dsrp | [search L286–381](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/search.rs#L286-L381) | wire + lowercase |
| YapFast | [search L529–536](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/search.rs#L529-L536) / [place search L353–407](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/application/place_search.rs#L353-L407) | query history保存、place名lowercase/substring/word scoring |
選択ファイルの正規化キーワード走査でNFC/NFKCの呼出は見つからず。ローカル全文index実装の不存在までは証明しない。
字句比較は各行のmessage/term IDと継続行を収集、変数名 $name と属性名 .name の集合を比較。共通ID Serein 2567、NuSerein 3200、dsrp 2320（計8087）すべてで差異0。完全一致body Serein12/Nu140/dsrp11、Han/Hiragana/Katakanaなし15/142/13。固有名詞・短縮名や未訳候補を区別する必要あり。select variant風の行検出差8/9/6は日本語のplural簡略化および角括弧の通常文を含むためエラー数ではない。公式AST検証・format・全callsiteは別。
ローカルPython UCD 15.1.0、regex 2026.5.9でUnicode fixtureを実行。が/か＋結合濁点はNFC/NFKC同一、ガ/ｶﾞ、ＡＢＣ/ABC、①/1、㍿/株式会社はNFKCのみ同一、👩‍💻/👩💻はどちらも非同一。7 grapheme fixtureは各1 cluster（test-plan参照）。これはクライアントでのTESTではなく言語処理の独立参照。
環境: git ls-remote失敗（Could not resolve host: github.com）、rustc/cargo未導入、fluent.syntax未導入かつpip解決失敗。R13 #11 HEAD 2d9ea0ade742ed161e107d70637acecfe65984fe のsource/lock/fmt 5/5 PASSはR13報告値、native build準備中。R17 #13 HEAD 5f2e2dd4ef81b93797526dd74bce95f3a5ce4944 の合成cache実測はclient font/IME実測ではない。R19独立実IMEは依然NOT_RUN。

## 第三次精査 — 独立検証結果・訂正
- [CI run 46169480119](https://github.com/choko510/Serein-docs/actions/runs/46169480119) / job 141054401631 SUCCESS、実行HEAD 1bc2393f30e760959827144dc913936ef9bb860e。artifact [15273406572](https://github.com/choko510/Serein-docs/actions/runs/46169480119/artifacts/15273406572) をダウンロードしZIP SHA-256 `624ab2614009cb55325156dbe324a54bad6bb07ddaa1dea65463aef32fab8250` 一致、result.jsonのrun/HEAD/package確認。fluent.syntax 0.19.0、fonttools 4.55.3、zstandard 0.23.0。入力6カタログ/圧縮assetは固定SHAのgit blob hash照合。公式Fluent ASTによりエラー・重複なし、共通8087 IDすべてで変数・属性・message/term reference signature差0。構文解析は翻訳品質・実formatの保証ではない。
- NivraはFTL拡張子でも[独自parser L55–80](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/i18n.rs#L55-L80) がEnglish text全体をkeyとしescape復元・先勝ち。初回ASCII ID正規表現269は過少だったため撤回、CSV全Nivra行を置換。各言語1820有効entry、1818 unique、duplicate 2、 malformed 0。es/pt-BRのen比missing/extra 0。ja未実装、1818/1818未訳。重複キーは "Clear selection" at en L932 / "Saved profiles ready" at en L1790。英語UIは入力文そのまま返す設計、既存translation coverage方式は移植候補。CSVのNivra keyはファイル内escape表記（実比較は復元後）。
- [winit PR discovery CSV](R19/winit-pr-inventory.csv): REST search 10 queries/12 pages、IME 157、preedit 58、composition 42、candidate window 17、Fcitx 5、IBus 12、Japanese 26、CJK 11、caret 14、input method 121 = 463 records、検索語間重複排除247 PR、全query total_count一致/incomplete_results=false。DESKTOP_PRIORITY 12、DESKTOP_CANDIDATE 62、SHARED_OR_UNCLASSIFIED 32、MOBILE_WEB_OR_MIXED 34、TITLE_SCREEN_OTHER 107。検索語定義のcensusであり全winit履歴の意味監査ではない。優先12 + open desktop/shared 11 + 関連4 = 27 winit PR本文/metadataを個別確認。うち追加14件は検索台帳にも反映。egui #8083は別。
| PR | 追加所見 |
|---|---|
| [winit #4808](https://github.com/rust-windowing/winit/pull/4808) | 日本語Kotoeriの変換中input source変更でcommit欠落という作者報告。P0 native再現候補 |
| [#4785](https://github.com/rust-windowing/winit/pull/4785) | macOS surrounding text、日本語再変換 CTRL-Shift-R。前後削除・byte境界・選択範囲を試験 |
| [#4845](https://github.com/rust-windowing/winit/pull/4845) | master IME disable時inputContext nil、不要IPC/遅延候補。0.30への直移植は未承認 |
| [#4784](https://github.com/rust-windowing/winit/pull/4784), [#4748](https://github.com/rust-windowing/winit/pull/4748), [#4749](https://github.com/rust-windowing/winit/pull/4749) | Character Viewer / dictation、0.30 backport open。emoji入力・重複commit回帰 |
| [#4744](https://github.com/rust-windowing/winit/pull/4744), [#4693](https://github.com/rust-windowing/winit/pull/4693), [#4478](https://github.com/rust-windowing/winit/pull/4478) | Apple韓国語初回/commit後trigger、代替案を重複採用しない |
| [#4519](https://github.com/rust-windowing/winit/pull/4519), [#4426](https://github.com/rust-windowing/winit/pull/4426) | master rewrite/API整理は保留。#4791例のcursor移動は試験に参考 |
| [#4651](https://github.com/rust-windowing/winit/pull/4651), [#4494](https://github.com/rust-windowing/winit/pull/4494) | master merged macOS commit/範囲clamp、0.30への同等性未確認 |
| [#4747](https://github.com/rust-windowing/winit/pull/4747) | master merged Wayland seat capability一時変化でCJK入力停止、Fcitx5再接続回帰候補 |
| [egui #8083](https://github.com/emilk/egui/pull/8083) | upstream merged IME composition visuals。既存vendor挙動と置換可否はreplay gate |
- フォント独立展開成功（詳細はfont-strategy.md）。解凍SHA-256 b76b0433203017ca80401b2ee0dd69350349871c4b19d504c34dbdd80541690a、10 face、各best cmap 44810、11/12 fixture codepoint有、🍣なし（emoji fallback必要）。CFF静的TTC（fvarなし）、JP/KR/SC/TC face index確認。RAM数値は未計測。

## 第四次精査 — 全固定ソース字句census・最終判定
[独立CI run 46169876887](https://github.com/choko510/Serein-docs/actions/runs/46169876887) / HEAD `b8462ee217348a79e1864c83de125701ab15ccf6`、5/5 jobs SUCCESS。全5 ZIP取得、GitHub artifact SHA-256と一致、summaryのrun/HEAD確認、CSV件数・対象/除外件数・hit総計を独立再計算。公開リポジトリは固定commitをbare fetch、外部ソースのbuild/実行なし。各Rust blobはGit SHA-1照合、UTF-8 decode error 0。原台帳はActions artifact、恒久要約は [source-census-evidence.json](R19/source-census-evidence.json)、再現コードは [verify_source_census.py](R19/verify_source_census.py)。
| client | tree blob | Rust全 | 対象/検査 | 除外 | lexical hits | UI直書き候補 | literal ID | EN欠落候補 | ja欠落候補 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Serein | 1908 | 926 | 606 | 320 | 3691 | 290 | 1146 | 0 | 76 |
| NuSerein | 1837 | 855 | 740 | 115 | 4842 | 511 | 1475 | 0 | 177 |
| Nivra | 1424 | 702 | 509 | 193 | 1040 | 98 | N/A | N/A | N/A |
| dsrp | 1224 | 603 | 519 | 84 | 3069 | 259 | 1001 | 1 | 19 |
| YapFast | 6154 | 741 | 571 | 170 | 683 | 254 | N/A | N/A | N/A |
| 合計 | 12547 | 3827 | 2945 | 882 | 13325 | 1412 | — | — | — |
対象は全第一者Rust（vendor/third_party/third-party/target/node_modules、symlinkを除外）。除外一覧もartifactに含む。字句候補はコメント/テスト/サンプル/非UI文字列/同名関数を含む、Rust AST/call graphではない。特にdsrp唯一のEN欠落 `key` は [i18n.rs L390](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/i18n.rs#L390) のdoc comment内のtranslate例と確認。実lookup候補としてはEN欠落0、ja欠落18。Serein 76、NuSerein 177 はliteral callsiteで見つかるja欠落ID（全catalog欠落252/433/76を置き換える数字ではない）。Nivra独自辞書とYapFastはliteral-ID方式の指標対象外。
- normalization字句hit Serein 193/NuSerein 254/Nivra 157/dsrp 157/YapFast 160。全hitはlowercase系。探索語に一致するNFC/NFKC等の呼出なし。別名・依存内部・vendor・他言語コードの意味的不存在は保証しない。
- YapFastのlocale path候補0。検索関連hit13はservice search_queryまたはUI query historyとtest。ローカルmessage全文indexの存在証明ではない。ほか4クライアントではこの検索語によるindex候補hitなし。主要検索経路は第二次精査参照。
- 直書き候補にはデモ・テストも含まれる。Sereinはsynthetic demos、NuSereinにはaccount_settings.rsの「Loading account details…」等、Nivraにはarchives.rsの「Reload」等が候補として挙がった。採用対象は実画面/状態/利用箇所で個別判定し、自動一括翻訳禁止。
- [artifact] IDs: Serein 15273640487 / NuSerein 15273476805 / Nivra 15272737651 / dsrp 15272837351 / YapFast 15272873871。ZIP hashはJSONに保存。配布期限後も固定pinで再実行可能。
### R19最終採否（研究上の提案、実装未承認）
1. Serein既存ja/IME/font architectureを維持。初期段階でFluent catalogの欠落252件の補完、構文・署名gate、警告/認証/送信/検索の表示確認。Nivraの独自辞書への置換不要。翻訳は短く、警告/同意のみ必要な説明。
2. P0 native IME gateをPhase 1の着手前/merge条件にする。Windows Microsoft/Google、Linux IBus/Fcitx5 X11/Wayland、macOSを固定fixtureで実施。変換確定と送信を別イベントとして証明し、失敗時のみ薄いcomposer修正。BunsDevの古い処理をそのまま移植しない。
3. OS font優先/遅延CJK/atlas既存設計を維持。実assetは10静的face・11/12 sampled codepoint収録、emoji別。system-only、subset、variable fontはR08/R17計測・欠落glyph gate・OFL provenanceが揃ってから比較、CPU/GPU/AccessKit共通契約維持。iced移行は保留。
4. NFC/NFKC/幅/濁点/graphemeは原文・wire不変のlocal index/表示境界へ限定。検索API意味変更や第三者token/log取得なし。権限・削除・容量はR09、同期/replayはR07。
5. winit公式修正のbackport/egui patch削除はancestry・同等patch・全対象OSの回帰で判定。全forkの独自変更はR15、統合設計R11/独立監査R12へ。
### 残余ゲートと禁止事項
完了: 固定tree全取得、全第一者Rust字句census、選択IME/検索/fontコード意味比較、公式Fluent AST 6カタログ、Nivra辞書census、CJK TTC実展開/cmap、winit検索語census/優先PR、420試験ケースの再現手順。
NOT_RUN: 420件の実クライアントIME/GUI/CPU-GPU/アクセシビリティ、クライアントbuild/synthetic test、フォント実RAM/描画遅延/OS fallback、全callsite意味・実format/レイアウト、全PR patch意味、全文検索runtime、OFL原配布物由来厳密照合。Windows実IMEは環境なしのため未実施と明記。独立CI成功は上記限定の静的/asset検証であり、クライアント品質合格・EVIDENCE_READY・採用確定・MERGE_READYを意味しない。実機環境が必要なものは偽のPASSにしない。指定研究ブランチ/Draftのみ、main変更・本体実装・外部repo書込・mergeなし。
