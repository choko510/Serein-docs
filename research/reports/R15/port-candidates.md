# R15 — Port candidates (provisional, not adoption)

優先順位は検証順。上流行数はすべて NOT_MEASURED（元fork変更行数と上流への移植行数を混同しない）。全候補の実行テストは not run、licenseはR06のファイル/依存/素材/モデル閉包待ち。上流に同等契約がある場合はpatch不要。

| 順 | 契約 | 候補・低侵襲案 | 検証 |
|---|---|---|---|
| 0 | CACHE-HISTORY / MEDIA-CAPTURE / CACHE-MEMBER | 上流 #1167/#1093/#1133を残す。既存store、Screen reducer、member searchを再利用。 | revocation、reconnect、stale response、IME |
| 1 | MESSAGE-WRITE | Nivra #127の過大入力拒否順序を回帰fixtureで反証。State::applyの局所修正のみ。 | rejection leaves all state unchanged |
| 2 | NET-GATEWAY / VOICE-JITTER | Nivra #70/#126の入力境界、#69/#72の残差、Nu recovery testを別に検証。現行transportを維持。 | malformed READY、range gap、wrap、deadline、429 |
| 3 | VOICE-JOIN / VOICE-DEVICE | Nivraのjoin意図のgeneration/取消、R10 Sergioの狭いdevice retry候補と比較。 | call switch、キャンセル、device disappearance、stop |
| 4 | SOUND-PLAY | Nuのcore permission/call recheck・単一current guild catalogが第一比較候補。Nivraの狭いUI+bounded guild cacheを代替。受信音/CDN/PCM workerは独立。 | permission失効、owner mismatch、stage、stale call、volume、response shape、ambiguous send、byte bounds、mute/deafen |
| 5 | SOUND-ADMIN | Nuのserver sounds UI/RESTを再生から切り離す。明示操作、権限階層、送信直前再検査。 | confirmation、permission、failed/ambiguous write |
| 6 | MOD-SDK / MESSAGE-UI | 上流SDK/既存設定、dsrpはtest harnessの設計のみ優先。NoTypingAnimationやExpandedRolesを二重実装しない。 | feature-off、a11y、locale、IME、permission、rollback |
| 7 | CACHE-IMAGE / LIFECYCLE | 上流decode予算を維持、myamusashi resizeとNu worker cleanupの残差のみ。 | visible/offscreen、cancel、heap/RSS、GPU bytes |
| 8 | UI-DESIGN / SERVER-ADMIN / MEDIA-INLINE | Nu Busy独立部品、既存permission/SDK/rendererを使う。全面Signal Desk移植不可。 | reduced motion、IME、permission、feature-off |
| 9 | CACHE-SYNC | 独立controller、許可された範囲、既存rate limit、撤回可能。 | 429、取消、scope/revision、checkpoint |
| 10 | MEDIA-WATCH / MEDIA-CODEC / VOICE-DSP | per-stream demand、optional backend/workerのPoCのみ。FFmpeg一括置換・vendor importは保留。 | 4 streams、driver/device loss、DAVE互換、RTF、CPU/GPU、license |
| 11 | AUTH-SEC / NET-PRIVACY / DEPS | R06/R09優先。認証情報分離・既存上流修正を先に。PROTECTはfail-closed未解決で保留。 | denial、rollback、dependency audit、secret isolation |
 
## 比較の具体点：Soundboard
固定Nu core [L158–338](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/client-core/src/soundboard.rs#L158) は現行通話、SPEAK/USE_SOUNDBOARD、外部sound権限、queued request再検査、期限を分ける。Nivra core [L112–230](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/client-core/src/soundboard.rs#L112) はUSE_SOUNDBOARDとstage拒否、16 guild/1MiB cap、projected bytes eviction。Nuの初期変更には受信音workerがあるが、Nivra初期にはない。Nivra初期APIではbare array、Nu初期はitems wrapper。固定HEADでは両者ともitems envelope。異常volumeはNu clamp/既定値、Nivra rejectという差が残る（[Nu](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-protocol/src/soundboard.rs#L70-L85) / [Nivra](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-protocol/src/soundboard.rs#L92-L107)）。仕様と失敗fixtureを確定してから採否を判断。上流同名path 404は機能不存在の確証ではない。
既存テスト候補: Nu `playing_requires_permission_an_undeafened_call_and_one_request_at_a_time` (L734); Nivra `soundboard_rechecks_permissions_and_refuses_stage` (L408)、cache bytes/LRU tests L305–376。実行していない。Nuの広い差分（PCM、管理、DSP）を一括移植しない。依存は現行model/protocol/REST/core/UI、受信playbackは任意worker、管理はserver adminに限定。保守リスクはhotspot横断、wire変化、permission競合。必要hookはsend/reducer/event/playback境界のみ、実際の変更行数はcurrent upstream PoC後に記録。

## R11/R12 gate
同じ契約でも入力/出力、permission、エラー、generation、storage、resource cap、feature-off、test期待値が揃わなければ等価認定しない。候補の比較表とコミット台帳を独立レビューし、上流に対する実diff（add/delete、path、symbol、依存、hook）を測定、2区間replayと性能検証。ADR承認前に実装しない。

## 歴史的重複の独立Git照合
6件の上流対fork patch-id一致を確認。rustls 0.23.46、owner delete、SDK app queries、UDP transient recovery、Hyprland tray復帰、adaptive bitrate/RTXは上流に既に対応する歴史がある。現行実装の残差のみ評価し、歴史パッチの再移植は避ける。詳細はequivalence-matrixとmain report。 
