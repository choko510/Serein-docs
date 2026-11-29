> 歴史的な初期候補表。現行の採用候補と依存関係は [canonical plan](reports/R11/canonical-plan.json) を参照。承認済みを意味しない。

# 機能候補台帳（初期仮説）

全項目 CANDIDATE / 未承認。機能名は調査の入口であり、実装・上流非対応・性能改善を断定しない。各報告では feature ID を使い、採用元、同等機能、実装箇所、差分、ライセンス、A–D 分類、テスト、同期負債を記載する。

| ID | 候補 | 参考元 | 調査 |
|---|---|---|---|
| F01 | Gateway/REST/認証/DAVE 最新化 | Serein | R01/R09 |
| F02 | 既存 extension SDK と権限 | Serein | R01/R09 |
| F03 | Signal Desk UI / accessibility | NuSerein | R02 |
| F04 | 履歴・キャッシュ・Force Sync | NuSerein | R02/R05 |
| F05 | メンション・ロール・検索・チャット | NuSerein | R02/R04 |
| F06 | FFmpeg、NVENC/AMF/QSV、codec・品質設定 | NuSerein | R02 |
| F07 | GPU capture/denoise・動画再生 | NuSerein | R02/R05 |
| F08 | LavaSRv2 音質改善 | NuSerein | R02/R06 |
| F09 | サーバー管理・Stage・イベント | NuSerein | R02 |
| F10 | ノイズ除去・DeepFilterNet・通話復旧 | Nivra/Serein | R03/R01 |
| F11 | PROTECT / WireGuard / proxy（明示的経路制御） | Nivra | R03/R09 |
| F12 | 複数配信視聴・PiP | Nivra | R03 |
| F13 | Ultra diagnostics・DLL保護 | Nivra | R03/R09 |
| F14 | 一括ダウンロード・ギャラリー | Nivra | R03 |
| F15 | Native Mods / カタログ・検証ハーネス | dsrp | R04 |
| F16 | 翻訳・DM pin・返信・画像・コード表示等 | dsrp/Vencord 仕様 | R04/R06 |
| F17 | 低メモリ renderer / GPU遅延初期化 | YapFast | R05/R08 |
| F18 | worker寿命・IPC・リソース解放 | YapFast | R05/R09 |
| F19 | snapshot・画像・履歴 working set | YapFast/NuSerein | R05/R02 |
| F20 | 日本語IME・CJK・検索・翻訳 | 独自/Serein | R01/R11 |
| F21 | セキュリティ修正・依存監査 | 全repo | R06/R09 |
| F22 | 上流同期・patch 予算・無効化 | 独自 | R07 |
| F23 | メモリ/性能回帰・測定 | 独自/YapFast | R08 |

権限・有料機能を回避する Mod、非公開チャンネル情報の取得等は調査対象として分類できるが、採用候補にはしない。翻訳等の外部送信は明示同意・最小化が条件。

