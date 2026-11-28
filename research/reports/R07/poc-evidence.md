# R07 — PoC evidence and reproducibility

状態: R07-B / 実上流2区間replay・全path・Git tree rollback PASS。旧契約FAIL、修正後は [current evidence index](verification/status.md) 参照。A–Gは歴史的観測（2026-11-28 JST）。

## A. 実上流履歴の静的比較 (実施)

対象 head: 6d1fa13f776545492a0250ca3973c54890d8a286。API GET branch main、recursive tree (2252 entries, truncated=false)、commits?sha=HEAD&per_page=30、compare commits base...head の返却値を確認。以下の区間は重なり、独立サンプルではない。compare API は最大300 files 等の制限があるため、件数は返却 file entries（124/188 は300未満）であり、個別 commit の頻度とは異なる。29 commit の詳細一括取得は tool call 上限で中断、集計値を使用しない。

| 指標 | [A: 11/26 base](https://github.com/ViceVerse-cz/Serein/compare/e5fe9f0b58a53237a338aca36351d6325420199e...6d1fa13f776545492a0250ca3973c54890d8a286) | [B: 11/23 base](https://github.com/ViceVerse-cz/Serein/compare/16b235feb309d6cf6071d19dfd939ea9af18b73f...6d1fa13f776545492a0250ca3973c54890d8a286) |
|---|---:|---:|
| ahead / behind | 21 / 0 | 29 / 0 |
| returned files | 124 | 188 |
| crates/ui | 45 | 58 |
| apps/desktop | 11 | 17 |
| crates/client-core | 4 | 29 |
| crates/discord-voice | 7 | 8 |
| crates/platform | 8 | 8 |
| crates/session-cache | 0 | 1 |
| vendor/egui | 6 | 8 |
| crates/extensions, extensions/sdk | 0 | 0 |
| docs/pr-evidence | 33 | 39 |

変更行数は additions+deletions: ui/src/fonts.rs 816/816、ui/src/avatars.rs 482/483、ui/src/lib.rs 209/260、apps/desktop/src/main.rs 225/241。全変更パスとの prefix 分類。実装候補の直接 path overlap の下限例: fonts.rs 変更案なら 2/2、ui/lib.rs 同様、既存 extensions/sdk に変更なしは 0/2、未作成の独立 package path は0/2。これは path overlap のみで semantic compatibility/競合の証明ではない。SDK の host integration は UI 変更で影響され得る。実際の patch diff 未取得。

観測された上流 commit:
- [#1175 perf Linux Vulkan/animation/video](https://github.com/ViceVerse-cz/Serein/commit/6f24b471987201e5bfcdbcf0368ef0c3b08e91f7)
- [#1167 cache resync](https://github.com/ViceVerse-cz/Serein/commit/80930055f043c5e938a05898ad7df3c9b7342c12)
- [#1093 screen reconnect](https://github.com/ViceVerse-cz/Serein/commit/d3e6b8884af739f5ad825903b4fb58d467a3e2f3)
- [#1138 Windows Intel OpenGL title bar](https://github.com/ViceVerse-cz/Serein/commit/279a1b9c8d481b4d67bf4b6ab0a95860f8080ff0)
- [#1113 video presentation](https://github.com/ViceVerse-cz/Serein/commit/16b235feb309d6cf6071d19dfd939ea9af18b73f)

commit title は変更目的の metadata。実行結果ではない。UI/render/media/cache を独自全面置換するリスク仮説を支持するが、長期頻度は未測定。

## B. ローカル実行 (合成 Git fixture、実施)

環境: Linux container, Git 2.47.3。git ls-remote https://github.com/ViceVerse-cz/Serein.git refs/heads/main は exit128 / Could not resolve host: github.com。したがって real clone は未実施。代替として合成 repo を mktemp で作り、Git の cherry-pick 機構を検証、終了後削除。実 Serein コードは使用していない。

    git init -q -b upstream
    git config user.name R07
    git config user.email r07@example.invalid
    git config rerere.enabled true
    git config rerere.autoupdate false
    mkdir -p core extensions
    printf 'fn limit() -> u32 { 500 }\n' >core/cache.rs
    git add . && git commit -qm U0
    U0=$(git rev-parse HEAD)
    git switch -qc patch-a
    echo 'offline extension fixture' >extensions/tool.txt
    git add . && git commit -qm P-A
    A=$(git rev-parse HEAD)
    git switch -qc patch-c "$U0"
    printf 'fn limit() -> u32 { 750 }\n' >core/cache.rs
    git commit -qam P-C
    C=$(git rev-parse HEAD)
    git switch -q upstream
    printf 'fn limit() -> u32 { 400 }\n' >core/cache.rs
    git commit -qam U1
    U1=$(git rev-parse HEAD)
    printf 'fn limit() -> u32 { 300 }\n' >core/cache.rs
    git commit -qam U2
    U2=$(git rev-parse HEAD)
    # Each U1,U2 × A,C pair:
    git switch --detach "$U1"
    git cherry-pick "$A"
    git switch --detach "$U1"
    git cherry-pick "$C"  # expected conflict; inspect unmerged paths
    git diff --name-only --diff-filter=U
    git cherry-pick --abort
    git switch --detach "$U2"
    git cherry-pick "$A"
    git switch --detach "$U2"
    git cherry-pick "$C"  # expected conflict
    git diff --name-only --diff-filter=U
    git cherry-pick --abort

Recorded synthetic SHA:
- U0 590be406a92b21f525fdd4ea7dccc4a75fdf778f
- U1 4a8096bf6fdd3d9279cc38ece60d7afdab3908c0
- U2 36c673ddd751f3f52f5af9680de9d1d1d09aad4a
- A d3a439ffe27622f835ef058965905751437242dc
- C 3d8c123142d1c9993b2f130868fd8082a6b7ed16

| Base / patch | exit | elapsed ms (date +%s%N) | conflicts |
|---|---:|---:|---|
| U1 / A | 0 | 6 | 0; extensions/tool.txt +1 |
| U1 / C | 1 | 5 | 1 core/cache.rs |
| U2 / A | 0 | 5 | 0; extensions/tool.txt +1 |
| U2 / C | 1 | 5 | 1 core/cache.rs |

Human conflict repair: not attempted, minutes NOT_RUN (not zero). Build/test of Rust code, on/off, range-diff, patch-id, rerere reuse, semantic conflict, performance, rollback of deployed data: NOT_RUN. Only abort and replay mechanism validated. Timings are tiny synthetic process times, not estimates for Serein. Success 2/4 cherry-picks expected; 2 expected conflicts; full upstream PoC not passed.

## C. Actual upstream replay plan (historical, superseded by H/I)

In network-enabled isolated runner with no credentials, no remote write:
    
    git clone --no-single-branch https://github.com/ViceVerse-cz/Serein.git scratch
    cd scratch
    git remote set-url --push origin DISABLED
    git cat-file -e 6d1fa13f776545492a0250ca3973c54890d8a286^{commit}
    git merge-base --is-ancestor e5fe9f0b58a53237a338aca36351d6325420199e 6d1fa13f776545492a0250ca3973c54890d8a286
    git merge-base --is-ancestor 16b235feb309d6cf6071d19dfd939ea9af18b73f 6d1fa13f776545492a0250ca3973c54890d8a286
    git config rerere.enabled true
    git config rerere.autoupdate false

Create representative A (SDK offline tool), B (bounded diagnostics or verified existing seam), C (cache policy) patch stacks against both historical bases, identical intent, not necessarily identical textual diff. No actual user data. Review R01/R06/R09 first. Record patch SHA and test manifest, run baseline builds and tests on each base, then checkout target HEAD in independent worktree, cherry-pick sequence, first conflict capture stages/path/symbol/repair active minutes, after resolution range-diff and full CI. Run feature-on/off both, Rust toolchain and dependency pins, R08 benchmark repeated same conditions, package and rollback. Compare to upstream target control. Add non-overlapping historical intervals (e.g. B→A→HEAD) and 30/90-day history after clone to reduce overlap bias. Store logs, fixture hashes, environment, raw results, and no credential. Do not push to upstream or create implementation repo.

Acceptance: at least two real replay cycles with representative features on/off and recorded repair effort, no unresolved security/semantic failure; R07 remains IN_PROGRESS until evidence exists.

## D. 第2次精査: 非重複区間・90日パス履歴 (実データ、静的)

B=16b235feb309d6cf6071d19dfd939ea9af18b73f、A=e5fe9f0b58a53237a338aca36351d6325420199e、H=6d1fa13f776545492a0250ca3973c54890d8a286 は固定。B→A [compare](https://github.com/ViceVerse-cz/Serein/compare/16b235feb309d6cf6071d19dfd939ea9af18b73f...e5fe9f0b58a53237a338aca36351d6325420199e) ahead=8 behind=0 files=96、A→H ahead=21 behind=0 files=124。path intersection 32 (locale, UI, core, desktop, vendor, docs等を含む)。連続区間なので重複commitはない。net path touch数のため全commit頻度ではない。R01は別途30commitの個別files集計を報告、UI20/30、desktop18/30、ui/lib9、desktop/main8。

90日path filter結果は [maintenance-budget](maintenance-budget.md) に全10パスのページ件数を掲載。再現例 (GET / URL encode path):
    
    https://api.github.com/repos/ViceVerse-cz/Serein/commits?sha=6d1fa13f776545492a0250ca3973c54890d8a286&since=2026-08-29T16:05:36Z&per_page=100&page=1&path=crates/ui/src/lib.rs

短ページまでページング、UI414/desktop337は各ページ全SHAのunique集計を再実施し重複0。core190は各ページ内unique、ページ間は時刻順で非重複の範囲、横断SHA dedup未実施。全パスfrequency/Hは未確定。

## E. 実ソースハンク投影による2区間replay (TEST, partial)

再度 git ls-remote を実行し exit128、DNS could not resolve host。APIで実ソースの差分を得て、実上流の2つの変更hunkのみをローカルGitに投影した。完全ファイル/履歴をcloneしたのではない。対象 crates/ui/src/interface_ui.rs:
- B→A: @@ -639,6 +639,7 @@ mod tests: User fixture の discriminator と primary_guild の間に username: None を追加。
- A→H: @@ -609,7 +609,15 @@ fn paint_text: paint_badge の FontId生成を semibold_family から ink_family + 色指定へ変更。

fixture は実ハンクのcontext/追加削除行を保持し、他の行を明示的な省略マーカーで置換。B/A/Hの投影commitは本家SHAではない。各区間のbaseに独立path追加と意図的な直接変更を作り cherry-pick -x。直接変更はB→Aで discriminator の値を1に、A→HでFontIdのサイズを12.0に変更する人工的な競合プローブ（機能提案ではない）。修正せず abort。

| 区間 | 仮想patch | exit | 操作ms | unmerged path | 終了時clean |
|---|---|---:|---:|---|---|
| B→A | 独立path | 0 | 4.21 | なし | yes |
| B→A | 直接変更 | 1 | 4.67 | crates/ui/src/interface_ui.rs | yes |
| A→H | 独立path | 0 | 4.48 | なし | yes |
| A→H | 直接変更 | 1 | 4.49 | crates/ui/src/interface_ui.rs | yes |

投影SHA: B 8e6e1c4d744311065eb461c48a3b9b529d913b38、A eff16858dab42e9cd6dd0c38f529a71d3946bc9f、H c2957185ba76a944d3fd30d8a0e2eeafbbff81b8。各patch SHA順: 7c42801b683c5881f634a506bd6de992acbf8fb3、20c430eb255ca79c8ebb80b67b23df90cd597499、d566c57bdf5074aa8620262e23e8a76690ef47fa、b1253425ebc2bfa08ca56cd03f5684689e420eef。成功後の投影ファイルは上流targetと一致、独立追加存在をassert、失敗後abortでtarget HEADに戻ることをassert。Git 2.47.3 / Linux、perf_counter_ns。修正時間 NOT_RUN。上記msは単一処理の実測で実上流の工数ではない。

再現手順: B→A/A→H のGitHub compare REST JSON .files から当該pathのpatchを抽出、旧行（context + minus）と新行（context + plus）を作る。2hunkを元の行順に置き中間に省略マーカーを入れる。B/A/Hを順にcommitし各baseから独立ファイルの追加commitと上記直接変更commitを別々に作る。targetへdetachして cherry-pick -x、git diff --name-only --diff-filter=U、失敗時 git cherry-pick --abort、git status --porcelain。独立追加ではtargetとsource projectionが一致することをassert。実ファイルのRust文法/全依存関係は試験範囲外。

## F. Promotion と semantic conflict の負試験 (合成TEST)

Linux/Git 2.47.3。使い捨てrepoで U0→old main (独自patch)、U0→U1→candidate (新patch)を作り、次を実行:
    
    tree=$(git rev-parse "$candidate^{tree}")
    next=$(git commit-tree "$tree" -p "$oldmain" -p "$candidate" -m "Reviewed exact candidate tree")
    test "$(git rev-parse "$next^{tree}")" = "$tree"
    git update-ref refs/heads/main "$next" "$oldmain"
    # oldmain を再利用する stale update は非zeroを要求
    git update-ref refs/heads/main "$candidate" "$oldmain"
    # 各 oldmain, candidate, U1 は next の祖先であること

結果: exact-tree parity PASS、3親祖先関係の検査PASS（統合commit自体は2親）、stale expected-head拒否PASS、mainがnextのままPASS。GitHubでの保護ルール・複数ref atomic更新・署名/承認は未実施。

別の合成fixture: contract=units=milliseconds、派生consumer=units=milliseconds、上流contractがsecondsへ変更。consumer追加のcherry-pickは成功、contract==consumerのassertは不一致を検出。semantic conflictのnegative testが期待通り失敗したことを確認。実Sereinの意味競合検出率ではない。

## G. 実証残件（第2次時点の歴史的記録）

完全clone/replayが環境上BLOCKED、実build/OS試験/SDK機能on-off/実修正工数/benchmark/rollback dataはNOT_RUN、他担当もDraftでR06/R09 release blockers未解消。実ハンク投影は前版の完全合成fixtureより具体的な反証だが、Phase 1前の実上流2回replayの代替にはならない。

## H. 第3次精査（実上流 GitHub Actions）
従来のclone制限はActions上で解消。actual upstream replay 2区間×3 patch PASS、90日全path集計PASS、Git tree rollback PASS。証拠は[第3次実証](verification/actions-evidence.md)。旧NOT_RUNは当時の記録。契約・ビルド・性能・安全性は別jobの結果を要求。

## I. R07-B semantic contract failure
実replay成功でもcache-onは全4 OSで失敗した。旧結果と修正後履歴の証拠、追加の負試験は[契約違反調査](verification/r07b-contract-failure.md)参照。修正後の実行結果は同文書を優先する。
