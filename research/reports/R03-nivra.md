# R03 — Nivra full fork audit (partial)

- 状態: IN_PROGRESS / inventory complete, patch-by-patch audit incomplete. 採用未確定。
- 担当: R03 / 2026-11-28 JST
- Serein-docs main: c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec
- Nivra main: 53f89bf4f7e2a64f3d57093ab505716ac163ae37
- Serein main: 6d1fa13f776545492a0250ca3973c54890d8a286
- NuSerein main: d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3
- 共通祖先 (Nivra vs 各比較先): 56ad4471ab81fd2003f19e1feb5880b18da89a0c
- 取得方法: GitHub API branches/main, compare, git/trees?recursive=1, pulls?state=all, contents at fixed refs. ローカル clone、ビルド、実機・CI再実行なし。Serein-docs README/AGENTS/docs 4本/research README/template を確認。開始時既存PR/Issueなし、reports は README のみ。専用ブランチに限定。

## 要約
Nivra は独自履歴477件、Serein 側604件、NuSerein側952件。比較APIのファイル一覧は300件で上限到達。全体の cherry-pick/merge は拒否案。独立 protect crate は存在し、REST/Gateway/Voice/Stream/Download に接続されているが、全通信の経路保証は未証明。上流にも診断、DeepFilterNet/WebRTC/RNNoise があるので重複を排除する。

## 取得範囲
[commits.csv](R03/commits.csv): 共通祖先...固定HEADの compare API per_page=100、page 1–6 = 100/100/100/100/77/0、SHA重複0、末尾HEAD一致。main到達可能な独自履歴のみ（未マージブランチ、消失コミットは含まない）。件名分類: feature 116 / fix 133 / security 37 / performance 27 / refactor 4 / test/ci 52 / docs 16 / maintenance 26 / merge 20 / unclassified 46。分類は機械的ヒューリスティックであり、全件差分レビュー済みではない。リブランドは独立分類規則を設けたが該当0件、maintenance/unclassified内の見落としがあり得る。
[prs.csv](R03/prs.csv): state=all、page 1–3=100/38/0、138件（135 merged、3 closed unmerged、open 0）。PR #136 は未マージだが固定HEADに独立crateと実装が存在。PR由来かはpatch-id未照合。#110/#137も未マージ。全PR本文・レビュー・patch照合未完。比較一覧300件の超過ファイルも未回収。tree は3repoとも truncated=false（パス探索）。
再現: git fetch各remote; git merge-base Serein_SHA Nivra_SHA; git rev-list --count Serein_SHA..Nivra_SHA; git log --format='%H %P %s' Serein_SHA..Nivra_SHA; git cherry Serein_SHA Nivra_SHA; git range-diff 共通祖先..Serein_SHA 共通祖先..Nivra_SHA; merge commitは各親差分。これらのローカルコマンドは not run。

## 証拠台帳
| ID | 証拠 | 水準 |
|---|---|---|
| E01 | [crates/protect/Cargo.toml:1–25](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/Cargo.toml#L1-L25) | CODE |
| E02 | [crates/protect/src/lib.rs:152–241](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/lib.rs#L152-L241) | CODE |
| E03 | [crates/discord-voice/src/transport.rs:1426–1449](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-voice/src/transport.rs#L1426-L1449) | CODE |
| E04 | [crates/model/src/voice_settings.rs:14–55](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/model/src/voice_settings.rs#L14-L55); [Serein crates/model/src/voice_settings.rs:31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/src/voice_settings.rs#L31-L65) | CODE |
| E05 | [crates/ui/src/lib.rs:866–893](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/lib.rs#L866-L893); [crates/ui/src/voice.rs:1058–1126](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/voice.rs#L1058-L1126) | CODE (symbols/lines) |
| E06 | [crates/platform/src/diagnostics.rs:121–170](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/platform/src/diagnostics.rs#L121-L170); [Serein crates/diagnostics/src/lib.rs:492](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/src/lib.rs#L492-L497) | CODE |
| E07 | [.cargo/audit.toml:40–45](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.cargo/audit.toml#L40-L45); [issue 139](https://github.com/vitorhubdev/Nivra/issues/139) | CODE/DOC |
| E08 | [apps/desktop/src/batch_downloads.rs:137–148](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/batch_downloads.rs#L137-L148) | CODE |
| E09 | [crates/platform/src/dll.rs:89–106](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/platform/src/dll.rs#L89-L106) | CODE |
| E10 | [crates/ui/src/forum.rs:425–441](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/forum.rs#L425-L441); [crates/client-core/src/forum.rs:13–67](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/client-core/src/forum.rs#L13-L67) | CODE |
| E11 | [crates/ui/src/avatars/media.rs:147–148](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/avatars/media.rs#L147-L148) | CODE |

## 機能別採否案
|候補|区分|案|理由|
|---|---|---|---|
|PROTECT engine|A/B core, C host integration|defer→reimplement adapter|経路不変条件、鍵、全egress確認が先|
|WebRTC/RNNoise/DeepFilter|B|上流保持|上流に同等モード、Auto有り|
|音声復旧・バッファ|C|個別照合|PR 55/69/72/97/120、上流同等性未確認|
|複数視聴|C/D|defer|session/key/texture lifecycle の衝突リスク|
|PiP|B/C|reimplement候補|egui viewportへの薄い統合を優先|
|非表示の色変換削減|C|条件付き候補|デコーダ参照鎖を保つ; 実測なし|
|診断|A/B|上流診断へ拡張|文字列ログ全面移植しない|
|一括DL|B/C|reimplement候補|最大15件、キャンセル・ファイル名衝突対策|
|forum gallery/cache|B/C|分割評価|UIのみとDB/権限付きcacheを分離|
|avatar media|C|defer|既存cache予算との統合検証|
|Windows DLL|B/C|条件付き候補|ロード互換性と起動前DLLを検証|
|updater|C|defer|署名、配布、rollback確認前に移植しない|
|audit ignore/rebrand|—|reject as-is|例外は修正でない、ブランド差分不要|

詳細: [protect](R03/protect.md) / [audio-video](R03/audio-video.md) / [diagnostics](R03/diagnostics.md) / [conflicts](R03/conflicts.md)。

## ライセンス・ゲート
[Cargo.toml:6–10](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.toml#L6-L10) は MIT OR Apache-2.0。BoringTun BSD-3-Clause、smoltcp 0BSD の notice パス存在。ライセンス本文・モデル・vendor/配布物の全監査は R06。lockfile、SBOM、cargo audit/deny、nextest、feature-off、同期replay、実測は not run。PR #136の試験報告は報告者の主張であり現HEADの実行結果ではない。
## 未解決・引継ぎ
R01/R02/R06/R07/R08/R09/R11へ: patch-id、range-diff、全477 patch と138 PRの意味分類、後続修正・重複・上流取り込み、未分類46件、全egress、PiP複数視聴 lifecycle、ライセンス、実測を解消してからEVIDENCE_READY。現時点は IN_PROGRESS。実装・マージ・外部書き込みなし。


## 第2次精査（2026-11-28）

[詳細監査](R03/deep-audit.md) が旧暫定取得範囲を更新する。477/477コミット・138/138 PRの実ファイル差分を取得・機械走査、ページ上限を補完。925変更パスの最終blob照合、604/952比較先履歴、Cargo.lock比較、egui vendor差分、候補CIの失敗ログを追加した。全hunkの意味レビューと実機検証は未完。IN_PROGRESSを維持。

最優先はPROTECTの起動マーカー参照エラーをfalseに潰す経路（P0候補）、切替世代と送信終了の保証、Completeの明示的対象外。映像は4同時視聴を確認したが、PiP時の全stream共有visibilityは性能課題候補。#70/#127/#126は上流の局所修正候補。1.0.23候補CIはE0310で失敗し、現行HEAD全体の失敗とは区別する。上流保持・独立crate優先の方針は変更しない。
