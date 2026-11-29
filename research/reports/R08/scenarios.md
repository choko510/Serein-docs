# R08 scenario contract v1 (proposal)

共通プロファイル: native release相当、物理1120×760/1920×1080画面、DPI100%、60Hz固定、同一フォント/locale ja-JP、音量・codec・品質・機能設定一致。別DPI/144Hz/HDR/rendererは別lane。機能offの lite と full、各mod off/on、official referenceは別集計。外部clientがfixture入力に対応しない場合 unsupported（代替結果で埋めない）。

## Fixture manifest F1
- 生成器のcommit・seed 20261128・PRNG実装/version・生成時刻固定・全asset SHA256・canonical JSON UTF-8 LF・固定順序・toolchain/container digestを記録。実装未作成。乱数実装の差が出ないよう生成済manifestを配布しhash照合。IDは衝突しない連番文字列。時刻は固定2026-01-01 UTC起点、1秒間隔。全て人工データ。
- F-small: 5 guild×20 channels、200 members/guild、20 DM、active channel 2000 messages (1000以上にアクセス可能)、author 50、ASCII/日本語/emoji/RTL混在、長文1/20、reply1/10、reaction1/5。F-large: 100 guild×200 channels=20000、選択guild 10000 members、非選択guild各200、全guildのunread/read状態固定。lazy/paged実装を許すが操作で到達可能、描画内容/件数を照合。
- F-image: 100 unique 1920×1080 JPEG、同一byte hashの再利用なし、固定seed pattern、JPEG quality85、metadataなし、20/100をPNGの別laneとして比較可。thumb 320×180、fullsize open 10件、総compressed bytes記録。F-GIF: 20 unique 480×270, 30 frames, 15fps、10秒表示、visibilityで停止確認。合成assetを自前生成、ライセンス明示。
- F-audio: 48kHz mono PCM 20ms frames、4人相当=local sender+3 remote、異なるtone/chirp/voice-like信号、sequence marker、-18dBFS、無音区間20%、Opus 32kbps/ch固定、jitter/loss 0を基準。別 impairment lane 50ms RTT, 10ms jitter, 1% seeded loss。AEC/NS/AGC off baseline、on別lane。
- F-video: fixed moving pattern/frame number/time marker、1920×1080/60、3840×2160/60、H264 8Mbps/25Mbps、8bit SDR 4:2:0、keyframe 2s、Opus音声、同一quality/bitrate/actual fpsを検査。1080p30/4K30/H265/AV1/HDRは別lane。RTX fallbackを結果に明記。sender captureは実画面の合成pattern、receiverは固定encoded stream。3 concurrent streamsそれぞれ独立frame id。
- network: loopback fixture server/mock eventsのみ、offline demoとprotocol integrationを別lane。外部接続遮断、実tokenなし。mock server/peer/capture generator/collectorは別process group、消費量別記。E2E安全性/互換性の証明ではない。

## Scenarios
表の warm/steady は秒。各通常scenario fresh process/profile snapshot、開始前 idle 300s (startup以外)、指定action後にsteady、終了後0/60/300s checkpoint。操作はmonotonic script clockで再現、スクリーン/semantic assertionsとevent countを必須にする。

| ID | fixture / 手順 | 観測・成立条件 | lane |
|---|---|---|---|
| S01 cold | F-small、未起動、OS reboot後固定待機120s、既存ログイン相当fixture profile復元、launch | first frame / first usable / sync complete別記、timeout30s | native |
| S02 warm | 同snapshotで予備起動終了、全worker停止、10s後launch | disk/OS cache warm、S01と別集計 | native |
| S03 idle | F-small sync完了、300s settle→120s sample | 通知/heartbeat fixture固定、連続repaintなし、UI応答 | native |
| S04 tray | idle→tray 300s、120s sample、30sごと合成通知（silent laneも別）、復帰 | notification4件、復帰操作、voice維持の別lane | native |
| S05 history | F-small 2000件、1000以上をpagedで訪問、先頭/末尾移動、120s | ID順・欠落/重複なし、表示窓制限許可 | core/native |
| S06 scroll | F-small、60s、wheel相当120px×10Hz、端で反転 | 同距離/対象行、frame p50/95/99、入力→表示、blank/stall | native |
| S07 scale | F-large、60sで100 selections、member検索20回、120s | guild/channel/member件数/検索結果、p95切替 | core/native |
| S08 images | F-imageを順次全100表示、10 fullsize open/close、120s | decoded/visible counts、texture/free、cache cold/warm別 | native |
| S09 GIF | F-GIF 20件を順次表示、同時4、60s、hide→restore | frame count、停止/再開、post-release | native |
| S10 IME | ja-JP OS IME、固定200文字を未確定→変換→候補選択→確定10回、cancel/emoji/backspace含む | exact UTF-8 expected、composition/candidate位置、input latency、drop0 | native |
| S11 voice | F-audio、30s warm→300s、local+3 remote、device virtual→real loopback別 | 4 streams、sequence/loss/underrun、latency、CPU | media |
| S12 share1080 | S11継続、F-video send 1080p60、30s warm→120s | actual 60fps、resolution/bitrate/codec/quality、drop、A/V skew | GPU |
| S13 share4K | S12相当を4K60でfresh run、120s | 同上、downscale fallback別、unsupported明示 | GPU |
| S14 multiwatch | 3×1080p60 receive同時表示、120s、1つhide/restore別phase | 3独立stream actual fps、音声/画質、GPU/CPU | GPU |
| S15 release | S08/S09/S11–14終了、stream×10 start/stop、0/60/300s、main UI維持 | worker/orphan=0、handles/threads/VRAM/working set recovery、比較用S03 | native/GPU |
| S16 sync | S03/05/06/10/11/12/15を旧upstream/旧fork/新upstream/新fork、feature off/on | 同一fixture、build条件、機能同等、R07 | all |
| S17 soak24h | F-small、15min cycle: idle5m, scroll2m, image2m, navigation2m, audio2m, media1m, release1m ×96 | 24h wall clock、crash/hang/worker leak、per-cycle endpoint、slope; 時間短縮版は別ID | dedicated |

S10 actual OS IMEはUI文字列注入で代替不可。S12–14 目標60fps、59.94を許容する場合は事前固定。S15 peakを下げるためにprocessを強制killする実装は機能/正常終了テストに失敗。S17 final 5min idleは24hの後に追加。1–3600秒の上流core soakは native24hの代用不可。

## Fixture validation / adapter
canonical manifestにscenario id, expected event/row/asset/frame/audio count, event schedule, input expected text, asset checksums, seed, version、fixture server identityを含める。runnerはhash不一致/外部通信/未成立/無断quality downgradeをfail。adapterが異なる場合 canonical event semantic mappingを記録し、replay coreとnative UIを別run。公式client/Vesktopにmock接続のため認証回避・TLS無効化・サービス偽装をしない。実装できると確認した場合のみapproved offline harness、その他は unsupported / 別途承認済観測lane。fixture・adapter・UI automation・実機試験は not run。

## Second-pass corrections / extensions
For S05/S07, replay adapters must compare event traces rather than switches; 2 vs 8 dormant windows in forks is a meaningful workload/cache distinction. Report cold-cache and warm-cache hit rate, bytes fetched and event correctness. S11 fixed 4-participant Discord-like lane, optional S11-scale 10/25/50, DTX/NS/AGC on/off separately; never combine Matrix and Discord. S06 predeclare actual wheel event count (600 in 60s), distance and visible IDs; validate consumed counts and compositor timestamps, not sampling loop iteration. S12/S13 record source resolution, actual encoded resolution and received displayed resolution separately, capture/encode/decode/present per-stage counts; no viewer vs active viewer separate, check frame numbers not timer callbacks. S17 cycle checkpoints use identical state (release+fixed idle) rather than compare active vs idle. Track sleep/resume in separate scenario variant; wall-clock discontinuity invalid for base lane. Fixture endpoint fallback to internet is fail; isolation assertion before and after. All extension variants use same scenario ID with a distinct version/lane, not pooled with base.
