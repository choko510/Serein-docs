# R07 — Synchronization workflow

状態: design only / CI 未実装。上流 [ci.yml](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L14-L70) は native matrix (macOS, Windows, Windows ARM, Ubuntu)、production no-default-features、demo、xtask check を含むが native/security/licenses/fuzz は Draft PR で skip され、replay/soak/package は PR で skip。SDK job は別に動く。独自同期の required checks は draft でも起動し skip を pass と扱わない。

## 状態機械と権限分離

DETECTED → PINNED → REPLAYING → CONFLICT / VALIDATING → FAILED / EVIDENCE_READY → DRAFT_REVIEW → APPROVED → PROMOTED または ABORTED。APPROVED は人間と exact candidate digest の結び付け。上流の新 HEAD や stack generation が動いた場合は stale 状態へ、再検証。自動 merge/auto-merge enable 禁止。

1. 定期（初期 daily）または手動 trigger、upstream/main を fetch。旧 SHA の ancestor 判定、tree、signature policy、commit date を記録。non-FF / unknown source / source 不一致で停止。上流 ref は fetch only。
2. main HEAD、accepted upstream SHA、stack ref SHA、new upstream SHA、toolchain、lockfile、fixture versions を固定し、candidate ID を入力 tuple から生成。repo 全体で lock/lease、同一 tuple は idempotent。最新 main が変われば新候補。
3. disposable clone/worktree、clean status、stack manifest 検証。候補 SHA に checkout、各 patch を順に cherry-pick -x。rerere は提案のみ。first conflict で停止、未試行後続は NOT_RUN。自動選択の ours/theirs 禁止。
4. conflict report: old/new SHA、patch ID、path、symbol、conflict type (text/rename/delete/dependency/semantic/security)、unmerged stage SHAs、owner、代替/撤回、経過時間・人手分。ログは秘密なし。可能なら conflict candidate の metadata を Draft PR/issue に保存、unmerged working tree は push 不可なので last clean candidate または docs-only conflict report を用い、コード候補は incomplete と表示。
5. replay 後に manifest/stack/tree audit、range-diff、patch ID、upstream-equivalence、Cargo feature/dependency diff、hotspot overlap。semantic risk は compiler だけでなく event order/generation、cache invalidation、auth/permission/crypto、media teardown、migration fixtures、SDK wire golden、OS matrix、on/off side effects で検出。すべての意味競合を自動検出できるとは主張しない。
6. build/test (下記)、license/security、performance、feature-off、rollback。上流同一 SHA を control に同一 runner/toolchain/fixtures。baseline failure でも candidate は green にしない。flake rerun は初回結果保持。
7. evidence bundle: inputs, generated commit list, diff/tree digest, CI logs/results including NOT_RUN, SBOM/license notices, perf raw data, conflict/work minutes, decision expiry, last good release。Draft PR を開き reviewers に明示。同一 candidate ID の重複 PR を作らず更新する。
8. 人間が各 gate と例外 ADR を承認。main/stack expected SHA が同じことを再確認して fast-forward safe / reviewed merge。公開 main history を force-push しない。result tree == tested candidate tree を再確認。承認後も release は別 gate。

## CI matrix (初期)

| gate | 内容 | fail condition |
|---|---|---|
| integrity | exact SHA / no floating dependencies / patch manifest / candidate tree | missing, drift, unknown |
| upstream parity | cargo check --locked -p serein --bin serein --no-default-features; cargo xtask check; demo/typing tests | baseline or candidate failure |
| platform | upstream matrix + Windows x64 priority、OS support を狭めない | skipped required platform or regression |
| SDK | separate examples/extensions and extensions workspace tests/clippy/build wasm32-unknown-unknown; host sdk_check + legacy_sdk_check; revoke/invalid inputs | ABI mismatch、grant bypass、old fixture fail |
| security/licenses | cargo audit --deny warnings、cargo xtask licenses、fuzz、lockfile/vendor audit、R06/R09 policy | new disallowed vulnerability/license、unknown trust |
| semantic | offline replay/soak、reconnect/stale generation/cache/permission/teardown、golden comparisons | parity or invariant loss |
| performance | cargo replay; cargo replay --soak 5; R08 fixture process-tree memory/CPU/latency/VRAM/soak | budget violation / insufficient data |
| feature-off | upstream default/default-off vs matching derived off；Cargo feature tree、startup/resource/IO/behavior | hidden worker, dependency or side effects unexplained |
| package | unsigned cargo xtask package、clean install/update/uninstall/downgrade on isolated runner | package drift / migration unrecoverable |
| rollback | prior signed binary + compatible profile snapshot, revoke, no stale callbacks, mandatory security fix preserved | untested / downgrade unsafe |

Commands from [upstream CI](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L42-L109) and [security/ licenses/fuzz](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L110-L167). Additional gates are proposals. Use locked toolchain and immutable Actions SHA reviewed per project. No live Discord account tests without authorization. Use synthetic fixtures with no credentials. No untrusted PR code with write token: build job contents:read, persist-credentials:false, isolated non-secret runner, no privileged cache sharing, artifact provenance; separate trusted metadata publisher with minimal branch/PR permissions, do not execute candidate artifacts. Never use pull_request_target to run untrusted checkout. Concurrency lock + expected head lease; a stale worker cannot publish/promote current main.

## rollback

Candidate failure: abort/close draft, leave release untouched. Runtime failure after release: disable optional feature via safe off and revoke grants, or revert via new PR to previous verified tree if safe. No forced history rewrite. Back up profile/database before migration, use versioned migration with atomicity, test restore. Security fix must not be rolled back to vulnerable version: prefer upstream-only patched emergency build or safe disable/stop service. Retain last-good artifacts and digests, data compatibility and minimum supported security version. If no safe rollback, halt distribution/affected function. No automatic rollback without checking security floor.
