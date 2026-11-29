# R05 — Cache strategy

## ソース証拠

YapFast:
- [crates/yapfast-discord/src/cache.rs:72-104](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-discord/src/cache.rs#L72-L104) disk: picture 64MiB、preview 192MiB、GIF 200MiB、最大 picture 8MiB、300 channels×100 messages、500 profiles、save delay 20s。private 履歴/preview/GIF の暗号化方針は [crates/yapfast-discord/src/cache.rs:33-50](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-discord/src/cache.rs#L33-L50)。公開データとの分類、実際の暗号鍵・logout 全経路は R09。
- [crates/yapfast-core/src/discord_text/channels.rs:6-43](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/discord_text/channels.rs#L6-L43) 共有 decoded preview LRU 8MiB、oversized reject、byte eviction。active row は Arc で別保持するため total cap ではない。同ファイル [crates/yapfast-core/src/discord_text/channels.rs:196-224](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-core/src/discord_text/channels.rs#L196-L224) に visible handle を壊さず eviction のテスト定義（not run）。
- [crates/yapfast-iced/src/pictures.rs:94-111](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/pictures.rs#L94-L111) 画素を Bytes owner で共有、[crates/yapfast-iced/src/pictures.rs:155-191](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/pictures.rs#L155-L191) Weak identity と変換画像の prune、[crates/yapfast-iced/src/pictures.rs:279-307](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/pictures.rs#L279-L307) window 用画像解放。theme/scale 処理の copy は別計上。
- [crates/yapfast-iced/src/animated.rs:32-79](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/animated.rs#L32-L79) frame cache 16MiB/player、32MiB shared、RAII reservation。[crates/yapfast-iced/src/animated.rs:105-141](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced/src/animated.rs#L105-L141) 可視 player のみ保持。キャッシュ枯渇時の再decode CPU 増は要測定。
- [docs/architecture.md:96-125](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/docs/architecture.md#L96-L125) visible item 6行 margin、50ms report、distant preview release、lazy avatars、animation decoder timer の説明。具体的な全 decode cancellation path は未監査。

Serein: [apps/desktop/src/avatars.rs:22-29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs#L22-L29) 2MiB static encoded、16MiB animated、32MiB media、animation allocation、128MiB result 上限。[apps/desktop/src/avatars.rs:67-121](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs#L67-L121) decode edge と frame budgets。[apps/desktop/src/avatars.rs:298-307](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs#L298-L307) disk defaults と retention。[crates/ui/src/timeline.rs:212-225](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/timeline.rs#L212-L225) virtual visible range。新しい汎用 LRU を追加する前に既存 evict/drop を調べる。
NuSerein: [crates/model/src/cache_preferences.rs:4-14](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/model/src/cache_preferences.rs#L4-L14) disk media preset256/512/1024/2048MiB、total 3,000,000,000 B、cleanup start2.7GB/target2.4GB、artwork64–512MiB、retention 7–365日。[crates/local-store/src/cache_budget.rs:11-19](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/cache_budget.rs#L11-L19) scan/roots/protected/候補の上限、[crates/local-store/src/cache_budget.rs:95-130](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/cache_budget.rs#L95-L130) reserve/commit/drop、[crates/local-store/src/cache_budget.rs:153-180](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/local-store/src/cache_budget.rs#L153-L180) root budget共有。これらは disk 管理の証拠であり RAM計測結果ではない。

## 統合案

| tier | ownership と budget |
|---|---|
| Disk | NuSerein の bounded index/cleanup を R02/R06 と照合。compressed/original + metadata、SQLite/ファイルの streaming page、account-scoped ACL。全件 RAM load 禁止 |
| Encoded RAM | 短い fetch window と per-item/total byte cap。decoder 入力だけ。過大画像、zip/decompression bomb、cancel/permission change を拒否 |
| Decoded RAM | viewport + bounded overscan、target physical pixels/DPI別 variant、global budget + category floor。LRU は inactive優先、active pinned chargeも total に含める |
| GPU | texture atlas/standalone/animation/stream/staging の separate counters。handle release と upload 完了 fence の双方を確認。GPU shared/dedicated は別計測 |
| Audio/Video | frame/ring/codec buffers を画像cacheと別に予算化。動画・GIF の offscreen decode 停止、VC音声は継続。worker peak を加算 |

例: 512² RGBA=1 MiB、100枚=100 MiB payload。64² RGBA=16 KiB、100枚=1.5625 MiB。実際の削減量ではなく解像度の原価。disk の GB 数と decode pixels を独立。各 key は account/asset/revision/size/DPI、dedup owner charge は1回、pin refcount と pending eviction を別カウンタにする。memory pressure の段階: prefetch 停止→offscreen animation release→inactive decoded/texture eviction→decode concurrency縮小→still preview/解像度縮退（ユーザー設定、再表示で復帰）。active asset の破棄は描画/音声 glitch を避ける。

バックプレッシャー: fetch/decode/uploadごとに予約、最大 decoded bytes を入力前に checked arithmetic、取消時RAII返却、古い generation の result discard、ディスククリーンアップは bounded batch。global budget を超える active items は preview 低解像度化/遅延、UI に無制限で溜めない。履歴は Serein resident windows を維持。disk migration は additive/versioned、機能停止時旧データを破壊せず既存経路へ戻す。暗号/削除/権限は同等以上、ログに URL/ID/内容を出さない。

Gate: cold/warm 画像100枚＋GIF別、100回スクロール/切替、DPI変更、同一asset多表示、large decode rejection、同時fetch/cancel、logout、ディスクfull/corrupt、24h soak。heap + OS + GPU、disk bytes、cache hit、再表示p95、CPU/FPS を比較。実行 not run。

## 第二次精査: 既存budgetの重複排除

D17/D19/D22/D24を[反証台帳](deep-audit.md)参照。YapFast disk AEAD 64KiB streaming chunkを確認。Serein ui avatarsは animation128MiB、textures64MiB、emoji16MiB、source48MiB、fit16MiB、idle5s/60sを定義しrelease_idleを持つ。候補は既存のeviction policyの改善とaggregate accountingであって新cache導入ではない。NuSerein SQL page最大500、cleanup128 rows/4MiBはRAMとdisk容量分離の根拠。Nivra callback D3D11 staging reuseも同等機能確認の対象。
