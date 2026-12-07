# R20 — Serein-Stereo differential and audio architecture audit

2026-12-08 JST / **PARTIAL_STATIC_AUDIT / DRAFT / NOT ADOPTED**. 全branchのgraph差分とtree blob inventoryは取得済み。対象ソースの重点監査、Opus tag共通ファイル照合、外部CI観測、system libopusのみの合成音声実験を実施。全hunkの意味監査、原典配布archive SHA256、fork build/実機は未完。採用決定やEVIDENCE_READYではない。

## Fixed inputs
| repository | ref | SHA |
|---|---|---|
| Serein-docs | main | dec7fd937d0ca01c84bb906f16ee219834d5e585 |
| Serein-Stereo | main | 7ad08cf82a7ec412dbf93c02ff5307ed4f93c336 |
| Serein-Stereo | feat/voice-opus-1.6.1-stereo | c67a930c7aba440bf1d988cf7a96dc331ce74fec |
| Serein | main | e1b6e32facf34e40e3647d4df590e64d88073670 |
| Serein | feat/stereo-microphone | d190a27090f9d9ccd332e0a0b2945697e0e019ba |
| NuSerein | main | a72640b9d1c7d595d956e68fc990b187f58950b8 |
| Nivra | main | 53f89bf4f7e2a64f3d57093ab505716ac163ae37 |
| Serein vs Stereo (both refs) | merge base | 76df5f69692c3c484b76cf9b3e18ccaeeaddf4c3 |

Stereo mainは12/7事前SHAと一致。対象branch 2本、main 11 ahead/23 behind、feature 16 ahead/23 behind。非merge main 8、feature累計13（追加5）、merge 3。これらはgraph固有であり機能数ではない。初回fork親59925a0fcd5b0ceeecd96e8e7e86fe4c8b860590。mergeの第二親は11dc638fe5d5cd688a1197278d95c1d220bc3d77、42d7fc725e2aea0c76c3d55c5a400a878f8aa751、76df5f69692c3c484b76cf9b3e18ccaeeaddf4c3。上流祖先に存在する起動・フォーラム・IMEなどは再採用しない。merge競合解消の全hunk審査は未実施。

## Main result
- **最優先候補**: stereo受信（通話・Go Live）とlinked limiterを独立した共通PCM契約にする。Studio stereo captureは本家の未統合branchが存在するため先に同等性を確認する。
- **安定性**: bounded jitter/resume、DAVE rosterより先にSSRCが届く競合、重複VOICE_SERVER_UPDATEを別patchに。DAVE membership/decryptを絶対に緩めない。
- **Opus**: Xiph v1.6.1 tagと共通415 blob全一致、相違0、vendor-only 14、tag-only 340。release archiveそのものは未照合。DNN省略をDRED等の実装と混同しない。
- **音質**: パネルのbitrate cap/complexityは小さく移植可能。Maximum 510kbpsとFEC切替は上流既存。+60dB boost、pan/8D、packet duration設定はそのまま採用しない。
- **その他**: Windows OBS/権限エラー、rosterの大規模化、server deafen、診断を独立評価。forkロゴ・updater/releaseはコピーしない。

## Census
GitHub REST GET branches/pulls?state=all/releases/actions/runs/compare/git/trees?recursive=1を利用。対象branch一覧は上記2本、PR 0、release 0、Actions 15 runs。compare file cap=300のためtree差分へ切替: merge base→main 503 blob paths (vendor 441、その他62)、main→feature 9 paths。両branch tree 2300 blobs、上流1883、祖先1858、Nu1930、Nivra1424。いずれもtruncated=false。差分CSVに全pathとblobを保持、同一blobと意味等価を分離。比較先の全branchの音声意味監査は未完。Nu branches: main, feat/server-user-gif-images, integration/perf-and-gif-installer, perf/active-cpu-hotpaths, perf/idle-cpu-wakeups, perf/resident-peak-ram; Nivra mainのみ。上流30 branches（main・stereo-microphone・separate-media-output等を含む）、未統合branch横断はstereo-microphoneのみ重点確認。

## Existing plan
AGENTS、README、charter、upstream strategy、research README、現行plan、ADR-DEV-001、phase1共通、remaining gates確認。R01/R02/R03/R06/R07/R08/R09/R10/R11/R14/R15/R16/R17/R18/R19の関連資料を重点参照（全R01–19文書の再読ではない）。R11 audio-video設計は既存DAVE/DSP維持、R15 VOICE-JITTER/VOICE-DEVICEの残差比較、R16 dependency/security閉包、R19 Fluent/IME、R17性能測定の制約を継承。ADR-DEV-001に従い通常のcargo check/testとWindows実機確認を優先し、新規大規模基盤・形式ゲートを作らない。

## Verification
[verification-results.json](R20/verification-results.json)参照。mainのnative-clientとNix CI成功、nightly release 4件失敗。native-clientはWindows x64/ARM、Ubuntu、macOSのcheckおよびxtask check成功を観測したが個別音声testログは未確認。feature HEADのCI成功は確認できていない。ローカルcloneはDNS失敗、cargo無し、system libopus 1.5.2を利用した合成信号のみ。実Discord/OBS/実機はnot run。

## Deliverables
[commit-inventory.csv](R20/commit-inventory.csv) / [feature-delta.csv](R20/feature-delta.csv) / [audio-pipeline.md](R20/audio-pipeline.md) / [opus-audit.md](R20/opus-audit.md) / [upstream-overlap.csv](R20/upstream-overlap.csv) / [performance-review.md](R20/performance-review.md) / [security-license.md](R20/security-license.md) / [adoption-plan.md](R20/adoption-plan.md) / [verification-results.json](R20/verification-results.json).

## Sources
[main compare](https://github.com/ViceVerse-cz/Serein/compare/e1b6e32facf34e40e3647d4df590e64d88073670...BuuDevOff:7ad08cf82a7ec412dbf93c02ff5307ed4f93c336), [feature compare](https://github.com/ViceVerse-cz/Serein/compare/e1b6e32facf34e40e3647d4df590e64d88073670...BuuDevOff:c67a930c7aba440bf1d988cf7a96dc331ce74fec), [main to feature](https://github.com/BuuDevOff/Serein-Stereo/compare/7ad08cf82a7ec412dbf93c02ff5307ed4f93c336...c67a930c7aba440bf1d988cf7a96dc331ce74fec), [native CI](https://github.com/BuuDevOff/Serein-Stereo/actions/runs/47447360717), [Opus source](https://github.com/xiph/opus/tree/v1.6.1). No external write, no product change, no merge.
