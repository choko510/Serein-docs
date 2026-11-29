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

### PR commits 13 page 1

count=11; fork-exclusive=11

```text
367b341699466081e319bc27095cd63a92625d01
f347f406062ee4c1832b0ea7868bc82319dbad56
62c835ca1c10dedef6ade6e1202d658a01494c1e
a88d3b7b3601e2a9ec42303065e4e394044bdcfc
f2c4d3b88102b207c6bc20742fe455a9e25e4901
223b27cfe1da6bdd49618955d7003554f8a0b145
94b6e7baf9a100865e26cc397ac4e1d095bb4e59
47f27518cb2e319d9fc1a861caa6226dc9f5c94d
1d26fd948907413dc9e0b88f82ba58119423898b
4d49222e2a1857d7c1a1805bc9bd5931f1ac2463
44ba2d58b1edec4e1c020843e397f88a404f1d30
```

### PR commits 14 page 1

count=12; fork-exclusive=12

```text
875622627ebea0629a16c62d4db9015f0d599526
91c95fdda6dd68fcd2c3ec6f10268b9549e1c6aa
5518d2eafe944cf148dcab6d4223a4d83d3896b3
3f8ad867b3c2f7925afd90ff18c7da9f80d6778f
c5c3cc3f930f1854b3b83b63d42781fd833028b2
c23f7fd5d8f4e1774e91bbc42d73e026b94e6383
9d47aa46b866e23abc094d87b23bc4878d230454
baf646d260f751a43eb5329a3ab54e8e1679914e
cba7f78ddad49ac2effeb85ec6c1ff807d2c7cfb
c3b9044858a165878bffa8ccbf7e1d72c15bf7d3
a822f97e80ec1fbba296ae19d8b1e3fc824ef753
17dd6ea6fc9e0e71adef4f1df6a298755ca52754
```

### PR commits 15 page 1

count=14; fork-exclusive=14

```text
2844038f542933b25303efe61c34b8b1b040cadc
f7ac9e47e10c53fb5b28848dc811eb8a86d08901
9a5e55b2fbd7407a471c825079e7816c496d10be
c45aaaf391bb6ca651767d47f5e6fe1da05ea625
2d96808dd53a04f841fb390808dcbe01c8be91f7
19b7a1f6f664110f64d125561d73a85223b04c52
1beec75053b6e0c54d8803e88c0ebfe6ebd7c509
be3f6d721a3830199b1d98194515f2c4bcbda2a1
6f3f34c13210891fdff0dcd6034000b3e0c43276
61ad3e88b0017dc114268bb4674f77097e072614
72170aadce813fe712f6e39339461977f0aebbfb
ba6a9b69fe5f670cd796576fd7ebd4736c7a3e70
77ec606f683ed703f13fcf08bb782a68ab2eb40c
98148aace31d9d3318de7a32cd2272112c7421ab
```

### PR commits 16 page 1

count=7; fork-exclusive=7

```text
d0489364c6c3b0c512f661b0f4cc1ad3bc978c30
a20914b63879146eb9c2ffe4d41cfe92b261536e
88bd5eea0a3a6d6d8e16fa1bca0e332506370424
560ce4ab49bcb7d4e73210f1fd19c7e729d72b4f
05b645a87c2692a763d930e8e73c9e4e2848c8f1
4f86f7d2b5fc0e6db028a6ce4b15624e1584c547
2902d7bc7a1e91d0f3f962a5c7d5c51853540683
```

### PR commits 17 page 1

count=4; fork-exclusive=4

```text
b3ad937e8d6ba3ee1dcb93b84112e60944a8072f
e8916a916629d04239103649621890406270cbb7
2edbf89e642e83aba9f5f2a308c95631a5fbbb2a
0f86c389af00e0cc61805561c2313cdbd9acd4d8
```

### PR commits 18 page 1

count=4; fork-exclusive=4

```text
6f821a743d0048e0c2d3b6f231813f15aee8add4
c93303fb021496b4bae761d73f9c14cb725cee31
9c6c102c96c6119f1330b3047494559ca8eefa31
f89a7fccb6a932a0f124c77a63ddc7004bb6205e
```

### PR commits 19 page 1

count=3; fork-exclusive=3

```text
0554d92f9af3af95b60fac66ca19200a81575cab
e1497ffe9582731ee3dee6bccfadd6525c779b03
62a21c313bf3b7c4a6496a9c2650b1817b6e2d9c
```

### PR commits 20 page 1

count=33; fork-exclusive=33

```text
bfa0242f31bbebe52ba8de051069f2dcb9fe620a
972f4ac2c33fb4593769404520960f7d95b4ad96
bd8dd03afe9ed35dfddb48269fbf3c7bc9cccadd
be1732182fee22cae0d8499ed2248b1d2d4519f8
0d6cf822a8d319aecc4e72957452d419f2fb7484
90a0fa938e7c22cabf9b3acaedde46a7e78ce3af
83ef42d03ad708882061c25462bbe88b82787fab
dcd90cd1cbe1cfb7fda10e81f21cf09efeefb918
138fcdbc1fbdd9cb82a9490d7ae5c4619e75395e
6d372c5aa66240aa267345e57a2382063dde17fa
40c11604aeecea496cb42b05166ab4823834f81d
9e4e599207850809abc5279196619492639236fc
76dad9bb3c50891ffff8ed5875597896fa357d6b
a8b118d1c8944c0df10f5c73c561204933e628c6
3179696b37ef85a5d9aebf1a3cf026b0ea488ef7
1c37bb7255824b3ff6062bb012531b4b2e885cbf
6ef3967436441cff56019a8578a5d29fb0594f44
0bb9b5df15567b833435d92d809453bedc0fc2af
c3bc98e4b2bbd19b8e1d5cf8134dd09e07f445a7
e628dbf5775a1a58a674e0d5d7f6f7c7854b838a
3c1064937e1ee318d3b516a7cb3ac4cdcfedd3ea
90b90672f27ad0d9a70121704c433359cc198b5e
4de85a893033cbf57ac7ba6b9bd956b7d3ae39e4
4a63bd46de4a59c52540e16aaead5ab6ab734cdf
057ea56de9dabeef64efc0f6faea064cffcf819e
cdbbce1330ffce25bb7f70deb0eaeb29cf4f65b6
d65344a7d4fa74088ccf9d1c5dbe92a99a85e29b
d248de43dd03a9132ee9d8b80171be1246004598
9c42d04be06e08a9d458a05de90c78d31ee478c3
dd6d65d728d0e01dc253bd09b776bc49b416ea00
273dacaa0ab274e163c9abd089dcd67dc6cef25e
26e87fd5908e15dc8f11efd04e57030efb70c731
c7968095aadebe16078f698e8211a470b66caafd
```

### PR commits 21 page 1

count=77; fork-exclusive=77

```text
18ee0631823d9b899f301e8ce9d2f657b4bbc624
a1aba5593f2e3829f610a2d81bc582162c74e78b
caffa01b73ae0f1bffe8ea1971375803c1551df2
0ded21f0f3f302154258cf0a3efe0658fcacd483
df0d421ed5ae55e922beafc67619aef43cb6ebe1
6ee6728b3cc5a15e24bb4c44fdfc5979c12ae2f4
db9e43bb01b5218055df87c839c17c9c20814582
4d30a2116ecf9a63ad627277a30f7b42e5bb7e20
b721b6dfc5cdce2bd6268f075c35b0cae354a00d
8ba70ecbbe1baa44d56e72ab37c0f1932e14f27f
e49a580f88d5989fc7a778684ca6423f40c6a54b
d117a5ed7bd77345a5906c9cafaa568589094eb8
20ba1677f8f81855cf2b650cd1790a112ea0a15c
70bc6e5428f22851686d7b8d644195a8acb6d5e8
04c66c12919245f719322d34ef8bb40877e6534b
2bf43489b51aa8f55ad7ee62cb732f8d3069fe16
a1edab6c2eab2da9443bbc0c9497575f6cfb6faa
9d8c4dc243807ad4893a3c18dc88043ae82b1eef
85d729d33f7705400cc1d37a5f51897dd8d96c2f
ed7c1433ef522d87f92a8cd33d0727df720a6cf9
71632167db320636f8b6b07836cc35c0eb12428f
c0d80c802f1dd3507a6b14ad6666390b99c7f522
8a874c36fee50d460d7e97a29e7715b2130062e5
963a2e4f1b78dac328ee99958f8d922b01803b1b
e068874f4716c07fa109355d3e248bf5b570ec5a
eaea88191d2f5d71b154eab10b27a2ab269bac49
2cf08434014d4143cb9c6d8fc6a312437bd5a12b
31a8c9d67fdd4c534eda126811003d88675d2a36
de67e221759ca24b30a38ae775b57b458f5321c5
c44825745db677b803b77a4d79e543b7f5b06769
7555fffd9e22ec5b19eef0fb9189c36c5b6848f9
f7946d4ec9f953e2c22f7af80b0033e3be039810
6bc842601a8875af164d2be2aee85918c918a5b3
0bed0088402f8d5dff8c614c087f7cba385d4ebe
27485b1897fa82134c8871d8777339c4c7707091
2f5003ebd57ff057799464819f9f043ba0bb4a7f
a8d659f7da97656ad5223b13b5eb6a202b500079
472f64ba0c286bc55918f2205cbe4e72a1088bfc
4da241851c3371dad67e71df5b527745de3ca9e0
657819b48ff82f567a7af4fa41a7cc6842f9442d
cf09569a1e6ce05bbff07ecdccdcc704f29c6026
05ca3eb7319105c8ebfd9d88d2db105f70215ace
138b38f235cbbfb890758fc8cfd70dff04121961
58eddf88351646d5cc54969b0697b8fc26a3c572
bd44352174eceb39ec5c14b9cc79547766806008
a4c7f726056c52652176dade84707ea8edd30e9d
23a231abaf17a97f54bea63e48da28e63f3f1eae
ae1c75a03548eb981ebed8ba406f8797644c00bd
04c8e0bd2d88cc76ecdecc4ed15b2879c79cfca2
bea9a7503cedd4659956b54efdefb73e32bba6f8
15ec8061fd3efebb7474a9a64223a31c4039a1d5
4dc69fa387a3d70c60e0a44210eca4079fdc13c5
8c1a851d225cc5e33f0c1ce07b537550bfd954d4
54ab551ac6bc1aa87b56e98d01a45c7d5d2aff55
7dc0dd54a1f4f464f97b3237040022564f8151b3
26897b2e776d5fb7719a6c7474abf35b9bcf7a78
fe89f9613a45efebdb0c4f4d5ab102384072d5db
70000237f69dda91240b473507d2f3c327fee917
88501cd61ac19a9e07bb4a0ab2aecbbcd78e25b9
ce3727f6cc6ebdbaf50bef4af2d98ecfa6a111aa
e0bfec59241efeceb1d3481d20f0002a6c37b595
4c3fd78a27210872ce1009342d5b03146d442190
34b13aff4a0385daca5ec0e388e7156a38e2375a
27af938439384030e13c6d1ff43836087e0f85af
56cb99ec7001699fe6f5436bf36d984d9f3212f8
647c36d9a506a016c63b82eb20b90004f82924e4
1caad39f648f41280e11a84bdb3a257233a2d10c
0ae43cbf1d43eee0519d64c4e6667364a073a07a
086acafb8b6699daaf892ae9b4ab36960850b05f
a850cfaa083c4edc9a1bd6ff6525abd2a6057c59
75ce08bb2f9e83bed4b8c4e834e2bb26e9226093
f3e43c3df8826d8eff9615b4e39484c0b7e6b2a7
d9232c516880b4c69b0e1f5013dbf1a904ec69ce
5dcaa97027a3f5498c398f3fbbee9fd90699fcb1
8a020e14916448bb15a5c225e778853280102c1d
2ee9314232945685c4dc81dc6cac1fc84c4f179a
30d3437ffe6a3b5d06ecd2ae67c7d2f1c76cd28b
```

### PR commits 22 page 1

count=9; fork-exclusive=9

```text
1451170b10a841578cf77fcb4546fb92c18cc99c
488d3d2237f5b6fbc96777c1bd7383b1c648cf91
e95bd329a7e068eb3159a2705a1f60834c0bd3f6
f901043ddc5a7b4a79f1339ddeecc8c13e409fe8
e60e7d3a1901c5eea8002773f8e3c31f51504fe9
eb0a5b1226cce125ba0844ed6a447a206072d476
1f144bf0d66b45636156f4a47466862f89ac5fb2
b5b5c8be931d732409a87373f604eb144e744db8
be2f6eca4136bee3a88207c17c8bf76bdb99f599
```

### PR commits 23 page 1

count=16; fork-exclusive=16

```text
123ac2f8f55d35c3f9ed82995f06a067340d1085
521b0d3aa4d148092e2d1ff137c60a6307c58017
95820cb1f87677918236ef9652fd5b3d45db9c99
8662a206a17036ea9320f3a20d6af2d247759819
543d1c42cec66010dc39a8e88cdbcb83c6a052de
e9552015291cbb20ad474ea13c8d2f8c74891801
3844074aac1c9ae2e309474ac5a47a4fec7cf81e
df0ff769af244bbde43d4963a9a4585c5a7d1a9a
55bd7a6bb1e9d57ce281d3bb9737863381a55f88
b8c691d2db73d97557b1cbce40a9ae31862d2c29
42f38228d5914f1a98a20992cdfeb61f5c92e42a
4c5c88bd54e5e0f5f68ac2b6045472bcf02f2557
b74221863df5cebf0f56303cae62ff43e85ff51f
fd181b4ebad51e61f889e99acbc6db47cbb25870
7f9e7f419227c4ce0fc67549b9b60458010d0350
6a4b84a7a5c5c53ed154c5fee2035c3f81870b63
```

### PR commits 24 page 1

count=10; fork-exclusive=10

```text
f12543a7d72055e0568642aed94f6a464e5d1c62
3ddc0099de536b471d28023bfa2cc94de6f29ec1
fbdb85da0cea00edd22779c6c364ff5f1daa3d89
162d17a2d0015b572fce4c728cc67f25fed4fe82
e5fd3554d3a775ff63c5331c4872214550bfa78e
0104f8aaed0da9a877ff82cccd1c587751d57ae6
eb60febb39a639d31d1287b969fc8553e1618137
858fddbe1df176cb855a98a3b19ab38ca4e4cd25
188635b797247bb86e1a9acf5ed6c3681c7a4393
dd69b7bc6211cc2a287206914fd7b34ad952a9b2
```

### PR commits 25 page 1

count=1; fork-exclusive=1

```text
c0075c9687d248cb4eadef810fb68670482a26e8
```

### PR commits 26 page 1

count=1; fork-exclusive=1

```text
d11d2aee92225474731809320e958218fac28df2
```

### PR commits 27 page 1

count=4; fork-exclusive=4

```text
f8d99c95936b12037036c7df4a6010068f286e5c
52836c95fd091dc008ea7765163e9c5945314548
dc4aef66594b7f339dbfdac34dca1f882728996e
e73bb7b0af3b2c902c96f66f50ea7e0cb3007dc9
```

### PR commits 28 page 1

count=5; fork-exclusive=5

```text
b5cc677ab89ea551aada1589be04faea5a85d2f8
d97355725911ae86b6fe88b478d10b7a32b53fac
f5349e7489708d5e59a7b222065ab9fd5824b022
e20e2048a3e5a768e719d77e9e4fdcee956bf211
3e4b854b54694d4a080770785dcf18557a0fa202
```

### PR commits 29 page 1

count=2; fork-exclusive=2

```text
dd20fca93753d2c387ceb33745d3ea8965379f44
c991521bbf34b2ecd83887db9198d983b4fe3687
```

### PR commits 30 page 1

count=5; fork-exclusive=5

```text
acda770be4273143c8a4fab82b06bad14b896d12
4204c3cba452128f930a304eed2c054dba5738ae
5220039d9035e6965356abbb74675c3b2abef8cb
f47ac7dc4d993a896b81b4bedde344b6cd28ce2a
dff256ff43c3f4321e42e1ee6e3d9809980fefba
```

### PR commits 31 page 1

count=10; fork-exclusive=10

```text
ca6ba09e66459fb627b39ef77d45f1e2049b272d
aa068ef549efa2d5183bf26410c1f650ed996442
02f5b46801d7b3ebf31355dc229fb579dabdfa58
fad4d173846be40ca12f1d934e4948dcb56205ba
1a688389f668c90c7cdd8a392ea6039866c1d6b6
dbf6725cb9f8887fc402064ceda5efa65fa43879
79f56fb088941923e4bb9dd942ab9ab321772afe
3b6fff51e5ebbb0523bc7b30b7f8d2f13513da15
1607575e9725f0f8609ebde72e0d5d52ce35a6c3
af8653089d0324741a2f4027f4a0d447ef0f2016
```

### PR commits 32 page 1

count=17; fork-exclusive=17

```text
0ec3b1130ef4cb86638baff6a78ec55de9b99230
c80fef3fe019f10d89553f8ff723b2dab4415328
8ab29e15c9f202ddb1af01414ad695de9e2ac1c4
d22ad5d7ca3af3e4d5230edfbdf1ea7e1b734943
9089b23d526310fad9b1b705faafef11fd9d3db8
d854f5fe8e6c89e5d8eb75c23647340d828c1982
9b1e29c53690a0927b24c0704abd06114140f55c
8c12984eee304639a0eb9c86ca84713688e8969d
705a0823e64d7e76c9a7776bcf91d151b8d5f43a
6e78028350f76607a8870dd6d134eab76781fa39
f02e4010556fedc62bd9b698dee0939b14c86723
cd616893a5516cdfb604fe4d8f2931b00a44a548
440644e2c6866f1ddf1edab167a0a22bbc6f185e
daa8b189b7fb418c9015f6a6399a9409870b8e8a
c538871187ea2c09171d4ff0fc5daf80873680ef
65e69baf5b32dea87d46fa01b739eb7323aaf9f4
4e7c2aa7ca81c71319c5e3f437f5f8d7b5d89be8
```

### PR commits 33 page 1

count=8; fork-exclusive=8

```text
9ff51fadd1c48bd4bd04b7b3dda52584b5656bc5
31f9daf2b833bce8d8bb177131d86d4857bf1243
ac626f6c9576b79efde6637b593ebc2984e373ad
95f8dccb7a8b31af9fb774acf53605312536843f
0531264760c2bb76cae361caf3e3467656127540
43ef4c9d9a1cf3c4438c3fe0a341332b6ee025e3
8cc7e254fc728f5e0b4db71451784db88d692515
0d3d57dfd3ba675ebf819b489dffa030832bbdc0
```

### PR commits 34 page 1

count=5; fork-exclusive=5

```text
e9c7d147f5ae89bbcba174c800e76c9767b987b6
5795846523bc99fc87f8287bd8c31c9ec6669849
bd131a3f77311440c4d3f9d35c50300e47aca281
bb743489c27b126a8a3fca078ccd5035240237b1
4a4d299375517d80c526e03c7b267fd17d7295cb
```

### PR commits 35 page 1

count=6; fork-exclusive=6

```text
ea18da1ec52d444c721391aef84bc253721ae1b0
0c670e2f141ba551952499d318320cbb866d997f
5a296b605ee316674a229039c383514b24d94928
4b1dc7f5ff611f39ceb0e2a128eb1b2eef08ba6a
1819e47e4f122575c38a9eae12bbf7a56bf3645a
cc5dc66f2f9a819921d46b9cc6a6af536996bb83
```

### PR commits 36 page 1

count=6; fork-exclusive=6

```text
049f29618ea44fe91e87b8e8764f1ba21afa496e
53e47d5dd8cf80898375d80365d80bf345ea439b
a0715a4b5e03571f163e1a377c7426e79e3a5b5c
728696b064f2f6a03b50986c04aeb928aeb525ca
c2372c4a0f9fbf93f27a2e319904c41ef1dedf8d
a029f30e803eb212eb39777c79c61dcf2aa765f2
```

### PR commits 37 page 1

count=6; fork-exclusive=6

```text
a773d1aebf7e06b13cc268ec1d7273f8a7dd6acf
1d02c88d59a94995cbfd7548f96fb37884e2e770
f1daabed6a1e997212bf16859e9633fadebf3682
5ea1a8defefd66f48a0988330b76819dbfc7b8dd
31179587766427a5db4e2dd9fcef66f5b18d057a
0b2bcace296bab48669da8451487f734ec7b4726
```

### PR commits 38 page 1

count=31; fork-exclusive=31

```text
5256904664d75d57116638c9886632be926dd931
e849e50517feaa0762335625ced0f928568e773d
9c5ab81ad04152a02306533346b71d1987af1b5e
8bd5442447a29ca2b9dc35eb74d685065c3c914c
8aae3096764b4d5f33c20909c7e74b24de44b224
80f07a920d6f0e67bc41c84102d078f592d1721c
9b4ec0ca60ec1701a90714fc30c5980b74058eda
9f43824d8d9c2252fde0a1046d240b5833603195
5a56e203260d2414751f5f46cd9e8b8d3334db4e
03f1179dcf49e45d10c4f668c3d13b299aeecb6a
fd8541bfd51296eb6955a29c4bef987d1c38fe9b
5263b6deb0744ba12a54e8b6859c74d422b47c51
16489a1adfe99f2f0763d99de262fab7b0de8ee0
fe93c25c2ae1b22e8a5a7184aa4d99be7dbcada8
66f78e547a36037fd567654319cf62d2deb64c64
4552f5130105b5ae85b965498728cf629df23d56
cb506cb29f522498a5526faa0ad04a3c6d453269
6951883b627c0cd86ea8ba545e0452bfb222b0f0
f56cb6090906e7a77b8ba3ee695a404f82cfe085
4c1c26fdcc9582713a3c09a4db4bee713bc72b26
331d3b928b3af89d3688cf411e584e7f31c9b448
86e55c5fd088b867d100cfbf47ae22ebf9fc916d
f608babc85e4eab675833701270b96f24b4fa303
fff246c8c55dccdd317c8a67f306bead700e9fd6
9e3c09a6faa3186bb042d9ed5cba7b2ea3f31ecc
67743f6423a7d0396e903e5dbafee252fe40af88
1c9c66011109e512be38cbe256104a5b7a140681
2005f08ecebbe789d4f04d137d9c4b5d64aaa245
c30c193a38d606086b920910a02732e339caaec6
c8415caff6dadfcf701251aac793d4adc9261356
ebe068eaa3a41cc2e7d39e4814b0a518df052bc2
```

### PR commits 39 page 1

count=2; fork-exclusive=2

```text
485f89e9b94a81e3dc89598981eb6cb294e71121
94696f7cb328c91c6e6b8e26f8f6712531bf8943
```

### PR commits 40 page 1

count=4; fork-exclusive=4

```text
39cb6eb6ba220e62400df42207125c939b729f8a
285503baa5371a19f5005655bad0411beb20d1e2
5a0715924f619b18d2b4bde545b06f35cb58eca1
ee03deee965b0208db27c0dd94de0def459cf8b9
```

### PR commits 41 page 1

count=4; fork-exclusive=4

```text
1db02496a0e5999367104a886f0471678c00be1b
58af1f756ca6f57a268fdeb885551a98c6a8b2ed
98f6c5352895fef7d5d10aee56af1a3df44e0c8c
7c21d2706f7762d05c0164ac0c6fcffbe0b7d140
```

### PR commits 42 page 1

count=1; fork-exclusive=1

```text
7c8cfa64ae22332d9fef7cc2dfe3dfe458c4a0cf
```

### PR commits 43 page 1

count=6; fork-exclusive=6

```text
508cea06b6a37441091e59a30f90989299e39838
c3a5b9fa4ece09ef74bf170fd77d2e87376e63f3
3c82e39054bc9a5809f1f89f5c71938a963ebe45
eaf012d1bf538a387f95ebf010faca301b89e552
5132bf0a48c98de5d33e45bba25789d3e938e07e
cafb61dfd96b6203459c0b1b0d3d3e7068b37bad
```

### PR commits 44 page 1

count=8; fork-exclusive=8

```text
2567b400568f305bafd81f7abb776a233a9b55cd
22e434920c0149f2dbb3b36848236273c03f4409
7e426ad84f0092bf21d9de69e2628bc251112d93
e431089397ccb2b82dcdd7ae9e4167d34d8fceff
f6e5f4d13b9e06727d8c7497501e16adad61cb54
fdc54ed8b9d9eaaca518cdc2c5df0d5ba6ef550a
146bd4c430176447acb8cb00435fa4735050be6e
b490844ebfd4650a7082d497f1cee759803d62f8
```

### PR commits 45 page 1

count=5; fork-exclusive=5

```text
1fb761909cad7d6689dfb518908a87ed11df778a
6bb490387566425db3004adb06569e9371097bab
d87b94e1b368104210d1b22304a21b54f592987b
d582b278297cb0550f70a24d2ca76e0dcd4a28ac
15bce037e3e007a63aa70264815406fc0f5b145c
```

### PR commits 46 page 1

count=14; fork-exclusive=14

```text
a41b4d09a5aac99da26d7e5c9302f75b945640ff
2b24b30e53bb01d8ae6c993c46c2b94319efa46a
31383f87b61fc5e6138705ee98f1999e270f2652
50047a16b01bc54c82def004ab5ee50046fc08f2
78f895b56f50a9f1e35bb8cb3a01eb7614ef0904
23b4997c5e6563a6e61e997cad5e9a150b56b68e
108c26584dba93ae970bdc9d8f7491f676908829
881548f0b84f1419e13787c8e0133d7c7bafae11
d2a218d76bd3324ef7519d0862d27011e12b9e29
ca714668e67b02dcc21d871f58c2196eaa14d84a
cbe6a669ac51f9eda717678bc61eee02894ad824
0f51bf1ecb04bb0cdb454e1c118d210b8057adcf
322f7b5f78e950c53202740921669320dee30398
c85e506f957b852907c83fd61d1add6d1cade790
```

### PR commits 47 page 1

count=2; fork-exclusive=2

```text
41ed94df79b00bd28fbbac2e689fb083e39e0e19
7f627a6e09c2541100dd92efdb9044d13d277ed8
```

### PR commits 48 page 1

count=11; fork-exclusive=11

```text
143138f8df9ae7de6a6a4344234085cd4ba8dad2
8bd2a909afa5fc69480954d3f222d3911e428d93
3f3b6acd08cf91f5efd05407fc804dfa0074e02f
002b15e5d701e48583658dfd906b1b75b6ae8a39
aec1b5e7864c42dbac1c1bfc3d6660098910f23f
de1e33a98c8d13afe56bceaa0b7fda815503b157
fb4c64e4ec80052194c4fc46ac0bfd5c66228dda
ec2e96e8f972ff99d22acacc6a3ea19d1dfd910a
63680ce1390428d106a997f62dc3a463aca9b98d
51fa91310beefbe1f8e7647e1d36d82f8a2b2867
552e5d8d3273ef430e5d965f837b2c8cd583d8cc
```

### PR commits 49 page 1

count=35; fork-exclusive=35

```text
1a050df7646471f096d644627db522034dc59bfa
8ff1c59532aa2266da6e2d93a4cef3287e1f21e1
cb0989a7fd0bfca4df185b3365f7655afb6a050b
d64c785bb57244663b87c0254c5d43c1b267b325
ffdd9ecbb7dcb7f63e153648ebbb454ad55f7dd7
a0f16f61517c98325a039e1411e223846040dac5
acfaa65b0000dca135e2c7291f2a47f95a9c06df
0d833362b5c678cfeda7ba1d56b45e2e140c0cc2
1253bb4e759cbaaa1e0c7146019cf741c98f713d
f235dc31faf6b44ff6314048a380f176aa802fb8
0a0685c41e3d248a4a125e0bf6ad4cd6709d5636
1bec145128888d0e529a22531546bf534c87899d
db455399b0627db8b1991073d1c1dba3f0c43569
75366ae9a78797e89a2a662cf6164acd65a53079
4e9a9a5d90334e8539140832d9d550f4c4ba3beb
8383d62c64677196c5b14a99f1dbe0f218fd3229
90413ce1a057f31d01aef5a15f6521569e21ee0c
2f88109a5642e42e67b3435eda920427039dae41
f83e90146418004c6ec3a10a4f61947395cb1afd
fbfe28e9721379d91e1bf1d816405e17cb2c6bb2
5f003380a181b24a16552ac15c5506faed821c40
1b34841b1ea011d0c72e742f9e682c1cf3754b58
c06f8015063e37c67702ec00ea011deb9ebf6cad
32136f2ebf28ea7ff4e64e2576254397f46c91ed
adb9fc69f1943960bfde3c8644bd4ba57b2965e1
d177e80ee618aebbcda3ddb39f7b23d9f3bda9b9
c4c0e2b69c8c92e0d22a5632a94bb0c1c884a0df
e158d709e00891d13a7421ddc7122e61d3b989cf
cfe206a3b14bb976dfb3623be7bac9af10e44148
02366843c3542534c9a85478e928d3f98a8fb1cc
9b6793f79f6720276a76ee78294af425e11a866c
790ce8f10241efd9e33d35cbf3e12138a2111693
c562507e732b7055ec7d6d700289a14d9bb188c4
85c4199220d5817c776bdb41d2b82aa8944aee37
d6f2aecbadeec2aed561ee8b6ec9c3a790915e85
```

### PR commits 50 page 1

count=11; fork-exclusive=11

```text
cb0989a7fd0bfca4df185b3365f7655afb6a050b
ffdd9ecbb7dcb7f63e153648ebbb454ad55f7dd7
a0f16f61517c98325a039e1411e223846040dac5
acfaa65b0000dca135e2c7291f2a47f95a9c06df
0d833362b5c678cfeda7ba1d56b45e2e140c0cc2
1bec145128888d0e529a22531546bf534c87899d
75366ae9a78797e89a2a662cf6164acd65a53079
8383d62c64677196c5b14a99f1dbe0f218fd3229
2f88109a5642e42e67b3435eda920427039dae41
fbfe28e9721379d91e1bf1d816405e17cb2c6bb2
1b34841b1ea011d0c72e742f9e682c1cf3754b58
```

### PR commits 51 page 1

count=9; fork-exclusive=9

```text
32136f2ebf28ea7ff4e64e2576254397f46c91ed
adb9fc69f1943960bfde3c8644bd4ba57b2965e1
c4c0e2b69c8c92e0d22a5632a94bb0c1c884a0df
cfe206a3b14bb976dfb3623be7bac9af10e44148
02366843c3542534c9a85478e928d3f98a8fb1cc
9b6793f79f6720276a76ee78294af425e11a866c
790ce8f10241efd9e33d35cbf3e12138a2111693
c562507e732b7055ec7d6d700289a14d9bb188c4
85c4199220d5817c776bdb41d2b82aa8944aee37
```

### PR commits 52 page 1

count=5; fork-exclusive=5

```text
cfe206a3b14bb976dfb3623be7bac9af10e44148
02366843c3542534c9a85478e928d3f98a8fb1cc
9b6793f79f6720276a76ee78294af425e11a866c
790ce8f10241efd9e33d35cbf3e12138a2111693
c562507e732b7055ec7d6d700289a14d9bb188c4
```

### PR commits 53 page 1

count=17; fork-exclusive=0

```text
c413f96c35dc76abb5706233863226d391e0f72e
61cc3f123816fc027c192f5a452983df34f6e8d5
52a98726699507dc0f1fde940de13926148b0de6
492b9d90c7a1d42e4dd845367be9cdba4b465490
78385f1809b92fe9f9facb1ea603b5f32c9f873c
5cff7e1f3f883fa520a94f1862f8c0317f0a9d7f
8a923a4468dcdeb5270fe0689d3bd6c27c285064
8247bb3d5824499d3322d749580462f7aa7cb8c7
c92591bcb798f227875dcc6ba34cbb2b15f409f0
50c58ae8102447c1eca4ec0181c76edce3815667
8e00eb9f7d7bca8d78badd206787016335dd8520
c87e53a6230226f16827c8514b3179a08eca529a
1b8e20192f4e49f64e84cc43387437495f6ddc74
7a6c151b48be868ffa792cff65c45bbd6c971e6f
67618922eae16b8dfef6bfbba5ddce766581f4f9
75017130d7488b5abb77ce2b3387ed44043ce9f2
a9e551e4498f56c03e7017b66204707ea20b833f
```

Direct list audit: 53/53 endpoint lists; pagination terminal=true; merged PR direct membership covers 465/636 distinct fork-exclusive commits; remaining 171 not explicitly present in merged PR commit lists (includes merge commits and rewritten/standalone history); open PR #53 overlap=0. Direct list membership does not prove merge provenance.

## Follow-up: all 53 PR decision and patch hotspot matrix

Each PR is mapped to a preliminary decision, a lower-intrusion boundary, and largest source/packaging patch records actually present in the paginated file inventory. File counts include assets/renames, not lines of code. A PR is not an atomic transplant unit; stacked and superseded changes must be split. The decisions are research recommendations, not claims of semantic equivalence or implementation approval. The linked file patches are relative to the PR base; current HEAD evidence in earlier sections takes precedence. No code changes.

| PR | state | file records | proposal / A–D | rationale / migration | biggest source patch records |
|---|---|---:|---|---|---|
| [#1](https://github.com/MCShotty/NuSerein/pull/1/files) | merged | 137 | defer/reimplement / D→B | FFmpeg旧Stable/Experimental設計は#24で置換。小さな寿命修正を分離し、FFmpegは任意backendとして再設計。 | `crates/discord-voice/src/video_encode.rs` (+501/-38)<br>`crates/discord-voice/src/video_backend.rs` (+535/-0)<br>`crates/discord-voice/src/video_encode_ffmpeg.c` (+518/-0)<br>`crates/discord-voice/src/screen/linux.rs` (+221/-240) |
| [#2](https://github.com/MCShotty/NuSerein/pull/2/files) | merged | 1 | defer / A | インストーラ検証fixtureは配布設計決定後。fork asset namespaceや公開URLは移さない。 | build/evidence/asset paths; see conflicts ledger |
| [#3](https://github.com/MCShotty/NuSerein/pull/3/files) | merged | 43 | reimplement residual / B/C | AMD tuningは#24/#26/#43と上流#1116に重複確認。小画面のキーボード/disabled制御だけ抽出。 | `crates/ui/src/lib.rs` (+337/-121)<br>`crates/ui/src/timeline.rs` (+146/-8)<br>`crates/ui/src/settings.rs` (+95/-16)<br>`crates/ui/src/design.rs` (+73/-10) |
| [#4](https://github.com/MCShotty/NuSerein/pull/4/files) | merged | 39 | reimplement / B | 能力問い合わせと実encode検証を分離、device timeout/cancel、未知capability拒否。最新上流の設定型に合わせる。 | `crates/ui/src/voice.rs` (+449/-17)<br>`apps/desktop/src/video_capabilities.rs` (+449/-0)<br>`crates/discord-voice/src/video_capabilities.rs` (+245/-0)<br>`crates/model/src/voice_settings.rs` (+99/-0) |
| [#5](https://github.com/MCShotty/NuSerein/pull/5/files) | merged | 41 | reimplement residual / C | decode job/bytes上限、audio teardown、per-participant progress、権限・通知の寿命を個別テストで移す。 | `apps/desktop/src/credentials.rs` (+554/-15)<br>`apps/desktop/src/connection.rs` (+297/-9)<br>`apps/desktop/src/uploads.rs` (+250/-56)<br>`apps/desktop/src/main.rs` (+124/-113) |
| [#6](https://github.com/MCShotty/NuSerein/pull/6/files) | merged | 161 | defer/reimplement / B/C | GPU/adapter identity、8K設定は実機/帯域/サービス能力が前提。#24の最終設計へまとめ旧defaultを移さない。 | `apps/desktop/src/video_capabilities.rs` (+571/-178)<br>`crates/discord-voice/src/camera.rs` (+587/-71)<br>`crates/ui/src/voice.rs` (+496/-81)<br>`crates/ui/src/lib.rs` (+457/-33) |
| [#7](https://github.com/MCShotty/NuSerein/pull/7/files) | merged | 14 | defer / B | FFmpeg playback全置換はGPL・上流native playerの重複。decoder job境界とboundsのみ再評価。 | `crates/platform/src/video/ffmpeg.rs` (+364/-2)<br>`apps/desktop/src/audio.rs` (+257/-18)<br>`apps/desktop/src/avatars.rs` (+133/-30)<br>`apps/desktop/src/video.rs` (+45/-72) |
| [#8](https://github.com/MCShotty/NuSerein/pull/8/files) | merged | 45 | reimplement residual / B | 通知・移動設定は既存UI/extensionで不足するものだけ。サーバー状態と個人設定を混同しない。 | `crates/client-core/src/notifications.rs` (+572/-14)<br>`crates/ui/src/lib.rs` (+249/-1)<br>`crates/ui/src/categories.rs` (+186/-8)<br>`crates/client-core/src/read_state.rs` (+166/-14) |
| [#9](https://github.com/MCShotty/NuSerein/pull/9/files) | merged | 70 | reimplement / B/C | Inboxは個人表示、確認済みread state/権限を再利用。通知メッセージの保持上限と失効を試す。 | `crates/ui/src/inbox.rs` (+1127/-0)<br>`crates/client-core/src/channel_actions.rs` (+673/-13)<br>`crates/client-core/src/group_actions.rs` (+605/-9)<br>`crates/ui/src/group_members.rs` (+377/-0) |
| [#10](https://github.com/MCShotty/NuSerein/pull/10/files) | merged | 51 | reimplement residual / B/C | 本家#1059/#1133/#1170のslash/member/mention実装を維持し未実装の引数・メニューだけ。 | `crates/client-core/src/application_commands.rs` (+665/-12)<br>`crates/ui/src/slash_commands.rs` (+521/-36)<br>`apps/desktop/src/interaction_uploads.rs` (+249/-49)<br>`crates/model/src/application_commands.rs` (+240/-12) |
| [#11](https://github.com/MCShotty/NuSerein/pull/11/files) | merged | 49 | reimplement / C | AutoMod等は既存認可経路＋送信直前revalidation。#21/#47の後続修正も一体で評価。 | `crates/ui/src/server_automod.rs` (+687/-0)<br>`apps/desktop/src/server_settings_demo.rs` (+330/-226)<br>`crates/client-core/src/server_moderation.rs` (+554/-0)<br>`crates/model/src/automod.rs` (+436/-0) |
| [#12](https://github.com/MCShotty/NuSerein/pull/12/files) | merged | 143 | reimplement residual / B/C | voice message capture/stop、inline playerは現在のnative playerと比較。録音は明示開始・取消・消去。 | `crates/ui/src/server_sounds.rs` (+1256/-0)<br>`crates/client-core/src/soundboard.rs` (+789/-0)<br>`crates/discord-voice/src/audio/recording.rs` (+567/-0)<br>`crates/ui/src/voice.rs` (+488/-23) |
| [#13](https://github.com/MCShotty/NuSerein/pull/13/files) | merged | 51 | reimplement / B/C | プロフィール/プライバシー/設定UIを個別化。MFA/official handoff、認証情報保護は既存経路維持。 | `crates/ui/src/server_profile.rs` (+890/-0)<br>`crates/client-core/src/account_settings.rs` (+489/-0)<br>`crates/client-core/src/server_profile.rs` (+484/-0)<br>`crates/discord-protocol/src/profile_cosmetics.rs` (+381/-0) |
| [#14](https://github.com/MCShotty/NuSerein/pull/14/files) | merged | 75 | defer/reimplement / C | onboarding/Server Guideのread-only先行、権限を伴う編集は明示確認と既存API契約。 | `crates/ui/src/community_admin.rs` (+1423/-0)<br>`crates/ui/src/server_automod.rs` (+687/-0)<br>`crates/model/src/community_admin.rs` (+683/-0)<br>`crates/client-core/src/community_admin.rs` (+578/-0) |
| [#15](https://github.com/MCShotty/NuSerein/pull/15/files) | merged | 46 | reimplement / B/C | Stage/eventsの状態とrequest scopeを分離。#21/#53の変更を別評価。 | `crates/ui/src/community.rs` (+2034/-0)<br>`crates/client-core/src/community.rs` (+1511/-0)<br>`crates/model/src/community.rs` (+689/-0)<br>`crates/discord-api/src/community.rs` (+558/-0) |
| [#16](https://github.com/MCShotty/NuSerein/pull/16/files) | merged | 80 | defer/reimplement / A/B | LavaSRv2 workerは#34の安定化含め、DeepFilterNetと比較。診断/チャンネル状態は独立抽出。 | `crates/ui/src/voice_connection.rs` (+1507/-0)<br>`crates/discord-voice/src/audio/lavasr.rs` (+752/-0)<br>`crates/discord-voice/src/connection_diagnostics.rs` (+580/-0)<br>`crates/platform/src/speech.rs` (+526/-0) |
| [#17](https://github.com/MCShotty/NuSerein/pull/17/files) | merged | 13 | reimplement residual / B | GIF/emoji順は現行上流#1166等と照合。お気に入りの順序と同時変更をテスト。 | `crates/ui/src/emoji_picker.rs` (+316/-33)<br>`crates/client-core/src/gifs.rs` (+72/-41)<br>`crates/ui/src/mentions.rs` (+58/-11)<br>`crates/client-core/src/permissions_tests.rs` (+59/-0) |
| [#18](https://github.com/MCShotty/NuSerein/pull/18/files) | merged | 31 | reimplement residual / B/C | UI/embedの修正を#19/#49へ追跡し、同じplayerを二重に作らない。 | `crates/ui/src/embeds.rs` (+432/-42)<br>`crates/ui/src/markdown.rs` (+336/-15)<br>`apps/desktop/src/video/source.rs` (+320/-8)<br>`crates/ui/src/video.rs` (+316/-2) |
| [#19](https://github.com/MCShotty/NuSerein/pull/19/files) | merged | 32 | reimplement residual / B | native inline playbackを先に採用。URL制限、pause/seek/cancel、packet orderingのみ適合。 | `apps/desktop/src/video.rs` (+499/-40)<br>`crates/ui/src/video.rs` (+468/-62)<br>`crates/platform/src/embed_player.rs` (+308/-48)<br>`apps/desktop/src/video/source.rs` (+212/-13) |
| [#20](https://github.com/MCShotty/NuSerein/pull/20/files) | merged | 165 | reimplement residual / B/C | 会話・メニュー・時刻表示を個別に導入。時刻依存jiffは既存localizationで代替比較。 | `crates/client-core/src/replies.rs` (+1665/-159)<br>`crates/ui/src/timeline.rs` (+1015/-220)<br>`crates/ui/src/message_menu.rs` (+1150/-0)<br>`crates/ui/src/scroll.rs` (+1125/-21) |
| [#21](https://github.com/MCShotty/NuSerein/pull/21/files) | merged | 106 | reimplement / C | #11/#14/#15の後続管理機能をまとめ、MFA確認と権限階層を独立テスト。 | `apps/desktop/src/server_settings_demo.rs` (+1064/-370)<br>`crates/ui/src/server_access.rs` (+1005/-0)<br>`crates/discord-api/src/mfa.rs` (+932/-0)<br>`crates/client-core/src/mfa.rs` (+858/-0) |
| [#22](https://github.com/MCShotty/NuSerein/pull/22/files) | merged | 28 | reimplement / B/C | capture worker ownership/adapter/preview separation。メモリ・latencyをR08で測定。 | `crates/platform/src/video/capture_windows.c` (+1100/-0)<br>`crates/discord-voice/src/screen.rs` (+556/-45)<br>`crates/discord-voice/src/screen/convert.rs` (+372/-148)<br>`crates/platform/src/video/capture.rs` (+519/-0) |
| [#23](https://github.com/MCShotty/NuSerein/pull/23/files) | merged | 76 | reject wholesale / D | 既存本家責務を保持。分離設計は参照、module移動やstyle patchの全面導入は拒否。 | `crates/discord-api/src/lib.rs` (+53/-2027)<br>`apps/desktop/src/connection.rs` (+10/-2015)<br>`crates/client-core/src/reducer.rs` (+1634/-0)<br>`apps/desktop/src/desktop_frame.rs` (+1556/-0) |
| [#24](https://github.com/MCShotty/NuSerein/pull/24/files) | merged | 62 | defer/reimplement / D→A/B | FFmpeg default化は不採用。codec capability、preset validationを任意backendに切り出す。 | `crates/discord-voice/src/video_backend.rs` (+0/-820)<br>`crates/discord-voice/src/video_encode_windows.rs` (+0/-625)<br>`crates/ui/src/voice.rs` (+410/-201)<br>`crates/discord-voice/src/video_encode_macos.rs` (+0/-601) |
| [#25](https://github.com/MCShotty/NuSerein/pull/25/files) | merged | 2 | defer / A | FFmpegを採用する場合のみverified source mirror/hash fixture。 | `packaging/ffmpeg/README.md` (+5/-0) |
| [#26](https://github.com/MCShotty/NuSerein/pull/26/files) | merged | 25 | reimplement residual / B/C | stall watchdog、shutdown/worker cancel、AMF buffer解放を現行上流に適合。#1093/#1168重複。 | `apps/desktop/src/connection/session.rs` (+507/-11)<br>`crates/discord-voice/src/screen.rs` (+466/-27)<br>`crates/discord-voice/src/transport.rs` (+367/-21)<br>`crates/discord-voice/src/video_encode.rs` (+247/-50) |
| [#27](https://github.com/MCShotty/NuSerein/pull/27/files) | merged | 42 | reimplement / B/C | 個人channel preferenceのlive reconcile、unknown時Refresh。既存state cacheを活用。 | `crates/client-core/src/preferences_sync.rs` (+2305/-0)<br>`crates/ui/src/browse_channels.rs` (+1255/-280)<br>`crates/ui/src/server_notification_tests.rs` (+171/-107)<br>`apps/desktop/src/connection/lanes.rs` (+256/-0) |
| [#28](https://github.com/MCShotty/NuSerein/pull/28/files) | merged | 47 | reimplement residual / C | Gateway recoveryとapplication audio isolationは別patch。上流#1093と現行transportを確認。 | `crates/discord-gateway/src/outgoing.rs` (+885/-0)<br>`crates/discord-gateway/src/lib.rs` (+399/-68)<br>`crates/discord-gateway/src/recovery_tests.rs` (+380/-0)<br>`crates/discord-voice/src/screen/capture_macos.rs` (+272/-31) |
| [#29](https://github.com/MCShotty/NuSerein/pull/29/files) | merged | 47 | reimplement residual / B | UI polish/アクセシビリティを#48/#52へ整理。既存SDKで可能な部分だけ。 | `crates/ui/src/settings.rs` (+1042/-74)<br>`crates/ui/src/browse_channels.rs` (+755/-141)<br>`crates/ui/src/voice.rs` (+660/-170)<br>`crates/ui/src/privacy_settings.rs` (+509/-118) |
| [#30](https://github.com/MCShotty/NuSerein/pull/30/files) | merged | 39 | reject old backend / B | CPU FFmpeg denoiseは#34でGPUへ置換。旧filterを独立機能として数えない。 | `crates/discord-voice/src/camera.rs` (+434/-7)<br>`crates/ui/src/voice.rs` (+181/-1)<br>`crates/platform/src/video/denoise.rs` (+133/-0)<br>`crates/platform/src/video/video_denoise.c` (+95/-0) |
| [#31](https://github.com/MCShotty/NuSerein/pull/31/files) | merged | 51 | reimplement residual / C | resume/identify・member synchronizationを上流recoveryと比較、synthetic fixtureを先に移す。 | `crates/discord-gateway/src/lib.rs` (+397/-90)<br>`crates/client-core/src/member_identity.rs` (+341/-0)<br>`crates/discord-gateway/src/recovery_tests.rs` (+284/-3)<br>`crates/discord-api/src/lib.rs` (+216/-15) |
| [#32](https://github.com/MCShotty/NuSerein/pull/32/files) | merged | 49 | reimplement residual / B/C | member loading/cacheとhistoryの改善は#33/#35/#39/#44以降を含めた最終挙動で評価。 | `apps/desktop/src/cache.rs` (+1967/-21)<br>`crates/local-store/src/expression_catalog.rs` (+824/-0)<br>`crates/client-core/src/permissions_tests.rs` (+711/-0)<br>`crates/client-core/src/member_identity.rs` (+439/-25) |
| [#33](https://github.com/MCShotty/NuSerein/pull/33/files) | merged | 149 | reimplement / A/B/C | Force Sync job/controller、bounded historyを分離。既存権限/rate limit/削除と整合、別DB検討。 | `apps/desktop/src/force_sync.rs` (+2974/-0)<br>`apps/desktop/src/cache.rs` (+2415/-235)<br>`crates/local-store/src/sync_history.rs` (+1587/-0)<br>`crates/client-core/src/force_sync_apply.rs` (+1226/-0) |
| [#34](https://github.com/MCShotty/NuSerein/pull/34/files) | merged | 47 | defer / A/B | GPU denoise GPLとLavaSRモデル・worker負荷のゲート。#30の置換を明記。 | `crates/platform/src/video/denoise/gpu.rs` (+539/-0)<br>`crates/discord-voice/src/audio/lavasr.rs` (+174/-44)<br>`crates/platform/src/video/denoise.rs` (+113/-83)<br>`crates/platform/src/video/denoise/camera_filter.wgsl` (+181/-0) |
| [#35](https://github.com/MCShotty/NuSerein/pull/35/files) | merged | 27 | reimplement residual / B/C | 本家#1128/#1125等と検索UI重複。scroll/cache revalidationだけ不足検証。 | `crates/ui/src/search.rs` (+521/-314)<br>`crates/client-core/src/replies.rs` (+290/-8)<br>`crates/ui/src/switcher.rs` (+259/-39)<br>`crates/client-core/src/search.rs` (+228/-12) |
| [#36](https://github.com/MCShotty/NuSerein/pull/36/files) | merged | 5 | reimplement residual / B/C | member identity workの削減はプロファイル計測後。snapshot cacheで stale/permissionを持ち越さない。 | `crates/client-core/src/member_identity.rs` (+155/-29)<br>`crates/client-core/src/permissions_tests.rs` (+63/-0)<br>`crates/model/src/members.rs` (+54/-6) |
| [#37](https://github.com/MCShotty/NuSerein/pull/37/files) | merged | 107 | reject / — | NuSerein rebrand。独自クライアントの名称/assetは別ADR。 | `packaging/linux/hicolor/scalable/apps/serein.svg` (+17/-122)<br>`apps/desktop/src/updater.rs` (+51/-17)<br>`crates/ui/src/icons.rs` (+57/-2)<br>`packaging/macos/Serein.icon/icon.json` (+9/-49) |
| [#38](https://github.com/MCShotty/NuSerein/pull/38/files) | merged | 55 | reimplement residual / C | presence burst、voice packet reorder、history pruneの各修正を分離。複数機能をまとめて移さない。 | `crates/discord-gateway/src/lib.rs` (+493/-41)<br>`crates/client-core/src/permissions_tests.rs` (+531/-0)<br>`crates/session-cache/src/lib.rs` (+352/-28)<br>`crates/discord-gateway/src/presence.rs` (+200/-24) |
| [#39](https://github.com/MCShotty/NuSerein/pull/39/files) | merged | 14 | reimplement residual / B/C | 本家#1133のnickname補完を先に使用し local hint/stale世代を追加検討。 | `crates/client-core/src/member_identity.rs` (+336/-28)<br>`crates/ui/src/mentions.rs` (+250/-3)<br>`apps/desktop/src/member_cache_search.rs` (+193/-2)<br>`crates/client-core/src/permissions_tests.rs` (+96/-0) |
| [#40](https://github.com/MCShotty/NuSerein/pull/40/files) | merged | 8 | reject / — | NuSerein icon専用。配布基盤テストだけ参照。 | `apps/desktop/src/main.rs` (+68/-6)<br>`packaging/windows/check-brand-icon.ps1` (+31/-0)<br>`packaging/windows/test_installer.py` (+15/-1)<br>`apps/desktop/src/desktop_startup.rs` (+4/-2) |
| [#41](https://github.com/MCShotty/NuSerein/pull/41/files) | merged | 4 | defer / A | Nix source stagingは採用するnative backendの選択後。macOS speech self-testの失敗を再現。 | build/evidence/asset paths; see conflicts ledger |
| [#42](https://github.com/MCShotty/NuSerein/pull/42/files) | merged | 1 | adopt fixture concept / A | Windows WARP test process isolationの再現用fixtureを現行upstream testへ適合。 | `crates/platform/src/video/capture.rs` (+22/-0) |
| [#43](https://github.com/MCShotty/NuSerein/pull/43/files) | merged | 23 | defer / A/B | AMF/Nix runtime/source build修正はFFmpeg選択後のみ。 | `crates/platform/src/video/video_query_amf.cpp` (+141/-25)<br>`apps/desktop/src/video_capabilities.rs` (+102/-12)<br>`crates/discord-voice/src/video_capabilities.rs` (+54/-21)<br>`crates/platform/src/video/video_gpu.c` (+27/-6) |
| [#44](https://github.com/MCShotty/NuSerein/pull/44/files) | merged | 37 | reimplement residual / C | 同期競合を個別化、Force Sync飢餓・heartbeat ACK・camera previewを別の回帰にする。 | `crates/discord-voice/src/camera.rs` (+412/-88)<br>`apps/desktop/src/force_sync.rs` (+450/-36)<br>`crates/discord-gateway/src/outgoing.rs` (+261/-9)<br>`crates/client-core/src/gifs.rs` (+260/-0) |
| [#45](https://github.com/MCShotty/NuSerein/pull/45/files) | merged | 41 | reimplement residual / B/C | composer編集とcached nicknameは本家#1108/#1133と照合し残余のみ。 | `crates/ui/src/composer.rs` (+697/-94)<br>`crates/ui/src/lib.rs` (+666/-65)<br>`apps/desktop/src/cache.rs` (+562/-14)<br>`crates/client-core/src/member_identity.rs` (+323/-5) |
| [#46](https://github.com/MCShotty/NuSerein/pull/46/files) | merged | 44 | reimplement residual / B/C | cached mention・roleと外部video URL処理は別境界。外部originはdefer、speech runtimeは#34と統合。 | `crates/ui/src/embeds.rs` (+197/-54)<br>`crates/ui/src/mentions.rs` (+99/-66)<br>`apps/desktop/src/video.rs` (+84/-17)<br>`crates/ui/src/composer.rs` (+70/-9) |
| [#47](https://github.com/MCShotty/NuSerein/pull/47/files) | merged | 12 | reimplement residual / C | reaction readback/permission gating/resume fallbackの回帰fixture。readbackと書き込み再試行を分離。 | `crates/client-core/src/replies.rs` (+79/-0)<br>`crates/discord-gateway/src/recovery_tests.rs` (+49/-1)<br>`packaging/windows/README.md` (+38/-1)<br>`crates/ui/src/timeline.rs` (+20/-12) |
| [#48](https://github.com/MCShotty/NuSerein/pull/48/files) | merged | 90 | reimplement / B/C | Signal Deskは既存interface_ui SDK・既存themeを活用、share consentの安全修正は別patch。 | `crates/ui/src/voice.rs` (+396/-220)<br>`crates/ui/src/screen.rs` (+179/-88)<br>`crates/ui/src/design.rs` (+233/-23)<br>`crates/ui/src/archives.rs` (+133/-84) |
| [#49](https://github.com/MCShotty/NuSerein/pull/49/files) | merged | 164 | reimplement residual / C | optional embed decode、history retry、role displayと外部mediaを分離。#50/51/52はstackedで重複。 | `crates/discord-protocol/src/history.rs` (+389/-0)<br>`apps/desktop/src/video/source/social.rs` (+268/-0)<br>`crates/ui/src/view.rs` (+158/-94)<br>`apps/desktop/src/video/source.rs` (+170/-65) |
| [#50](https://github.com/MCShotty/NuSerein/pull/50/files) | merged | 53 | priority reimplement / C | RustSec 0387: upstream contribution、vendor diff最小、HPKE/DAVE regression。最終PR CIは確認済み。 | `crates/discord-voice/src/test_hpke.rs` (+56/-0)<br>`crates/discord-voice/src/lib.rs` (+1/-3)<br>`packaging/linux/test_package.py` (+2/-2)<br>`packaging/linux/package.py` (+1/-0) |
| [#51](https://github.com/MCShotty/NuSerein/pull/51/files) | merged | 91 | reimplement residual / C | 同一VOICE_SERVER_UPDATEのidempotenceとUDP discovery retryを現行gateway/voiceで比較。UI rosterは別B。 | `crates/ui/src/view.rs` (+151/-92)<br>`crates/ui/src/voice.rs` (+147/-19)<br>`crates/ui/src/design.rs` (+110/-55)<br>`crates/discord-voice/src/transport.rs` (+91/-32) |
| [#52](https://github.com/MCShotty/NuSerein/pull/52/files) | merged | 85 | reimplement / B | visible-only busy/reduced motion/幅対応は小widget・theme。#48を基盤にせず最新上流SDKを使用。 | `crates/ui/src/view.rs` (+151/-92)<br>`crates/ui/src/design.rs` (+110/-55)<br>`apps/desktop/src/main.rs` (+1/-112)<br>`crates/test-support/src/lib.rs` (+113/-0) |
| [#53](https://github.com/MCShotty/NuSerein/pull/53/files) | open | 147 | defer (unmerged) / B/C | 17 commit/147 file recordsはmainと隔離。イベント確認、watch動作、navigationを個別に再レビュー。 | `crates/ui/src/community.rs` (+1216/-301)<br>`crates/ui/src/server_settings.rs` (+738/-226)<br>`crates/ui/src/friends.rs` (+670/-135)<br>`crates/ui/src/search.rs` (+397/-138) |

### Priority residual review

1. Security/identity/permission and account data scope: #5, #13, #21, #28, #31, #33, #38, #44, #47, #49, #50, #51.
2. A/B independent UX, accessibility, offline test fixtures: #8–10, #17, #20, #29, #35, #42, #48, #52.
3. Media and GPU: #1, #3, #4, #6, #7, #16, #22, #24, #26, #30, #34, #43; licensing, driver, latency, memory gate before adopting.
4. #23, #37, #40 and fork-specific release changes: reject wholesale; use evidence for independent design only. #53 remains open and outside the merged source inventory.

## Follow-up: hosted CI by exact PR head (all 53)

REST actions/runs?head_sha=...&per_page=100. Every workflow record is exact-head, not necessarily triggered by this PR; completed success is hosted result only. Skipped/cancelled/missing jobs are not success, and no live Discord or GPU proof follows. The actual job/log checks for selected runs appear in the main report and dependencies.md.

<!-- pr-ci-ledger:start -->
```tsv
pr	head	state	status	total_runs	run_id:name:event:conclusion
1	cd92b3f86e9390f5bc1c0d0e81c2cc3f570a0990	merged	scanned	3	37299992913:Nix test build:pull_request:success;37299992775:Linux packages:pull_request:success;37299992856:native-client:pull_request:failure
2	b9a28702fa20300fb0769e9ecac6a130a457029c	merged	scanned	4	37420250581:Windows installers from verified binaries:workflow_dispatch:success;37395802641:Windows installers from verified binaries:workflow_dispatch:success;37312828901:Windows installers from verified binaries:pull_request:success;37312828765:native-client:pull_request:failure
3	36d2b853d5f32e849f2f263959b5030dc951fc0d	merged	scanned	5	37336804639:native-client:pull_request:success;37336804898:Nix test build:pull_request:success;37336668785:Linux packages:pull_request:success;37336668645:Nix test build:pull_request:cancelled;37336668728:native-client:pull_request:cancelled
4	8a369cc3c71c18d97065dde8197c16d90970ed0a	merged	scanned	5	37361699093:Nix test build:pull_request:cancelled;37361698642:native-client:pull_request:cancelled;37349589915:Nix test build:pull_request:success;37349589883:Linux packages:pull_request:success;37349589942:native-client:pull_request:success
5	03664d88acf83556599a3eb67ccc9be7bc72a859	merged	scanned	3	37363031857:native-client:pull_request:failure;37363031864:Linux packages:pull_request:success;37363031845:Nix test build:pull_request:failure
6	8e49770ca6d512b65cab3b67c51c7e9ed23f5bad	merged	scanned	3	37553901857:Nix test build:pull_request:success;37553901860:native-client:pull_request:success;37553901761:Linux packages:pull_request:success
7	dc633980cae127e067039c2b03fcc661a4d0792d	merged	scanned	3	39071148586:Nix test build:pull_request:failure;39071148599:Linux packages:pull_request:failure;39071148591:native-client:pull_request:failure
8	78ad8e50a7be6aa22194a88e507c226ba904f0fc	merged	scanned	2	39071160248:Nix test build:pull_request:failure;39071160260:native-client:pull_request:failure
9	2d7ad3ff7a7432c77ab9b1938a30b51a4092b310	merged	scanned	2	39077840306:native-client:pull_request:failure;39077840309:Nix test build:pull_request:failure
10	1f87c10c75dc32970d318889b3b7a5f6ffe356db	merged	scanned	2	39078123597:native-client:pull_request:failure;39078123649:Nix test build:pull_request:failure
11	5518d2eafe944cf148dcab6d4223a4d83d3896b3	merged	scanned	2	39061584917:Nix test build:pull_request:failure;39061584860:native-client:pull_request:failure
12	df0bc2312cb7f1dfe2d27f4f03768b557caab5c2	merged	scanned	3	39077837783:Nix test build:pull_request:failure;39077838059:native-client:pull_request:failure;39077837790:Linux packages:pull_request:success
13	44ba2d58b1edec4e1c020843e397f88a404f1d30	merged	scanned	2	39077841211:native-client:pull_request:failure;39077841301:Nix test build:pull_request:failure
14	17dd6ea6fc9e0e71adef4f1df6a298755ca52754	merged	scanned	2	39077843617:Nix test build:pull_request:failure;39077843579:native-client:pull_request:failure
15	98148aace31d9d3318de7a32cd2272112c7421ab	merged	scanned	3	39077844394:Linux packages:pull_request:success;39077844348:native-client:pull_request:failure;39077844294:Nix test build:pull_request:failure
16	2902d7bc7a1e91d0f3f962a5c7d5c51853540683	merged	scanned	3	39211119204:Linux packages:pull_request:failure;39211119169:Nix test build:pull_request:failure;39211119125:native-client:pull_request:failure
17	0f86c389af00e0cc61805561c2313cdbd9acd4d8	merged	scanned	2	39397371231:native-client:pull_request:success;39397371034:Nix test build:pull_request:failure
18	f89a7fccb6a932a0f124c77a63ddc7004bb6205e	merged	scanned	2	39476854636:native-client:pull_request:failure;39476854724:Nix test build:pull_request:failure
19	62a21c313bf3b7c4a6496a9c2650b1817b6e2d9c	merged	scanned	2	39531267398:native-client:pull_request:success;39531267400:Nix test build:pull_request:failure
20	c7968095aadebe16078f698e8211a470b66caafd	merged	scanned	2	39860121571:Nix test build:pull_request:failure;39860121441:native-client:pull_request:success
21	30d3437ffe6a3b5d06ecd2ae67c7d2f1c76cd28b	merged	scanned	2	39955028558:Nix test build:pull_request:failure;39955028582:native-client:pull_request:failure
22	be2f6eca4136bee3a88207c17c8bf76bdb99f599	merged	scanned	3	40017479085:Nix test build:pull_request:failure;40017479237:native-client:pull_request:failure;40017480029:Linux packages:pull_request:success
23	6a4b84a7a5c5c53ed154c5fee2035c3f81870b63	merged	scanned	2	40059533050:native-client:pull_request:failure;40059532988:Nix test build:pull_request:failure
24	dd69b7bc6211cc2a287206914fd7b34ad952a9b2	merged	scanned	3	40187529576:Linux packages:pull_request:failure;40187529409:native-client:pull_request:cancelled;40187529454:Nix test build:pull_request:cancelled
25	c0075c9687d248cb4eadef810fb68670482a26e8	merged	scanned	3	40189204405:Nix test build:pull_request:cancelled;40189204330:native-client:pull_request:cancelled;40189204346:Linux packages:pull_request:cancelled
26	d11d2aee92225474731809320e958218fac28df2	merged	scanned	3	40208513355:Linux packages:pull_request:success;40208513384:Nix test build:pull_request:failure;40208513242:native-client:pull_request:failure
27	e73bb7b0af3b2c902c96f66f50ea7e0cb3007dc9	merged	scanned	2	40290195285:Nix test build:pull_request:failure;40290195084:native-client:pull_request:failure
28	3e4b854b54694d4a080770785dcf18557a0fa202	merged	scanned	3	40388066569:Nix test build:pull_request:failure;40388066598:Linux packages:pull_request:success;40388066574:native-client:pull_request:failure
29	c991521bbf34b2ecd83887db9198d983b4fe3687	merged	scanned	3	40460446310:Windows installers from verified binaries:workflow_dispatch:failure;40446106411:native-client:pull_request:failure;40446106476:Nix test build:pull_request:failure
30	dff256ff43c3f4321e42e1ee6e3d9809980fefba	merged	scanned	3	40546161622:Linux packages:pull_request:success;40546161739:native-client:pull_request:failure;40546161543:Nix test build:pull_request:failure
31	af8653089d0324741a2f4027f4a0d447ef0f2016	merged	scanned	2	40616515272:Nix test build:pull_request:failure;40616515268:native-client:pull_request:failure
32	4e7c2aa7ca81c71319c5e3f437f5f8d7b5d89be8	merged	scanned	2	40932624394:Nix test build:pull_request:failure;40932624598:native-client:pull_request:failure
33	0d3d57dfd3ba675ebf819b489dffa030832bbdc0	merged	scanned	2	41075040117:native-client:pull_request:failure;41075040444:Nix test build:pull_request:failure
34	4a4d299375517d80c526e03c7b267fd17d7295cb	merged	scanned	3	41192045799:native-client:pull_request:failure;41192045812:Nix test build:pull_request:failure;41192045784:Linux packages:pull_request:success
35	cc5dc66f2f9a819921d46b9cc6a6af536996bb83	merged	scanned	2	41202608381:Nix test build:pull_request:failure;41202608360:native-client:pull_request:failure
36	a029f30e803eb212eb39777c79c61dcf2aa765f2	merged	scanned	2	41259978511:native-client:pull_request:failure;41259978379:Nix test build:pull_request:failure
37	0b2bcace296bab48669da8451487f734ec7b4726	merged	scanned	3	41258448306:Linux packages:pull_request:success;41258448457:native-client:pull_request:failure;41258448301:Nix test build:pull_request:failure
38	ebe068eaa3a41cc2e7d39e4814b0a518df052bc2	merged	scanned	5	41279308698:native-client:pull_request:cancelled;41279308638:Nix test build:pull_request:cancelled;41279077159:native-client:pull_request:cancelled;41279077219:Nix test build:pull_request:cancelled;41279077160:Linux packages:pull_request:success
39	94696f7cb328c91c6e6b8e26f8f6712531bf8943	merged	scanned	2	41390853798:Nix test build:pull_request:failure;41390853875:native-client:pull_request:failure
40	ee03deee965b0208db27c0dd94de0def459cf8b9	merged	scanned	2	41401550330:Nix test build:pull_request:failure;41401550310:native-client:pull_request:failure
41	7c21d2706f7762d05c0164ac0c6fcffbe0b7d140	merged	scanned	3	42482627305:native-client:pull_request:failure;42482627252:Nix test build:pull_request:failure;42482432092:Nix test build:workflow_dispatch:failure
42	7c8cfa64ae22332d9fef7cc2dfe3dfe458c4a0cf	merged	scanned	2	42481782844:native-client:pull_request:failure;42481782861:Nix test build:pull_request:failure
43	cafb61dfd96b6203459c0b1b0d3d3e7068b37bad	merged	scanned	3	42691681873:native-client:pull_request:failure;42691682224:Nix test build:pull_request:failure;42691681968:Linux packages:pull_request:success
44	b490844ebfd4650a7082d497f1cee759803d62f8	merged	scanned	3	43901295288:Nix test build:pull_request:failure;43901295354:Linux packages:pull_request:success;43901295486:native-client:pull_request:failure
45	15bce037e3e007a63aa70264815406fc0f5b145c	merged	scanned	2	43933359253:native-client:pull_request:cancelled;43933359003:Nix test build:pull_request:cancelled
46	c85e506f957b852907c83fd61d1add6d1cade790	merged	scanned	3	44254359413:Linux packages:pull_request:cancelled;44254358081:native-client:pull_request:cancelled;44254358048:Nix test build:pull_request:cancelled
47	7f627a6e09c2541100dd92efdb9044d13d277ed8	merged	scanned	2	44904232313:native-client:pull_request:failure;44904232324:Nix test build:pull_request:success
48	552e5d8d3273ef430e5d965f837b2c8cd583d8cc	merged	scanned	3	45052165014:Nix test build:pull_request:success;45052165040:Linux packages:pull_request:success;45052164946:native-client:pull_request:failure
49	d6f2aecbadeec2aed561ee8b6ec9c3a790915e85	merged	scanned	3	45589302557:Nix test build:pull_request:cancelled;45589302527:native-client:pull_request:cancelled;45589302731:Linux packages:pull_request:cancelled
50	1b34841b1ea011d0c72e742f9e682c1cf3754b58	merged	scanned	3	45355853036:Linux packages:pull_request:success;45355853164:Nix test build:pull_request:success;45355853091:native-client:pull_request:success
51	85c4199220d5817c776bdb41d2b82aa8944aee37	merged	scanned	3	45589204641:native-client:pull_request:cancelled;45589204626:Nix test build:pull_request:cancelled;45589204631:Linux packages:pull_request:cancelled
52	c562507e732b7055ec7d6d700289a14d9bb188c4	merged	scanned	2	45560137150:native-client:pull_request:success;45560137068:Nix test build:pull_request:success
53	a9e551e4498f56c03e7017b66204707ea20b833f	open	scanned	2	46121797767:Nix test build:pull_request:success;46121797786:native-client:pull_request:success
```
<!-- pr-ci-ledger:end -->
