# 実装計画差分 — PROPOSED

[PR台帳](pr-plan-rebaseline.csv) は今回の提案25行の正本。既存承認は維持。25→25（11件縮小、全廃止0）。新候補は既存Featureに対応付け、任意機能は別承認。

1. AI06/AI02：非昇格integration用の最新上流取得、継承release/writeback停止。AI01は閉じた#1の有用pin/runbookを回収し、重複なしに再開または再提出。#1は未完了。
2. AI03暗号、AI05日本語残差/素材権利、AI04 Windows baseline、AI02同期準備を並列。AI06だけが共有Cargo/lock/CI/patch-stack統合。
3. 後工程の機能的前提（cleanup→Force Sync、SDK→Mod、配布コード→最終試験→公開承認）を維持。形式的M/receipt/6OSの毎回の要求は復活しない。既存25 PRのscopeを承認なく拡大しない。
4. 任意採用後の音声、画像、Core、SDKを別担当で準備。voice transport、desktop main、ui lib、state/schemaの共有変更は直列。上流同等機能が入ればpatch撤回。

- PR-101 (REQUIRED): RETAIN / 新pin・通常CI。旧隔離証明を再要求しない。
- PR-102 (REQUIRED): RETAIN / 通常patch replay、上流採用済みpatch撤回。
- PR-103 (REQUIRED): RETAIN HIGH / crypto未解決、serde_json/wasmi重複更新不要。
- PR-104 (REQUIRED): RETAIN / 新HEADのWindows baseline、既存benchmark活用。
- PR-105 (REQUIRED): REDUCE / 旧252キー補完と重複catalog testを削除候補、素材権利は残す。
- PR-201 (REQUIRED): REDUCE / 通常merge/rebase・競合確認、旧exact-CAS強制なし。
- PR-106 (REQUIRED): RETAIN / credentials storeとno plaintext fallback。
- PR-107 (REQUIRED): RETAIN / durable cleanup/account isolation、startup snapshot再利用。
- PR-108 (REQUIRED): VERIFY / Windows DLL保護の現行実装確認後必要箇所のみ。
- PR-402 (REQUIRED): RETAIN / typed diagnostic redaction全sink。
- PR-401 (OPTIONAL): REDUCE / SDK tests再利用、固有modの軽量fixtureのみ。
- PR-501 (OPTIONAL): REDUCE / #1212/#1143を再実装しない。残存画像budgetのみ。
- PR-502 (OPTIONAL): REDUCE / #1175/#1212のpaint-only/hidden allocatorを再実装しない。
- PR-601 (OPTIONAL): REDUCE / 既存gateway回帰を使い、atomicity残差確認。
- PR-602 (OPTIONAL): RETAIN OPTIONAL / 明示Force Syncのみ。
- PR-701 (OPTIONAL): REDUCE / #1195/#1356/#1065/#1319を再実装しない。soundboard/通知出力残。
- PR-702 (OPTIONAL): VERIFY / PiPは2視聴と別、既存viewport確認。
- PR-703 (CONDITIONAL): REDUCE / NVENC上流PR監視、#1363切替は再利用、staging残差のみ。
- PR-801 (OPTIONAL): REDUCE / outgoing cleaner・reply SDKを優先、PinDMs/zoom/コピー/signed URL残差。
- PR-802 (CONDITIONAL): REDUCE / alternative/preview/placementをSDK、明示翻訳brokerのみ必要時。
- PR-803 (OPTIONAL): RETAIN OPTIONAL / bounded batch download。
- PR-901 (REQUIRED): REDUCE / #1362を再実装しない。Windows IME、search normalization、accessibility残。
- PR-902 (OPTIONAL): VERIFY / upstream reduced motion・member generation残差のみ。
- PR-1101 (REQUIRED): RETAIN / updater provenance・package安全性。
- PR-1102 (REQUIRED): RETAIN / 昇格・公開は別承認。旧receipt条件はADR-DEV-001優先。

main昇格・公開は別承認。実機未確認と重大安全性を区別する。
