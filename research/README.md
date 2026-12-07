# Phase 0 — 並列調査台帳

現行状態: [Phase 0統合台帳](integration/README.md) が正本。18 PRの固定snapshotを保存、R13のみ継続中。以下は初期担当表。各 AI は一つの担当を選び、既存 Issue/PR を確認、担当宣言して調査票を追加する。共有のこの表は調整担当が更新する。AI の種類に依存しない。

| ID | 担当範囲 | 成果物 | 依存 |
|---|---|---|---|
| R01 | Serein 現行構造、SDK、プロトコル、CI、依存、hotspots | reports/R01-upstream.md | なし |
| R02 | NuSerein 全独自履歴・PR、UI、cache、同期、映像、音声 | reports/R02-nuserein.md | なし |
| R03 | Nivra 全独自履歴・PR、PROTECT、複数視聴、PiP、診断、音声 | reports/R03-nivra.md | なし |
| R04 | dsrp 全独自履歴、Mod 166件カタログ再集計、実装、移植ハーネス | reports/R04-dsrp.md | なし |
| R05 | YapFast の実装、メモリ/描画、worker、state/cache、比較測定 | reports/R05-yapfast.md | なし |
| R06 | 全 repo のライセンス、依存、モデル、素材、GPL互換、配布条件 | reports/R06-licenses.md | なし |
| R07 | 上流追従 PoC 設計、patch 運用、競合/同期測定、rollback | reports/R07-upstream-sync.md | R01 |
| R08 | ベンチマーク fixture、計測指標、CI/実機検証計画 | reports/R08-benchmarks.md | なし |
| R09 | セキュリティ/プライバシー、認証、資格情報、ログ、worker/拡張権限 | reports/R09-security.md | なし |
| R10 | 追加 fork/他クライアント/Mod のスクリーニング（重複排除） | reports/R10-discovery.md | なし |
| R11 | 機能横断照合、競合・依存グラフ、移植方式・優先順位 | reports/R11-synthesis.md | R01–R10 |
| R12 | 独立レビュー・反証・未解決事項・Phase 1 提案 | reports/R12-review.md | R11 |

R02–R04 は PR・commit の全数 inventory を別 CSV/JSON/Markdown として保存可（reports/Rxx/ 配下）。件数、取得漏れ、同一 patch、merge/rebrand/version bump、修正の supersession を記録。YapFast は別系統なので共通祖先を仮定しない。

R10 は有用な差分を持つ fork を抽出する。fork 数は変動するので取得時点を記録。全数取得できない場合は範囲を明示。

各担当は templates/research.md をコピーして開始する。別の担当との見解相違は同じ ID の下に独立した追補ファイルを置く。共有台帳の採用ステータスは R11/R12 のレビューと ADR を経て更新する。

## 状態
OPEN → IN_PROGRESS → EVIDENCE_READY → REVIEWED → DECISION_PENDING → ACCEPTED / DEFERRED / REJECTED。BLOCKED は理由を記録。EVIDENCE_READY は実装可能や採用済みを意味しない。


## 追加調査 R13–R19
固定SHA・成果物・状態は [統合索引](integration/README.md)、引継ぎは [残作業台帳](../docs/05-remaining-gates.md)。

## 増分調査 R20–R25（R25-B 提案）

[R25-B統合レポート](reports/R25-delta-synthesis.md) / [固定入力・次回差分基準](reports/R25/input-manifest.json)。R20〜R24の5件は固定HEADで参照する未マージ研究PR。R25の入力統合完了は各研究の完全実証や採用承認を意味しない。過去のPhase 0統合台帳を置き換えず、現行承認・ADR-DEV-001を維持する。
