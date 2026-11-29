# R12 — 独立反証監査・Phase 1開始判定（中間報告）

監査対象: R11 PR #18, `f209330ec51216fea7e2471a213cbbacccf5c38d`。入力PR #1–17のHEADは全17件一致。R11・main・製品コードには変更しない。

## 判定
- Research Evidence Integrity: PARTIAL
- Architecture Maintainability: CONDITIONAL
- Implementation Plan: NOT_EXECUTABLE
- Phase 1 Readiness: NOT_READY

これはR12終了条件を満たしたとの宣言ではない。確認できた反例だけで現行計画の開始承認を否定する。指摘20件（P0 2、P1 11、P2 6、P3 1）。確認済み欠陥とリスクは findings.csv の status で区別する。

## 主要な反証
1. PR-101は厳格依存監査・replayを共通マージ条件とする一方、それらを提供するPR-102/103はPR-101の成立を必要とする。隔離bootstrap refと安全な製品昇格を分離する。隔離は既知脆弱性の免除ではない。
2. PR-1101はPhase 10の実証結果を直接要求しない。Phase 3/10を機械可読のマイルストーンとし、release対象SHAで再検証する。
3. 48ノード・80依存エッジ・8 couplingエッジのうちF21への10エッジは未定義。自己validatorはF21を除外する。CSVとJSONのエッジ差は0だが、両者が同じ欠陥を持つ。
4. PR-103のpatch-stack登録はPR-102のスキーマを必要とする。共有manifest、lockfile、workspace、adapter、hook、workflow変更は統合担当が直列化する。並列開始と並列マージを区別する。
5. source-to-feature-map.csvは41データ行（ヘッダ込み42行）。集約行であること自体は欠陥ではないが、元候補全体に対する採否・重複・上流既存・保留・未確認の追跡可能性は未証明。
6. 上流のdesktop defaultはdevelopment-dataを含む。no-default-featuresを上流同等構成とみなさない。上流基準U、安全性修正済み基準S、独自機能付きXを区別する。
7. ローカルGit合成試験では同一treeの異なるcommit SHA、古いmainに対するCAS拒否、依存パッチ削除後の意味的不整合などを観測。最終統合commitそのものに必要な承認・検査を束縛する。実GitHub merge queue/protectionは未実証。
8. R08の17シナリオ×5クライアント=85セルを新製品の85シナリオと混同しない。17シナリオを候補・基準の10ペアで比較する場合、環境ごと340実行。実GPU・IME・音声試験は未実施。
9. 固定上流Cargo.lockでcrypto-bigint 0.5.5等を確認したが修正済み解決グラフ・暗号相互運用は未証明。バージョン変更だけで解除しない。
10. 上流PR #1190は観測時点でopen/unmerged、HEAD c363a04d3ea7540c82a997345984f84262ea8ad2。R11記載HEADとのドリフトあり。NVENCを必須基盤依存から切り離す。

## 独立試験と限界
- 17/17入力PRのHEAD一致。
- 依存CSV/JSON実データ独立解析。6種negative mutationをすべて拒否、正常fixtureを受理。
- ローカル合成Git 9観測/9期待一致。実Sereinの再生ではない。
- 16 ADR・5 Phase 1プロンプトを読解。48機能行・18 PR行を解析。ただし48機能すべての元ソース・履歴・実動作の独立確認は未完。
- 選択したActions 3 runのmetadataと3 jobのログを取得。artifactの生バイト・digest再計算・全コマンドのexit code再抽出は未完。
- R11全65ファイルの完全取得・精読、元validator実行、実Serein replay、全OSの隔離実行、暗号/ライセンス閉包、実機測定、全Mod/IME動作確認は未完。

## 修正提案
[R12補助成果物](R12/) の findings.csv、adr-review.csv、proposed-dependency-graph.json、proposed-pr-plan.csv、revised-recommendations.md、revised-phase1-prompts/、r11-revision-prompt.md を参照。提案は実際のR11修正・承認を意味しない。Phase 1開始前に基盤に関係するP0/P1を解消し、独立再検証する。保留機能固有の阻害条件は隔離研究を不要に停止しないが、既定構成への混入を検査する。

人間によるADR承認、製品名、実装repo、配布方針の決定は別条件として残る。製品実装・mainマージ・外部リポジトリ書き込みは行わない。
