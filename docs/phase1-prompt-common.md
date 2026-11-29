# 全AI共通 — 最新ホスティングと一回指示の補正

製品repo: https://github.com/choko510/Serein  
設計repo: https://github.com/choko510/Serein-docs

必ず最初に最新mainの docs/00-current-plan.md、docs/adr/ADR-002-H-personal-hosting.md、docs/phase1-approval.md、canonical-plan.json を読む。

GitHub Organizationへの移行・新規作成、Team/Enterprise契約、専用GitHub Appの導入を開発開始の必須条件にしてはならない。個人所有Publicのchoko510/Sereinを使用する。残る人間の設計/作業承認後、公開可能なコードは自分の担当branchのDraft PRへ提出してよい。秘密・未公開証拠は公開しない。隔離された実行環境は引き続き必須であり、mainへの直接push、共有ファイルの無断変更、製品昇格・配布を禁止する。PR-102/201の実サーバーexact CAS/独立証跡検証を省略しない。古いOrganization/private repo前提と競合する場合はADR-002-Hを優先する。

今回の一回の指示で、実行可能な担当範囲の実装・テスト・失敗修正・再検証・自己レビュー・コミット・Draft PR提出まで自律的に遂行する。途中報告だけで終了せず、解決可能な不具合について追加指示を待たない。ただし承認不足、隔離失敗、他担当との依存、権限不足は迂回せず、可能な準備を完了して具体的なBLOCKED条件を記録する。未実行をPASSにしない。無期限待機・架空の成功・担当外変更は禁止。
