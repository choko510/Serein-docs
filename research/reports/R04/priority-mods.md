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

## 追加精査後の順序

P0にAlwaysExpandRolesを追加（上流に機能・テストあり）。静的タイピングとchannel-list typingは別物なので後者は独立要求の再検討。WhoReacted、RevealAllSpoilers、ImageFilenameはカタログと仕様の不一致があり、初期実装から外す。read-allは既存操作・確認UI・部分失敗の確認まで延期。4Kは性能審査に移管。CopyStickerLinksは現行Vencord由来を証明できないため由来を再調査し、独立要件として扱う。

外部491 blobの字句分類結果は937行台帳に統合。341 native再実装レビュー、118 capability/policyレビュー、17 SDK/nativeレビュー、15 hold。数値は実現性確定件数ではない。優先候補の証拠receipt・機能契約・license・upstream equivalent・侵襲度をレビューし、実装開始の承認を個別に得る。未検証のBetterDiscord名だけで順位を上げない。
