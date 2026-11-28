# R19 — Test plan / native matrix NOT_RUN

## 環境・証拠
固定SHA、合成fixture、実アカウントなし。Windows native（WSL不可）Microsoft IME/Google日本語入力、Linux X11/Wayland IBus/Fcitx5+Mozc、macOS日本語入力。OS/build、IME版、locale、display server、DPI、renderer/features、font inventory、event順を記録。合成event、実IME、性能を別receipt。ログはsynthetic textのみ、秘密・実メッセージ・clipboard内容を保存しない。hosted CIを実IME合格にしない。

## 静的・合成手順
承認済み環境でread-only clone、固定SHA checkout、git rev-parse HEAD、git status --porcelain、cargo metadata --locked --format-version 1、cargo tree --locked -e features、各repoのrelease build。cargo test --workspace --locked -- --listで実際のtest名確認。Serein composer_enter_ignores_idle_linux_ime_updates、native_delete_undo_copy_and_ime_keep_wire_mentions、missing_keys_fall_back_to_english、keeps_only_the_last_requested_catalog_loadedをfilter実行。composer_focus/composer_scroll例はmanifest確認後offlineで起動。全コマンド未実施。
Enabled/Preedit/Commit/Disabled、空preedit、同フレームCommit+Enter両順序、repeat/keyup、DeleteSurrounding、focus移動、channel/draft切替、IME toggle、picker/search、Shift+Enter/keypad Enter/Ctrl+Enter、設定キー。send-command counterとexact wire bytesをassert。韓国語の意図的pass-throughと日本語確定Enterは区別、曖昧なら誤送信防止優先。preeditはdraft/undo/送信に入れない。commit一回。別の明示Enterで送信一回。

## Windows手順（未実施）
設定 > 時刻と言語 > 言語と地域で日本語キーボード、Win+SpaceでMicrosoft IME、ひらがな。offline composerで nihongo → Space → 日本語を選択 → Enter。send counter=0、表示日本語一回。もう一度Enterでsend=1、正しいchannel、余計な改行なし。Google日本語入力も同じ。100/125/150/200% DPI、混在scaleのmonitor移動、composer scroll、最大化、modal、alt-tab、IME toggle、候補選択、mention/emoji、検索へのfocus。候補窓がcaretに追従、可能ならpreeditを覆わない。Ctrl+A/C/V/X/Z/Y、redo、選択、連続20回、rapid key/repeat。Narrator/NVDAで名前・focus・selection・commit。Linux/macOSでは同等操作とOrca/VoiceOver。CPU/GPUそれぞれ実施、pixel差より入力契約・geometryの一致優先。

## fixture
日本語/ひらがな/漢字/ＡＢＣ１２３/ｶﾞ/ガ/が/か＋U+3099/𠮷/葛󠄀/🍣/👩‍💻/🇯🇵/♾️、禁則・改行CRLF/LF・256 scalar/1024 byte境界、Markdown URL/code fence/inline code/mention <@123> / channel <#456>、https://example.invalid/Ａ?q=%E6%97%A5。byte/scalar/graphemeを分離。copy原文、wire原文、選択offset、grapheme削除、invalid UTF-8禁止。NFC/NFKCは検索indexに限定、normalized→原文highlight、exact mode比較、権限・削除・logout purge。
FTL AST parse、attribute/term/variable/select parity、fallback count、hardcoded callsites、警告/同意/認証を優先、日本語母語レビュー。狭窓/長いラベル、locale切替/再起動、composition中locale切替、keyboard navigation、AccessKit。raw key/format error/clippingなし。実画面未実施。
font-strategy.mdに従いR08/R17のschemaへ測定値を記録。候補窓physical/logical coordinate、scroll/clip、glyph/emoji、atlas世代、RAM/GPU、p95。screen reader parityをCPU rendererの採否ゲートに含める。

## gate (proposal)
P0: 誤送信、二重送信、wrong channel、commit欠落/重複、wire破損ゼロ。P1: caret/candidate、欠落glyph、翻訳essential UI、undo/redo、キーボード・読み上げ、crash/hangなし。対応全laneでPASSが必要、NOT_RUNはPASSにしない。失敗はSHA/環境/最小イベント順/expected/actual/log/video。R07で2区間replay、feature on/off、patch削除判定。R13/R17へ引継ぎ。本体実装・live account試験なし。

## 第二次精査 — 実行した独立Unicode fixture
Python unicodedata UCD 15.1.0 / regex 2026.5.9。NFC/NFKC equality:
| pair | raw | NFC | NFKC |
|---|---|---|---|
| が / か＋結合濁点 | false | true | true |
| ガ / ｶﾞ | false | false | true |
| ＡＢＣ / ABC | false | false | true |
| ① / 1 | false | false | true |
| ㍿ / 株式会社 | false | false | true |
| 👩‍💻 / 👩💻 | false | false | false |

| text | UTF-8 bytes | scalar | regex X clusters |
|---|---:|---:|---:|
| か＋U+3099 | 6 | 2 | 1 |
| 𠮷 | 4 | 1 | 1 |
| 葛＋U+E0100 | 7 | 2 | 1 |
| 👩‍💻 | 11 | 3 | 1 |
| 🇯🇵 | 8 | 2 | 1 |
| ♾️ | 6 | 2 | 1 |
| CRLF | 2 | 2 | 1 |
再現: import unicodedata as u, regex; u.normalize("NFC", a)==u.normalize("NFC", b); len(a.encode()), len(a), len(regex.findall(r"\\X", a))（実Python式ではraw文字列内backslash1個）。クライアント実装結果ではない。
追加ネイティブ試験: Windows first preedit直後の描画（winit #4862）、IME toggle時hang (#4798)、X11 input context再作成 (#4727/#4803)、macOS unmark→insert (#4650)、surrogate内cursor (#4596)、preedit無し句読点 (#4576)、Wayland cursor-area反復 (#4084)。winit 0.30.13のempty preedit→commitとmaster #4768の新契約を別 fixture。Windows Process key filter有無をtraceし、IME確定キーと別のsend keyを照合。次フレームEnter replayをchannel/focus/draft generation変更と組み合わせ、未送信内容の消失も検査。実機結果は未実施。

## 第三次精査の実行済み範囲
[run 46169480119](https://github.com/choko510/Serein-docs/actions/runs/46169480119) SUCCESS、6 Fluent AST・共通8087 IDのsignature・TTC decompression/10 face/cmap検査。zip checksum照合済み。クライアント実行ではないため420件native IME matrixは全てNOT_RUNを維持。
追加: macOS Kotoeri source変更中commit (#4808)、再変換/surrounding delete (#4785)、emoji picker/dictation (#4748/#4749)、Wayland seat capabilities増減/Fcitx5再接続 (#4747)、macOS未マーク句読点とsurrogate/選択範囲（#4576/#4596/#4494）。IMEの本文・候補はログに保存しない。synthetic eventとnative compositionの結果を分離。

## 第四次精査の実行済み範囲
[CI 46169876887](https://github.com/choko510/Serein-docs/actions/runs/46169876887) 5/5成功、全5 artifact ZIP hash一致、2945 first-party Rust blob検査、13325 lexical候補。実クライアント起動やnative IME操作ではない。native matrixの420件は変更せず全NOT_RUN、test planに従う。
