# R07 — Patch lifecycle

状態: proposal。Git commit 列が差分の唯一の正本。手編集 .patch の並行管理は禁止。manifest は説明/順序/依存/検証の正本でコードのコピーではない。生成 patch artifact は source SHA と hash を記録し再生成可能にする。

## Git refs と履歴

- upstream remote / refs/remotes/upstream/main: fetch only、観測 SHA を lock。非 fast-forward 上流は自動採用停止。
- upstream-lock: repo URL, ref, SHA, tree, observed UTC, source integrity, previous accepted SHA, stack generation, lockfile/toolchain hash。
- stack/<generation>: 上流 SHA から独自 commit DAG を原則直線化。既存承認済み stack は immutable ref/tag、作業用のみ rebase。機能1件 = 一つの論理 patch（複数 commit は明示）。Patch-ID trailer を保ち、upstream commit hash と混同しない。
- sync/<candidate-id>: 一意の immutable inputs で replay。競合解消は元 patch に帰属、range-diff を保存。公開 main は force-push しない。
- release main: reviewed candidate tree と一致する merge commit を作成（通常の merge または親が main/candidate の明示的統合、tree equality 必須）。古い stack を二重適用しない。公開 main の ancestry と upstream ancestry を維持するが、次の replay は main の log から生成せず stack tag から行う。
- 独自機能 PR は stack generation 更新を同じ承認単位に含める。main を直接編集しない。main の tree と accepted candidate の等価性を常時検証。signed release tag は既存配布方式に合わせ、保持期間は rollback 方針に従う。

## manifest schema (例、仮想 patch)

    schema: 1
    upstream_base: <full SHA>
    stack_generation: 1
    patches:
      - id: DER-0001
        title: Offline composer utility
        class: A
        commits: [<full SHA>]
        source: {repo: own, commit: <SHA>, license: pending-R06}
        symbols: ["derived/extensions/example::handle"]
        paths: ["derived/extensions/example/**"]
        depends_on: []
        owner: UNASSIGNED
        tests: [sdk-contract, feature-off, revoke, bounded-input]
        upstream_pr: null
        status: proposed
        feature_flag: derived-example
        removal: equivalent upstream SDK/package; owner missing; budget exceeded
        rollback: disable package; revoke grant; drop patch; preserve upstream config
        security: no network or credentials; no mandatory protection toggle
        review_by: <date>

ID 永続、commit SHA は replay で変わる。owner は実担当者承認まで UNASSIGNED で merge gate failure。manifest validator は unique IDs、依存 DAG/順序、commit ancestry、未登録 commit、path/symbol overlap、test IDs、license/owner/removal/期限を検査。lock と stack を同時更新し、生成 artifact digest を検証。

## 撤回と上流同等実装

上流に同等機能が来たら patch-id 一致候補、range-diff、symbol/tree diff、behavior fixture、permission/rollback/perf の比較を行う。squash・split・rename・別実装は patch-id では見つからない。upstream で受け入れられた修正の security semantics が同等か確認。依存 patch を逆順で除去または upstream API に移行、設定移行・データ downgrade を検証。空 cherry-pick は自動 skip せず、同等実装を reviewer が承認。manifest に superseded_by SHA/証拠/削除日を残す（active count から除外）。

| Git tool | 用途 | 限界 |
|---|---|---|
| git range-diff oldbase..oldstack newbase..candidate | patch series の対応・変更レビュー | heuristic、merge/squash・意味変更を証明しない |
| git patch-id --stable | 同等 diff の候補 | whitespace/line order 等の正規化、context/rename/split の変化、同じ diff でも意味不一致 |
| git rerere | 既知 textual conflict の解消候補 | 古い解消が新 invariant を壊す。autoupdate=false、解消後 diff + tests + human review |
| git diff --find-renames / tree equality | 直接差分・移行・candidate 同一性 | runtime、generated artifacts、permissions は別 |
| git cherry-pick -x | 元 SHA の provenance | 空/競合・merge commit は手動判定、patch-ID trailer を併用 |
| git bisect | regression 導入点探索 | build 不能点や semantic dependency、flaky tests は誤判定あり |

参照: [git-range-diff](https://git-scm.com/docs/git-range-diff), [git-patch-id](https://git-scm.com/docs/git-patch-id), [git-rerere](https://git-scm.com/docs/git-rerere)。一般仕様参照、今回 upstream git history replay は not run。

事故予防: patch dependency を最大限減らす、上流ファイルの整形・rename と機能変更を混ぜない、generated diff と vendor を別集計し隠さない。mandatory security fix は optional feature と分離する。

## 第2次精査: self-reference / concurrent promotion / recovery

前版の「manifestとstack同時更新」は自己参照を避ける必要がある。候補ツリーの一部であるmanifestがそのmanifest自身を含むcommit SHAを列挙することは禁止。独立した管理ref/control manifestに source stack SHA と patch IDs/order/owner/tests を保持し、candidate SHA/tree digest、evidence digest、approval identity、policy versionへ結合。候補自身には必要ならstack generation/manifest digestのみ。manifest digestの計算対象が候補ツリーのdigestを再帰的に参照しないよう正規化を定義する。生成時と検証時に同じcanonical serializationを使う。

- accepted pointer は upstream SHA、stack SHA、tested candidate tree、promoted main SHA、evidence digest を一つのtransaction recordとして扱う。複数ref更新のatomicityはgit hosting依存。可能なら単一 authoritative refをCAS。mainとcontrolの二段階の場合は intent record → expected-main update → finalize record、途中状態で次のpromotion/releaseを拒否し、read-backで復旧。main先行/metadata先行/途中crashを負試験。
- 通常mergeはcandidate treeの一致を保証しない。review済みexact candidate treeを使い、旧mainとcandidateを親にした統合commitを構成する案。main history/新upstream ancestryを維持し、変更差分と削除を人間が承認する。通常mergeで等価なら通常mergeでよい。ホスティングのbranch protection/署名/reviewがこれを許さなければ回避せず停止。既存保護を緩める設計は不可。
- mainとstackの移動はexpected SHAで拒否。候補生成時点のmainをapprovalに束縛。新releaseに対して古い承認・古いrerere結果を使わない。
- patch廃止後もprovenance/tombstone、上流受入根拠、設定migration、license noticeの保持期間を記録。revertで古い脆弱なコードを復活させない。
- patch ID rename/重複、missing owner、cycle、implicit commit、lockfile漂流、空patch、merge-parent mismatchをvalidator negative fixtureに追加。

合成Git実行で exact-tree promotion、main/candidate/新upstream ancestry、stale expected-head拒否を確認した（[PoC](poc-evidence.md)）。実GitHub branch protectionでのpromotion/atomicity・署名・crash recoveryはNOT_RUN。

