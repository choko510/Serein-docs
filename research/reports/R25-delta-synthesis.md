# R25-B — 差分統合（提案）

**INPUT_INTEGRATION_COMPLETE / PARTIAL_EVIDENCE / PROPOSED**。2026-12-08 JST。入力不足を解消。既存承認・ADR-DEV-001は変更しない。

- R20 [#27](https://github.com/choko510/Serein-docs/pull/27) `8b0b6b9704451674dd6ce2e187cb2aab29791ead` — PARTIAL_STATIC_AUDIT
- R21 [#26](https://github.com/choko510/Serein-docs/pull/26) `98c89148448ae545a53d5e82772083ec695ca211` — PARTIAL_STATIC_AUDIT
- R22 [#28](https://github.com/choko510/Serein-docs/pull/28) `43c4ae747f8aa94752b00270d04064a8150f533a` — PARTIAL_STATIC_REBASELINE
- R23 [#29](https://github.com/choko510/Serein-docs/pull/29) `1a6a97cd896ec7c602b973aa091b772d96786e5f` — PARTIAL_ECOSYSTEM_EVIDENCE
- R24 [#24](https://github.com/choko510/Serein-docs/pull/24) `889b09778ec93ff49cafbc5830c2243eddf61e41` — PARTIAL_SOURCE_AUDIT

## 結論

製品main `ffcf4ce369a3e9ee71365220eb1e882c8a8b9fbf`、上流 `e1b6e32facf34e40e3647d4df590e64d88073670`（41 behind、独自0）。製品#1はclosed/unmerged、phase1/integration未観測。既存日本語側branchは本家との重複を確認してから扱う。製品main更新・公開は別承認。48既存Feature、25既存PR、79候補（Nu42/Stereo21/その他16）を対応付けた。11件のPRを縮小提案、全廃止0。日本語252キー、画像縮小、hidden eviction、paint-only、Stage、2配信、startup snapshot、native SDKを再実装しない。2配信は4配信やPiPではない。日本語の分類は静的選択証拠であり実機品質保証ではない。

NuはA1局所候補優先、A2対象試験、B計測後、C/D保留・非採用。cache最終96/96MiB。Stereoは受信L/R、Go Live、jitter/resumeを分離。Opus原典415 blob一致はarchive/binding完全性の証明でない。Studio・packet selector・8Dは保留。その他YapFast+692、Nivra/dsrp main不変、Vencord+29、Equicord+84、BetterDiscord+24、新規10 fork ID、207旧default未更新。GPL由来コード直接移植なし。暗号・資格情報・cleanup・redaction・素材権利・配布安全性は残る。

[48 Feature](R25/feature-adoption-delta.csv) / [25 PR](R25/pr-plan-rebaseline.csv) / [79候補](R25/candidate-crosswalk.csv) / [manifest](R25/input-manifest.json) / [実装計画](R25/revised-implementation-plan.md) / [担当フルプロンプト案](R25/updated-agent-prompts/README.md) / [残検証](R25/remaining-verification.md)。

既存の研究原本・canonical plan・承認済みプロンプトは維持。R25-Bを承認前の新正本にしない。各入力PRの主報告・全補助ファイルの完全精読や全hunk、実機は未実施。主要候補台帳・PR報告を対応付けた統合提案。外部repo書込み、製品変更、peer PRマージなし。
