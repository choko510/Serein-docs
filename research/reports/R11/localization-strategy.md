# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 日本語とIME
PR-105で pinned en-US/ja Fluent AST差分を再計算。252欠落は歴史値で保証しない。変数、attribute、term/select、構文、自然な日本語と画面review。PR-901でcomposition/focus/window/account/draft generation、Commit Enterとsend Enterの分離、Undo/Redo、mention、emoji、accessibility、NFC/NFKC検索のみ、原文非変更。MS-IME/Google/IBus/Fcitx5/macOS日本語入力の実機。420ケースは複数client比較台帳で、新製品に適用するケースを抽出し必須/任意機能依存を記録。試験未実施をPASSにしない。
