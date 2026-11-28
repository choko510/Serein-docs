# R15 — Semantic Diff and Cross-fork Deduplication

状態: **PARTIAL / LEDGER_NORMALIZED / SELECTED_SEMANTIC_REVIEW / FULL_GIT_ACQUIRED**。2026-11-29 JST。採否未決定、独立テスト not run。docs base `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`。AGENTS/charter/upstream-strategy/research README/template確認済み。全数意味比較完了ではない。

## 固定入力
- R01: [固定調査HEAD](https://github.com/choko510/Serein-docs/tree/0cee2b3a950d6ac353b8157caf160b2a2e6c3d1e) `0cee2b3a950d6ac353b8157caf160b2a2e6c3d1e`
- R02: [固定調査HEAD](https://github.com/choko510/Serein-docs/tree/2801dc8153706c615a04025783e824aa747e0801) `2801dc8153706c615a04025783e824aa747e0801`
- R03: [固定調査HEAD](https://github.com/choko510/Serein-docs/tree/f1f247615ec224c5a16594dcc055eb208b474145) `f1f247615ec224c5a16594dcc055eb208b474145`
- R04: [固定調査HEAD](https://github.com/choko510/Serein-docs/tree/3c6f8a3166b94af908df9ca56d4dec3871c7cf81) `3c6f8a3166b94af908df9ca56d4dec3871c7cf81`
- R10: [固定調査HEAD](https://github.com/choko510/Serein-docs/tree/dc9baefda3e62f186c89b9ebeb909015e507d342) `dc9baefda3e62f186c89b9ebeb909015e507d342`

- Serein: [固定ソース](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286) `6d1fa13f776545492a0250ca3973c54890d8a286`
- NuSerein: [固定ソース](https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) `d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3`
- Nivra: [固定ソース](https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37) `53f89bf4f7e2a64f3d57093ab505716ac163ae37`
- dsrp: [固定ソース](https://github.com/projecthorizon993/dsrp/tree/f5a8dfec0dfbfd345ad94dac980251783d90ac61) `f5a8dfec0dfbfd345ad94dac980251783d90ac61`
共通祖先はR02 d9d87471f0ea2190da3f90db815e115045461703、R03 56ad4471ab81fd2003f19e1feb5880b18da89a0c、R04 0d9c677229d525b22d56af4cdbd765da5708d8e0 の既存報告値。独立Git merge-baseで3件とも再確認済み。R10の追加forkは選択証拠のみ、全fork censusはR14。Nu PR #53 openの17 commitは固定main台帳外でありこの1196に混ぜない。

## 初回台帳の整合と限界（後続分類で更新）

| fork | 元commit行 | SHA重複 | patch欠落出現数（既存台帳） | 部分patch出現 | 上流SHA完全一致 | 選択判定行 | 未分類候補 |
|---|---:|---:|---:|---:|---:|---:|---:|
| NuSerein | 636 | 0 | 924 | 5 | 0 | 1 | 116 |
| Nivra | 477 | 0 | 40 | 未計数 | 0 | 7 | 43 |
| dsrp | 83 | 0 | 16 | 未計数 | 0 | 2 | 26 |

既存台帳1196/1196、各fork内SHA重複なし、Nivra screen index 477件、R01上流1215件を照合。patch欠落はファイル出現数（unique file/commit数ではない）。R03の既存報告にあるblob補完は別証拠で、元indexを上書きしない。上流SHA一致0なら別実装がないという意味ではない。初回28契約バケットへの多対多候補分類（OTHER含む）はsubject優先・必要時既存path/symbol cueを使用したスクリーニングであり、**独立機能数ではない**。混合コミットは未分割。行の候補IDを複数付与したためグループ別件数を加算しない。semantic未判定の行はindeterminate、mergeは別扱い。分類語のセキュリティ候補は脆弱性確定ではない。

## 意味比較の主要結果
- Soundboard：Nu/Nivraに共通の閲覧・送信契約。Nuはdefault/guild catalog、受信音、call-bound送信、権限再検査、管理・音声処理も含む。Nivraは狭いguild list/playから後続で権限・stage・16 guild/1MiB予算へ修正。Nuの初期decoderはguild items envelope、Nivra初期はbare arrayであり同等と断定不可。Nuを豊富な再生契約の第一比較候補、Nivraを狭い代替とし、管理機能は別グループ。上流core同名pathのAPI 404だけでは機能不存在を証明しない。
- Cache：上流 #1167 のwipes_historyはResync/Resumedをクリアから除き、実際のアクセス剥奪・現在requestのForbiddenを保持。Nu cacheを丸ごと入れず、残差のみ調査。
- Screen share：上流 #1093 はgateway断を権限喪失から分離、送れなかったstopを再送する。NuのGPU captureとは別契約。
- Nivra video join：初期意図保持→失敗/取消clear→Box::leak除去という修正列。中間版を採らない。
- dsrpの2 commitは同一テストinitializer変更（API patch本文一致）。stable patch-idも独立一致。graphによるsupersession確定は別。R04の31 Mod主張を既存証拠としてmatrixへ移し、upstream相当・部分・未確認・除外を区別。
- R03由来のjitter/画像budget/GPU、R10由来の追加候補の一部は既存ソースレビューを明示し再利用。新規独立比較と混同しない。

### Soundboard固定HEAD追加確認
初期wire差は現行HEADで部分解消: Nivraは[WireList items envelope・拒否テスト](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-protocol/src/soundboard.rs#L50-L82)に変更済み、Nuも[guild_sounds items envelope](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-protocol/src/soundboard.rs#L108-L116)。ただし音量の異常値はNivraが[拒否](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-protocol/src/soundboard.rs#L92-L107)、Nuが[clamp/既定値](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-protocol/src/soundboard.rs#L70-L85)と異なり、テスト期待値もNu L227–236とNivra L82–107で異なる。両実装を同等としない。上流R01固定tree file-inventory.csvにsoundboard名のpathは0（同名path 404を補強するが、別名の機能は未精査）。

欠落集計の差: R03 commit-screen-index-a/b のmissing_text_patch合計40に対しR03 PR本文は41と報告。集計粒度/補完の差は未解明、少ない値を全範囲確定値として扱わない。

## 成果物・証拠
- [change-groups.csv](R15/change-groups.csv): 契約候補、候補行数、推奨比較先、hook/依存、必要試験。上流への移植行数は未計測。
- [commit-to-feature.csv](R15/commit-to-feature.csv): 全1196行を元SHA/親/既存台帳へリンク。元台帳のハッシュはGit patch-idではない。
- [equivalence-matrix.csv](R15/equivalence-matrix.csv): 76比較記録（うち31はR04継承）。同一機能数ではない。
- [supersession.csv](R15/supersession.csv): 7追跡関係（候補含む）。
- [port-candidates.md](R15/port-candidates.md): 比較優先順・低侵襲性・テスト。
- [git-evidence.py](R15/git-evidence.py): 完全履歴での再現取得用。GitHub Actionsで2回success。

## 独立完全履歴取得（第2次、成功）
[run 46168784610](https://github.com/choko510/Serein-docs/actions/runs/46168784610) の artifact 15273140530（sha256:0498e55f1b12f65b014b2bd2ecb0b716b49973706fe2e8ba78a50fa4141e09ef）を実際にダウンロードし、CSVを解析。Git 2.56.1、errors.csv はheaderのみ。後続 [run 46168861158](https://github.com/choko510/Serein-docs/actions/runs/46168861158) もsuccess（ZIP内部未比較）。取得した完全履歴は Serein 1215、Nu 636、Nivra 477、dsrp 83 = 2411。fork 3件のSHA集合差0、merge-baseはすべて既存報告と一致。親子blob 45599記録、宣言cue 41626（ASTではない）、2-parent remerge-diff 155件exit 0。ルートcommitは親がなく初回スクリプトではdiff未取得、空patchはroot/emptyを区別する必要がある。

stable patch-id 重複 27群60行、すべて同一変更path/status集合、18群は全親子blob遷移一致、9群はcontext差あり。6群が上流対fork（5 Nivra, 1 dsrp）、NuSereinと他repoの完全patch-id一致なし。これは歴史時点の証拠で、現行HEAD・動作等価性は別。27群の全SHAは[git-patch-matches.csv](R15/git-patch-matches.csv)、6群の証拠はequivalence-matrix。追加のHEAD/逆遷移/AST調査は別runで検証する。

| 歴史的重複 | fork | 親子blob | 変更path | 採用案 |
|---|---|---|---:|---|
| rustls update 0.23.46; same dependency edits in different lockfile context | [dsrp 55249b46](https://github.com/projecthorizon993/dsrp/commit/55249b46f39c06229c1ac494e9ea3d7e5933969d) / [upstream 104b1aa5](https://github.com/ViceVerse-cz/Serein/commit/104b1aa5a7f3b3d0771e379ae86f1ae69807de55) | context差 | 1 | 上流現行を優先、残差のみ検討 |
| owner-only server delete UI/core/REST, confirmation; different surrounding blobs | [Nivra 5f34c00c](https://github.com/vitorhubdev/Nivra/commit/5f34c00cfe3b522e75080c5838f0c66ba27e17fe) / [upstream 4965a30c](https://github.com/ViceVerse-cz/Serein/commit/4965a30caed51c1f092d79ca4d20ca617bcab6d5) | context差 | 5 | 上流現行を優先、残差のみ検討 |
| SDK app queries and settings; identical parent-child blobs | [Nivra a7531d8b](https://github.com/vitorhubdev/Nivra/commit/a7531d8b90c76df1d4ccc2820351e53fc892cdc2) / [upstream 837d5af3](https://github.com/ViceVerse-cz/Serein/commit/837d5af3585090d34da96debabb2c5d97eb6d184) | 完全一致 | 21 | 上流現行を優先、残差のみ検討 |
| transient UDP send/receive error recovery; same blobs | [Nivra b6de1c82](https://github.com/vitorhubdev/Nivra/commit/b6de1c82d361fcbed36eff9894bfa39074bf4fe3) / [upstream ae9ea628](https://github.com/ViceVerse-cz/Serein/commit/ae9ea6287b128c94a974d0e8c0771d3f0983affd) | 完全一致 | 1 | 上流現行を優先、残差のみ検討 |
| Hyprland hidden window restored from tray thread; context differs | [Nivra bb506bc0](https://github.com/vitorhubdev/Nivra/commit/bb506bc0d97efd5dae22b456c11141f1dd6d46bf) / [upstream cf7baad3](https://github.com/ViceVerse-cz/Serein/commit/cf7baad3b23c1ac24c2c249cbae79b08c58160b1) | context差 | 5 | 上流現行を優先、残差のみ検討 |
| adaptive bitrate and video RTX; identical parent-child blobs; mixed media changes | [Nivra 8ee0f581](https://github.com/vitorhubdev/Nivra/commit/8ee0f581253c320712b733df05e653289c2a56dd) / [upstream f164494e](https://github.com/ViceVerse-cz/Serein/commit/f164494eed945e55d52f7e78c7beecc52ffdb8d2) | 完全一致 | 22 | 上流現行を優先、残差のみ検討 |

元RESTのmissing 924+40+16は歴史的API欠落指標。完全Gitの親子blobオブジェクト到達性はfsck成功で補強されたが、欠落patch本文をすべて個別に復元・精読したとはしない。Gitのbinary diff生成はテキスト化できないassetの意味検証とは別。

## 独立試験と不足
ローカル Git 2.47.3 で `git ls-remote https://github.com/ViceVerse-cz/Serein.git HEAD` が Could not resolve host: github.com。独立Git実行はActionsで成功（上記）。GitHub APIで選択commit patch・固定HEADソースを読んだが全hunk意味比較、全missing復元、全revert、全依存閉包、Rust AST/動作、上流への適用行数、R10枝の完全履歴は未確認。1196は独立Git集合照合済み。全件の semantic closure を主張しない。

## 引継ぎ
R11は同じ契約を一機能として比較、R12は未判定行や反証を監査。R06/R09のlicense/権限、R07 replay、R08性能、R13独立実行、R14 censusが必要。採否確定は承認済みADRのみ。認証・有料機能・権限回避は対象外。実装/外部repo書き込み/mergeなし。

## 第3次：全件path scope
独立Git parent-child-blobsを全1196件に結合。fork別ソート済みSHA列とpacked path scope vectorをFNV1aで照合し、位置ずれを防止。scopeはファイル名分類であり、動作上の分類ではない。

|fork|merge|empty|docs/assets only|test/fixture paths only|build/dependency/tools only|Rust only|other only|mixed path categories|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|NuSerein|114|0|75|23|25|187|4|208|
|Nivra|21|1|21|9|33|218|5|169|
|dsrp|1|3|0|1|17|22|0|39|

前回OTHER 184件から、path scope・既存NS cue・subjectの組み合わせで171件を候補groupへ再配置、OTHER残13。意味判定完了ではない。候補group 33（非機能bucket含む）。分類不能とmergeを無理に独立機能扱いしない。

現行上流で owner delete（server_actions.rs L392–426,911–916）、SDK queries（extension_app.rs L944–945）、UDP recovery（transport.rs L147–153,767,1787,2531）、Hyprland restore（tray_window.rs L76–88）、adaptive rate/RTX（video.rs L29,65–89,122,286）を固定HEADの実ファイルで確認。Cargo.lock blob 4806023f33a6beeec0e9b7ef2992aad6d584a ではrustlsパッケージ定義が見つからず rustls-pki-types のみ。歴史上の更新を現在の依存修正として再適用しない。R06でtarget/feature graphを確認する。

AST/逆遷移/現行HEAD比較の補足CI: [46169415011](https://github.com/choko510/Serein-docs/actions/runs/46169415011)（success、以下第4次を参照）。

全27重複群60行のSHAとpath数、親子blob遷移完全一致フラグをgit-patch-matches.csvに固定。歴史的重複を表すだけで、後続修正や現行機能の等価性は未確定。

### OTHERの残存一覧（13件）
- NuSerein [325314fa](https://github.com/MCShotty/NuSerein/commit/325314faf85c51bf9b8276f265b762bfc622fb71): Merge latest ViceVerse-cz/Serein main into fork (merge)
- NuSerein [463537ba](https://github.com/MCShotty/NuSerein/commit/463537ba9fa137cc3e82f5ca6f559ab869c61321): Merge branch 'feat/application-command-parity' into integration/desktop-parity-20261017 (merge)
- NuSerein [9cce6cf9](https://github.com/MCShotty/NuSerein/commit/9cce6cf910320ae44f70874c9159587cb6190866): Merge branch 'feat/desktop-media-parity' into integration/desktop-parity-20261017 (merge)
- NuSerein [4329ed3d](https://github.com/MCShotty/NuSerein/commit/4329ed3d2a7a1dca80b324666bc3e4616b168f4b): Merge branch 'feat/desktop-media-parity' into integration/desktop-parity-20261017 (merge)
- NuSerein [bb299969](https://github.com/MCShotty/NuSerein/commit/bb299969719c8a1394c008be32961e8ba7068004): chore(integration): refresh delivered parity inventory (merge)
- NuSerein [4a63bd46](https://github.com/MCShotty/NuSerein/commit/4a63bd46de4a59c52540e16aaead5ab6ab734cdf): perf(core): skip edit-only lookups when no edit is pending (rust_paths_only)
- Nivra [612eee64](https://github.com/vitorhubdev/Nivra/commit/612eee647c259c2f4f91c5729ce1b0d0176c923f): merge fix/audit-model-bounds into main (R20) (merge)
- Nivra [87e272ea](https://github.com/vitorhubdev/Nivra/commit/87e272eaf7befc646f8872965568c6eff592ce4a): merge fix/audit-platform-tooling into main (R20) (merge)
- Nivra [eefb1c4d](https://github.com/vitorhubdev/Nivra/commit/eefb1c4d6da1e6e0bed91397cc135a57730ad4eb): merge fix/audit-state-wipes into main (R20) (merge)
- Nivra [ebe92fcf](https://github.com/vitorhubdev/Nivra/commit/ebe92fcf3de5ca497e8773e261d85c2d8104b168): merge fix/audit-transport-session into main (R20) (merge)
- Nivra [56c34398](https://github.com/vitorhubdev/Nivra/commit/56c34398ee73a1da95d3f39c0f6e923db4bcc95f): merge perf/audit-hot-paths into main (R20) (merge)
- Nivra [8df5f354](https://github.com/vitorhubdev/Nivra/commit/8df5f35462829dcefb681da7c20c86e6c838850f): merge fix/audit-critical-panics into main (R20) (merge)
- dsrp [4d3087fc](https://github.com/projecthorizon993/dsrp/commit/4d3087fc9c4fb0d2523a9cf2514a934349444cd3): Log why a rejected request failed (rust_paths_only)

全27 stable patch-id群の54 fork memberと6 upstream memberをSHAで追跡し、fork台帳にgroup IDを追加。内部重複21群をequivalence-matrixへ追記。same patchは後続のrevert・再適用・mergeで意味が変わり得るため、現行機能と同一とはしない。


## 第4次：構文・HEAD・逆遷移の独立検証
[run 46169415011](https://github.com/choko510/Serein-docs/actions/runs/46169415011) success。artifact 15273382143（sha256:5e7a1c4d05f3ff413c1d25cf350d7cba44973b50726408d0e60478abbfe68e81）をダウンロードし、7ファイルを実解析。run対象docs HEAD 7ca6085fe345c9b33ed998af14588fd7f17e76b9。対象ソース4 SHAは同じ。root treeのdiffを追加したため親子path記録45600（前回45599）。tree-sitter 0.25.2 / Rust grammar 0.24.0。対象コードは実行していない。

|項目|結果|
|---|---:|
|コミット|2411|
|親子path/blob記録|45600|
|現在のforkと上流HEADのpath差分出現|4886|
|Rust親子比較|25998|
|Rust blob|12655|
|構文エラーを含むRust blob|238|
|宣言差分行|196963|
|Rust pair例外|0|
|2-parent merge|155|
|remerge差分非空|66|
|remerge exit error|0|
|exact inverse path/blob ancestry候補|2（上流のみ）|

Rust構文の238 error blobを含む行は完全解析と扱わない。エラー側を含む宣言行はSerein 1242、Nu 8953、Nivra 1501、dsrp 2。宣言hashは原文のhashであり意味等価・型解決ではない。同名symbolの衝突やmacro展開、cfg、call graphは別。parse errorなしも意味監査済みではない。

|fork|HEADのpath差分 A/M/D|自fork HEADに同じafter blob|同じbefore blob|変更済み|同じafter blobが上流HEAD|同じbefore blobが上流HEAD|上流HEADと異なる|
|---|---|---:|---:|---:|---:|---:|---:|
|NuSerein|521 / 552 / 592|8882|2352|14775|2281|8566|15162|
|Nivra|504 / 498 / 988|2163|23|3022|42|999|4167|
|dsrp|42 / 463 / 726|203|2|219|1|91|332|

path差分は両HEADの直比較で上流側のみの変更も含む。実際の移植LOCではない。歴史parent-path出現数の集計であり、機能数でもファイルunique数でもない。before/afterが存在しない側の一致も含む。後続変更ありをrevertや欠落と断定しない。

### 宣言単位のcross-repo重複・競合候補
artifactのRust AST CSVをローカルで追加集計。parsed/absentのみ、crates/・apps/desktop/src/・extensions/、vendor/test/examplesとtest名を除外、function/struct/enum/type/trait宣言のpath・qualified symbol・before/after hash組を比較。絞込後38516 distinct transitions、同じ遷移を複数repoで観測2537、同一path+qualified symbolで異なる歴史遷移集合2791。これは完全同義性の判定ではなく候補索引。mergeの親比較も含む。独立機能数に換算しない。

|repo組合せ|exact declaration transition候補|
|---|---:|
|NuSerein + Serein|1809|
|Nivra + Serein|713|
|dsrp + Serein|1|
|Nivra + NuSerein + Serein|8|
|Nivra + NuSerein（上流の取得履歴に同じ遷移なし）|6|

例: 両forkの apply_member_presence、update_roster、queue_abandonment、navigable、RenderingDemo、SurfaceSample。R11では両forkの現行symbol、callsite、依存、error/permission contractを個別確認。上流側一致例はPacerに限らずvideo_encode_windows::force_keyframe_value、avatars/media::Surface::point_limit、audio::Audio::set_ready等。厳密な再現手順は analyze-ast-overlap.py（CI artifactを入力）。

### 残りOTHERの仕分け
13件のうち11件はmerge。10件はremerge空、Nivra 8df5f354は723 bytes差分で解消内容の意味確認が必要。merge自体を独立機能に数えない。残り2件はpatch本文を確認：Nu 4a63bd46はedit_pending時のみtimeline lookups/observe_content、dsrp 4d3087fcはHTTPエラーとbulk ack failureの診断追加（path/Failureの機密情報・ログ上限レビュー必須）。全1196行に候補groupを付与したが、未判定を意味的確定に昇格させていない。MERGE-INTEGRATIONを新設し34候補bucket（OTHERは0、非機能bucket含む）。remerge非空はNu48/Nivra8/dsrp0、空はNu66/Nivra13/dsrp1。上流非空10/空9。全136 fork mergeの判定はmechanicalのみ、非空56件の全hunk精読は未完。

### 完了境界
完全履歴・merge-base・patch-id・range-diff・cherry-pick・全parent blob比較・Rust構文走査は実行済み。全コミットを独立機能と数えない。AST結果・現行HEAD比較・逆遷移候補は取得済み。ただし全hunk意味等価性、238 parse error blob、全依存・ライセンス、逆遷移以外のrevert/置換、移植案ごとの実適用LOCとテストは未完。R11/R12で決定を行うための候補・反証証拠であり、採用確定なし。状態 PARTIAL / FULL_GIT_ACQUIRED / AST_INDEXED_WITH_ERRORS / SELECTED_SEMANTIC_REVIEW。
