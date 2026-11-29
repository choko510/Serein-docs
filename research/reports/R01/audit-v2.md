# R01 — 追加精査の結論・採用境界・検証ゲート

対象: ViceVerse-cz/Serein @ 6d1fa13f776545492a0250ca3973c54890d8a286。2026-11-28 JST。一次報告 [R01-upstream.md](../R01-upstream.md) の追補。以下、CODE=固定ソース、LEXICAL=機械走査、HISTORY=API履歴、UPSTREAM CI=本家の既存実行記録、PROPOSAL=提案。独立したテスト・性能実測は行っていない。

## 1. 調査の到達範囲

固定tree 1908 blobs、Rust 926（非vendor 606 + vendor 320）。非vendor Rust 606/606 の内容を取得し blob SHA を照合、欠落・不一致0。宣言の機械抽出15164件、408206 split lines、テスト属性行1801、clone類似行4357、spawn類似行266。全47 Cargo.toml、4 Cargo.lock、6 workflows、31 eguiパッチ、6 vendor由来資料の台帳を作成。初回からHEADまで1215コミットのメタデータ（merge 19）を列挙。全コミットの全差分や全関数の意味論的監査ではない。

| 証拠 | 成果物 |
|---|---|
| tree/path/blob | [inventory.md](inventory.md), [file-inventory.csv](file-inventory.csv) |
| 全非vendor Rust | [source-scan/README.md](source-scan/README.md), batch-00～33、summary-1/2 |
| manifest/lock | [manifests-root.md](manifests-root.md), [manifests-extra.md](manifests-extra.md), [manifests-plugins.md](manifests-plugins.md), [lock-analysis.md](lock-analysis.md), [lock-packages.csv](lock-packages.csv) |
| 履歴 | [upstream-commits.csv](upstream-commits.csv), [churn-90d.md](churn-90d.md), [churn-pagination.md](churn-pagination.md), [churn-final-pages.md](churn-final-pages.md), [function-hotspots.md](function-hotspots.md) |
| 通信/拡張/メディア | [communication-symbols.md](communication-symbols.md), [extension-symbols.md](extension-symbols.md), [trust-boundaries.md](trust-boundaries.md), [media-symbols.md](media-symbols.md) |
| CI/vendor | [quality-platform-index.md](quality-platform-index.md), [ci-observed.md](ci-observed.md), [ci-release-blocker.md](ci-release-blocker.md), [vendor-notes.md](vendor-notes.md), [vendor-egui-patches-1.md](vendor-egui-patches-1.md), [vendor-egui-patches-2.md](vendor-egui-patches-2.md) |

## 2. 長期履歴からの上流追従判断

HISTORY: 2026-08-29 UTC以降、固定HEADからのAPI path-filtered履歴。17パス全ページ取得。初回commitは2026-09-09。rename/merge簡略化があり、行や関数の変更回数ではない。

| ファイル | コミット数 | 提案 |
|---|---:|---|
| crates/ui/src/lib.rs | 414 | 直接改変を極力禁止 |
| apps/desktop/src/main.rs | 337 | 初期化/描画/イベントループの置換禁止 |
| crates/ui/src/timeline.rs | 220 | SDKまたは上流hook提案を先に |
| crates/client-core/src/lib.rs | 190 | reducer・generation管理を保護 |
| crates/discord-api/src/lib.rs | 115 | 既存APIを利用 |
| crates/discord-gateway/src/lib.rs | 103 | Resume・再接続・rate limitを保護 |
| crates/local-store/src/lib.rs | 96 | 既存永続化と分離した独自storeを優先 |
| crates/ui/src/avatars.rs | 84 | 性能計測後に汎用PRを検討 |
| apps/desktop/src/connection.rs | 83 | 認証・接続ライフサイクル置換禁止 |
| apps/desktop/src/avatars.rs | 61 | 上流予算・失効処理との重複回避 |
| Cargo.toml | 47 | 依存追加を最小化、lock再解決検査 |
| crates/discord-voice/src/transport.rs | 42 | transport/暗号本体の改変回避 |
| crates/session-cache/src/lib.rs | 38 | eviction/保持制約を守る |
| apps/desktop/src/extension_bridge.rs | 27 | 必要時のみ狭いadapter |
| crates/extensions/src/lib.rs | 23 | ABI・permission互換をテスト |
| vendor/egui/SEREIN-PATCH.md | 11 | 既存パッチの由来と削除条件を維持 |
| crates/extensions/src/runtime.rs | 3 | 低頻度でもsandbox緩和を禁止 |

低churnは安定した公開APIの証明ではない。直近30commitで182 Rust file/commit pairs、608 hunks、うち426は関数名なし。関数単位の正確なランキングを捏造しない。全履歴のAST差分・rename対応はlocal clone可能時の残課題。R07は上流同期対象の全commitで再計測し、この表を固定値の予算にしない。

## 3. メディア・OS境界の詳細

| CODE | 実装事実 | 提案と反証条件 |
|---|---|---|
| [apps/desktop/src/watch.rs:185–207](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/watch.rs#L185-L207)、[apps/desktop/src/watch.rs:312–341](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/watch.rs#L312-L341) | Watchは単一live/pending、Coreのactive.watching単一選択、generation/channel/request/streamerで同一性確認 | 複数視聴は単なる描画追加ではない。既存構造を保持する単一視聴PiPを先に検討し、複数化は別ADR。切替・logout・古いframe・budget総量を検証。 |
| [apps/desktop/src/watch.rs:25–92](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/watch.rs#L25-L92)、[apps/desktop/src/watch.rs:236–244](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/watch.rs#L236-L244) | 大きすぎる再利用allocationを破棄、reserve_exact、decoded queue最大8とbyte budget、終了時GPU textureを破棄 | 無条件clone削除やqueue拡大を行わない。解像度切替・frame drop・VRAM回収を実測。 |
| [apps/desktop/src/screen.rs:100–116](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/screen.rs#L100-L116)、[apps/desktop/src/screen.rs:370–423](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/screen.rs#L370-L423) | task abortとworker shutdown完了、権限失効で停止、世代/通話/要求を照合、retiring中の再起動を拒否 | 独自screen adapterでも停止完了を待つ。録画・配信・PiPが権限失効を迂回しない。 |
| [crates/discord-voice/src/audio.rs:164–180](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/audio.rs#L164-L180)、[crates/discord-voice/src/audio.rs:495–505](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/audio.rs#L495-L505)、[crates/discord-voice/src/audio.rs:585–599](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/audio.rs#L585-L599) | 音声workerのgate/watch設定、completion receiver、Dropで停止/unpark、デバイス復旧 | worker/process分離・DSP変更は音声欠落、CPU、終了、再接続の回帰を伴う場合不採用。 |
| [crates/discord-voice/src/teardown.rs:12–54](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/teardown.rs#L12-L54)、[apps/desktop/src/main.rs:663–667](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L663-L667) | capture workerカウンタ、Condvar待機、終了時5秒待機、timeoutは診断のみ | 既存終了待ちを維持。上流コメントが示すドライバ終了問題は実機再現なし。Windows/macOS/LinuxでVC/画面共有直後の終了確認。 |
| [crates/platform/src/lib.rs:1–44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/lib.rs#L1-L44) | OSごとのモジュール境界とnative loginの分岐 | platform内の新機能が必要ならOS別adapter。Linux loginをWindows/macOSと同一実装とみなさない。 |

## 4. メモリ・描画の先行実装を保護

| CODE | 既存最適化 | 検証案 |
|---|---|---|
| [crates/platform/src/memory.rs:16–69](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/memory.rs#L16-L69)、[crates/platform/src/memory.rs:72–98](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/memory.rs#L72-L98)、[apps/desktop/src/main.rs:120–124](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L120-L124) | Linux glibc限定で起動時256KiB mmap閾値、arena最大4、THP無効化を要求、30秒周期/通知でtrim。戻り値確認なし、worker生成失敗時同期trim、他OSはno-op | allocatorの置換前にRSS/PSS、allocation rate、p95 frame timeを計測。閾値が成功したと断定しない。同期fallbackの描画遅延を調べる。 |
| [apps/desktop/src/gpu.rs:16–50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/gpu.rs#L16-L50)、[apps/desktop/src/gpu.rs:105–125](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/gpu.rs#L105-L125) | GPU adapter選択、Windows透過時DX12 swapchain、Vulkan/DX12にMemoryUsage hint、CPU renderer判定 | MemoryUsageはハード上限ではない。GPU全置換よりGPU別baseline測定。 |
| [crates/ui/src/memory.rs:68–126](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/memory.rs#L68-L126) | texture metadata、font Arcの重複除外、glyph atlas CPU概算、image working setを報告 | 診断をR08で再利用、RSS/USS/VRAMとは区別。ログにcredential/URIを含めない。 |
| [apps/desktop/src/main.rs:940–945](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L940-L945)、[apps/desktop/src/main.rs:3048–3052](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L3048-L3052) | memory reportの定期取得とdiagnosticsへの統合 | 重い新規監視workerではなく既存計測を活用。 |
| [apps/desktop/src/main.rs:2680–2687](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L2680-L2687)、[apps/desktop/src/main.rs:3244–3265](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L3244-L3265) | tray設定永続化・session監視 | tray時のGPU/CPU/音声生存をOSごとに検証。tray設定存在だけでは描画停止を証明しない。 |

LEXICAL: clone類似行上位 UI lib 133、desktop main 118、extension_bridge 113、connection 107、UI avatars 97、extensions_ui 93、timeline 90、markdown 81。spawn類似行上位 connection 36、REST lib 25、game_activity 14、desktop avatars 11、uploads 11。テスト・コメントを含む行数であり、不要なcloneや実行thread数ではない。実測で優先度を反証する。UI/Coreの二重状態、画像copy、描画、worker lifetimeは所有権とepoch/順序性の保護を条件に最適化を選ぶ。

R08への測定条件（PROPOSAL）: 同一SHA、機材、OS、GPU/backend、fixture、feature、build profile、ウォームアップ、ネットワーク条件で各5回以上。idle 10分、履歴スクロール、画像/GIF、tray、VC、画面共有/視聴/解像度切替、logout/exit、24h soak。ピーク/steady CPU・RSS/PSS・GPU・frame time・drop/音声遅延・cache bytesを保存。既存replayのallocation estimateと実プロセス計測を混同しない。Windows/Linux/macOSの差を単純合算しない。

## 5. SDKと信頼境界

[trust-boundaries.md](trust-boundaries.md) に具体的なソース行を掲載。重要な判断:
- 独自プラグインは既存権限、generation、scope、activation/apply検証を使用。Invoke時の許可がApply時の許可を保証しない。
- storageは原子的書き込みを意図したファイル方式で暗号化ではない。永続化処理とcancelの競合、logout・tombstone、互換migrationは別途テスト。
- credentialをSDKに流さない。native keyring timeoutが実行中のOS呼び出しを中断するとは限らない。
- SDK hostのCargo.tomlにある serein-extension-sdk はdev-dependency（[crates/extensions/Cargo.toml:14–16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/Cargo.toml#L14-L16)）。ホストがSDKを実行時に直接リンクするとの解釈は誤り。
- 低侵襲な順番は A: SDK/theme、B: narrow adapter、C: 汎用上流PR、D: 明示ADRが必要な構造改変。SDKに存在しない操作を実装済みと扱わない。

## 6. 品質基盤・リリース阻害

UPSTREAM CI: [通常CI 46030631007](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007) は8 job成功、[Nix 46030631071](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631071) 成功。一方、[nightly 46141126520](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520) のmacOS Offline checksでgateway recovery test 1件失敗、67 pass。前日の同一SHAのmacOS通常CIでは68 pass。エラー Protocol(ResetWithoutClosingHandshake)、[crates/discord-gateway/src/lib.rs:2797–2806](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L2797-L2806) のhelper、[crates/discord-gateway/src/recovery_tests.rs:224–278](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/recovery_tests.rs#L224-L278) の合成テスト。ログと実行IDは [ci-release-blocker.md](ci-release-blocker.md)。タイミング依存仮説はあるが原因・実サービス障害は未確定。macOS package/sign/publishを成功と扱わない。

PROPOSAL: release-ready判定の前に同一SHA/macOSの該当テスト反復・全workspace・offline checksを再現。失敗の握りつぶし、無条件retryを採用しない。R07の同期CIには上流チェック、locked build、SDK旧版互換、fuzz/replay、fixture、クロスOS、scope/security、feature off/rollbackを含める。既存workflowをベースに差分最小。Draftと通常PRでjob skip条件が異なることに注意。

## 7. Vendor・依存リスク

[lock-analysis.md](lock-analysis.md) のroot lock 889 packages/2976 literal dependency references。target/feature解決済みmetadataではない。eguiは31 patchの系列、CJK/IME/Accessibility/repaint/atlasなどが上流の使いやすさと低メモリに既に関与するため、vendorを別forkへ一括差替えしない。[vendor-notes.md](vendor-notes.md) のHPKE-rsのMPL-2.0変更、native OpenMLS選択、clipboard、GPU allocator、WryをR06/R09に引継ぐ。外部ライセンスclosure、実ビルド、patch再適用、third-party 320 Rustの逐行精査は未完。

## 8. 最終ゲート（この追補時点）

| 項目 | 判定 |
|---|---|
| 非vendor全Rust取得・SHA照合 / 全manifest/lock台帳 / 全commit ID列挙 | DONE（静的取得） |
| 17主要path履歴・直近30commit差分/関数名候補 / 全egui patch台帳 | DONE（指定範囲） |
| 主要通信/SDK/OS/media/性能経路の個別コード検討 | REVIEWED（選択経路、網羅的な意味論的証明ではない） |
| 既存CIの実行結果・release阻害確認 | OBSERVED（独立再実行なし） |
| 全1215差分のAST対応・全関数意味論・vendorソース逐行・target metadata | OPEN |
| 独立build/test/fuzz/replay/soak/performance/live | NOT RUN |
| macOS release失敗再現・解消 | BLOCKED / 要検証 |
| R01 status / PR | IN_PROGRESS、Draft維持、採用・実装・mergeなし |

ローカルgitはgithub.com DNS解決失敗。APIによる取得作業は進められたがコンパイル、実行、AST解析の検証結果は得られていない。明示承認のないDiscord liveは行わない。全件静的台帳の完了をもって全調査成功・安全性証明にはしない。
