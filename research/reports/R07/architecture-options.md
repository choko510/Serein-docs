# R07 — Architecture options

状態: proposal / 根拠 E01–E09 は [本報告](../R07-upstream-sync.md)。評価は実測でなく運用仮説。方式は組み合わせ可能。比較単位は上流一回の更新と独自機能一件の撤回。

| 方式 | 更新・競合 | デバッグ / build / 配布 | rollback / 履歴 | 失敗条件・継続費 |
|---|---|---|---|---|
| 通常の長期 fork + merge | 変更同士の競合、累積 divergence | 単一 repo で容易、混合変更の bisect は難化 | revert 可能、merge graph が増加 | 一括移植・独自リファクタで境界消失。高 |
| 上流追跡 + 独自 patch stack | 順序付き replay、競合 patch を識別 | 固定 base と候補で再現、通常 cargo build | patch ID で追跡、candidate のみ rebase | stack 巨大化・依存連鎖・公開履歴書換。中 |
| upstream mirror + 自動統合 branch | SHA 固定、候補ごとに隔離 | CI/証跡を一元化、二重 build | 検証済み tag、候補は破棄可能 | bot が green だけで merge、生成物 drift。中 |
| submodule | 上流 pin 更新は簡単、統合が別層へ移る | recursive checkout、workspace/vendor/packaging 相対 path | pointer revert、別履歴 | 上流内部に変更が必要なら結局 fork。中〜高 |
| subtree | コピーを含めた更新、混合差分の追跡 | checkout 簡単、パス変更が build を壊す恐れ | subtree split / merge を管理 | root workspace と vendored tree が二重化。高 |
| Cargo workspace 独立 crate | 独立ロジックは衝突少、manifest/hook は共有 | typed API、Cargo feature unification/lock に注意 | crate と hook を依存逆順に撤回 | private API の横断依存、循環依存、常時 build 費。低〜中 |
| 既存 SDK extension | SDK contract の変化だけを追跡 | Wasm + manifest + host compatibility、独立配布 | package disable/remove、SDK pin | 権限不足を bypass、RT/renderer まで SDK に押込む。低 |
| 外部 process | IPC protocol の互換に限定 | OS sandbox、署名、worker crash、メモリ重複 | process 停止、protocol version | 資格情報・raw messages の外出し、常駐・配布費。中〜高 |
| 上流向け PR 中心 | accepted 後差分消滅、review 待ち | 上流 test、独自 branding は別 | 採用後 drop、拒否時再設計 | 上流拒否や release delay に依存、独自製品方針との衝突。低〜不定 |

## 推奨の組み合わせ

通常の fork として由来を保持し、上流 ref を read-only 管理。release/main は公開 append-only。独立した stack を source of truth として候補を生成し、PR で検証・promote。SDK extension をまず独立配布可能にし、必要なら既存 workspace の独自 crate、最小 hook。汎用の fix/hook は将来 upstream PR 候補（今回提出しない）。submodule/subtree は root では不採用、外部 library が独立している場合に限り再評価。外部 worker は SDK で不可能かつ隔離効果が性能費を上回るものに限る。

上流の root workspace は members=["apps/desktop","crates/*","tools/*"]、extensions workspace は別、vendor/egui に upstream 自身の差分を持つ。([root](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L1-L27), [vendor](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L229-L258), [extension workspace](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/Cargo.toml#L1-L20))。上流のディレクトリを移動して adapter 用 workspace に再編する必要はない。追加 crate を glob に入れるだけでは feature-off 時の workspace test/lock 解決費が消えない点に注意。

## 判断の順序

1. 最新上流に既に同等機能があるか、SDK/設定のみで満たせるか。
2. 純粋 crate / offline function / 既存 UI seam で満たせるか。
3. 最小 hook を上流へ一般化できるか。
4. 高頻度領域を変更するなら、低侵襲代替と実 replay 2回、効果と工数の比較を ADR 化。
5. 構造置換の利益が証明できないなら defer/reject。

採用しない場合、短期の機能追加速度・独自 UI の自由度・最大の最適化可能性は下がる。代わりに upstream security fix、撤回可能性、少人数保守を維持する。人員/予算が不足したら extension-only 構成へ縮退し、上流追従を優先する。

## 第2次精査: 採用形態と運用の反証

R02報告はNuSereinと上流の両変更319 paths、R03はNivraの477独自commit、R04は83独自commitを報告。forkの規模はそのまま移植価値でなく、レビュー/撤回の単位を定める根拠である。比較元の固定報告は[総合報告](../R07-upstream-sync.md) E10–E14。

| 反証・条件 | 設計判断 |
|---|---|
| SDK拡張が10件あっても配布、manifest、grant、起動時互換試験が必要 | SDK-firstは無保守ではない。独自catalogは初期ローカルpackageに限定、既存loaderを再利用 |
| SDKに必要な音声リアルタイム処理がない | SDKを強引に拡張せず、native pure crate + upstream seamを個別ADR、性能/安全性が不明なら保留 |
| Cargo workspace globに追加するとoffでもlock/test/packageに影響 | 専用extension workspace、optional dependency、全workspaceとproduction artifactを別監査 |
| 外部workerは隔離を改善してもRSSやOS配布費を増加 | R08プロセスツリー計測で実利益を確認、R09 IPC/kill/revokeを先に試験 |
| Git mirror/stackが複雑になり管理者だけが復旧可能 | 初期は1 upstream/1 stack/1 candidate、操作を文書化し第三者で復旧演習 |
| 上流への提案が拒否/長期停滞 | 無期限patch維持でなく期限付きowner、代替SDK、撤回 |
| submoduleで本家を無変更に保てるがhookが必要 | 本家forkへの間接変更に置き換わるだけ。上流提供の十分なAPIがある独立library以外は不採用 |

R05の旧版Linuxメモリ測定、R10のGPUI実験はrenderer全面置換の根拠にしない。上流同期方式を選ぶADRには、単純merge方式との実測工数比較も含める。必要な運用が複雑化したらstack自動化より機能数の削減を先に選ぶ。

