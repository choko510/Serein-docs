> **現行運用:** [ADR-DEV-001](adr/ADR-DEV-001-practical-development.md) により以下は歴史的研究ゲート・将来の参考課題。全6OS隔離/receipt/形式監査は通常開発の開始・統合条件ではない。既知の重大セキュリティ・権利問題は優先修正。実機未確認の範囲は明記し、正式公開は別判断。

# Phase 0 残作業台帳 — 統合時点

これは未完了証拠の移管であり、合格判定・採用承認ではない。R11-D/1 [canonical plan](../research/reports/R11/canonical-plan.json) がゲートの正本。R12-G [独立監査](../research/reports/R12/r12g-review.md) の技術開始ブロッカーは0。**人間承認済み（BLK-01の人間条件解消）**。機械receipt発行・消費と隔離実証は実装時に実施。製品repo選択済み、Organization要件撤廃。 [現行承認](phase1-approval.md)。実行結果の回収が必要な R13 は [PR #11](https://github.com/choko510/Serein-docs/pull/11) を継続。新しい包括調査は追加しない。

## 正本のゲート

| ID | 適用段階 | 残件 | 状態 |
|---|---|---|---|
| BLK-01 | PHASE1_START_BLOCKER | R12独立監査完了と人間によるADR承認 | 旧設計監査完了／人間承認済み（機械receiptは実装時） |
| BLK-02 | SECURE_PROMOTION_BLOCKER | crypto-bigint >=0.7.6連動更新＋DAVE/MLS T01試験＋strict cargo-audit/deny PASS | 未実証／段階ゲート |
| BLK-03 | RELEASE_BLOCKER | CC0/MIT素材差替＋自動SBOM/NOTICE生成＋artifact全件スキャンPASS | 未実証／段階ゲート |
| BLK-04 | FEATURE_IMPL_BLOCKER | tri-state起動＋route lease/socket retire ACK＋T02–T04パケット漏れ否定試験 | 未実証／段階ゲート |
| BLK-05 | FEATURE_IMPL_BLOCKER | LGPL構成(B15)比較またはGPLv3 ADR＋法務確認、shaderは独立実装 | 未実証／段階ゲート |
| BLK-06 | FEATURE_IMPL_BLOCKER | 原典ライセンス・SHA-256 manifest・再配布権利の確認 | 未実証／段階ゲート |
| BLK-07 | SECURE_PROMOTION_BLOCKER | T11 account/epoch/key結合テスト合格 | 未実証／段階ゲート |
| BLK-08 | SECURE_PROMOTION_BLOCKER | T05合成sentinel漏洩否定試験合格 | 未実証／段階ゲート |
| BLK-09 | ISOLATION_AND_PROMOTION_BLOCKER | fail-closed隔離runner構築＋macOS/Windows製品ビルド＆テストPASS | 未実証／段階ゲート |
| BLK-10 | RELEASE_BLOCKER | 実機runnerでのR08基準合格・全子プロセスRAM/VRAM記録 | 未実証／段階ゲート |
| BLK-11 | RELEASE_BLOCKER | 全主要OS/IMEでの変換Enter非送信・preedit位置・undo/accessibility合格 | 未実証／段階ゲート |
| BLK-12 | RELEASE_BLOCKER | OS別配布・署名・特許リスクの法務確認完了 | 未実証／段階ゲート |
| BLK-13 | FUTURE_VERIFICATION | Phase 5低侵襲最適化で目標未達時のみ実測 | 必要時のみ |
| BLK-14 | FUTURE_VERIFICATION | 採用候補に直接関係する範囲のみオンデマンド確認（全数再調査不要） | 必要時のみ |
| BLK-15 | NO_FURTHER_RESEARCH_REJECTED | 非採用決定済みのため追加調査不要 | 非採用・再調査不要 |

## 調査別引継ぎ

| ID | 残作業・限界 | 移管先 |
|---|---|---|
| R01 | 全意味監査、macOS gateway不安定、独立build/runtime | R13; PR-101/102/201; BLK-09 |
| R02 | 省略patchの意味・個別候補採否、全CI、実行、権利 | R15/R16; 選択機能PR; BLK-06/09 |
| R03 | 7 extension binary未精査、PROTECT・PiP runtime、権利 | R15/R16; BLK-04/06; 選択機能PR |
| R04 | BetterDiscord残りソース、意味重複、設定/権限/実動作 | R18; 選択Mod PR; BLK-06 |
| R05 | 実機測定、GPL境界、候補実測 | R17; BLK-05/10/13 |
| R06 | 依存到達性、配布物/素材/codec rights、strict audit | R16; BLK-02/03/05/06/12 |
| R07 | 広範囲Core/cache replayと実上流更新、実保護ルール | PR-102/201; BLK-09 |
| R08 | native共通fixture、noise資格、17 scenario測定 | R17; PR-104; BLK-10 |
| R09 | 実行到達性、資格情報/cache/redaction/crypto/worker負試験 | R16; BLK-02/04/07/08/09 |
| R10 | 全数census不足はR14で補完、候補だけ意味確認 | R14/R15; BLK-14 |
| R11 | 人間ADR/作業承認済み、後工程の実証 | BLK-01; canonical gates |
| R12 | R12-G技術開始条件0、人間承認記録済み、実環境未検証 | BLK-01; PR-102/201 |
| R13 | 継続実行中: native isolation、full build、FFmpeg、fuzz、ログ・artifact回収 | PR #11; R13 automation; BLK-09 |
| R14 | 2 inaccessible ID、未知branch数、候補限定精査 | BLK-14; 選択機能PR |
| R15 | 238 parse error、全hunk意味/merge/supersession未確定 | BLK-14; 選択機能PR |
| R16 | deny retry回収、DAVE/MLS reachability、rights、実artifact | BLK-02/03/05/06/12 |
| R17 | 85 native scenario NOT_RUN、GPU/IME/audio/soak、比較条件 | BLK-10/13; PR-104; 性能ゲート |
| R18 | full product runtime未実証、no-op mutation結果、833 row意味レビュー | 選択Mod PR; BLK-06/14 |
| R19 | 実IME/描画/RAM/accessibility/OS runtime | BLK-11; PR-901 |

各原本の個別FAIL/BLOCKED/NOT_RUN、件数、証跡を優先する。ここでは全未確認を新しいPhase 1開始条件にしない。未回収runは未回収のまま記録し、Artifact有効期限後は固定SHA・ハッシュ・manifestと再現手順を利用する。元PRの履歴は削除しない。

## R25-B 増分研究の残件

[残件一覧](../research/reports/R25/remaining-verification.md) / [固定入力](../research/reports/R25/input-manifest.json)。入力不足は解消。新規候補の権利、暗号、実機、意味等価性は部分未確認。採用候補に限定して実装時に確認。日常開発の開始ゲート追加なし。
