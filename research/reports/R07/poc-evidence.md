# R07 — PoC evidence and reproducibility

状態: PARTIAL / 実上流 replay NOT_RUN。2026-11-28 JST。実測と予測を区別する。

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

## C. Actual upstream replay plan (NOT_RUN)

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
