# R15 — Semantic Diff and Cross-fork Deduplication

状態: **PARTIAL / LEDGER_NORMALIZED / SELECTED_SEMANTIC_REVIEW / FULL_GIT_BLOCKED**。2026-11-29 JST。採否未決定、独立テスト not run。docs base `c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec`。AGENTS/charter/upstream-strategy/research README/template確認済み。全数意味比較完了ではない。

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
共通祖先はR02 d9d87471f0ea2190da3f90db815e115045461703、R03 56ad4471ab81fd2003f19e1feb5880b18da89a0c、R04 0d9c677229d525b22d56af4cdbd765da5708d8e0 の既存報告値。独立git merge-base未実行。R10の追加forkは選択証拠のみ、全fork censusはR14。Nu PR #53 openの17 commitは固定main台帳外でありこの1196に混ぜない。

## 台帳の整合と限界

| fork | 元commit行 | SHA重複 | patch欠落出現数（既存台帳） | 部分patch出現 | 上流SHA完全一致 | 選択判定行 | 未分類候補 |
|---|---:|---:|---:|---:|---:|---:|---:|
| NuSerein | 636 | 0 | 924 | 5 | 0 | 1 | 116 |
| Nivra | 477 | 0 | 40 | 未計数 | 0 | 7 | 43 |
| dsrp | 83 | 0 | 16 | 未計数 | 0 | 2 | 26 |

既存台帳1196/1196、各fork内SHA重複なし、Nivra screen index 477件、R01上流1215件を照合。patch欠落はファイル出現数（unique file/commit数ではない）。R03の既存報告にあるblob補完は別証拠で、元indexを上書きしない。上流SHA一致0なら別実装がないという意味ではない。28契約バケットへの多対多候補分類（OTHER含む）はsubject優先・必要時既存path/symbol cueを使用したスクリーニングであり、**28独立機能でも1196独立機能でもない**。混合コミットは未分割。行の候補IDを複数付与したためグループ別件数を加算しない。semantic未判定の行はindeterminate、mergeは別扱い。分類語のセキュリティ候補は脆弱性確定ではない。

## 意味比較の主要結果
- Soundboard：Nu/Nivraに共通の閲覧・送信契約。Nuはdefault/guild catalog、受信音、call-bound送信、権限再検査、管理・音声処理も含む。Nivraは狭いguild list/playから後続で権限・stage・16 guild/1MiB予算へ修正。Nuの初期decoderはguild items envelope、Nivra初期はbare arrayであり同等と断定不可。Nuを豊富な再生契約の第一比較候補、Nivraを狭い代替とし、管理機能は別グループ。上流core同名pathのAPI 404だけでは機能不存在を証明しない。
- Cache：上流 #1167 のwipes_historyはResync/Resumedをクリアから除き、実際のアクセス剥奪・現在requestのForbiddenを保持。Nu cacheを丸ごと入れず、残差のみ調査。
- Screen share：上流 #1093 はgateway断を権限喪失から分離、送れなかったstopを再送する。NuのGPU captureとは別契約。
- Nivra video join：初期意図保持→失敗/取消clear→Box::leak除去という修正列。中間版を採らない。
- dsrpの2 commitは同一テストinitializer変更（API patch本文一致）。patch-id計算・graphによるsupersession確定は別。R04の31 Mod主張を既存証拠としてmatrixへ移し、upstream相当・部分・未確認・除外を区別。
- R03由来のjitter/画像budget/GPU、R10由来の追加候補の一部は既存ソースレビューを明示し再利用。新規独立比較と混同しない。

### Soundboard固定HEAD追加確認
初期wire差は現行HEADで部分解消: Nivraは[WireList items envelope・拒否テスト](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-protocol/src/soundboard.rs#L50-L82)に変更済み、Nuも[guild_sounds items envelope](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-protocol/src/soundboard.rs#L108-L116)。ただし音量の異常値はNivraが[拒否](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-protocol/src/soundboard.rs#L92-L107)、Nuが[clamp/既定値](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-protocol/src/soundboard.rs#L70-L85)と異なり、テスト期待値もNu L227–236とNivra L82–107で異なる。両実装を同等としない。上流R01固定tree file-inventory.csvにsoundboard名のpathは0（同名path 404を補強するが、別名の機能は未精査）。

欠落集計の差: R03 commit-screen-index-a/b のmissing_text_patch合計40に対しR03 PR本文は41と報告。集計粒度/補完の差は未解明、少ない値を全範囲確定値として扱わない。

## 成果物・証拠
- [change-groups.csv](R15/change-groups.csv): 契約候補、候補行数、推奨比較先、hook/依存、必要試験。上流への移植行数は未計測。
- [commit-to-feature.csv](R15/commit-to-feature.csv): 全1196行を元SHA/親/既存台帳へリンク。元台帳のハッシュはGit patch-idではない。
- [equivalence-matrix.csv](R15/equivalence-matrix.csv): 49比較記録（うち31はR04継承）。同一機能数ではない。
- [supersession.csv](R15/supersession.csv): 7追跡関係（候補含む）。
- [port-candidates.md](R15/port-candidates.md): 比較優先順・低侵襲性・テスト。
- [git-evidence.py](R15/git-evidence.py): 完全履歴での再現取得用。GitHub Actionsまたは承認済みネットワークで実行する。結果未取得。

## 独立試験と不足
ローカル Git 2.47.3 で `git ls-remote https://github.com/ViceVerse-cz/Serein.git HEAD` が Could not resolve host: github.com。完全clone/merge-base/range-diff/cherry/remerge/patch-id/親子blob比較の全件実行は未実施。GitHub APIで選択commit patch・固定HEADソースを読んだが全hunk意味比較、全missing復元、全revert、全依存閉包、Rust AST/動作、上流への適用行数、R10枝の完全履歴は未確認。ここではGit履歴を再取得できていないので1196は既存台帳の検証範囲。全件の semantic closure を主張しない。

## 引継ぎ
R11は同じ契約を一機能として比較、R12は未判定行や反証を監査。R06/R09のlicense/権限、R07 replay、R08性能、R13独立実行、R14 censusが必要。採否確定は承認済みADRのみ。認証・有料機能・権限回避は対象外。実装/外部repo書き込み/mergeなし。
