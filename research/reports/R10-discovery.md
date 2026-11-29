# R10 — Fork ecosystem and technology discovery

- 状態: IN_PROGRESS / PARTIAL（採用未決定・全fork取得BLOCKED）
- 観測日: 2026-11-28 JST
- Serein-docs main: [c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec](https://github.com/choko510/Serein-docs/tree/c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec)
- Serein main: [6d1fa13f776545492a0250ca3973c54890d8a286](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286)
- 使用環境: GitHub connector の repo/branch/tree/contents/compare/search/PR GET。公開Web検索で追加クライアントを発見。git clone、ローカルビルド、実アカウント試験なし。
- 関連: R01–R09、R11/R12。共有台帳は変更しない。

## 要約
SereinModded の main に4件の graph-ahead、niri-Serein/BunsDev/patatoish の main は上流祖先だが個別ブランチに差分が残る。上流に既に入った修正を再移植する危険が大きい。Rustcord の画像パイプラインと Discordo の状態遷移テストは追加の実装参照として有望。既存 egui/wasmi を維持し、診断やテストから採用を検討する。GPUI全面移行は D、保留。全候補の採否は未確定。

## 範囲・取得上限
- 上流 REST repo metadata の forks_count=206（Web表示205は別観測時点）。GET /repos/ViceVerse-cz/Serein/forks?per_page=100&page=1 は許可外、HTML forks/network/members も拒否、公開Web open も失敗、コンテナDNS解決不可。**正規forkページ取得 0、全数未確定**。206は分母の目安で、直系/ネットワークの厳密な母集団とみなさない。
- 代替 repo search "Serein discord", per_page=40, page 1: 40; page 2: 40; page 3: 40; page 4: 40; page 5: 40; page 6: 14; page 7: 0。再取得合計 214、重複排除後 214。検索語で落ちる改名・非公開・削除forkは不明。空ページは検索終了でありfork全数の証明ではない。
- 追加検索 SereinModded、niri-Serein（各1候補）、Serein in:name fork:true page1（100件、無関係名を含むため網羅根拠から除外）。候補から親/源を確認した13 repo（直系12、間接1）、全13のmain SHAと比較を固定。ほかの検索ヒットは CSV に未確認と明示。206−13を厳密な未取得数として扱わない。
- main 比較は /compare/{upstream SHA}...{owner}:{fork SHA}。ahead/behind はグラフ上の数で機能数や patch-id 一意件数ではない。NuSerein/Nivra/Sereinender は300ファイル返却のため切り詰め可能性あり。merge-base をCSVに保存。
- 13 repoの branches?per_page=100&page=1 を取得（各100未満、合計285 refs、共有SHA/祖先を含む）。10本を追加比較した。upstream branch page1=15。その他275 refsは比較未完（main 13含むため未比較の非mainは262、全 refsに対する件数であり unique SHA数ではない）。枝の存在は独自機能の証明ではない。
- ローカルPR一覧を7 repoで取得、Kyedae 2件 closed/unmerged（#1 group DM count、#2 profile contact actions）、Savage/BunsDev/patatoish/abilliontokens/StepashKA5/EnderMythex は各0。残り6 repoのローカルPR全数は未取得。上流PR一覧 page1=100件（後続未取得）、別途タイトル検索を実施。上流への投稿とfork内部PRは別。
- 活動の指標は pushed_at、archived、差分。コミット時刻や最終リリースとは異なる。ライセンスはAPI metadataのみで、個別ファイル・依存の監査はR06。テストソースを読んだが実行結果なし。

## 固定ブランチ比較（ahead/behind は上流main基準）
| repo/branch | HEAD | ahead/behind | merge-base | file count | evidence path | 判定 |
|---|---|---|---|---|---|---|
| Kyedae/niri-Serein / fix/niri-screen-capture | [1f09e80e26a6cf81a0861354b80155903de0449d](https://github.com/Kyedae/niri-Serein/tree/1f09e80e26a6cf81a0861354b80155903de0449d) | 2/515 | ae2b740eefc2f97b9e0518d57bf80933b7650093 | 5 | [crates/discord-voice/src/screen/linux.rs](https://github.com/Kyedae/niri-Serein/blob/1f09e80e26a6cf81a0861354b80155903de0449d/crates/discord-voice/src/screen/linux.rs) | CODE; current upstream contains same functions; no port |
| Kyedae/niri-Serein / fix/linux-global-mouse-keybinds | [55a9020ca58215db5535b9348f72ccb57a8cb3a1](https://github.com/Kyedae/niri-Serein/tree/55a9020ca58215db5535b9348f72ccb57a8cb3a1) | 7/209 | 7e71af5a21365f82550f8229e87cd803c72a4721 | 4 | [crates/platform/src/hotkeys.rs](https://github.com/Kyedae/niri-Serein/blob/55a9020ca58215db5535b9348f72ccb57a8cb3a1/crates/platform/src/hotkeys.rs) | diff stats only; 806 additions; defer |
| Kyedae/niri-Serein / codex/hardware-acceleration-read-state | [ef344bb10caa5bf213e08d110f0ab59284da67a7](https://github.com/Kyedae/niri-Serein/tree/ef344bb10caa5bf213e08d110f0ab59284da67a7) | 1/477 | 2e9590242b71920f6e5a060d7163a27373b83a87 | 38 | [apps/desktop/src/gpu.rs](https://github.com/Kyedae/niri-Serein/blob/ef344bb10caa5bf213e08d110f0ab59284da67a7/apps/desktop/src/gpu.rs) | diff stats only; R05/R09 overlap |
| BunsDev/serein / feat/gpui-experiment | [6ebdaaad2f65305ce83a3c5697c12b7e62a66b66](https://github.com/BunsDev/serein/tree/6ebdaaad2f65305ce83a3c5697c12b7e62a66b66) | 2/752 | 30032ab1e2cace585740086058603ccc2587073a | 46 | [apps/gpui/src/backend.rs](https://github.com/BunsDev/serein/blob/6ebdaaad2f65305ce83a3c5697c12b7e62a66b66/apps/gpui/src/backend.rs) | CODE start/connect; separate app but D UI replacement; defer |
| BunsDev/serein / t3code/fast-gpu-rendering-investigation | [1b1aea533aa0578ae0f02241a98c498dd0a6fa27](https://github.com/BunsDev/serein/tree/1b1aea533aa0578ae0f02241a98c498dd0a6fa27) | 1/1040 | 073f0d23adb85c37b9a3779bd30da05ff05d3480 | 1 | [Cargo.toml](https://github.com/BunsDev/serein/blob/1b1aea533aa0578ae0f02241a98c498dd0a6fa27/Cargo.toml) | diff stats only; no speed claim |
| BunsDev/serein / feat/independent-cache-settings | [c205812d38500e87237acff77a5a9c79bb65c305](https://github.com/BunsDev/serein/tree/c205812d38500e87237acff77a5a9c79bb65c305) | 1/683 | 1a5b30db706fcbf8ef6469a37f6b9d9654b6824a | 9 | [crates/local-store/src/lib.rs](https://github.com/BunsDev/serein/blob/c205812d38500e87237acff77a5a9c79bb65c305/crates/local-store/src/lib.rs) | CODE; current upstream image_cache; semantic diff needed |
| BunsDev/serein / fix/linux-composer-enter | [2ba2a6c42bdefd95b3fe3c919248de41648d7225](https://github.com/BunsDev/serein/tree/2ba2a6c42bdefd95b3fe3c919248de41648d7225) | 2/967 | baec1dfc7b5755b0f063a1ea16d05f81936d0dc0 | 3 | [crates/ui/src/lib.rs](https://github.com/BunsDev/serein/blob/2ba2a6c42bdefd95b3fe3c919248de41648d7225/crates/ui/src/lib.rs) | diff stats only; not proof of Japanese IME |
| patatoish/Serein / fix/animated-webp-embeds | [025fcc8d8ca2d91505889802cd6fc85712a99e59](https://github.com/patatoish/Serein/tree/025fcc8d8ca2d91505889802cd6fc85712a99e59) | 4/243 | 5caf787a94a6f6a5d75cf94369b0f4ddf3872715 | 5 | [crates/ui/src/embeds.rs](https://github.com/patatoish/Serein/blob/025fcc8d8ca2d91505889802cd6fc85712a99e59/crates/ui/src/embeds.rs) | diff stats; upstream PR title match; regression only |
| patatoish/Serein / fix/shortcut-symbol-keys | [76f1fcb939655f9cadb98999d4a6fdbbb79f1554](https://github.com/patatoish/Serein/tree/76f1fcb939655f9cadb98999d4a6fdbbb79f1554) | 5/236 | 54512d29858864aa4e578b2e2cf4f1964689be0d | 2 | [crates/ui/src/keybinds.rs](https://github.com/patatoish/Serein/blob/76f1fcb939655f9cadb98999d4a6fdbbb79f1554/crates/ui/src/keybinds.rs) | diff stats; upstream PR title match; regression only |
| patatoish/Serein / fix/upstream-ci-hotkeys-diagnostics | [fdba210db110e4ccfe55d600887834ebdd843fe3](https://github.com/patatoish/Serein/tree/fdba210db110e4ccfe55d600887834ebdd843fe3) | 1/236 | 54512d29858864aa4e578b2e2cf4f1964689be0d | 2 | [crates/diagnostics/src/lib.rs](https://github.com/patatoish/Serein/blob/fdba210db110e4ccfe55d600887834ebdd843fe3/crates/diagnostics/src/lib.rs) | diff stats; R09 overlap |

## 証拠台帳
| ID | SHA固定 path:line/symbol | 観測事実 | 水準 |
|---|---|---|---|
| E01 | [SereinModded RGB tick](https://github.com/SavageTheUnicorn/SereinModded/blob/17a8491f32557816c8b21f0cc58d310d6fb1e6ca/examples/extensions/rgb-cycle/src/lib.rs#L175-L243) | tick/handle/settings_panel。テーマ色周期変更。19ファイルにhost/SDK変更もある | CODE |
| E02 | [sandbox tests](https://github.com/SavageTheUnicorn/SereinModded/blob/17a8491f32557816c8b21f0cc58d310d6fb1e6ca/crates/extensions/tests/sandbox.rs#L183) | tickのelapsed/appearance制約のテスト定義。実行なし | CODE |
| E03 | [niri](https://github.com/Kyedae/niri-Serein/blob/1f09e80e26a6cf81a0861354b80155903de0449d/crates/discord-voice/src/screen/linux.rs#L22-L52) / [upstream](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/screen/linux.rs#L22-L52) | niri_desktop と timestamp_niri_frames は上流にも存在。上流呼出はL209–213。fork test L424–432 | CODE |
| E04 | [BunsDev cache](https://github.com/BunsDev/serein/blob/c205812d38500e87237acff77a5a9c79bb65c305/crates/local-store/src/lib.rs#L33-L44) / [upstream](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/local-store/src/lib.rs#L157) | CachePreferencesを保持する構造、上流にも image_cache。完全同一は未証明 | CODE |
| E05 | [GPUI backend](https://github.com/BunsDev/serein/blob/6ebdaaad2f65305ce83a3c5697c12b7e62a66b66/apps/gpui/src/backend.rs#L91) | start/demoとL157 connect、別apps/gpui。差分46 files、lock大量変更。性能未測定 | CODE |
| E06 | [Rustcord images](https://github.com/r0sc/Rustcord/blob/b07b2a0316daf88e25a96d53899d87a3e797008c/src/cache/images.rs#L70-L156) | in-flight集合、disk hit/decode miss、offline、blocking decode、download。L33 budget、L176 host制約とL193 cache_key。署名正規化はR09確認 | CODE |
| E07 | [Discordo tests](https://github.com/ayn2op/discordo/blob/976d7584f1a9db706c4304eba0d2b1782ffc4450/internal/ui/chat/messageslist/model_test.go#L44-L113) | prepend selection保持、古い履歴一度だけfetch、edit/delete/invalidate/resetのテスト | CODE |
| E08 | [Dissent test](https://github.com/diamondburned/dissent/blob/7512602b1b10459e0aacb1a96bb1674083c909d0/internal/gateway/gateway_test.go#L10-L18) | authentication failedのテスト定義。回線再接続全体の証明ではない | CODE |
| E09 | [Abaddon cache](https://github.com/uowuo/abaddon/blob/7b3a4ff97ae6490a15adaa0a792ea9225c4c9e51/src/filecache.cpp#L14-L104) | 一時ディレクトリと非同期read/fetch、cleanup。厳密な予算は未確認 | CODE |
| E10 | [Vesktop IPC](https://github.com/Vencord/Vesktop/blob/8852d202a23f7eb0b977e0644f728113362ce655/src/main/utils/ipcWrappers.ts#L11-L40) | sender検証をhandle/handleSyncで共通化 | CODE |
| E11 | [Dither renderer](https://github.com/abilliontokens/serein-dither-loading/blob/cbae1d082370f7fe6f3a46530428eafd74a4a0a9/src/render.rs#L142-L226) | 2bitセルのpack、事前生成描画。WASM fuelの負荷回避。汎用egui rendererではない | CODE |
| E12 | [SereinDPI sync](https://github.com/StepashKA5/SereinDPI/blob/bf112ee86baddf23eee53fb2653e3fc69053d181/.github/workflows/sync-upstream.yml#L1-L45) | 定時・手動同期、並行制御、merge step。サービス制限回避機能は非目標、同期だけ参考 | CODE |
| E13 | [Serein upstream Cargo](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L25-L27) / [vendor patches](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L251-L258) | egui固定rev c61b45f6570465f6445d6fc4251d1395db440223 と vendor patch、accesskit feature | CODE |
| E14 | [iOS workflow](https://github.com/abilliontokens/Serein/blob/d874a22d613fd1254c90a670d045dbba827afc07/.github/workflows/phone-ios.yml) | workflow追加のみ。iOS client機能や動作の証明ではない | CODE |

## 分類・重複
- ancestor-only main: Kyedae、BunsDev、renbkna、dfrnoch、TBNRFPS01、patatoish、projecthorizon993 の7。枝の共有例: BunsDev/projecthorizon993/abilliontokens の feat/deepfilter-noise-suppression=49b9a33741fff44549ae1ecd326269fcd02d7806、feat/gpui-chat-design=16b4838d432147a8ba8fdf336ee8f97c162a0b9d。同一SHAは1候補として扱う。upstreamと同じ枝の例 feat/in-app-video-embeds=f3717c9bed767a07064a3ce109e0f05452bd170f。
- SereinModded: 実質差分だが上流PR検索で「host-scheduled Tick surface for animated appearances」がヒット。merge/同等性未確認。SDK変更ではなく既存拡張API適合を先に確認。
- niri/独立cache/animated WebP/shortcut keysは上流PR検索で同名修正を発見。E03はコード一致の強い証拠、E04は部分同等、残りはタイトルのみ。PRが閉じたか/patch-id一致は未検証。PR検索結果は判定の補助でありマージ証明にしない。
- Sereinender は名称置換の痕跡があるが300 file上限のため rebrand-only と断定しない。SereinDPI は本家との差分が132ファイル、CI削除等を含み一括移植不可。非目標機能を対象外とする。
- Discorust は API上fork関係なしだがSerein類似workspace tree（1704 entries）。git ancestry未確認。既知dsrpと重複するかも未確認。
- NuSerein/Nivra/dsrp/YapFast の詳細報告がまだmainにないため、重複は領域単位の暫定判定。R11で固定SHAごとのfeature ID/patch-id照合を行う。R02/R03の全面監査を重複実施しない。

## 再現・未解決
承認済み環境で GitHub REST /forks を per_page=100 で Link next がなくなるまで取得、ID重複排除。各repoの default branch HEAD と全 branches、PRをページングし、mainの固定SHAから git merge-base、git rev-list --left-right --count、git log --cherry-pick --right-only --no-merges、git range-diff、git diff を利用。branch headの同一SHA、上流取り込み済みpatch、rebrandのみを分ける。比較API上限はローカルgitで補う。取得失敗はURL・HTTP status・時刻を保存。今回これらのgit操作は not run。全fork/PR/branch差分網羅、Zig候補探索、追加OSSの成熟度/CI/issue完全監査は未完。R10をEVIDENCE_READYとしない。

## 成果物
[fork inventory](R10/fork-inventory.csv) / [client inventory](R10/client-inventory.csv) / [technology candidates](R10/technology-candidates.md) / [shortlist](R10/shortlist.md)。実装・外部書込・マージなし。
