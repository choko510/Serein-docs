# R03 — 第2次精査（2026-11-28 JST）

状態: IN_PROGRESS / DIFF_INVENTORY_COMPLETE / SOURCE_REVIEW_PARTIAL / RUNTIME_UNVERIFIED

対象固定: Nivra 53f89bf4f7e2a64f3d57093ab505716ac163ae37、Serein 6d1fa13f776545492a0250ca3973c54890d8a286、NuSerein d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3、共通祖先 56ad4471ab81fd2003f19e1feb5880b18da89a0c。以下のリンクはこの固定SHAを使用。外部リポジトリへの変更なし。

## 1. 取得・照合範囲

| 検査 | 結果 |
|---|---|
| Nivra独自コミット REST 詳細 | 477/477、取得失敗0、ページ上限2件は追加ページ取得済み |
| PRファイル差分 | 138/138、取得失敗0、#135は131ファイル全件取得 |
| PRの履歴到達性 | HEAD到達20、merge SHA到達115、どちらも到達しない3（#110/#136/#137、未マージ終了） |
| 比較先履歴の件名 | Serein604、NuSerein952。Nivraとの正規化完全一致0。意味的同一性は別途確認 |
| 全ファイルツリー | 非truncated。Nivra1647、Serein2252、NuSerein2143、祖先1222ノード |
| Nivra net変更パス | 925（削除込み）。Sereinと最終blob一致14、Sereinは祖先から未変更540、残りのうちNuSereinのみ一致3、双方相違368 |
| apps/cratesのRustパス | 353（同上の分類順10/73/2/268） |
| Cargo.lockパッケージ同一性 | Nivra914、Serein889、NuSerein909、NivraにありSereinにない(name,version,source,checksum)175件 |

実差分からファイル名・変更数・変更行キーワードを取得した全数機械スクリーニングである。各hunkの意味・変更の正しさを477件すべて人手相当で認定したものではない。blob同一性は最終状態であり、patch-id、コミットの重複・revert・移動、実際のmerge conflictとは異なる。PRとコミットは二重計上しない。

再現用台帳: [コミット前半](commit-screen-index-a.csv)、[後半](commit-screen-index-b.csv)、[追加ページ](commit-pagination.csv)、[PR全件](pr-screen-index.csv)、[PR追加ページ](pr-pagination.csv)、[tree](tree-overlap.csv)、[履歴件名](history-subject-overlap.csv)、[依存](dependency-lock-overlap.csv)。各バッチCSVは抽出根拠。indexの初回PAGE_CAPは追加ページ台帳で補完する。

### テキストpatch欠落の追跡

477件のうち4件に合計41ファイルのpatch欠落（追加ページ込み）。

- d65d45b4ee1b44706d2279edaf2ef89042f1a0ad: assets/twemoji/discord-shortcodes.tsv を固定blobで取得、3953行。生成元・素材ライセンスは別途R06。
- c05d9977796313836175b18fc91d4daee13739bb: 7 .nivra-extension バイナリ（app-actions、app-toolbox、conversation-inspector、emoji-sticker-images、guild-inspector、message-counter、message-delete-protector）。内部コード/アーカイブ署名・権限は未検査、採用保留。
- 1eb639fd1e3e7c3dc5918e8e6028d63cb0c05c52（PR31）: i18n.rs 親 00de0e6885e6f29e16eab340cd0883dda2a3c34f と直接比較、4764→243 split lines、include_str!/parse/OnceLock/テストへ抽出。ロケール整備の参考、上流の翻訳方式を置換しない。
- c002637270a395c36ea6490eda75d367d8d54c1c: egui vendor import、133ファイル、うちpatch欠落32。emilk/egui 99df44a801749aee958295ed96fccad8dfecb289 の crates/egui と全blob照合（[vendor台帳](vendor-egui-overlap.csv)）。127同一、2変更（Cargo.toml/context.rs）、独自NIVRA-PATCH.md 1、原典から3省略。欠落32のうち31は原典同一、context.rs の実差分は3行追加（コメント2行と focus id 存在確認1行、前方3107/後方1973行一致）。マニフェストはworkspace値の展開を含む。根本原因再現はvendor文書でも未確立。Serein 0.37.0/Nu 0.36.2の別pinへvendor全体を移植しない。必要なら上流で再現し最小修正。
- PR#31の欠落1も上記の直接比較で補完。バイナリ7件の内部確認は残る。

## 2. PROTECT：実装確認と採用阻止条件

| 優先度/状態 | 発見 | 証拠 | 移植条件 |
|---|---|---|---|
| P0候補・静的 | 起動マーカー参照エラーをfalseに畳み込むため、保存済み保護設定を読めない場合に無保護起動として扱う可能性 | [apps/desktop/src/protect_profiles.rs:103–116](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/protect_profiles.rs#L103-L116)、[apps/desktop/src/protect_profiles.rs:318–329](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/protect_profiles.rs#L318-L329)、[apps/desktop/src/main.rs:2422–2425](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/main.rs#L2422-L2425) | Enabled/Disabled/Unknownを区別。Unknownは接続禁止、復旧・明示解除まで維持。実際の権限エラー試験必須 |
| P1・範囲確認 | CompleteはDiscordネイティブ通信の範囲で、認証WebView、アップデータ、拡張カタログ、外部ブラウザ、Spotify連携は対象外。全アプリVPNではない | [docs/protect.md:28–38](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/docs/protect.md#L28-L38)、[apps/desktop/src/updater.rs:529–548](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater.rs#L529-L548)、[crates/platform/src/lib.rs:167–194](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/platform/src/lib.rs#L167-L194) | 対象外を明示、ユーザー選択と整合。サービス制限回避は非目的 |
| P1候補・競合 | Datagram sendはepoch検査とOS送信が別操作。経路切替のack後に旧送信が残るかは未証明 | [crates/protect/src/lib.rs:535–550](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/lib.rs#L535-L550)、[apps/desktop/src/main.rs:2766–2952](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/main.rs#L2766-L2952) | 経路世代に紐付く送信permit、停止・drain/ack、合成競合テスト |
| P1候補・寿命 | SOCKS子セッションをspawn、engine dropで追跡handleをabort。子ハンドシェイク・鍵cloneの終了保証を確認できない | [crates/protect/src/wg_inlet.rs:58–88](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_inlet.rs#L58-L88)、[crates/protect/src/wg_engine.rs:843–848](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_engine.rs#L843-L848) | TaskGroup/cancel/join、鍵破棄、再接続と停止時にtask/socket数が基線へ戻ること |
| P1候補・境界 | UDP relayは最初の送信元をdatagram検証より前に固定。ローカル別プロセスを信頼できるか未証明 | [crates/protect/src/wg_inlet.rs:254–282](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_inlet.rs#L254-L282) | 認証済み関連付けと妥当な送信元束縛を先に確立。ローカル合成fixtureで検証 |
| P1候補・DNS | DNS応答id/QR/RCODE・送信元を確認するが質問名/type/class/TC/answer ownerとの対応検証は不十分に見える。TLS突破を示すものではない | [crates/protect/src/wg_dns.rs:29–58](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_dns.rs#L29-L58)、[crates/protect/src/wg_engine.rs:747–772](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_engine.rs#L747-L772) | 堅牢なDNS parser/検証、IPv6方針、bootstrap DNS例外の明示 |
| P2・設定 | 起動マーカー書込・削除結果の無視、記憶設定の新秘密先行書込と旧掃除best effort | [apps/desktop/src/protect_profiles.rs:271–329](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/protect_profiles.rs#L271-L329)、[apps/desktop/src/protect_profiles.rs:428–484](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/protect_profiles.rs#L428-L484) | 失敗をUIへ返し、電源断/ディスク満杯/再起動fixture |
| P2・秘匿/測定 | PSKが配列で保持される箇所、copy/drop全経路未確認。診断canaryは10秒毎DNS、第三者IP位置/旗APIあり | [crates/protect/src/wg_engine.rs:88–95](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_engine.rs#L88-L95)、[crates/protect/src/wg_engine.rs:775–788](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/wg_engine.rs#L775-L788)、[crates/protect/src/location.rs:63–79](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/location.rs#L63-L79) | zeroizeを全所有者で確認、診断opt-in、第三者接続の説明と停止、CPU/RAM計測 |

実装が備える保護: pending送信・アップロード/ダウンロード・プレビュー時の変更抑止、Complete時のgateway/voice/video/avatars停止確認、世代比較、同一scopeのreserveへの切替、2回失敗probe、無条件なdirect fallbackなし（[apps/desktop/src/main.rs:2711–2723](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/main.rs#L2711-L2723)、[apps/desktop/src/main.rs:2766–2952](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/main.rs#L2766-L2952)、[crates/protect/src/lib.rs:601–685](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/protect/src/lib.rs#L601-L685)）。probeは未認証gateway TLSと公開DNSで、実Voice/配信の可用性証明ではない。reserveがあるとき60秒間隔のhealth schedule（main.rs 3166–3189）。DNSはIPv4固定resolver、WG endpoint/proxy bootstrapはシステム名前解決例外。OS権限、VPN実機、packet captureは未実施。

設計提案: 独立crateにpolicy/credential/transport generation/WG engineを隔離。上流側はREST HTTP client factory、Gateway websocket connector、voice/stream UDP/TCP factory、media client factoryに明示的hookを限定。保護不能な経路はエラーとして扱う。撤回はfeature flagとdirect adapter（ユーザーが明示解除する場合のみ）、既存coreをforkし直さない。P0/P1候補の確認・解消、経路マトリクス、鍵・設定の削除試験が採用ゲート。

## 3. 映像・音声・性能

- 同時視聴は実装済み、最大4。watching Vec、上限、watch/unwatch、テストを確認（[crates/client-core/src/voice.rs:14–18](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/client-core/src/voice.rs#L14-L18)、[crates/client-core/src/voice.rs:735–765](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/client-core/src/voice.rs#L735-L765)、[crates/client-core/src/voice.rs:2140–2171](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/client-core/src/voice.rs#L2140-L2171)）。Serein/Nuの単独watch経路とのAPI整合は別途確認。desktop側のpending/lives/outbox、stream別texture保持、primary handle、route change停止処理（[apps/desktop/src/watch.rs:153–199](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/watch.rs#L153-L199)、[apps/desktop/src/watch.rs:480–563](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/watch.rs#L480-L563)）。PiPはprimaryのみだがvisibility flagが全視聴で共有され、最小化PiP時も他streamに処理が残る可能性。非表示でもlive texture保持。per-view demandと停止ackを検証。
- software H264は非表示でもreference chainを維持しRGBA変換省略、hardware decodeは同じ省略経路ではない（[crates/discord-voice/src/video_receive.rs:608–640](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-voice/src/video_receive.rs#L608-L640)、[crates/discord-voice/src/video_receive.rs:867–895](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-voice/src/video_receive.rs#L867-L895)）。カメラ16上限とvisibility処理（[apps/desktop/src/voice.rs:274](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/voice.rs#L274)、[apps/desktop/src/voice.rs:1291–1346](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/voice.rs#L1291-L1346)）。SereinはI420/Slot/SizedTexture系（[apps/desktop/src/watch.rs:24–54](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/watch.rs#L24-L54)）。RGBA系を上書きせずper-stream lifecycle adapterから試す。1080p RGBA 1枚7.91MiB、4枚31.64MiBは単一コピーの理論値、実RAM/VRAM/CPUではない。
- #50/#51 のbounded decode/128MiB予算は上流にも確認（[apps/desktop/src/avatars.rs:318–385](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs#L318-L385)、[apps/desktop/src/avatars.rs:1428–1434](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/avatars.rs#L1428-L1434)）。#52 GPU MemoryUsageは上流でDX12/Vulkanへ拡張（[apps/desktop/src/gpu.rs:105–110](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/gpu.rs#L105-L110)）。#69 jitterの処理/テストにも同等部分あり（[crates/discord-voice/src/jitter.rs:37–85](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/jitter.rs#L37-L85)）。同等部分は取り込まない。#72は#69の後続deadline修正であり単独cherry-pick禁止。
- WebRTC/RNNoise/DeepFilterNetはSereinに現行選択肢あり（[crates/model/src/voice_settings.rs:31–65](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/model/src/voice_settings.rs#L31-L65)）。Nivraのcrossfade/latency/worker寿命だけを切り分け、LavaSRv2は別モードとしてR02と比較。音声エンジンの全面置換を避ける。

### 固定HEADで起動したCIの失敗（実ログ）
[run 41097201032](https://github.com/vitorhubdev/Nivra/actions/runs/41097201032)、[job 124205842354](https://github.com/vitorhubdev/Nivra/actions/runs/41097201032/job/124205842354)。workflow [.github/workflows/native-audit-evidence.yml:33–50](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/native-audit-evidence.yml#L33-L50) が埋め込み1.0.23候補パッチを展開し、step7のstrict compilationで失敗。2026-10-30T17:20:31Z error[E0310] parameter M may not live long enough at crates/discord-voice/src/audio/echo.rs:185:3、start_with<M...> lifetime、exit101。step8–12 skipped、artifact一覧0。これは**候補パッチ**の検証失敗であり固定HEADの1.0.22そのもののbuild失敗とは同一視しない。候補機能は採用検証済みと扱わない。

## 4. 上流への個別修正候補

| 優先 | PR | 確認内容 | 判断 |
|---|---|---|---|
| P1候補 | #70 | Nivraは無効READY guildも上限カウント、Sereinはdropでcount前continue（[crates/discord-protocol/src/ready.rs:307–325](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/discord-protocol/src/ready.rs#L307-L325) vs [crates/discord-protocol/src/ready.rs:394–410](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-protocol/src/ready.rs#L394-L410)） | 上流outer capも確認、無効入力fixture→最小修正 |
| P1候補 | #127 | Nivraは過大bulk delete先行拒否、Sereinはlast_message変更後に上限拒否する経路（[crates/client-core/src/lib.rs:3645–3649](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/client-core/src/lib.rs#L3645-L3649) vs [crates/client-core/src/lib.rs:4004–4028](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/lib.rs#L4004-L4028)） | 拒否時状態不変の回帰試験、局所修正 |
| P1/P2候補 | #126 | 上流member rangesのvalidationとspan計算がgapを許容（[crates/discord-gateway/src/lib.rs:685–707](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L685-L707)）、Nivraにpair生成と試験 | ワイヤ仕様と不連続範囲のfixtureを確認後、局所修正 |
| P2 | #97 | 再接続の上限・reconnectable分類 | ユーザー明示停止やrate limitを尊重することを条件にadapter候補 |
| P2 | #89/#131 | DLL検索保護・診断 | API失敗を検出、署名/正当なpluginとの互換試験 |
| 除外 | #82 | fat LTOは後続thin LTOへ置換 | そのまま採用しない |
| 除外 | #99/#135 | rebrand/umbrella PR | 部分機能だけ抽出、全体移植しない |

以上は静的候補、実際の重大度・到達可能性・上流テストは未確定。#70のexport XSS修正はSerein側の別export実装を確認する必要があり、同一視しない。

## 5. 診断、更新、依存・ライセンス

- Sereinの独立diagnostics crateのqueue64KiB/ring128KiB/line320B/file2MiB/run4MiBとrecord_fieldsを確認（[crates/diagnostics/src/lib.rs:28–36](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/src/lib.rs#L28-L36)、[crates/diagnostics/src/lib.rs:492–497](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/diagnostics/src/lib.rs#L492-L497)）。Nivra Ultra診断の自由文字列をそのまま取り込まず、型付きevent、redaction、opt-in export、保存上限、third-party probe明示。
- updaterはHTTPS/trusted redirect（最大5）/release URL整合/SHA256 manifest（[apps/desktop/src/updater.rs:529–548](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater.rs#L529-L548)、[apps/desktop/src/updater.rs:704–725](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater.rs#L704-L725)、[apps/desktop/src/updater.rs:761–809](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater.rs#L761-L809)）、symlink制限/macOS codesign（[apps/desktop/src/updater_install.rs:563](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater_install.rs#L563)、[apps/desktop/src/updater_install.rs:670–686](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater_install.rs#L670-L686)、[apps/desktop/src/updater_install.rs:757](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/apps/desktop/src/updater_install.rs#L757)）。同一releaseから取るchecksumは独立した署名検証ではない。Windows署名、鍵rotating、rollback原子性は未証明。上流自動更新全体を置き換えない。
- BoringTun0.7.1/smoltcp0.14.0がNivra固有のlock identity。Nivra DeepFilter git pin 978576aa…/tract-nnef0.19.16/memmap2 0.5.10とSereinの現行構成は別。175 lock identity差は175新規crateを意味しない。davey0.1.4のlocal sourceは3者共通のidentityだが内容は別。
- crypto-bigint0.5.5/p256 0.13.2/elliptic-curve0.13.8はNivraとSerein共通、Nuは0.7.11/0.14.0/0.14.3。NivraのRUSTSEC-2026-0387例外（[.cargo/audit.toml:40–45](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.cargo/audit.toml#L40-L45)）はSereinにも残り、Nuは当該例外なし（[Cargo.toml:193–198](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.toml#L193-L198)）。NuのMLS patchは検証候補で、脆弱性修正の証明ではない。audit ignore数 Nivra9/Serein11/Nu4。R06/R09で現行advisoryとfeature graphを確認、例外の機械移植禁止。
- ライセンスは個別SPDX/NOTICE/third-party source、バイナリ、モデル、twemoji素材まで確認する必要がある。lock比較だけで合法性を認定しない。

## 6. 移植方式と終了条件

独立crate: PROTECT engine/policy/secret、独立した診断拡張。adapter: 音声mode、per-stream lifecycle/renderer demand、既存診断event、フォーラム/一括DL/アバターの必要機能のみ。局所変更: #70/#127/#126等の上流欠落候補（fixture前提）、WindowsのDLL保護。構造変更: 現時点では保留（全面network/core/UI/vendor/updater置換を認めない）。すべてfeature flag、依存/notice、API contract、解除/停止/rollback、上流HEAD更新後のrebase/testとセットにする。

残作業: 477コミット/138PRの全hunk意味的レビューと同一patch/revert系列、実際の3-way replay、全ライセンスとバイナリ7件、現行脆弱性解決確認、実OSの通信漏れ/障害/再接続、音声品質・遅延、CPU/RAM/VRAM計測、更新署名とrollback。ローカルgit cloneはネットワーク制約で不可、APIによる全数台帳は完成したがcargo test/CI再実行なし。重要候補は固定SHAで静的確認済み、証明範囲を超えた断定をしない。従ってEVIDENCE_READY/採用承認とはしない。
