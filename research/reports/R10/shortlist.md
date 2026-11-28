# R10 — Shortlist (provisional, no adoption)

R01–R09の報告が未統合のため重複は暫定。優先順は保守性、安全性、軽量性。すべて not run / defer until ADR。

| 優先 | 候補 | 区分 | 提案 | 根拠 / 重複 |
|---|---|---|---|---|
| P0 | Discordo viewport/state tests | A | reimplement synthetic regression cases | E07 / R08; GPLコードをコピーしない |
| P0 | DHAT / wgpu診断 | A/B | profiler feature候補 | tech; R05/R08; dependency pin適合要 |
| P0 | Vesktop IPC validation concept | A/B | 既存host境界のテストに反映 | E10 / R09; GPLコピーなし |
| P1 | Rustcord image budget + in-flight | B | 現行cacheと比較後に局所再実装 | E06 / R02,R05; MIT notices・署名URL安全性 |
| P1 | Niri timestamp regression | A | 上流実装のテストを優先、再移植しない | E03 / R01,R09 |
| P1 | Independent cache settings | A/B | 上流同等の回帰検証、差分あれば別ADR | E04 / R02,R05 |
| P1 | SereinModded tick / dither extension | A if existing API | SDK適合・fuel/memory/disable検証 | E01/E02/E11 / R04; host変更はCで保留 |
| P2 | IPC worker, image decoder limits | B/C | 既存依存で同等能力確認後、必要部分のみ | tech / R05,R09 |
| P2 | Linux composer/shortcut/animated WebP | A/C | 上流PR merge/patch-id照合→残る修正のみ | branch table / R01,R02; Japanese IMEは別実機検証 |
| P3 | GPUI / CPU backend | D | 別PoCで比較、mainへの採用保留 | E05, tiny-skia / R05; 全面UI移行不可 |
| P3 | allocator / salsa / alternative WASM | B–D | 先に実測・既存依存を確認 | tech; 未精査 |
| reject as feature | SereinDPI unrelated restriction bypass; bulk fork merge; archived unknown | D | 非目標・保守リスク。同期workflowの検証パターンだけ参考 | E12 / R07 |

## Gate details
- P0テスト: テスト専用crate/fixture、fake gateway/no account、prepend時anchor維持・duplicate fetchゼロ・auth fail閉塞・未知IPC sender拒否。CI実行未確認。GPL参考コードを直接転記しない。
- Rustcord: image cache adapterのみ、account separation、host/redirect allowlist、署名URL失効時の扱い、disk budget/in-flight/decoded frame byte caps、キャンセルとcache破損、logout purge。feature-offで上流挙動、R08で5回測定。既存実装が満たすなら採用不要。
- Tick/dither: 既存SDKだけで実現できることを証明、host変更なし、WASM fuel/memory/time、no network/secrets、非表示時停止、失敗したら無効化。外部素材・パッケージライセンス確認。無効化で元テーマ復帰。起動時描画が速くなるとは主張しない。
- Niri/IME/shortcut: OS/desktop別fixture、Linux niri以外で動作不変、Windows IME preedit/commit/Enterが二重送信しない、アクセシビリティ tree/keyboard navigation。既存修正を上流に残す。
- Sync: R07で同期失敗時の停止、CIと性能/security、rollback、2回の歴史的replay。mainへの自動push・CI削除を採用しない。外部書込なし。
- 未確認事項: 個別commit patch-id、上流PRのmerge状態、非main 262 refs、真の全forkページ、各repo CI/issue、依存・帰属、性能。これらを満たすまでR10はPARTIAL。
