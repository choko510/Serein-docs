# R07 第3次実証 — GitHub Actions actual upstream (2026-11-29 JST)

検証コードの固定SHA: [882a2531caed49b66347f5961451860009eedbc2](https://github.com/choko510/Serein-docs/commit/882a2531caed49b66347f5961451860009eedbc2)。
[Actions run 46157850494](https://github.com/choko510/Serein-docs/actions/runs/46157850494)、[history job 141018335659](https://github.com/choko510/Serein-docs/actions/runs/46157850494/job/141018335659): completed/success。Git 2.56.1, Ubuntu hosted runner; clone --filter=blob:none, no depth (is-shallow=false), upstream固定SHAと祖先関係確認。外部repo push先はDISABLED。実履歴であり、従来の合成/ハンク投影試験とは区別する。

## 生証拠と検証

[Artifact 15268088445](https://github.com/choko510/Serein-docs/actions/runs/46157850494/artifacts/15268088445), ZIP 198916 bytes, SHA256 72069f6637ab03387eeaa7d1692e12eac14f5c9b3fe1c34927ca36a9db7cdb13。ダウンロードしローカルでSHA256一致を確認。収録 commands.log、results.json、hotspots-first-parent.csv、hotspots-nonmerge.csv。CSV各2440行、unique paths 2440。artifactには保持期限があるため要約と再現コードを本repoに保持。

## 実上流 replay

B=16b235feb309d6cf6071d19dfd939ea9af18b73f、A=e5fe9f0b58a53237a338aca36351d6325420199e、H=6d1fa13f776545492a0250ca3973c54890d8a286。B→A 8、A→H 21 commits。3個の試験patchを順にcherry-pick -x、次区間は前区間のreplayed commitsを使う。

| 区間 | patch | source | applied | 秒 | conflict / repair |
|---|---|---|---|---:|---|
| B→A | A | 1f789690ab1fc953d24b31ee3a8c2ff9ca95ddd4 | 93e3fe41779f9486eb3591743bb4efbefd0f15e0 | .0637 | 0 / 0分 |
| B→A | B | 6d8f415dec569001b086968329808f80913aafa1 | 7e22563ad49b6da68f1bf08241d6b2a1dcc480ce | .0637 | 0 / 0分 |
| B→A | C | 940d08708ef88c121942d0630cf6ced5240e2d64 | 31c361607a2f406059ded931e69b968cd4054f77 | .0637 | 0 / 0分 |
| A→H | A | 93e3fe41779f9486eb3591743bb4efbefd0f15e0 | fd3171d7d4317308accf8d192c34bae3c5a39270 | .0637 | 0 / 0分 |
| A→H | B | 7e22563ad49b6da68f1bf08241d6b2a1dcc480ce | 24df5ea75d0421776957e26cf5592cd7ce9dc73c | .1139 | 0 / 0分 |
| A→H | C | 31c361607a2f406059ded931e69b968cd4054f77 | 5c2bd56bba8b0daafd906157687d83f4a89226f2 | .1139 | 0 / 0分 |

Candidate A tree 14112a10b59d614f6c28ed9558f5bab03c6415d1; H tree c078c04877a28910d77b25712066f34e8e5be38c. 両方の差分は4既存path + 新規r07-probes/author.rsの5path。exact-tree integration 7bd4d53312df7e1137ab9a194c90062ae6e3b9f8、候補tree一致、旧stack・新候補・上流祖先保持、上流checkout復元確認。Git tree rollbackのみ、ユーザデータ/配布のrollbackではない。

AはSDK author contract fixture (インストール済みWasmではない)。Bは診断のfeature-gated seam probe (host未接続)。Cはcache MAX_MESSAGES 500→450のopt-in変更、default 500維持。機能製品の移植ではない。修正不要だったため競合解決0分、準備・レビュー・CI待ち・意味的競合修正工数とは異なる。独立/薄い変更の成功は大規模fork全体の同期可能性を意味しない。

## 90日全パス

SINCE=2026-08-29T16:05:36Z、Hの到達可能履歴。first-parent + first-parent merge diff 1177 commits / 2440 paths; nonmerge reachable 1196 / 2440。--no-renames のため旧新path別計数、path名別のcommit内dedup、全historyの関数単位ランキングではない。上位10% H=244 path、同点はpath昇順、244番目9件。先行APIパスfilter値414/337/190との差は集計範囲/merge処理等の差であり、同じ指標として扱わない。

| path | first-parent | nonmerge |
|---|---:|---:|
| crates/ui/src/lib.rs | 409 | 411 |
| apps/desktop/src/main.rs | 334 | 335 |
| crates/ui/src/timeline.rs | 209 | 218 |
| crates/client-core/src/lib.rs | 189 | 189 |
| crates/ui/src/voice.rs | 124 | 124 |
| crates/discord-api/src/lib.rs | 114 | 114 |
| Cargo.lock | 110 | 111 |
| crates/discord-gateway/src/lib.rs | 103 | 103 |
| crates/diagnostics/Cargo.toml | 2 | 2 |
| crates/diagnostics/src/lib.rs | 2 | 2 |
| crates/session-cache/Cargo.toml | 1 | 1 |
| crates/session-cache/src/lib.rs | 38 | 39 |

候補の既存変更path P=4, H∩P=1 (session-cache/src/lib.rs)、overlap=25%（双方の集計で一致）。警戒上限。新規pathを分母に混ぜない。90日母集団は明示した2モードで取得済み。差分のrename追跡・関数単位は未実施。

## 実行中・未達

4 OSの契約/ビルドの結果は history 成功時点で未確定。別の追加SDK/依存監査/性能ジョブを用意。全ゲートがPASSでない限り EVIDENCE_READY/merge-ready としない。R08ネイティブGUI/GPU/audioの同条件実測、R09の全機能権限・実配布・profile rollback、R06の素材/モデル配布ライセンス判断はこの研究用probeの範囲外/別途必要。GitHub ActionsはホストされたVMでありWindows実機やGPUを保証しない。今回の設計成果は調査用、採用未決定。
