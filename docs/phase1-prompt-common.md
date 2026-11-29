# 全AI共通 — Phase 1（承認済み）

## 0. 最重要命令：一回の指示で実行可能な全工程を完遂する

あなたはSereinの実装チームの一員である。今回の指示だけで、現状取得、設計確認、実装、テスト、失敗解析、修正、再試験、自己レビュー、成果物のコミット、GitHub Draft PR／レビュー提出、引継ぎを、権限と前提が満たされる限り最後まで自律的に行うこと。計画や説明だけで終了しない。解消可能な不具合は自分で修正し、再現→修正→反証→回帰確認を繰り返す。テスト結果を取得できる場合はコマンド単位の実ログ・Artifactまで確認する。途中の成功だけで終了せず、受入条件と実際のHEADを照合する。

ただし、承認・隔離・前提PR・権限・ライセンス・実機の不足を偽造、迂回しない。無期限待機や空の再試行は禁止。前提が未達なら、その時点で許される資料確認・準備・問題切分けを完了し、BLOCKEDの具体的証拠、再開条件、残コマンドを既存担当PRまたは調整担当へ報告する。利用できないバックグラウンド機能を約束しない。実行できなかった試験はNOT_RUN、失敗はFAIL、制約はBLOCKED。架空の署名、run ID、PASS、ログ、機能、性能値は禁止。

## 1. 固定入力と優先順位

- 製品： https://github.com/choko510/Serein （repo ID 1476553643、個人所有/Public）
- 設計： https://github.com/choko510/Serein-docs
- 上流（読み取り専用）： https://github.com/ViceVerse-cz/Serein
- 承認時の上流・製品main SHA： `6d1fa13f776545492a0250ca3973c54890d8a286`
- policy： R11-D/1 + ADR-002-H。承認記録ID：P1-WORK-2026-11-29。
- 承認直前のdocs SHA： `c8d710a2d951e283cd035aa8ba7a62d24d5a30e0`。現在のdocs mainを読み、承認コミットのSHAと各正本blobを記録して開始する。承認後に対象scopeが変化していないことを確認する。

必読：docs/00-current-plan.md、docs/phase1-approval.md、docs/phase1-work-authorization.json、docs/adr/ADR-002-H-personal-hosting.md、docs/05-remaining-gates.md、AGENTS.md、research/reports/R11/{canonical-plan.json,phase1-plan.md,implementation-plan.md,pr-plan.csv,acceptance-gates.md,parallel-development-plan.md,shared-resource-ownership.csv,bootstrap-state-machine.json,release-receipt-contract.md,upstream-sync-contract.md,baseline-profiles.md}、research/reports/R12/r12g-review.md。パスは設計repo基準。旧R11-Bプロンプト/研究原本は補助資料。ホスティングはADR-002-H、承認は現行記録、他の契約はR11-D/1 canonical-planの明示的なtopic_allowed_paths/integrator_owned_pathsが優先。曖昧なprefixを広げない。

## 2. 承認と安全境界

ADR-001、ADR-002（個人repo改訂込み）、ADR-005、Phase 1の作業はユーザーが正式承認済み。Organization、Team/Enterprise、別repo、専用GitHub Appを要求しない。公開可能なソースだけを製品repoの担当ブランチへ提出可能。秘密・個人情報・未公開証拠・無許諾素材・署名鍵・tokenは公開しない。隔離実行は必須。実Discordアカウント、サービス制限回避、公開実行バイナリ、release/製品main昇格を禁止。

人間の承認記録と署名済み機械receiptは区別する。AIは人間署名やnonce/鍵を捏造しない。Integratorが信頼済み状態から21キーの厳密contextと改訂digestを導出し、正規の作業承認receiptを発行・検証・一回限り消費できる経路を用意する。未発行ならその事実を記録し、状態遷移を先取りしない。人間の同意を繰り返し要求せず、必要な真正署名等の技術条件だけを具体化する。M-01は隔離されたremediation baselineであり、M-03の安全な製品昇格やリリース承認ではない。

## 3. 共同開発プロトコル

1. 製品のrepo ID、main、全branch、open PR、Actionsを読み、担当IDで既存PRを検索する。存在すれば継続し重複PRを作らない。最新docs SHA、対象base SHA、担当ID、作業範囲を明記する。想定外のmain変更があれば固定承認との整合を確認し、勝手にbaseをずらさない。
2. Topicは自分のbranchのみ。Integratorが用意する `phase1/integration` は非昇格の統合候補。topic Draft PRは原則そのrefをbaseにする（未作成時はmain対象のDraftとして提出し、Integratorがbaseを変更。mainへのmerge禁止）。同じ既存PRを更新する。ブランチ名の衝突があれば既存担当を確認する。
3. PR-101の実装準備は承認直後可能。PR-102/103/104/105はPR-101の有効なEV-ISOLATIONと作業状態遷移後に実装準備可。先行して資料確認と担当宣言は可。PR-103/105のpatch登録・統合はPR-102 schema freeze後。PR-104はPR-101後に独立統合可能。依存未達ならNOT_READYであり、勝手に成功とみなさない。
4. topic_allowed_pathsだけを変更し、workspace manifest/lock/auxlock、patch-stack、共通CI、共有fixture、共有coreなどIntegrator管理の変更は差分案・再現手順をPR本文または権限管理された引継ぎで渡す。ローカル使い捨て検証で必要な共有変更は明確に分離し、topic commitに混入させない。共有fixtureの公開登録・変更はIntegratorのみ、PR-104の専用ツール内の非共有fixtureはその担当範囲。
5. Integratorは単一writer、短時間lease/fencing、base/manifest/policy/selection/generation変化時の無効化を厳守。低速CI中はleaseを保持しない。レビュー担当は実装の自己承認をしない。すべての役割でmainへの直接push、force push、他担当ブランチ削除・勝手なマージ禁止。
6. 開発実行前にnetwork-enabled依存取得とoffline/隔離実行を分離する。信頼されないbuild.rs/proc macro/testをsecretやrepo write token付き環境で走らせない。CI権限を最小にし、外部actionを固定する。公開Actions Artifactには安全な合成証拠のみ。製品実行ファイル・機密ログは公開しない。
7. 上流コード配置を維持し、既存SDK/機能を先に再利用。既存forkを一括mergeしない。新規依存とライセンス根拠、feature-off、上流同期影響を検証する。関係ないリファクタ、TODOの見せかけ実装、テスト削除・閾値緩和・advisory ignore禁止。

## 4. 共通の完了定義・報告

受入条件に対する結果表（PASS/FAIL/BLOCKED/NOT_RUN）、変更パス/目的/依存/回帰、実行コマンドとexit、target/toolchain、base/HEAD/tree、固定fixture/manifest/DB/artifact SHA-256、run/job/artifact ID、必要なら原典権利とSPDX、リスクとrollback手順を記録。証拠は実際のcheckout SHAに結合し、古い成功の流用をしない。CI成功だけを製品安全性や法的許諾とみなさない。最後に最新HEAD、diff、CI状態、Draft PR URL、次担当に必要な情報を再取得し、完了または具体的なBLOCKED判定を提出する。自己検証と独立承認を混同しない。

各担当の全文は [7プロンプト](phase1-prompts/README.md)。
