# R11-D/1 — Security Floor, Baseline & Emergency Profiles (未承認)

正本: [`canonical-plan.json`](canonical-plan.json) (`R11-D/1`)。R12C-04 / R12C-05 / R12D-02 / R12E-01 の是正契約。

## プロファイル区分 (`U / S0 / S1 / X / M / E`)
| Profile | 位置づけ | 必須構成と安全不変条件 |
|---|---|---|
| **`U`** | 研究用Pinned Upstream | 無改変Serein (`6d1fa13f`)。0 PR・脆弱依存を含むため隔離環境のみ。昇格・`restoreNormalProfile` 禁止。 |
| **`S0`** | **`M-03` 必須セキュリティ床** | `PR-101..108`, `PR-201`, `PR-402`（Phase 1–3・`M-03` 止まり、公開不可）。`F21.2` の段階プロバイダ閉包によりPhase 9/11 PRを含めない。`PR-106` が未検証Updaterを完全無効化 (`SEC-UPDATER-OFF`)、`PR-107` が未検証拡張経路を無効化/隔離 (`SEC-WASM-OFF`)、`PR-108` がWindows DLL保護 (`SEC-DLL`) を `M-03` 前に確立。 |
| **`S1`** | 通常製品ベースライン | `S0` ＋ `PR-901`（日本語IME安全UX）＋ `PR-1101`（署名Updater/Package）＋ `PR-1102`（リリースreceipt）。任意機能要求は拒否（`X` を使用）。未選択の拡張基盤 (`PR-401`) や任意UX (`PR-902`: Busy/検索) は含めない。 |
| **`X`** | 拡張製品 | `S1` ＋ 明示選択された `OPTIONAL`/`CONDITIONAL` バンドル。拡張/Mod (`PR-801..803`) を選択した場合のみ `PR-401` (`M-04`) を閉包に含める。 |
| **`M`** | 保守同期 | `S1`/`X` の通常上流同期（全回帰ゲート実行）。 |
| **`E`** | **緊急セキュリティリリース** | `S0` ＋ 必須上流セキュリティ修正 ＋ `PR-1101`/`PR-1102`（任意機能要求不可）。非必須UX (`PR-901`, `PR-902`)・任意拡張・24h soak/ハードウェア一括ゲートを明示的な逆閉包撤回で除外可能。**セキュリティ・ライセンスゲートの免除は0件**。記録済み承認ベースライン/緊急リリースからのみ `restoreNormalProfile` で `S1`/`X` へ復帰可能（未開始状態からの復帰は拒否）。 |

## Capability Allowlist (`M-03 / S0`)
- 許可: コア通信 (`F01`), 上流DSP (`F10`), 日本語FTL (`F20`), 暗号更新 (`F21.1`), OS keyring/`session-only` (`SEC-CREDENTIAL`), アカウント分離キャッシュ (`SEC-CACHE`), 中央redaction (`SEC-REDACTION`), Windows DLL保護 (`SEC-DLL`)。
- 明示無効化（negative test必須）: 未検証Updater (`SEC-UPDATER-OFF`), 未検証拡張実行経路 (`SEC-WASM-OFF`)。Phase 9以降の要件を `M-03` で達成済みと数えない。
