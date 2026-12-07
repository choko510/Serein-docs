# R22 SDK delta

固定 upstream `e1b6e32facf34e40e3647d4df590e64d88073670` / docs `dec7fd937d0ca01c84bb906f16ee219834d5e585`。判定は静的選択調査、実機 NOT_RUN。過去の研究は改変しない。ADR-DEV-001を優先。

[overview](https://github.com/ViceVerse-cz/Serein/blob/e1b6e32facf34e40e3647d4df590e64d88073670/docs/extension-sdk-overview.md#version-and-compatibility) / [reference](https://github.com/ViceVerse-cz/Serein/blob/e1b6e32facf34e40e3647d4df590e64d88073670/docs/extension-sdk-reference.md#hostinfo-discover-supported-names) / [actions](https://github.com/ViceVerse-cz/Serein/blob/e1b6e32facf34e40e3647d4df590e64d88073670/docs/extension-sdk-actions.md)。ABI v1 / discovery revision1、61 capability、21 app events、23 interface tweaks（reference L108–128）。対応名≠grant。unsupported required manifestはhandler実行前拒否。compiled ABIとRust struct literal互換は別、Preview≠release。Wasmi 2.0.0→2.0.4。storage disk 1MiB、invocation 256KiB、values最大64×4KiB。#1215 scope byte上限あり、厳密scope aggregate/evictionは実コード再検証。

| Surface | 現行契約 | 移植判断 |
|---|---|---|
| Local Messages #1217 | local preview 8KiB、同一channel/account、非送信・非永続、dismissible | preview用独自native hook不要 |
| Message Alternatives #1282 | selected/event messageと原文再検査、1件8KiB、shownはbounded履歴、原文切替 | 翻訳表示はSDKへ、provider通信は別 |
| Composer Status #1286 | composer+composer_status、250ms pause、64B、旧draft/channel/account破棄、書換不可 | character counter/status表示候補、カウント規則確認 |
| Placement | menu/toolbar/bar/tools、icon8KiB、menu64B、toggle runtime-local | QuickReply/Translate等のボタンはSDK優先、IMEは別 |
| Interface Tweaks | single_open_folder、silent_typing、role colors、GIF favorites、direct upload、clean_outgoing_links、anonymous_upload_names、copy_emoji_markup、reverse_image_search | 該当する単機能native Modの二重実装不要。signed URL/コピーは別 |
| Forum Defaults #1276 | 初期gallery/list・sort、手動切替可、server設定非変更 | F14.1表示差分だけ |
| Voice Roster #1157 | participant avatar hash追加 | loaded roster UI/narrator入力候補、TTSと同意は別 |
| Catalog 31ebb5fb / Friends #1383 | 上流catalog・interface row friends control | 自前catalog/任意DLL不要、表示仕様の個別確認 |

## R18 priority residuals
BetterFolders: single-openだけ代替、folder display/orderは残差。ClearURLs: outgoingのみ（code span/block除外）、signed/auth URL・copy契約を確認後、serein-ext-url-clean/UrlTransformHookを削除または縮小。Translate: explicit action+message alternatives、native display hookを廃止候補、外部通信はpermission/opt-in/timeoutを保持。PinDMs: #1127は基準以前、独自永続順序・off/account scope確認。QuickReply: send_reply+placement、選択されたreply・IME/mention保全は検証。ImageZoom: SDKで画像byte/任意viewport不可、既存viewerを使う。MemberCount: loaded countを総数と偽らない。ServerInfo: loaded fieldsのみ、欠落unknown。VoiceDownload:既存saveの権限とpath安全。VcNarrator: roster＋外部TTSは別。ShikiCodeblocks/MessageLinkEmbeds/SpotifyControls:同等性未証明、GPLコードなし。R18のcopyEmojiMarkdownはSDK候補、roleColorEverywhereはtyping/mentionのみ、typingIndicatorはsilent typingと別、volumeBoosterはlimiterと別。FakeNitro/ShowHiddenChannelsは非採用維持。

新規permissionsの全enum差分、catalog各pluginのmanifest、storage implementationの全branch、旧compiled plugin実行は未完。既存host permission・revocation・queueを迂回しない。
