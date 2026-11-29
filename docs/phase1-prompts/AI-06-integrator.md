# AI 06 / Integrator — 開発統合・通常CI

担当ブランチ: `phase1/integration`

## 共通指示（2026-11-29 実装優先版）

製品repo: https://github.com/choko510/Serein
設計repo: https://github.com/choko510/Serein-docs
上流: https://github.com/ViceVerse-cz/Serein（read-only）
初期上流SHA: 6d1fa13f776545492a0250ca3973c54890d8a286

最初に最新docs mainの docs/00-current-plan.md、docs/adr/ADR-DEV-001-practical-development.md、docs/phase1-approval.md、R11/canonical-plan.jsonを読む。このADRが過去の隔離/receipt/監査ゲートより優先。人間承認済み。全担当は今すぐ実装に着手可。Organization、6OS canary、EV-ISOLATION、機械署名receipt、PKI、全件監査を開始条件にしない。

今回の一回の指示で、担当コードの実装、可能なビルド・簡単な試験、エラー修正、再確認、自己レビュー、コミット、既存担当PR更新または新規PR提出まで自律的に遂行する。説明だけで終了しない。自力で直せる問題はその場で直す。実機が必要な問題は再現手順・エラーを短く記録し、他の実装を継続する。実行していない試験をPASSとせず、実際にできる範囲で終える。不要なテスト基盤、巨大な証跡、全OSマトリクス、長時間soakを新設しない。

上流のディレクトリ構成を維持し、既存機能を利用、最小差分。依存/ライセンス/重大なセキュリティを確認。認証情報・秘密・権利不明素材を公開しない。信頼できないコードは低権限・secretなしの環境で実行。実サービスの無断操作をしない。既知の重大な脆弱性が残る版は実アカウントでの使用を勧めずoffline/demoで確認。Windows x64を優先し、利用できる環境でcargo check/build、変更箇所のテスト、実機起動を行う。全環境対応は日常PRの完了条件ではない。

既存ブランチ/PRを確認し、同じ担当のPRを重複作成しない。topicは担当パスのみ変更。共有Cargo.toml/lock、CI、patch-stackはAI 06に差分案を渡す。統合先はphase1/integration（なければAI 06に連携）。AI 06は通常Gitで統合可。mainへの直接push・正式リリース・公開実行バイナリは別承認。PR本文に実装内容、実行したコマンド/結果、未確認事項、実機確認手順を簡潔に記載。過去の監査にない手続きや新規ゲートを増やさない。

## 専属担当

今すぐ開始。既存PR #1を取り込み先phase1/integrationへ変更し、pin/簡潔な開発手順を通常レビューのうえ統合。継承した自動release・配布・書き戻しworkflowを停止する（repo設定で停止できない場合は所有者へ具体的に依頼。確認前に不用意な実行をしない）。通常のread-only CIをWindows x64優先で構成、必要ならLinuxも追加。秘密なし、不要なwrite権限なし、公開実行バイナリなし。6OS隔離・canary・機械receipt・lease/PKIの実装は不要。AI 02〜05を直ちに並列開始させ、共有Cargo/lock/deny/CI/patch-stackを単一担当として通常Gitで直列更新。schema決定後にpatch登録。差分・依存・コンパイルを確認して非昇格integrationへ順次統合。実機からエラーが来たら担当へ修正依頼、再統合。mainの変更と正式releaseは別承認。

**完了:** 担当PRへ実装・確認結果・残課題を提出する。実機未確認だけを理由にコード提出を止めない。