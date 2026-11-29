# R07 — Maintainability budget

状態: provisional / threshold 未校正。元方針 [docs/02-upstream-strategy.md](https://github.com/choko510/Serein-docs/blob/c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec/docs/02-upstream-strategy.md) の7日・30ファイル・2000行は警戒線。下記追加数値は提案で、測定根拠のない SLA 保証ではない。

| 指標 | 測定方法 | green / warning / block |
|---|---|---|
| upstream lag | accepted SHA から未取り込み最古の upstream commit の日数（UTC、到達可能性も確認） | ≤3d / 4–7d / >7d は feature freeze + ADR |
| direct touched files | git diff --name-status U..candidate、upstream に元からある path (rename/delete/modify) を unique count | ≤15 / 16–30 / >30 |
| direct churn | git diff --numstat U..candidate、upstream 既存 path の added+deleted。binary は別 count/bytes | ≤1000 / 1001–2000 / >2000 |
| patch count | active manifest logical ID、stack commits は別表示 | ≤10 / 11–20 / >20 |
| hotspot overlap | H=直近90日 commit-file frequency 上位10% (最低10)、P=独自直接変更 path。count(P∩H)/count(P)、件数と H も保存 | ≤10% / >10–25% / >25% (P=0 は0、H 不明は UNKNOWN) |
| sync effort | 人が競合/semantic fix/再確認に費やした active minutes、elapsed/CI wait 別 | ≤60m / 61–120m / >120m per sync |
| conflict | conflicted logical patches / attempted patches と unmerged paths、semantic findings 別 | 0 / 1–2 patches / ≥3 or unresolved security |
| security delay | applicable upstream fix first observed/published → verified patched build / shipped (別計測) | critical ≤24h / ≤48h / >48h; high ≤72h / ≤7d / >7d |
| removability | mandatory を除く enabled feature が disable/revoke/drop + regression pass できる割合、dependency closure と実時間 | 100% / untested / failed（安全に無効化不可） |
| off parity | same SHA upstream production baseline vs derived all-off。side effects, behavior、R08 perf | semantic/security 差なし; provisional performance +5% RSS/CPU, +5% p95 latency or noise floor whichever larger; unexplained regression blocks |
| owner coverage | active patches with approved owner, expiry, removal condition, tests | 100% / none / missing blocks |

ここで block は原則として新規独自機能/通常リリースを止める。security fix を止めない。適用可能な security fix の公開時刻不明は UNKNOWN とし観測時間で暫定追跡、upstream commit date だけを脆弱性公開日時としない。

集計では全差分（追加 crate / generated / binary / vendor / lockfiles 含む）も併記し、直接差分だけ小さく見せるためのコード移動を拒否。ファイル数と行数は大小・複雑性を保証しない。symbol overlap は language-aware 解析を補助にするが macro/FFI/設定の意味変更を手動確認。hotspot frequency は rename normalization、merge 重複除外、全 commit 分母・期間・取得漏れを記録。今回の比較は net path touch のみなので90日 H は UNKNOWN。

## 閾値妥当性と校正

21/29 commits の短い入れ子区間で UI 45/58 files、desktop 11/17 files。変更頻度ではなく更新 footprint の実観測。固定30ファイル/2000行でも、ui/lib 一点で頻繁に競合し得る。逆に独立 crate の3000行は direct churn と異なる。したがって count は早期警報であり、RT/crypto/security/private API のような高リスク変更は数値内でも個別 ADR を要求する。合成 replay 4件では独立 path と同一行の対照を確認しただけで、60/120分の工数閾値は未検証。

Phase 1 前に実上流2回以上、可能なら30日/90日履歴を用い、独自代表 patch A/B/C を同条件で replay。最初の10同期の中央値・p90・最大・失敗割合を記録し、閾値を ADR で再設定。no data は green ではない。rolling 30d and 90d trend を保管、連続2回 warning または1回 block で新機能 freeze、owner が縮退/上流化/削除を判断。例外 ADR は理由、期限（初期14日）、owner、最大追加費、検証、撤回条件。期限延長に再承認。

## 証跡例

    candidate: <tuple hash>
    upstream_old/new: <SHA>/<SHA>
    direct_files/loc/all_files/all_loc/binary_bytes: ...
    active_patch_ids/attempted/conflict_ids: ...
    hotspot_window/coverage/overlap: ...
    repair_active_minutes/wall_minutes/ci_wait_minutes: ...
    security_observed/verified/shipped: ...
    off/rollback: PASS | FAIL | NOT_RUN | UNKNOWN
    evidence_digests/owner/exception_expiry: ...

R08 の測定ノイズ、fixture/runner、cold/warm、process-tree、VRAM、latency を用いる。R09 の vulnerability severity/mandatory control を反映。R06 の license gate と別に運用。保守者の実時間を主指標とし、数値目標のためだけに抽象化しない。

## 第2次精査: 90日窓の観測値（選択パスのみの歴史的記録）

対象 HEAD の時刻 2026-11-27T16:05:36Z から90日前 2026-08-29T16:05:36Z 以降。GitHub commits API の path filter、per_page=100。選択パスの返却commit数であり、rename追跡なし、merge/history simplificationの影響、全パス母集団未取得。上流のファイル変更総回数との同一視をしない。

| path | 返却commit数 | ページ件数 |
|---|---:|---|
| crates/ui/src/lib.rs | 414 | 100/100/100/100/14; SHA重複0 |
| apps/desktop/src/main.rs | 337 | 100/100/100/37/0; SHA重複0 |
| crates/client-core/src/lib.rs | 190 | 100/90/0 |
| Cargo.toml | 47 | 47 |
| crates/discord-voice/src/transport.rs | 42 | 42 |
| crates/session-cache/src/lib.rs | 38 | 38 |
| crates/extensions/src/lib.rs | 23 | 23 |
| vendor/egui/SEREIN-PATCH.md | 11 | 11 |
| extensions/sdk/src/lib.rs | 7 | 7 |
| crates/ui/src/interface_ui.rs | 3 | 3 |

R01の直近30 commit頻度でもui/lib 9、desktop/main 8。選択パス内でmain/UIの高頻度を支持するが、SDKはhost UI・permission・runtimeの変更を受けるため低コストを保証しない。interface_ui 3件でも選択した2ハンクは独自変更と実際に競合した（投影試験）。頻度が低くても変更位置と意味によってリスクがある。

H（90日全path上位10%）はまだUNKNOWN、選択10件の順位で代替しない。補助警戒指標として、90日path APIで100件以上の対象に触るpatchは個別review/ADRを要求する案（今回の3パス）。これは暫定・repo寿命/履歴粒度に依存。全pathの頻度はclone可能な環境で git log --format + --name-status -M を収集、first-parentと全到達commitを別集計しrename/merge/diff coverageを明示する。

### 指標のすり抜け対策

direct churnは追加ファイルへ既存コードを移動した場合、rename前後のoriginを追い実質変更を併記。独自crateの総LOC、依存数、binary/resource増加、release artifact数、API/ABI surface countも別計測。単なる行数削減のためのprivate facade追加を拒否。初期60/120分のactive修正閾値は今回の数msのGit操作から校正しない。実保守者の作業時間、再実行、CI待ち、失敗/撤回を別記録する。security lagが閾値超過する場合は派生機能freezeと最小安全なupstream releaseを優先する。

## 第3次校正 — 実上流全path集計
[第3次実証](verification/actions-evidence.md) の実ログ/検証済みZIPに基づき、90日Hは244/2440 paths（first-parent、nonmergeとも）。試験候補のP=4、共通1=25%で警戒。2区間のreplayは全6patch成功、競合修正0分。ただし単純probeのみで、60/120分の閾値校正や実機の性能合格を意味しない。実装選定後に同じ算出方法で再測定し、rename/関数レベルは別指標として記録。

## R07-B 変更コスト補正
試験fixtureの追随が必要となり、既存変更pathは4→6、hotspot交差1→2、33.3%（暫定上限25%を超過）。replay-bench main rank182/183、soak rank249、cache lib rank66。新規path除外。Git競合0でも契約調整と試験コストが生じる実例。上流既定値500と派生450は別契約で、単純なSDK/独立crateより高侵襲。採用前にADRで再評価。
