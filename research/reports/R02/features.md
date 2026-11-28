# R02 — Feature candidates (PARTIAL / IN_PROGRESS)

調査日 2026-11-28。Nu HEAD `d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3` / upstream `6d1fa13f776545492a0250ca3973c54890d8a286`。A独立、B adapter、C局所、D構造変更。各分類は提案であり確定ではない。CODEは固定HEADの掲載箇所を読み取った範囲のみ。PR説明と実測は別扱い。依存・off・競合詳細は dependencies.md / conflicts.md。全PR差分の精読、全commit patchの等価判定は未完。

## NS-01 — Signal Desk / accessibility

- 関連PR: [#29](https://github.com/MCShotty/NuSerein/pull/29), [#48](https://github.com/MCShotty/NuSerein/pull/48), [#52](https://github.com/MCShotty/NuSerein/pull/52)
- 方式・採否: **B/C / reimplement**
- 移植案/境界: Busy widgetを独立部品化。上流interface_ui SDKの512 node制限と既存テーマを使用。全画面置換は却下。SDKで不足するネイティブ操作のみ小hook。
- 証拠と上流重複: Busy::paint_at、reduced_motion test [crates/ui/src/design/busy.rs:21](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/ui/src/design/busy.rs#L21); upstream [extensions/sdk/src/interface_ui.rs:160](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/interface_ui.rs#L160)。上流#1089未マージ。#52は65 indicatorの置換を報告。
- 必須試験 (not run): 画面幅、IME、キーボード、AccessKit、reduced motion、feature-off
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-02 — アプリ責務分離

- 関連PR: [#23](https://github.com/MCShotty/NuSerein/pull/23)
- 方式・採否: **D→A/B / reject (全面移植); reimplement (局所)**
- 移植案/境界: Desktop frame、event、startup、connection lanes等への分割は参照設計。最新本家の所有権を維持し、新機能ごとに独立サービスと小adapter。
- 証拠と上流重複: frame_logic/show_frame [apps/desktop/src/desktop_frame.rs:12](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/desktop_frame.rs#L12)。#23は76ファイル・挙動維持を主張するが差分全読未完。
- 必須試験 (not run): 状態replay等価、同期2回、ライフサイクル
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-03 — FFmpeg / HW encode / 8K

- 関連PR: [#1](https://github.com/MCShotty/NuSerein/pull/1), [#3](https://github.com/MCShotty/NuSerein/pull/3), [#4](https://github.com/MCShotty/NuSerein/pull/4), [#6](https://github.com/MCShotty/NuSerein/pull/6), [#7](https://github.com/MCShotty/NuSerein/pull/7), [#24](https://github.com/MCShotty/NuSerein/pull/24), [#25](https://github.com/MCShotty/NuSerein/pull/25), [#43](https://github.com/MCShotty/NuSerein/pull/43)
- 方式・採否: **D→A/B/C / defer**
- 移植案/境界: 既存backendを残す。任意crate/workerでencode/decode境界を実装。codec capability交渉・適切な上限・サポートされる品質のみ。FFmpeg一律置換を採らない。
- 証拠と上流重複: native codec matrix [crates/platform/src/video/video_encode_ffmpeg.c:346](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/video_encode_ffmpeg.c#L346); query/probe [crates/discord-voice/src/video_capabilities.rs:20](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/video_capabilities.rs#L20); 3 GiB media budget [crates/platform/src/video/ffmpeg.rs:22](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/ffmpeg.rs#L22)。上流#1190 open、#1116 merged。
- 必須試験 (not run): GPU別実機、driver timeout、DAVE互換、無効化、配布ライセンス
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-04 — GPU screen capture

- 関連PR: [#22](https://github.com/MCShotty/NuSerein/pull/22), [#26](https://github.com/MCShotty/NuSerein/pull/26), [#48](https://github.com/MCShotty/NuSerein/pull/48)
- 方式・採否: **B/C / reimplement**
- 移植案/境界: Windows D3D surface所有権を独立backendに限定。既存capture/consent経路を保持し権限拒否時に停止。GPU→CPU readbackは必要時のみ。
- 証拠と上流重複: Processor / FFI [crates/platform/src/video/capture.rs:150](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/capture.rs#L150); upstream Capture [crates/discord-voice/src/screen/capture_windows.rs:196](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/screen/capture_windows.rs#L196); upstream #1168/#1093 merged。
- 必須試験 (not run): device loss、停止期限、GPU bytes、zero-copy実測
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-05 — カメラdenoise

- 関連PR: [#30](https://github.com/MCShotty/NuSerein/pull/30), [#34](https://github.com/MCShotty/NuSerein/pull/34)
- 方式・採否: **B / defer**
- 移植案/境界: GPU任意filter、カメラ起動時のみ確保。ソフトGPUでは不可表示、offで元フレーム。旧FFmpeg CPU filterはそのまま採用しない。
- 証拠と上流重複: CameraDenoiser [crates/platform/src/video/denoise.rs:30](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/denoise.rs#L30); shader由来GPL [crates/platform/src/video/denoise/gpu.rs:1](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/denoise/gpu.rs#L1); session [crates/platform/src/video/denoise/gpu.rs:287](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/denoise/gpu.rs#L287)。1920×1080上限。
- 必須試験 (not run): GPU/CPU負荷、画質、遅延、device loss、R06
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-06 — LavaSRv2

- 関連PR: [#16](https://github.com/MCShotty/NuSerein/pull/16), [#34](https://github.com/MCShotty/NuSerein/pull/34)
- 方式・採否: **A/B / defer**
- 移植案/境界: 独立workerの監督、bounded queue、期限、generation retirementのみ優先評価。本家DeepFilterNetと同じ音声fixtureで比較。モデルは明示opt-in、runtime自動downloadなし。
- 証拠と上流重複: Process/timeout [crates/discord-voice/src/audio/lavasr.rs:18](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/audio/lavasr.rs#L18); pin/hash [packaging/lavasr/bundle.py:50](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/packaging/lavasr/bundle.py#L50); upstream Cargo.toml DeepFilterNet [Cargo.toml:16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L16)。
- 必須試験 (not run): RTF/p95、drop、停止後RSS、モデルライセンス
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-07 — Force Sync

- 関連PR: [#31](https://github.com/MCShotty/NuSerein/pull/31), [#32](https://github.com/MCShotty/NuSerein/pull/32), [#33](https://github.com/MCShotty/NuSerein/pull/33), [#44](https://github.com/MCShotty/NuSerein/pull/44)
- 方式・採否: **C/D→A/B / reimplement**
- 移植案/境界: ジョブcontrollerを独立、標準RESTと既存permission判定だけを利用。可視・許可済み範囲、明示開始、キャンセル、上限、rate limit厳守。checkpointを別DBにし、認可は毎回ライブ状態で検証。
- 証拠と上流重複: Job caps [apps/desktop/src/force_sync.rs:12](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/force_sync.rs#L12); apply_force_sync_result [crates/client-core/src/force_sync_apply.rs:90](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/force_sync_apply.rs#L90); roster permit [crates/client-core/src/force_sync_apply.rs:398](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/force_sync_apply.rs#L398); UI Scope [crates/ui/src/force_sync.rs:5](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/ui/src/force_sync.rs#L5)。#33の履歴範囲・3GBはPR説明。
- 必須試験 (not run): 権限剥奪、アカウント切替、途中取消、429、stale結果、checkpoint破損
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-08 — 履歴・ローカルcache

- 関連PR: [#32](https://github.com/MCShotty/NuSerein/pull/32), [#33](https://github.com/MCShotty/NuSerein/pull/33), [#35](https://github.com/MCShotty/NuSerein/pull/35), [#39](https://github.com/MCShotty/NuSerein/pull/39), [#44](https://github.com/MCShotty/NuSerein/pull/44), [#49](https://github.com/MCShotty/NuSerein/pull/49)
- 方式・採否: **C / reimplement**
- 移植案/境界: 既存LocalStoreを基盤としaccount scope、履歴windowとdisk budgetを分離。forkのschemaを丸ごとコピーしない。可視性喪失で消去、単なるresyncで消さない。
- 証拠と上流重複: save_changes/load_history_page [crates/local-store/src/history.rs:11](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/history.rs#L11); schema [crates/local-store/src/schema.rs:399](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/schema.rs#L399); upstream wipes_history [apps/desktop/src/main.rs:1376](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L1376); #1167 merged。
- 必須試験 (not run): tombstone、revision、prune、clear、migration/rollback、RAM/disk
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-09 — member/role/mention/search

- 関連PR: [#10](https://github.com/MCShotty/NuSerein/pull/10), [#31](https://github.com/MCShotty/NuSerein/pull/31), [#32](https://github.com/MCShotty/NuSerein/pull/32), [#33](https://github.com/MCShotty/NuSerein/pull/33), [#36](https://github.com/MCShotty/NuSerein/pull/36), [#39](https://github.com/MCShotty/NuSerein/pull/39), [#45](https://github.com/MCShotty/NuSerein/pull/45), [#46](https://github.com/MCShotty/NuSerein/pull/46), [#49](https://github.com/MCShotty/NuSerein/pull/49)
- 方式・採否: **B/C / reimplement residual only**
- 移植案/境界: 本家のguild-aware mentionを維持し不足分だけlocal hint adapter。disk hintは権限やlive query完了を付与しない。表示色と権限判定を分離。
- 証拠と上流重複: Search::sync_scope/epoch [apps/desktop/src/member_cache_search.rs:21](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/member_cache_search.rs#L21); upstream nickname_with [crates/ui/src/mentions.rs:333](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/mentions.rs#L333); upstream gateway Search [crates/discord-gateway/src/member_search.rs:38](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/member_search.rs#L38); #1133/#1154/#1059 merged。
- 必須試験 (not run): 失効、名前変更、scope、query epoch、role変更
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-10 — Gateway/REST/reconnect

- 関連PR: [#28](https://github.com/MCShotty/NuSerein/pull/28), [#31](https://github.com/MCShotty/NuSerein/pull/31), [#38](https://github.com/MCShotty/NuSerein/pull/38), [#44](https://github.com/MCShotty/NuSerein/pull/44), [#47](https://github.com/MCShotty/NuSerein/pull/47), [#51](https://github.com/MCShotty/NuSerein/pull/51)
- 方式・採否: **C / reimplement residual only**
- 移植案/境界: 既存transportを維持しoffline failure fixtureから局所修正。rate-limitを守り、手動再接続でもcooldownを短縮しない。forkのHTTP stackを逆移植しない。
- 証拠と上流重複: route limits [crates/discord-api/src/rate_limits.rs:83](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-api/src/rate_limits.rs#L83); recovery test [crates/discord-gateway/src/recovery_tests.rs:336](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-gateway/src/recovery_tests.rs#L336) / [crates/discord-gateway/src/recovery_tests.rs:719](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-gateway/src/recovery_tests.rs#L719); upstream unreadable traffic recovery a2c7dff2328f。
- 必須試験 (not run): resume→identify、backpressure、sleep/wake、generation、429
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-11 — server management/AutoMod/Stage/events

- 関連PR: [#11](https://github.com/MCShotty/NuSerein/pull/11), [#14](https://github.com/MCShotty/NuSerein/pull/14), [#15](https://github.com/MCShotty/NuSerein/pull/15), [#21](https://github.com/MCShotty/NuSerein/pull/21), [#27](https://github.com/MCShotty/NuSerein/pull/27)
- 方式・採否: **B/C / reimplement**
- 移植案/境界: model→client-core permission gate→REST→UIの一機能単位。権限階層・送信直前再検証・曖昧writeの再確認・明示confirm。上流の既存moderation UIとの差分限定。
- 証拠と上流重複: moderation_action_allowed [crates/client-core/src/server_moderation.rs:59](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/server_moderation.rs#L59); automod_action_allowed [crates/client-core/src/server_moderation.rs:137](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/server_moderation.rs#L137); community_action_allowed [crates/client-core/src/community.rs:207](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/community.rs#L207); upstream #998/#1144 merged。
- 必須試験 (not run): synthetic権限matrix、Stage join/leave、イベント編集競合、通信失敗
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-12 — inline media/social playback

- 関連PR: [#7](https://github.com/MCShotty/NuSerein/pull/7), [#12](https://github.com/MCShotty/NuSerein/pull/12), [#18](https://github.com/MCShotty/NuSerein/pull/18), [#19](https://github.com/MCShotty/NuSerein/pull/19), [#24](https://github.com/MCShotty/NuSerein/pull/24), [#49](https://github.com/MCShotty/NuSerein/pull/49)
- 方式・採否: **B/C / reimplement; direct social defer**
- 移植案/境界: 本家のnative decoder/playerを再利用。既存Discord proxyの安全境界を優先し、外部origin追加は独立opt-inかつ別ネットワーク境界。cookie/tokenを渡さない。
- 証拠と上流重複: resolve [apps/desktop/src/video/source/social.rs:153](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/apps/desktop/src/video/source/social.rs#L153); 192 KiB metadata cap L9。upstream #1178 open、4K native player commit 6204e24df763。
- 必須試験 (not run): redirect/URL admission、private IP拒否、byte/time budget、seek/cleanup
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-13 — 認証/永続化/暗号依存

- 関連PR: [#5](https://github.com/MCShotty/NuSerein/pull/5), [#13](https://github.com/MCShotty/NuSerein/pull/13), [#38](https://github.com/MCShotty/NuSerein/pull/38), [#50](https://github.com/MCShotty/NuSerein/pull/50)
- 方式・採否: **C / adopt goal / reimplement patch**
- 移植案/境界: P0調査優先: crypto-bigint更新を上流へ提案する候補。wire types・暗号必須性・ciphersuiteを維持し、公式依存の修正版を優先。vendor差分を最小化。
- 証拠と上流重複: Nu lock [Cargo.lock:1302](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.lock#L1302) 0.7.11; upstream [Cargo.lock:1359](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock#L1359) 0.5.5; #50説明はRUSTSEC-2026-0387とHPKE vector。アドバイザリ本文・CI未検証。accounts [crates/local-store/src/accounts.rs:99](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/accounts.rs#L99)。
- 必須試験 (not run): cargo audit/tree、HPKE vector/tamper、encrypted call、keyring、logout
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-14 — リソースリーク・shutdown

- 関連PR: [#5](https://github.com/MCShotty/NuSerein/pull/5), [#26](https://github.com/MCShotty/NuSerein/pull/26), [#28](https://github.com/MCShotty/NuSerein/pull/28), [#38](https://github.com/MCShotty/NuSerein/pull/38), [#47](https://github.com/MCShotty/NuSerein/pull/47)
- 方式・採否: **B/C / reimplement residual only**
- 移植案/境界: RAII、bounded queue、取消とjoin期限を各workerに局所適用。既存ownerを維持。
- 証拠と上流重複: FFmpeg MemoryLease/Drop [crates/platform/src/video/ffmpeg.rs:29](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/platform/src/video/ffmpeg.rs#L29); LavaSR Process Drop [crates/discord-voice/src/audio/lavasr.rs:75](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/audio/lavasr.rs#L75); #5/#26のPR説明。
- 必須試験 (not run): 120秒/24h soak、child process、GPU memory、失敗時解放
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-15 — テスト・性能検証

- 関連PR: [#22](https://github.com/MCShotty/NuSerein/pull/22), [#23](https://github.com/MCShotty/NuSerein/pull/23), [#33](https://github.com/MCShotty/NuSerein/pull/33), [#38](https://github.com/MCShotty/NuSerein/pull/38), [#42](https://github.com/MCShotty/NuSerein/pull/42), [#52](https://github.com/MCShotty/NuSerein/pull/52)
- 方式・採否: **A/B / adopt fixture concepts**
- 移植案/境界: 独立offline fixturesを最新APIに合わせる。forkのPR報告値を新clientの実測と扱わない。
- 証拠と上流重複: recovery_tests [crates/discord-gateway/src/recovery_tests.rs:137](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-gateway/src/recovery_tests.rs#L137); #23 2218 tests報告・最終macOS timeout、#33 macOS cancelled。
- 必須試験 (not run): R08同一条件、5回、全子process、p95/peak/idle/rollback
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-16 — CI/CD・deps・packaging・rebrand

- 関連PR: [#2](https://github.com/MCShotty/NuSerein/pull/2), [#25](https://github.com/MCShotty/NuSerein/pull/25), [#37](https://github.com/MCShotty/NuSerein/pull/37), [#40](https://github.com/MCShotty/NuSerein/pull/40), [#41](https://github.com/MCShotty/NuSerein/pull/41), [#42](https://github.com/MCShotty/NuSerein/pull/42), [#43](https://github.com/MCShotty/NuSerein/pull/43), [#50](https://github.com/MCShotty/NuSerein/pull/50)
- 方式・採否: **A/C / defer; reject rebrand**
- 移植案/境界: 必要なpackaging修正だけ抽出、現本家のCI保持。名前・アイコン・version bump・全lock置換を除外。
- 証拠と上流重複: manifest [Cargo.toml:6](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.toml#L6) vs [Cargo.toml:6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L6); FFmpeg recipe [packaging/ffmpeg/README.md:3](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/packaging/ffmpeg/README.md#L3)。
- 必須試験 (not run): R06 SBOM、clean/cached build、全OS、署名
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-17 — chat/inbox/notification/commands/voice UX

- 関連PR: [#8](https://github.com/MCShotty/NuSerein/pull/8), [#9](https://github.com/MCShotty/NuSerein/pull/9), [#10](https://github.com/MCShotty/NuSerein/pull/10), [#12](https://github.com/MCShotty/NuSerein/pull/12), [#13](https://github.com/MCShotty/NuSerein/pull/13), [#16](https://github.com/MCShotty/NuSerein/pull/16), [#17](https://github.com/MCShotty/NuSerein/pull/17), [#18](https://github.com/MCShotty/NuSerein/pull/18), [#20](https://github.com/MCShotty/NuSerein/pull/20), [#27](https://github.com/MCShotty/NuSerein/pull/27), [#35](https://github.com/MCShotty/NuSerein/pull/35), [#45](https://github.com/MCShotty/NuSerein/pull/45), [#46](https://github.com/MCShotty/NuSerein/pull/46), [#48](https://github.com/MCShotty/NuSerein/pull/48), [#51](https://github.com/MCShotty/NuSerein/pull/51)
- 方式・採否: **A/B/C / reimplement residual only**
- 移植案/境界: SDKで可能な操作を先行。native actionは既存commandとpermission gateを再利用。重複・後続修正の確定は個別patch精査後。
- 証拠と上流重複: PR metadataのみの候補が多い。上流 #1108/#1170/#1059/#1166/#1128/#1125 等の重複確認が先。
- 必須試験 (not run): UI replay、IME、通知、draft、write retry
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## NS-XX — 未分類・メタデータのみ

- 関連PR: —
- 方式・採否: **未定 / defer**
- 移植案/境界: 個別パッチ未読のため移植判断保留。
- 証拠と上流重複: commits.csv
- 必須試験 (not run): patch-id/個別diff/テスト
- 無効化: 独立機能flagをoffにして標準挙動へ戻す。権限・暗号修正は安全性を後退させない。差分は独立patchで撤回し、永続化がある場合は別DB/移行fixtureを必要とする。

## 全53 PR inventory (metadata only)

52 merged / 1 open。head SHA は各PRの取得時点。merged_atはGitHubの記録で、個別commitの最終的な有効性を保証しない。#50は#49系列へのstacked PR。重複計上に注意。#53は主系列と分離し、実装済み扱いにしない。

| PR | 状態 | title | head | merge SHA | 候補ID |
|---|---|---|---|---|---|
| [#1](https://github.com/MCShotty/NuSerein/pull/1) | merged | feat(video): add FFmpeg backends and repository bug fixes | [cd92b3f86e93](https://github.com/MCShotty/NuSerein/commit/cd92b3f86e9390f5bc1c0d0e81c2cc3f570a0990) | [f87aa5db9df9](https://github.com/MCShotty/NuSerein/commit/f87aa5db9df9acb3eedbe288e2b2ef1c2a5d8740) | NS-03 |
| [#2](https://github.com/MCShotty/NuSerein/pull/2) | merged | build(windows): provide installers from verified CI binaries | [b9a28702fa20](https://github.com/MCShotty/NuSerein/commit/b9a28702fa20300fb0769e9ecac6a130a457029c) | [d31af6a6a15a](https://github.com/MCShotty/NuSerein/commit/d31af6a6a15ad146fc630d369ece7eeeffe8d603) | NS-16 |
| [#3](https://github.com/MCShotty/NuSerein/pull/3) | merged | fix(video): remove latency modes, tune AMD quality and polish UI | [36d2b853d5f3](https://github.com/MCShotty/NuSerein/commit/36d2b853d5f32e849f2f263959b5030dc951fc0d) | [a08d5a7b6fef](https://github.com/MCShotty/NuSerein/commit/a08d5a7b6fef26959166708b690378bfd1e3da6c) | NS-03 |
| [#4](https://github.com/MCShotty/NuSerein/pull/4) | merged | feat(video): detect hardware codec support in settings | [8a369cc3c71c](https://github.com/MCShotty/NuSerein/commit/8a369cc3c71c18d97065dde8197c16d90970ed0a) | [134ee4b23e2f](https://github.com/MCShotty/NuSerein/commit/134ee4b23e2f548e418257128d48c6cc7bce4f8c) | NS-03 |
| [#5](https://github.com/MCShotty/NuSerein/pull/5) | merged | fix(app): repair persistence, call lifecycle and resource leaks | [03664d88acf8](https://github.com/MCShotty/NuSerein/commit/03664d88acf83556599a3eb67ccc9be7bc72a859) | [b72f3ca9d588](https://github.com/MCShotty/NuSerein/commit/b72f3ca9d588d3f8df226ca394213e5d7f3dc332) | NS-13, NS-14 |
| [#6](https://github.com/MCShotty/NuSerein/pull/6) | merged | feat(video): add GPU-aware encoding, driver detection and 8K controls | [8e49770ca6d5](https://github.com/MCShotty/NuSerein/commit/8e49770ca6d512b65cab3b67c51c7e9ed23f5bad) | [35f31bdd3232](https://github.com/MCShotty/NuSerein/commit/35f31bdd32328fb3f3d5deb1c1daa215d60e3027) | NS-03 |
| [#7](https://github.com/MCShotty/NuSerein/pull/7) | merged | feat(media): prefer FFmpeg for playback and previews | [dc633980cae1](https://github.com/MCShotty/NuSerein/commit/dc633980cae127e067039c2b03fcc661a4d0792d) | [7e3a2b2cd19a](https://github.com/MCShotty/NuSerein/commit/7e3a2b2cd19a0cdc31021fdafe5d9613b299df4f) | NS-03, NS-12 |
| [#8](https://github.com/MCShotty/NuSerein/pull/8) | merged | feat: add personal notification and navigation controls | [78ad8e50a7be](https://github.com/MCShotty/NuSerein/commit/78ad8e50a7be6aa22194a88e507c226ba904f0fc) | [c0c9c5d288ef](https://github.com/MCShotty/NuSerein/commit/c0c9c5d288ef776a24261d5af04d0ea079150984) | NS-17 |
| [#9](https://github.com/MCShotty/NuSerein/pull/9) | merged | Add a unified Inbox and messaging controls | [2d7ad3ff7a74](https://github.com/MCShotty/NuSerein/commit/2d7ad3ff7a7432c77ab9b1938a30b51a4092b310) | [fec2ba954d77](https://github.com/MCShotty/NuSerein/commit/fec2ba954d77054acee5eff180eacc4ae4249704) | NS-17 |
| [#10](https://github.com/MCShotty/NuSerein/pull/10) | merged | Add application-command arguments, Apps menus and nickname mentions | [1f87c10c75dc](https://github.com/MCShotty/NuSerein/commit/1f87c10c75dc32970d318889b3b7a5f6ffe356db) | [89069e6e6591](https://github.com/MCShotty/NuSerein/commit/89069e6e659187397592d01760e87f3b2f4a87e3) | NS-09, NS-17 |
| [#11](https://github.com/MCShotty/NuSerein/pull/11) | merged | Add native moderation and AutoMod management | [5518d2eafe94](https://github.com/MCShotty/NuSerein/commit/5518d2eafe944cf148dcab6d4223a4d83d3896b3) | [5518d2eafe94](https://github.com/MCShotty/NuSerein/commit/5518d2eafe944cf148dcab6d4223a4d83d3896b3) | NS-11 |
| [#12](https://github.com/MCShotty/NuSerein/pull/12) | merged | Add voice-message recording and native media controls | [df0bc2312cb7](https://github.com/MCShotty/NuSerein/commit/df0bc2312cb7f1dfe2d27f4f03768b557caab5c2) | [f859e5c2055f](https://github.com/MCShotty/NuSerein/commit/f859e5c2055fcdade82cfb197bfa8c4237729c61) | NS-12, NS-17 |
| [#13](https://github.com/MCShotty/NuSerein/pull/13) | merged | Add profile, account and privacy settings | [44ba2d58b1ed](https://github.com/MCShotty/NuSerein/commit/44ba2d58b1edec4e1c020843e397f88a404f1d30) | [028518d00904](https://github.com/MCShotty/NuSerein/commit/028518d00904b512ad10a74a5dd899d7035553a3) | NS-13, NS-17 |
| [#14](https://github.com/MCShotty/NuSerein/pull/14) | merged | Add onboarding and Server Guide administration | [17dd6ea6fc9e](https://github.com/MCShotty/NuSerein/commit/17dd6ea6fc9e0e71adef4f1df6a298755ca52754) | [e3f1056716e8](https://github.com/MCShotty/NuSerein/commit/e3f1056716e8612f2e245601108fef8da9867970) | NS-11 |
| [#15](https://github.com/MCShotty/NuSerein/pull/15) | merged | Add server events and Stage participation | [98148aace31d](https://github.com/MCShotty/NuSerein/commit/98148aace31d9d3318de7a32cd2272112c7421ab) | [343e4f87d71e](https://github.com/MCShotty/NuSerein/commit/343e4f87d71ebac0ae15b9fe15eec8659bc9a47d) | NS-11 |
| [#16](https://github.com/MCShotty/NuSerein/pull/16) | merged | feat(voice): add call details, channel status and microphone enhancement | [2902d7bc7a1e](https://github.com/MCShotty/NuSerein/commit/2902d7bc7a1e91d0f3f962a5c7d5c51853540683) | [4b222963d857](https://github.com/MCShotty/NuSerein/commit/4b222963d857e1b5d83982b249d448710de08b7e) | NS-06, NS-17 |
| [#17](https://github.com/MCShotty/NuSerein/pull/17) | merged | fix(chat): preserve GIF order and prioritize server emoji | [0f86c389af00](https://github.com/MCShotty/NuSerein/commit/0f86c389af00e0cc61805561c2313cdbd9acd4d8) | [3e92017215b9](https://github.com/MCShotty/NuSerein/commit/3e92017215b98ccfac70b9288352a5a7671c6ff3) | NS-17 |
| [#18](https://github.com/MCShotty/NuSerein/pull/18) | merged | fix(ui): improve chat and embedded media playback | [f89a7fccb6a9](https://github.com/MCShotty/NuSerein/commit/f89a7fccb6a932a0f124c77a63ddc7004bb6205e) | [c0846c91b156](https://github.com/MCShotty/NuSerein/commit/c0846c91b15658ce0a6b051511d893b11df6117d) | NS-12, NS-17 |
| [#19](https://github.com/MCShotty/NuSerein/pull/19) | merged | fix(media): repair embedded playback and keep YouTube inline | [62a21c313bf3](https://github.com/MCShotty/NuSerein/commit/62a21c313bf3b7c4a6496a9c2650b1817b6e2d9c) | [bc35a629eeed](https://github.com/MCShotty/NuSerein/commit/bc35a629eeed1d80708baf66152bbb0a91005989) | NS-12 |
| [#20](https://github.com/MCShotty/NuSerein/pull/20) | merged | Improve conversations, message menus and time preferences | [c7968095aade](https://github.com/MCShotty/NuSerein/commit/c7968095aadebe16078f698e8211a470b66caafd) | [55f48f57389f](https://github.com/MCShotty/NuSerein/commit/55f48f57389f3792d7a064368b79749fb83160b4) | NS-17 |
| [#21](https://github.com/MCShotty/NuSerein/pull/21) | merged | Complete server moderation and personal channel controls | [30d3437ffe6a](https://github.com/MCShotty/NuSerein/commit/30d3437ffe6a3b5d06ecd2ae67c7d2f1c76cd28b) | [90cb0cbe69f4](https://github.com/MCShotty/NuSerein/commit/90cb0cbe69f4b3624d438344f8727cab376b13a2) | NS-11 |
| [#22](https://github.com/MCShotty/NuSerein/pull/22) | merged | Reduce screen-sharing capture overhead | [be2f6eca4136](https://github.com/MCShotty/NuSerein/commit/be2f6eca4136bee3a88207c17c8bf76bdb99f599) | [6d71c738d6e4](https://github.com/MCShotty/NuSerein/commit/6d71c738d6e4d48bb91599658e0f1048b74656be) | NS-04, NS-15 |
| [#23](https://github.com/MCShotty/NuSerein/pull/23) | merged | refactor: simplify application ownership and domain modules | [6a4b84a7a5c5](https://github.com/MCShotty/NuSerein/commit/6a4b84a7a5c5c53ed154c5fee2035c3f81870b63) | [149644aa3b75](https://github.com/MCShotty/NuSerein/commit/149644aa3b755ab7282783c11a394aec12b059ef) | NS-02, NS-15 |
| [#24](https://github.com/MCShotty/NuSerein/pull/24) | merged | feat(video): make FFmpeg default and add advanced encoding controls | [dd69b7bc6211](https://github.com/MCShotty/NuSerein/commit/dd69b7bc6211cc2a287206914fd7b34ad952a9b2) | [2f8ddba0c378](https://github.com/MCShotty/NuSerein/commit/2f8ddba0c378d04c4189490d3491050b8712ee96) | NS-03, NS-12 |
| [#25](https://github.com/MCShotty/NuSerein/pull/25) | merged | fix(build): use verified FFmpeg source mirror | [c0075c9687d2](https://github.com/MCShotty/NuSerein/commit/c0075c9687d248cb4eadef810fb68670482a26e8) | [70ef19d2b936](https://github.com/MCShotty/NuSerein/commit/70ef19d2b9364b8c448ca9368ba2ca3c3d319ad3) | NS-03, NS-16 |
| [#26](https://github.com/MCShotty/NuSerein/pull/26) | merged | fix(video): bound stream stalls and make shutdown reliable | [d11d2aee9222](https://github.com/MCShotty/NuSerein/commit/d11d2aee92225474731809320e958218fac28df2) | [1c2de8d4f09c](https://github.com/MCShotty/NuSerein/commit/1c2de8d4f09c6ffd3623c372c0bf1edc2fbfb248) | NS-04, NS-14 |
| [#27](https://github.com/MCShotty/NuSerein/pull/27) | merged | fix(channels): sync account preferences and redesign Browse Channels | [e73bb7b0af3b](https://github.com/MCShotty/NuSerein/commit/e73bb7b0af3b2c902c96f66f50ea7e0cb3007dc9) | [1c906127b5ca](https://github.com/MCShotty/NuSerein/commit/1c906127b5cac8efd79215f26b0638cfd1f7f131) | NS-11, NS-17 |
| [#28](https://github.com/MCShotty/NuSerein/pull/28) | merged | Fix Gateway recovery and isolate shared application audio | [3e4b854b5469](https://github.com/MCShotty/NuSerein/commit/3e4b854b54694d4a080770785dcf18557a0fa202) | [2eada56b2ab5](https://github.com/MCShotty/NuSerein/commit/2eada56b2ab5a221bbdc314c0365be6161134753) | NS-10, NS-14 |
| [#29](https://github.com/MCShotty/NuSerein/pull/29) | merged | Polish desktop interface and accessibility | [c991521bbf34](https://github.com/MCShotty/NuSerein/commit/c991521bbf34b2ecd83887db9198d983b4fe3687) | [d1fb20e3a9be](https://github.com/MCShotty/NuSerein/commit/d1fb20e3a9beccbf8cdff4d3abe6572ae62efde4) | NS-01 |
| [#30](https://github.com/MCShotty/NuSerein/pull/30) | merged | Add optional FFmpeg webcam denoising | [dff256ff43c3](https://github.com/MCShotty/NuSerein/commit/dff256ff43c3f4321e42e1ee6e3d9809980fefba) | [c5adaa9be56b](https://github.com/MCShotty/NuSerein/commit/c5adaa9be56b4b471fb248bdcdf06b614a420a90) | NS-05 |
| [#31](https://github.com/MCShotty/NuSerein/pull/31) | merged | Fix Discord recovery and member synchronization | [af8653089d03](https://github.com/MCShotty/NuSerein/commit/af8653089d0324741a2f4027f4a0d447ef0f2016) | [c65193f7ae57](https://github.com/MCShotty/NuSerein/commit/c65193f7ae57d66809bf3f205efe18c68ef4811f) | NS-07, NS-09, NS-10 |
| [#32](https://github.com/MCShotty/NuSerein/pull/32) | merged | Improve conversation and member loading | [4e7c2aa7ca81](https://github.com/MCShotty/NuSerein/commit/4e7c2aa7ca81c71319c5e3f437f5f8d7b5d89be8) | [39060d31760b](https://github.com/MCShotty/NuSerein/commit/39060d31760b0889a44ca53163a8815de8b52455) | NS-07, NS-08, NS-09 |
| [#33](https://github.com/MCShotty/NuSerein/pull/33) | merged | feat: add manual sync and bounded local history | [0d3d57dfd3ba](https://github.com/MCShotty/NuSerein/commit/0d3d57dfd3ba675ebf819b489dffa030832bbdc0) | [64760a3fa207](https://github.com/MCShotty/NuSerein/commit/64760a3fa2078fc2f60d1b0c96725a7657dfc5b5) | NS-07, NS-08, NS-09, NS-15 |
| [#34](https://github.com/MCShotty/NuSerein/pull/34) | merged | Use GPU webcam denoising and improve LavaSRv2 reliability | [4a4d29937551](https://github.com/MCShotty/NuSerein/commit/4a4d299375517d80c526e03c7b267fd17d7295cb) | [52a9b3aeee7e](https://github.com/MCShotty/NuSerein/commit/52a9b3aeee7e1546df47f998ccfcbf64c329a15f) | NS-05, NS-06 |
| [#35](https://github.com/MCShotty/NuSerein/pull/35) | merged | Improve conversation search and scrolling | [cc5dc66f2f9a](https://github.com/MCShotty/NuSerein/commit/cc5dc66f2f9a819921d46b9cc6a6af536996bb83) | [9fd017f7ba62](https://github.com/MCShotty/NuSerein/commit/9fd017f7ba6264fe013dbb02eb6460e4566499c5) | NS-08, NS-17 |
| [#36](https://github.com/MCShotty/NuSerein/pull/36) | merged | Reduce repeated member identity work | [a029f30e803e](https://github.com/MCShotty/NuSerein/commit/a029f30e803eb212eb39777c79c61dcf2aa765f2) | [7677ecbc1ebf](https://github.com/MCShotty/NuSerein/commit/7677ecbc1ebf0a8967b12f1a773be697d2913a14) | NS-09 |
| [#37](https://github.com/MCShotty/NuSerein/pull/37) | merged | Rebrand Serein fork as NuSerein | [0b2bcace296b](https://github.com/MCShotty/NuSerein/commit/0b2bcace296bab48669da8451487f734ec7b4726) | [1e8123c0f902](https://github.com/MCShotty/NuSerein/commit/1e8123c0f9028e90500993b01314a97c7a91dc5c) | NS-16 |
| [#38](https://github.com/MCShotty/NuSerein/pull/38) | merged | Audit and fix NuSerein reliability bugs | [ebe068eaa3a4](https://github.com/MCShotty/NuSerein/commit/ebe068eaa3a41cc2e7d39e4814b0a518df052bc2) | [287182f3a4d1](https://github.com/MCShotty/NuSerein/commit/287182f3a4d1c258b2ab7eb2c51b3d0b616bf14c) | NS-10, NS-13, NS-14, NS-15 |
| [#39](https://github.com/MCShotty/NuSerein/pull/39) | merged | Fix cached mentions and member loading | [94696f7cb328](https://github.com/MCShotty/NuSerein/commit/94696f7cb328c91c6e6b8e26f8f6712531bf8943) | [2f09b9d7f6b1](https://github.com/MCShotty/NuSerein/commit/2f09b9d7f6b13b325cfae61ff39f41ccbcfe36cf) | NS-08, NS-09 |
| [#40](https://github.com/MCShotty/NuSerein/pull/40) | merged | Fix NuSerein app icon on Windows | [ee03deee965b](https://github.com/MCShotty/NuSerein/commit/ee03deee965b0208db27c0dd94de0def459cf8b9) | [a692f2bae12a](https://github.com/MCShotty/NuSerein/commit/a692f2bae12ac134f5d7584c5f19a5b5cfd6df37) | NS-16 |
| [#41](https://github.com/MCShotty/NuSerein/pull/41) | merged | Fix Nix package source installation | [7c21d2706f77](https://github.com/MCShotty/NuSerein/commit/7c21d2706f7762d05c0164ac0c6fcffbe0b7d140) | [b07f9b314db0](https://github.com/MCShotty/NuSerein/commit/b07f9b314db01ca745ad2dafe3855bd7abdacd37) | NS-16 |
| [#42](https://github.com/MCShotty/NuSerein/pull/42) | merged | Isolate the Windows WARP device-removal test | [7c8cfa64ae22](https://github.com/MCShotty/NuSerein/commit/7c8cfa64ae22332d9fef7cc2dfe3dfe458c4a0cf) | [76d038ad5a56](https://github.com/MCShotty/NuSerein/commit/76d038ad5a56a760ca24c8fcf28038420bb6a2c0) | NS-15, NS-16 |
| [#43](https://github.com/MCShotty/NuSerein/pull/43) | merged | Fix Nix AMF initialization and reduce source-build downloads | [cafb61dfd96b](https://github.com/MCShotty/NuSerein/commit/cafb61dfd96b6203459c0b1b0d3d3e7068b37bad) | [26c12a4bedaf](https://github.com/MCShotty/NuSerein/commit/26c12a4bedaf84ee8ca5ac2990e223b72c965fb6) | NS-03, NS-16 |
| [#44](https://github.com/MCShotty/NuSerein/pull/44) | merged | Fix synchronization races and broken UI controls | [b490844ebfd4](https://github.com/MCShotty/NuSerein/commit/b490844ebfd4650a7082d497f1cee759803d62f8) | [42ad07687175](https://github.com/MCShotty/NuSerein/commit/42ad076871757225fe50a4d8e4b3ab8bc5cfef30) | NS-07, NS-08, NS-10 |
| [#45](https://github.com/MCShotty/NuSerein/pull/45) | merged | Fix composer editing and cached nickname lookup | [15bce037e3e0](https://github.com/MCShotty/NuSerein/commit/15bce037e3e007a63aa70264815406fc0f5b145c) | [5e21524c0cbf](https://github.com/MCShotty/NuSerein/commit/5e21524c0cbfc256edc7772bf58175fc57960829) | NS-09, NS-17 |
| [#46](https://github.com/MCShotty/NuSerein/pull/46) | merged | Fix mentions, embeds, and desktop reliability | [c85e506f957b](https://github.com/MCShotty/NuSerein/commit/c85e506f957b852907c83fd61d1add6d1cade790) | [17dad1263da8](https://github.com/MCShotty/NuSerein/commit/17dad1263da827da89a2fc896c0796ca7c2c43af) | NS-09, NS-17 |
| [#47](https://github.com/MCShotty/NuSerein/pull/47) | merged | Fix chat interactions and Gateway reconnect recovery | [7f627a6e09c2](https://github.com/MCShotty/NuSerein/commit/7f627a6e09c2541100dd92efdb9044d13d277ed8) | [dde41b5f6171](https://github.com/MCShotty/NuSerein/commit/dde41b5f617105fc6b7a6ce34e6ffaf019313d9e) | NS-10, NS-14 |
| [#48](https://github.com/MCShotty/NuSerein/pull/48) | merged | Signal Desk: safer screen sharing, clearer stream controls, and accessible menus | [552e5d8d3273](https://github.com/MCShotty/NuSerein/commit/552e5d8d3273ef430e5d965f837b2c8cd583d8cc) | [c491383cae34](https://github.com/MCShotty/NuSerein/commit/c491383cae3432193215afe9c23f355243a9908b) | NS-01, NS-04, NS-17 |
| [#49](https://github.com/MCShotty/NuSerein/pull/49) | merged | Fix channel history, missing role colors, and social video playback | [d6f2aecbadee](https://github.com/MCShotty/NuSerein/commit/d6f2aecbadeec2aed561ee8b6ec9c3a790915e85) | [d63ec3b7055b](https://github.com/MCShotty/NuSerein/commit/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) | NS-08, NS-09, NS-12 |
| [#50](https://github.com/MCShotty/NuSerein/pull/50) | merged | Remove the vulnerable crypto-bigint version from encrypted voice | [1b34841b1ea0](https://github.com/MCShotty/NuSerein/commit/1b34841b1ea011d0c72e742f9e682c1cf3754b58) | [c06f8015063e](https://github.com/MCShotty/NuSerein/commit/c06f8015063e37c67702ec00ea011deb9ebf6cad) | NS-13, NS-16 |
| [#51](https://github.com/MCShotty/NuSerein/pull/51) | merged | Fix voice joins and replace roster Watch buttons with media icons | [85c4199220d5](https://github.com/MCShotty/NuSerein/commit/85c4199220d5817c776bdb41d2b82aa8944aee37) | [d6f2aecbadee](https://github.com/MCShotty/NuSerein/commit/d6f2aecbadeec2aed561ee8b6ec9c3a790915e85) | NS-10, NS-17 |
| [#52](https://github.com/MCShotty/NuSerein/pull/52) | merged | Refine Signal Desk layout, feedback and accessibility across native screens | [c562507e732b](https://github.com/MCShotty/NuSerein/commit/c562507e732b7055ec7d6d700289a14d9bb188c4) | [85c4199220d5](https://github.com/MCShotty/NuSerein/commit/85c4199220d5817c776bdb41d2b82aa8944aee37) | NS-01, NS-15 |
| [#53](https://github.com/MCShotty/NuSerein/pull/53) | open | Refine NuSerein chat, voice, and server workflows | [a9e551e4498f](https://github.com/MCShotty/NuSerein/commit/a9e551e4498f56c03e7017b66204707ea20b833f) | — | NS-XX |

### 未マージ #53

HEAD a9e551e4498f56c03e7017b66204707ea20b833f、147 files (PR metadata)。イベント作成3段階、server navigation、current search hit、画面/アプリのshare選択、watch/stop watching分離等を説明。Rust build/testはPR記述上local未実施。主系列への混入は不可。NS-01/04/11/17に対応する独立候補としてdefer。

### 統合・置換の扱い

#1/6/24/25/43 はFFmpegの進化系列、#30→#34はCPU FFmpeg denoise→GPU実装への置換系列、#33/44/49 はhistory/syncの後続fix系列、#29/48/52 はUI系列。#50のvendor更新と#49のmergeを別々の新機能として数えない。これは関連PRによる仮 grouping。git patch-id / range-diff で実質同一patchを判定するまでは重複・supersededを確定しない。

## Follow-up: PR commit endpoint membership

Direct PR commit list is independent of merge-parent ancestry. Each SHA is checked against the 636 fixed fork-exclusive commits; missing may be ancestor, rewritten or unmerged. Pages with 100 entries need pagination. #53 kept separate.

### PR commits 1 page 1

count=7; fork-exclusive=7

```text
b4c32bb98edbe16e07b60bf8b2d2a138eb536e88
65811f20a7dea160ba4c78459c63dd339a794a5a
b6c32b6ddfa3bef63f01bc9b101de5aa20203017
8cd15690c060f8d2ffde2f04c736ab300d6cba84
b6a177b94a4b6b2ea0f64f79ce75e488208462fd
8535c313d41a5d1f17dade22a11e36ffe9f0af24
cd92b3f86e9390f5bc1c0d0e81c2cc3f570a0990
```

### PR commits 2 page 1

count=1; fork-exclusive=1

```text
b9a28702fa20300fb0769e9ecac6a130a457029c
```

### PR commits 3 page 1

count=4; fork-exclusive=4

```text
be644d9064e0b53caf6db103037c8a48a5c7baa8
7768a99c2c9f86d960c5c2ac1213720010a70fc3
9a33510d3c316a1c6536f2c867eb71a93252bb0e
36d2b853d5f32e849f2f263959b5030dc951fc0d
```

### PR commits 4 page 1

count=1; fork-exclusive=1

```text
8a369cc3c71c18d97065dde8197c16d90970ed0a
```

### PR commits 5 page 1

count=4; fork-exclusive=4

```text
6455a69bb881e612941413d491e8538fd0ef51a1
8d657191bf78ca73e325ef274e7e3cf227925aef
906b5f89f4ce0e82c184c23a787b6f640261044d
03664d88acf83556599a3eb67ccc9be7bc72a859
```

### PR commits 6 page 1

count=22; fork-exclusive=12

```text
9cbfa1a57a0a05a723a711697d372dd41b028299
6b68c2128dd13291cf990d07a581ef7fe55e0f5c
2423f600ad3cdb266c4c5ea8a840b2b2ade4795c
c02ec38856ed247403a40ffba5ef2bdb1cd6007c
623ef63514c1b68c516bc4b047503cead6b23511
94820c4e312079db239bcb21f2a399f7fd2599a2
7751f92c7bfb9d586f0702e6bac817b6310dd3ae
73547f666b5a4c377031d4e07877056aa68dec18
a2a9cab954b43c6c4948f9f815a1dadf20835510
c1e1514859bddd38ed85fc48c73799aa931c6fcb
eaf2d71d6a97c504c8ef1081ee2c12adc97a14bf
76e8940cd0ec750769c160c17cd5d154e0f1e3d2
efa6416621c126fc9becd75ea22744db4708573a
79e336066beff5ea6c414268308f1f817c50c2f4
b1e936586e9761e96b859434b2ed26ccaa529997
4add822b419b96bb5700699679389f4eac8a3870
ec75f729b11d5f3acca36b3563ee8db492b220aa
099c5f257c639fbbcc39a23c0b5b42450f9c03dd
4fb7110aabb5b5dbdf4c32102f5c5af927801919
2f1744d80467135971c1ec31a1783564272f7776
782add7a629017a6bef6d9c6597bb5eef76bd017
8e49770ca6d512b65cab3b67c51c7e9ed23f5bad
```

### PR commits 7 page 1

count=3; fork-exclusive=3

```text
b0b90e6c97b03045276ef23061bf91b684dfe521
f3abb039b6b4e1501127122be4dcffdd9034f73d
dc633980cae127e067039c2b03fcc661a4d0792d
```

### PR commits 8 page 1

count=4; fork-exclusive=4

```text
8205c36d931b157273bd1871dfe2af5fecb246f3
cbe5846c47108f0211bcb740ab1edde1d43d5072
57671163244944ca4a200ce2659d9eccc9c8d686
78ad8e50a7be6aa22194a88e507c226ba904f0fc
```

### PR commits 9 page 1

count=10; fork-exclusive=10

```text
2139384fcb259e504535bd9688c9de6cb2e4a727
f19c412542b5d981ef913cedf0ea6b04a298a6b9
3d20f9bb83c3da98dc7b516f38b83dbd336e44d7
67a1647cf001f2b18ac9c82d677b8e86323d580b
2ca4e6fb6c2631f4c7834da255ddb6ce7f5c2fa4
ea9e115fa54972d6f11a5cd7786f108bf2ce7143
f20be8129e8e09193000916b1ecfbfa4ff11c753
c023bc28f9affe890aa0726a0c3fa085a444ceae
b73d1b01a6a67290bbddfeacb6239b43b7ae9cf0
2d7ad3ff7a7432c77ab9b1938a30b51a4092b310
```

### PR commits 10 page 1

count=10; fork-exclusive=10

```text
b1d4805cff3e3877e4224fd5bd632e3005c63d9a
564d8dd11fcd83571d4e15f6ec775ddcbc7a5b81
02149d664b464d5030541a7a8c4b7265a6e73031
1d47c3db714fcc6c14bd1a624c8e3b4fbd7c8267
5d2910db800d23cdf071242ced5bf7e923223a90
9895a36573be2cc91a333d54089b434d8369cc59
ae60697d31b59cb4795ef3d4aed88cccd6ba92f0
59f1ca1d010ffb3fed55f0e413daaca173ecc38e
991ddab04ee48ba7a4b2efd2ec03f77d374f0fb1
1f87c10c75dc32970d318889b3b7a5f6ffe356db
```

### PR commits 11 page 1

count=3; fork-exclusive=3

```text
875622627ebea0629a16c62d4db9015f0d599526
91c95fdda6dd68fcd2c3ec6f10268b9549e1c6aa
5518d2eafe944cf148dcab6d4223a4d83d3896b3
```

### PR commits 12 page 1

count=12; fork-exclusive=12

```text
b0b90e6c97b03045276ef23061bf91b684dfe521
f3abb039b6b4e1501127122be4dcffdd9034f73d
4d1e7574efc2abddfd882ed5c723b2c398291402
62cce33c95f7f7fd8dda08a32056e73ad66784a2
a94983ab89d1b863bd7da9c3930e6baaed9c1d09
0762818370be90905715dd10734bea6bf325fc6b
61ece980cda39ca45b253b3434a7711d1df19baa
d33105e548740d87ba9231bd479c532a81045fe0
631699adaa33dc5357349f8e78db0699cab71bb2
782bb08445f288ab493235bde437c6e4a63a7ccb
50c87ab14c96ac7a8dfe93ec4ea0cec2d7285c8e
df0bc2312cb7f1dfe2d27f4f03768b557caab5c2
```
