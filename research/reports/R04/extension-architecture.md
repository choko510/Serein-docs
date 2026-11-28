# Extension architecture — 提案

現行上流 6d1fa13f776545492a0250ca3973c54890d8a286: https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L7 は16MiB、10M fuel、import無しのwasmi実行。https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L95 Capability enum、同857行 manifest validate、https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/manifest.rs#L29 明示許可、https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/interface_ui.rs#L1 宣言的UI、https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/lib.rs#L249 host検証を前提にtyped dispatch。これは静的観測でありhost全権限経路の安全性証明ではない。

| 方式 | 判定 | 理由 |
|---|---|---|
| 上流SDK/WASM | A 最優先 | 既存capability、制限付きデータ/出力、ネイティブ描画を利用。新しいUIやeventはまず上流の対応面を確認 |
| 宣言的UI | A/B | host所有のメニュー・設定・描画スロット。pluginに任意ウィジェット/内部storeを渡さない |
| Native trusted crate | B | 純粋関数と型付き薄いadapter、信頼済み同梱コードのみ。FFI/Rust動的pluginをsandboxと称さない |
| Event subscription | B | 既存capability経由の必要なイベントのみ、bounded queue/coalescing、失効で購読解除 |
| 外部プロセス | A/B 条件付 | 翻訳等を明示許可・最小payloadで分離。OS sandbox、resource/time limit、kill、network broker。プロセス分離だけでは不十分 |
| 全面独自SDK / Web JS互換 | D 非推奨 | DOM/webpack patchの模倣は高保守・権限リスク。機能の独立実装を優先 |

## 最小構造

上流SDK → capability broker → typed snapshot/event/action → extension → validated declarative response → host UI。既存SDKで不可能な実証済み要求だけ上流への小さなhook提案。独自crateはclient内部型から独立したversioned DTOを用いadapterに変換を集中、過剰な互換層を作らない。native trusted Modはplugin lifecycleとは別。設定はnamespaced schema/version/default off、未知フィールド保持、移行と戻しを試験。

第三者にtoken/cookie、無制限FS/HTTP、非公開channel、credential store、内部mutable stateを渡さない。capabilityは最小・ユーザー明示・対象限定・失効可能。イベントは承認済みスコープかつ必要なフィールドだけ。外部翻訳等は送信先と本文を明示、オプトイン、秘密はbroker側、ログから除外。サンドボックスにfuel/time/heap/queue/response制限、panic/trap隔離、キャンセルと再起動、失効後の結果棄却。署名は由来を保証するだけで権限の代替ではない。アカウント規約上のリスクは別途確認。

## 上流同期ゲート

既存SDK API差分を検出、固定HEADと次のHEADでadapter契約fixture、feature-off比較、patch count/直接変更ファイル/競合と工数、リプレイ2回。上流同等は独自patchを削除。Serein-docsの警戒線（30ファイル/2000行、遅延7日）を超える場合はADR。新規hookがセキュリティ更新をブロックするなら無効化・撤回。実測/実装なし。

## 今回の反証から決める境界

上流に同等のExpandedRolesと静的タイピング機能があるため、これらの独自設定を追加しない方向を優先。既存composerとchannel-listのタイピング表示、詳細ダイアログとインラインavatarは別契約。feature IDを表示名から独立させ、入力/対象/出力/権限/既存APIを定義する。

clipboard/menu、timestamp/markdownの純粋表示変換、候補フィルタリングを最初の低侵襲fixtureとする。保存値はアカウントまたはウィンドウの明示スコープでimmutable snapshotとして渡す。process-global flagと毎frameの重複処理を抑制する。対象範囲の広いUI追加はhookを追加する前に上流へ設計提案する。外部通信・管理操作・音声追加はR08/R09、ライセンス由来はR06の審査に従い、SDK未対応は直ちに内部API公開の理由としない。
