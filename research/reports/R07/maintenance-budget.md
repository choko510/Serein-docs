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
