# 優先 Mod — 採用ではなく仮説

| 順位 | 機能群 | 案 | 条件 |
|---|---|---|---|
| P0 | static typing / typing display | 上流既存に寄せる | 上流テスト/設定の確認、余計なpatchなし |
| P1 | user/sticker URL copy、emoji copy | A/B メニュー・clipboard | 既存actionを優先、許可済み対象のみ、実clipboard試験 |
| P1 | exact timestamps、codeblock gap、unindent | B 表示純粋関数 | 日本語/時差/境界値、原文保持、既存formatter互換 |
| P1 | noServerEmojis、plainFolderIcon | B 局所表示/候補 | off同等、pickerと候補を区別、表示情報喪失に注意 |
| P2 | reply timestamp、URL cleanup、pin DMs、検索補助、読みやすさ | A/B/C | 既存SDK可否、権限内データ、hotspotと描画負荷、URL意味保持 |
| P2 | テーマ、アクセシビリティ、翻訳 | A/B | 上流テーマ、contrast/IME、翻訳は送信明示と最小権限 |
| P3 | Spotify正規連携、音声/メディア追加、サーバー管理 | A/B/C | 正規API/権限のみ、操作確認、R06/R09、負荷実測 |
| 除外 | entitlement/hidden channel、監視logger、Spotify制限回避、権限回避 | reject | 正規権限・ユーザーのプライバシー、回避なし |

各候補は上流既存性・仕様一致・テスト・設定永続化・権限・ライセンス・同期コストを確認してから個別ADR。名前による分類のみの外部候補を採用決定しない。先に薄いadapterと既存SDKだけで成立する代表3件を検証し、上流同期2回を通す。全候補の個別機能評価は未完。
