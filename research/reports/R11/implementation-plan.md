# R11-D/1 — Implementation Roadmap (Supersedes R11-B — 未承認)

正本: [`canonical-plan.json`](canonical-plan.json) (`schema_version: 3`, `policy_version: R11-D/1`)。PR単位の正本は [`pr-plan.csv`](pr-plan.csv)、マイルストーン定義は [`milestone-contracts.md`](milestone-contracts.md) を参照。

## 変更要点（R11-Bからの改訂）
- **Phase 3 (`M-03` / `S0` 必須安全床)**: `PR-106`（資格情報＋未検証Updater完全無効化 `SEC-UPDATER-OFF`）、`PR-107`（アカウント分離キャッシュ＋未検証拡張無効化 `SEC-WASM-OFF`）、**`PR-108`**（Windows DLL保護 `SEC-DLL`）、`PR-402`（中央redaction `SEC-REDACTION`）を `M-03` 前に完了する。
- **Phase 4 (`M-04` / `PR-401`)**: 拡張/Mod選択時のみの **`OPTIONAL`** へ変更。非拡張Phase（`PH-05`, `PH-06`, `PH-07`, `PH-09`）は `PH-03` (`M-03`) に依存し、`PH-08`（拡張/Mods）のみ `PH-04` に依存する。
- **Phase 9 (`PR-901` / `PR-902` / `PR-1101`)**: `PR-901`（日本語IME `S1` UX）と `PR-902`（Busy/検索 `OPTIONAL` UX）を分離。署名Updater・パッケージングは `PR-1101` で完成させ、Phase 11 (`PR-1102`) はソース無変更の同一artifact承認receiptのみとする。
- **緊急セキュリティリリース (`E`)**: `M-03` (`S0`) ＋ 必須上流セキュリティ修正 ＋ `PR-1101`/`PR-1102`。非必須UX・24h soakを明示逆閉包撤回可能、**セキュリティ/ライセンス免除0件**。
