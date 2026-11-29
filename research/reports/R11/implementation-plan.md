# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 11 Phase / 23 PR / 6 milestones
| Phase | 依存Phase | 実装PR | 完了条件 |
| --- | --- | --- | --- |
| PH-01 | 人間承認 | PR-101, PR-102, PR-103, PR-104, PR-105 | M-01 |
| PH-02 | PH-01 | PR-201 | M-02 |
| PH-03 | PH-02 | PR-106, PR-107, PR-402 | M-03 |
| PH-04 | PH-03 | PR-401 | M-04 |
| PH-05 | PH-04 | PR-501, PR-502 | 選択済PR＋必須PRの完了 |
| PH-06 | PH-04 | PR-601, PR-602 | 選択済PR＋必須PRの完了 |
| PH-07 | PH-04 | PR-701, PR-702, PR-703 | 選択済PR＋必須PRの完了 |
| PH-08 | PH-04 | PR-801, PR-802, PR-803 | 選択済PR＋必須PRの完了 |
| PH-09 | PH-04 | PR-901, PR-1101 | 選択済PR＋必須PRの完了 |
| PH-10 | PH-05, PH-06, PH-07, PH-08, PH-09 | 試験のみ | M-10 |
| PH-11 | PH-10 | PR-1102 | M-11 |

Phase 1は隔離・非公開の作業基盤。Phase 2は同期契約。Phase 3のM-03までは製品mainに昇格しない。Phase 4は最小境界。Phase 5–9はM-04から並行準備するが共有資源への書込は直列。Phase 10は選択閉包＋全必須ゲートを同一最終commit/配布物で実施。Phase 11 PR-1102は承認・配布receiptのみ。PR-1101のアップデータ・packageコードをPhase 9へ移したのでPhase 10より後のソース変更は禁止。必要ならPhase 10へ戻る。
## PRの区分
REQUIREDを除外不可。OPTIONAL/CONDITIONALだけ明示的な未選択を許す。CONDITIONALは証拠と人間承認が揃って初めて選択できる。EXPERIMENT_ONLYとOUT_OF_SCOPEは製品グラフから排除。PR単位の機能bundleを選ぶため、一機能の選択は同一PRの全機能、全hard依存、provider PR、PR前提、適用ゲートまで再帰閉包を取る。不要なbundleは分割して正本を更新する。M-10は全選択PRのgateとfeature requirementsを再検証する。
| PR | 区分 | 開始準備 | 統合前提 |
| --- | --- | --- | --- |
| PR-101 | REQUIRED | 承認済scope | 承認済scope |
| PR-102 | REQUIRED | PR-101 | PR-101 |
| PR-103 | REQUIRED | PR-101 | PR-102 |
| PR-104 | REQUIRED | PR-101 | PR-101 |
| PR-105 | REQUIRED | PR-101 | PR-101 |
| PR-201 | REQUIRED | M-01 | M-01 |
| PR-106 | REQUIRED | M-01 | PR-103 |
| PR-107 | REQUIRED | M-01 | PR-106 |
| PR-402 | REQUIRED | M-01 | PR-106 |
| PR-401 | REQUIRED | M-03 | M-03 |
| PR-501 | OPTIONAL | M-04 | M-04 |
| PR-502 | OPTIONAL | M-04 | M-04 |
| PR-601 | OPTIONAL | M-04 | M-04 |
| PR-602 | OPTIONAL | M-04 | M-04, PR-107 |
| PR-701 | OPTIONAL | M-04 | M-04 |
| PR-702 | OPTIONAL | M-04 | M-04 |
| PR-703 | CONDITIONAL | M-04 | M-04 |
| PR-801 | OPTIONAL | M-04 | M-04, PR-105 |
| PR-802 | CONDITIONAL | M-04 | M-04 |
| PR-803 | OPTIONAL | M-04 | M-04 |
| PR-901 | REQUIRED | M-04 | M-04, PR-105 |
| PR-1101 | REQUIRED | M-04 | M-04 |
| PR-1102 | REQUIRED | M-10 | M-10 |

PR-107は必須cleanup、PR-602は任意Force Sync。PR-106資格情報、PR-402redactionはM-03前。PR-702 PiPとPR-703 NVENC/captureは独立。後者は上流同等機能の実在と権利・実機証拠を要し、未選択でPiPを止めない。PR-803 downloadはPR-802 translation/workerから分離。
