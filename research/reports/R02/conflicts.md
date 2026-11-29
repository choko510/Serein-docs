# R02 — Conflicts / upstream tracking (PARTIAL)

## 完全tree path比較

3固定treeのrecursive APIが全てtruncated=false。blob path+SHA比較。base 1326、Nu 1837、upstream 1908。Nu changed 959 (added 517, deleted 6, modified 436)、upstream changed 1025、双方変更 319、同一blob結果 0、相違 319。renameはdelete/addとして数える。submodule/tree、差分行数、意味等価、同一patch、実際のmerge conflict件数とは異なる。比較APIの300件ファイル上限を回避した全blob path集計。

| 領域 | Nu変更 | 双方変更かつ結果不一致 |
|---|---:|---:|
| .gitattributes | 1 | 0 |
| .github | 9 | 5 |
| Cargo.lock | 1 | 1 |
| Cargo.toml | 1 | 1 |
| README.md | 1 | 1 |
| THIRD_PARTY_NOTICES.md | 1 | 1 |
| apps/desktop | 80 | 34 |
| assets | 42 | 5 |
| crates/client-core | 70 | 29 |
| crates/discord-api | 37 | 15 |
| crates/discord-gateway | 11 | 6 |
| crates/discord-protocol | 35 | 7 |
| crates/discord-voice | 65 | 34 |
| crates/extensions | 9 | 5 |
| crates/local-store | 11 | 1 |
| crates/model | 46 | 12 |
| crates/platform | 44 | 17 |
| crates/session-cache | 1 | 1 |
| crates/test-support | 4 | 2 |
| crates/ui | 142 | 95 |
| deny.toml | 1 | 1 |
| docs | 172 | 14 |
| examples | 2 | 1 |
| extensions | 16 | 9 |
| flake.lock | 1 | 1 |
| flake.nix | 1 | 1 |
| fuzz | 19 | 2 |
| nix | 2 | 2 |
| packaging | 55 | 12 |
| scripts | 5 | 0 |
| tests | 3 | 0 |
| tools | 6 | 4 |
| vendor | 65 | 0 |

## 移植接触面・撤回

| ID | 主な接触面 | 低侵襲案 | off/撤回条件 | コスト仮説 |
|---|---|---|---|---|
| NS-01 | ui lib/design/settings、desktop frame | upstream interface_ui SDK + theme/小widget | Noneでnative layout、SDK不足の変更を個別撤回 | 中→低 |
| NS-02 | desktop main、core lib/reducer、API、gateway、UI | 既存owner維持、追加サービスのみ独立 | 全面移植をしない | 極高 |
| NS-03/04/05 | platform video/build.rs、discord-voice、model settings、UI | optional backend/capture/filter + capability adapter | 標準native encoderに戻る、consent保持 | 高 |
| NS-06 | voice audio、platform speech、packaging | helper + bounded IPC | 音声処理off、worker停止 | 中 |
| NS-07/08 | desktop event/cache、core、local-store、API | controller + standard store、checkpoint別DB | job停止、purge、標準store無変更 | 高 |
| NS-09 | member_search、mentions、cache | local hintだけB、権限は既存判定 | hint off | 中 |
| NS-10/13/14 | gateway/api/voice/session/lock | offline fixture + 局所patch | 上流同等修正で削除、暗号/権限は後退不可 | 中〜高 |
| NS-11/17 | model/core/api/ui | 機能ごとcommand/permission adapter | feature flag、write停止 | 中 |
| NS-12 | video/source/player/platform | native player + 厳格URL admission | external resolver off、browser fallback | 中 |
| NS-15/16 | tests/CI/packaging | 独立fixture、必要なjobのみ | job削除、標準release継続 | 低〜高 |

コストは変更面からの推定。実際のcherry-pick/rebase、競合解消時間、ビルドはnot run。R07で2回以上の歴史的上流replay、feature off/on差、patch削除条件を測定。直接変更30ファイル/2000行の警戒線と比較し、全fork一括導入は拒否。

## 上流重複の確定度

- CODE: upstream #1167の `wipes_history` ([apps/desktop/src/main.rs:1376](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/main.rs#L1376)) とresync回帰（L7855）を確認。Nuのcache機能全体と等価ではない。
- CODE: upstream guild-aware mention ([crates/ui/src/mentions.rs:282](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/mentions.rs#L282) / L333/L417)、#1133。local persisted hintsや検索epochは別要件。
- CODE: upstream interface_ui SDK ([extensions/sdk/src/interface_ui.rs:160](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/interface_ui.rs#L160) / L186)。#1042 merged。Signal Deskそのものは#1089 closed unmerged。SDKで代替可能な範囲を先に試す。
- CODE: upstream capture_windows ([crates/discord-voice/src/screen/capture_windows.rs:196](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/screen/capture_windows.rs#L196))。#1168/#1093/#1116はmerged PR metadata、#1190/#1180/#1206/#1139はopen。openは現HEADの同等実装と扱わない。
- DOC: #1178 openのDiscord-proxy inline動画、#998/#1144 moderation、#1154 voice role color、#1059 slash member、#1108 draft、#1175 memory、#1113 frame presentationは要重複精査。#1178はNuのdirect social originとは異なる信頼境界。

## 全双方変更パス (319)

各行は base→fork と base→upstream のblob path差。SHAは取得済みtreeの値。存在しないものは —。実際の競合確定ではない。

| path | base blob | Nu blob | upstream blob |
|---|---|---|---|
| `.github/release/check.mjs` | 29cc1a29c800086439fda9a620d34f8522d02aab | df671fdf58ab7cf7529c7080fc4bdd679b4782ae | 81b82bcda9b4178a7b66c9e894fdc1f6f8ba016f |
| `.github/workflows/ci.yml` | 87116ce6bf5041fd6024ad7caf3c3d68d60576cd | ca56d79d367c297bf77713ce1167b048c8c026ce | e76e0f138970e0f33b08b86066270bb2fd8984eb |
| `.github/workflows/linux-packages.yml` | 280c363560db2a04b26d1cd5c98825e287e3071e | 11026dff953b0883a676d2740850f59bcd338b38 | 234dbe3d6db09f0c1bbf967f8647e500f3012d9f |
| `.github/workflows/nix.yml` | 1f414eb37e6175207e5ebc9acdd64d7ab024befc | b25b669884229cdc32cd4e25a9900414c7de3be2 | 6e461e2167debdf1f65d42f870eee93831a8b26a |
| `.github/workflows/release.yml` | aeb9f48e902d82f34f4cee207ea3fcd8150da24a | f2ffd0bf3c760b450eaeedfd07ec2cc33478ac99 | cd3531c045cf8236f154f48bdc1b438941361851 |
| `Cargo.lock` | cc01ad0c3c4354218e936d1741cf07846ae7c3ba | a9caca7710ebfb0b6695d8099f4973f75f6aa55f | 4806023f33a6beeec0e9b7ef2992aad8de6d584a |
| `Cargo.toml` | 9c2ce863874297c60bd35bcac1d5c5f2e442353e | c483b93f2f605d25a4d83847cf50f626cc6daa1a | 3ae08b2ecbd54536ecaa6b5f5a2c04e9951e9411 |
| `README.md` | 30325e5c217e0f7fadc4c599232f6726c23782b2 | ffb39f4fab159b37433428dc13cc4776f1ae6966 | d77da8289a244efa11327d36e07d2fdd0cf3c7f9 |
| `THIRD_PARTY_NOTICES.md` | 5e46eb832e58f4a55aae52a1066614e172f3047f | a62f44a85d7bae9294df1def24831bce4e81b9a0 | 697eb60bca55e67284c51ee7061463bb7a431b34 |
| `apps/desktop/Cargo.toml` | 4f2e2bf09721fc97e32adb0e604b053cf7382e70 | ea0fd0813d35f2738ca1ca86d62dabcff4379cca | 914d66767c1d378bfa42cedc1429029bacf62654 |
| `apps/desktop/build.rs` | 0af32452e50ce775d9434094cb9afa863b8394cb | 7a81eee0123b3716f39778dd2b61b6055d8a2678 | b6e4296ffce2f906c42d8b8f7789d6e1d920e41e |
| `apps/desktop/examples/profile_preview.rs` | 2e0e0b03f8a6f6eb526e716c1801fa5842e3ab87 | 6acc71d8af43bcfa71e62dd4d8b80f977e44148c | 82b019a6b1cf3e8730f4e9950b01455b05c7b207 |
| `apps/desktop/src/app_settings.rs` | 86f3ab6ce2683317e3a58fe126a96537dedee6a8 | d9370276e7488d3a91471b0ccb3331f979ee8fe8 | da5af70ed76c3c8ab05caa2159c7cac975120cc0 |
| `apps/desktop/src/audio.rs` | 87fa1d19c72508d53bacadf3fe390675d919b679 | a9c80c3907914ac723240e5442b209b508c8d387 | ce299e361008178b4c47244be1b9ee303ab57f5d |
| `apps/desktop/src/audio/source.rs` | 4770547eb17a360573838d81cc298ee13e5a9f9d | b375681490c12f2d92c9ec9520ce013fb307faf7 | fb2413351b925f7600a638d880b3c03c6ad9e390 |
| `apps/desktop/src/audio/streaming.rs` | 2eb39cdffe8c3861088348368a0f131f2e92c22d | eecfaddd97f89003346ecb41976cbe377ae6942e | 7f800918d770c23b0200c269e6a95136e66d48ee |
| `apps/desktop/src/avatars.rs` | 7ed33f0086806dd7208e31e45964ac6c8e3f464f | 937a8a7b44435356fe404fecd219ce6fd6b39a53 | af6ad5f4cbfe1ab0d084ced3169c625a730aabca |
| `apps/desktop/src/cache.rs` | ae97dcd8f912f936bf211fdbb1d6c97f0e6b51f2 | 6f039be92ba414b954d9b4f28901f33ab3e8caf7 | 029e9488bfed4ce0fc298d5ff4fe34b46d526cac |
| `apps/desktop/src/clipboard.rs` | b9743596267c4cb9e8a4997d4816f83106d2d32b | 54a6a7bd85d8f39df8ffcc471446c6a3c4ae5d0c | 262fa394e0bda46c8832aa6fbd3ec703a7d96c4b |
| `apps/desktop/src/connection.rs` | 4fef90a2d1a6d4852e2b303c9889819f5b348857 | 9b00cdbc1249a61df47647a3b5fb645b43de93c1 | dab26e12ebe841f09c1e6f737db5d7b96b3f7b30 |
| `apps/desktop/src/credentials.rs` | 46f9fc9b4960d0e047b088ea216af80f60d8f0a9 | 046b3ad1256391e59a6785a3feade6d163285822 | 6ef2de5629da1402ca0eeb989d16f41f05cbf84a |
| `apps/desktop/src/extension_app.rs` | 6d1188bbc6dc55b0edea3c9e593a2725d7026802 | ea86e4dfd0e478072a0cd21c584cfbab60042ced | 21d850db1d188ac70c9856ad51b273ec620e0004 |
| `apps/desktop/src/extension_bridge.rs` | a6bd046538ea5010f7638283f4194fd71ab6a6df | e39513e7692bad74905b83a867a215b5b3c60985 | 040d02b6030fd027389daa6f882bd1b9523369cd |
| `apps/desktop/src/extensions.rs` | 1b3faf9dc3996f0949c0940ade5bbbaa634bbea1 | 2352c29a3ed577818db39d5aaefbb504377b30b8 | c52b0f30842653a46329ca253c38b8e963ae298d |
| `apps/desktop/src/game_activity.rs` | ffec9591d6838959c177bc65a8e5473691c5e8ef | c1c80329655fce80cf5b35bbf14029e6a4c612ec | be6bef4af9789d67e297d4cdc9428bdcc334eb44 |
| `apps/desktop/src/gpu.rs` | dec19719416438627915a487fe6321137cc31114 | 2a4dff8ef92fd9fe9dff9e1463916757074a2637 | 2bfb99466f622cc48a004ca839d9493f2f8a86b1 |
| `apps/desktop/src/group_icon.rs` | ec1d4fc4892ae2bae47f563094ffa9a2c823fdcf | e3726bd0c6e8d44132b1ad85b2d44bb996a639a3 | 6bf96ad329bdbdb7d8649ccb51ca6c1290fec631 |
| `apps/desktop/src/main.rs` | 0f9a5aa36423d780aacc31b8b45bbb1f47ee8f45 | a7bf75dd4d60834fc64cf76de3b7acbea8009ade | ff683434bb4acc7a3063e5ad5d5f082d637132be |
| `apps/desktop/src/notification_runtime.rs` | 17411fed881ff4bf30bb9466f36afa3867115e6d | d71d086fd9f63159e210965836e298dbac6f8630 | 2854e683891b78ecefb57f97b6c2407441ad2288 |
| `apps/desktop/src/notification_sounds.rs` | b2aa08fc0575069b0e5f5d443b02abdf348add42 | bfdb566c16ecb6a9f7abb9bb7dcdaf24931315f4 | c741f925056048c13025d4be54d34ef072200f98 |
| `apps/desktop/src/post_menu_demo.rs` | b80a37f2c16eb516da5c1404e068f116f1656b30 | 121ba52bdad7882bfc0bc3c55d71cfa24f996d31 | 2a7c992ac1fe1b88bd7056d873d7579042a2f159 |
| `apps/desktop/src/screen.rs` | 7c22b0e9fc67205ad1da0cf65d9121cf673087ba | 401dc5d2741d610c2725db4a69f1d01bada13876 | 08c94274b2c306d07142a303d3daba4825d08582 |
| `apps/desktop/src/server_settings_demo.rs` | f6fbc2601d98e50c262301787bdad3a1622b6c5d | f04679c799300f0e0e58daa8f8fdda4564d823f4 | 19ec8187100886effa7ba41311f63e243a6db5e5 |
| `apps/desktop/src/sign_in.rs` | 61d791e02fa1fa8aef804549a586ef6b85d5fc3f | e817ad3bb4d5822bee23c91809d4fcf708f7a6da | eba4da24962a8dae84c43406c43260731663e442 |
| `apps/desktop/src/slash_demo.rs` | 092df20c80c408ed557e7010719266a2b8b513f6 | 64fb92a68568684f3808bbc3b928d87562b96713 | e4b643e7bb2b9b8c045b85723ad6b8ce7ecce1cf |
| `apps/desktop/src/updater.rs` | f9709e249a1f483a448329bc4f25e6c229e5fb71 | 763d2225cfae4d589577e6944e477557098fd030 | 0ac0ca8764bc0b1a22b1b8d22e027c7ff1a139b9 |
| `apps/desktop/src/uploads.rs` | a3397df19da171dbb51a89f782c8998ea0911476 | 89c4c6b5c3c8790c52de6c449bd245e699f372fe | de9851c0453e17e6dcb878fbdb78802d6e5ef648 |
| `apps/desktop/src/video.rs` | e0585af3cb5140a7bddcb727a575c6ada9b42e30 | d22f8ef9fee76e3d86c128ab18b32b8b25a94023 | 9d58f52b94e172bc97980723c81cbd8109e0a0cc |
| `apps/desktop/src/video/fallback.rs` | c63e8d58b3c1c8be0f0ea7af3ab9ea163ed6464e | 83f00745a1151f51b6f1fb270c48a03e23c1b786 | c6c5f8266b3528b46dd76405e12313ccb2031110 |
| `apps/desktop/src/video/source.rs` | b972be2e1a68482f2bad4afa10dae918fb1a5e2c | cfda88d2dcc390d1b946dbb86235174421f34111 | 80db74b3aa3d1d98ffb0c044af9d7129381ec017 |
| `apps/desktop/src/voice.rs` | 13a29b3aa669a05e8dcabd1f4fbed9ae30e50650 | d3ab1e49118340d3676724f6d461e294273373bb | fe304ffa39def5f07929044ca9c6897805355c44 |
| `apps/desktop/src/watch.rs` | 5ed194c61474ee0c394739a6a3d7486063bfb81c | 71d3f60777df11a2877ea63a9e03b302a156fd17 | 12af1662564f7d0920c7517f52019421c7ea7ce4 |
| `apps/desktop/tests/fixtures/README.md` | 14b75caedb94b074e3001ea6092a281295f6b4ea | 237a331f6808d3861804ede17072f55078554c40 | c5f1a924fe29ce142a017854ad7aa3e9d584168d |
| `assets/icons/README.md` | 4976f897b415ffb4fe408f26446db6e57d7c203e | 39aa0f01dc12d2abd1769788056b4c9c6b0d9fb1 | 0b6bac5bcb16efdb2a6e135609087f0499b977b7 |
| `assets/icons/atlas.png` | 92c293968f98149d989227ea56e763f4ea071ad3 | aea7c9b153b6fb90775a9dff8fed38f7fcb870b5 | 8144bbd7bece9c0ddc44a8917b77881c579a5dcb |
| `assets/licenses/dependencies/PROVENANCE.md` | 2a59a2624a4671d25eee27aeb0d0a746e67666d5 | 715f8d56d3dfcae829bedbce541d20690f9a3116 | 967050a12ec2311c0a8f7b322375248539cbbabf |
| `assets/licenses/dependencies/overrides.json` | 584e94ace3a3116061d5356171fc43e98f680bb8 | caa7b18a6a80bc8bcb437ce27fc1fb86b565f9b0 | 6b3ec69305429772698c004ab0f6b9fcd9d9657c |
| `assets/licenses/voice/PROVENANCE.md` | 857bf0ca2e9c03028318ae3cdc681e8d28b90fc1 | 12fd186ca9141d07b42633df2a5994493bc08588 | f185f2a48454987e63294a16cfff9b241b31b907 |
| `crates/client-core/src/application_commands.rs` | 0ffe4bf67cfe7bc48e45ff4de061f142761be633 | 88f97989b912a493852321faea6dcb9c0517f87b | 99ce7bf59cf5a60eaaf61e31acf6d8ae7cae6216 |
| `crates/client-core/src/archives.rs` | b5e882445d1026b999ddbed0aebe84e580fad9a8 | 67822240e04c859a5419b9acaf6e1d2a41622eb5 | 969fa35fcfce8f656b15c6842766fddcfd7b6612 |
| `crates/client-core/src/auth.rs` | d5bb6141b02cb1b651146f00e77d116d837e70b9 | d5d006c4f2ad99fbcfa5324e2e18738b732d36ed | 8d8e860fa708f88a84473be101722821515d9c0b |
| `crates/client-core/src/channel_actions.rs` | fe4251ac9082b36e28d3dfd62c17945caa7fc4e5 | beff9d103230a132ee0bd73be23e14618bed908e | a68be38bc78f8f67811bab8fe3fc248c54051322 |
| `crates/client-core/src/forum.rs` | 2f6c148eeea18db45da89c41b58dba0694916bf2 | 88b821274d3d09309dd4e5644c8291ba6265715b | ec3ae0af8015f016421865148eadea09d75c6c9e |
| `crates/client-core/src/gifs.rs` | ee4f675096903ea3fc9e03b54bd594f89a1ab57c | 475ed2a616d279568e140dce553c078cd9ff12cc | e84aa38a85e0cfddc8cdaf3f5b15f4eb7336d442 |
| `crates/client-core/src/group_actions.rs` | d77d06f839fb17a0a7824ed80410f673c87ea3fc | d21102ee3c9c150ac9b8e49dd33d694e7f54b804 | bf5c2dde4203316c967785fea60d11af4f653bdd |
| `crates/client-core/src/lib.rs` | 66b2db1f68e05bd32598d3f1cdfcac0830670314 | f1590d10e91e032f9f3dbdcf68cb97f28f5fd5cf | c82d894d1ae1b6c694a7e81cb08db3fec42e5bec |
| `crates/client-core/src/notifications.rs` | 835fcffbc714a76c81f5358eb6f208b6dbe0e2c0 | 2ae914cf6bd019c38ab6080721f4aed1d9895fc3 | bf33a21ba4e1264a6407925494eebb69bd064ff4 |
| `crates/client-core/src/permissions.rs` | fd07cb2dfde98e5e89387af8fb6c0c458434967a | bdb38ed695865fe0ee1fcae2d420ac06cb6bc241 | 281e4bc24a0ad05b1dcb1d3dc9881f4f41b969d1 |
| `crates/client-core/src/permissions_tests.rs` | 994142ad9a7a78edeb5a910177fd436e0317d51d | ea6321dc531cbe2f60e9b0c8452a998fe9fd5992 | 22b4fb7d69c4fd66e68640df9e04a06c3500bc10 |
| `crates/client-core/src/preload.rs` | 9442fc30bee11ea97a02f4eb2319ef9d78fbca0b | 6cc0043d02f2e0124d01d354ce8994587c54e03b | 1df98c81efb13d95abcb5e0b8408b34153264ecd |
| `crates/client-core/src/presence.rs` | f74153df8a29bf386ca0846ade4e45ad2888c574 | 75e4f38dc4caf27d1256da99659f034d4d128502 | 4d040ecf2b445560f7435d9626579de4e085856f |
| `crates/client-core/src/profile.rs` | 160f82febf3fc41d66d2d6a39264b6460247168d | 603a9a74d7fca6d6089268458b0ba60a5f51b8e5 | 49c395d0100c88d0abf225d2b1ffb555a43c18a1 |
| `crates/client-core/src/reactions.rs` | 32906511ae4c07c08c178e85a8ca57211c7afa63 | 8b9db96c01255e03b4a78c546f1c146e2fde21bd | 8f10099a6c72c9558ea00833b2d2e241dea4abc6 |
| `crates/client-core/src/read_state.rs` | f553aacb4c83b0b566fb4b8d9db98f383249a58b | 7b0fa4e5f67e4da9ea3936f2ba657bb50b33e1b2 | 3552427b9b8fc2aa0f127ccf2fd853c063631c6f |
| `crates/client-core/src/replies.rs` | 511a3a4425653c51e7559811abc00f5eb7921515 | e87298f18c35b9c1c183f854e01afc49507e794d | 869051362d2665be15044c5e29059d1e6e902707 |
| `crates/client-core/src/resident.rs` | c7c1f44e88cd380be55ff349e426c3967e4f4db7 | 42efbcaa0176642bafcae5ed6baab9465f42b5c8 | 3f295bbaacbf4765ce6d8490e36289b1135802fc |
| `crates/client-core/src/screen.rs` | 43f0987c7441c9dbe3db3481a7f9dafc2686346d | e776a52aadc4ba2ad1fece3119007054567d50b4 | 274f66a10c18683e98b7c0a06fa8cb0fb525b11e |
| `crates/client-core/src/server_actions.rs` | 057743cbe442aa0bbdf340da345cc14212b8fed7 | 7f223346798b9bf8ffd4fa8f9a2f9b4b3702d2df | 04b82a42fbab9e96b9caa56076ca831306c95fba |
| `crates/client-core/src/server_admin.rs` | cb3fb2ba1a4f3e9aa7750ff2341d8e5abd5a6287 | 618af889bd0449323945d563408a2c45f8e1776a | bcee8b2027b547231d74e68f36f29287ef019776 |
| `crates/client-core/src/server_audit_log.rs` | c01a9f248e4ba929669ac410b2be014cc04512a9 | 33a1e52e7096c5f1d0943ac25b9ea5b9f29deed7 | d0190e75f02674ad72a44e783824ad4d20574f4a |
| `crates/client-core/src/server_integrations.rs` | dc8ce609b75829b65c81f3489517644fff32d056 | 96a8166e67be191971e70bc228ff807be82c12db | 307efe5e7b2a22c1939f99da3f6439f45d5066e1 |
| `crates/client-core/src/server_roles.rs` | a0cafd1073dd13d5c7e9d78cd4e7cbb90b94c4e4 | 1f40ef1a65ae71dba3bd0a62f2afeedbbfb54f1e | 0643e08585b480eeefee2aa3883d3b8d51466dff |
| `crates/client-core/src/threads.rs` | b980804a5cd75cfb7bbe27fe2639c094b9f7e2b3 | 6260e0a3f4ff5be340327d403e344ef8ef44130c | b3dba6f8182384e95410218e182e57543a95cfdc |
| `crates/client-core/src/typing.rs` | 64faedb1e7e16469768002f9cf282b57a3eae45d | 59581bad8402f5381518a9a4576512e1b8c804de | ccd811b3a66027813def06d4091015fa80b7c502 |
| `crates/client-core/src/user_actions.rs` | d59a2a20cd5135b744d2ae30d6a23e6c773b03ff | 45ae0d9423c594b728d57e5e9be578ddcd659253 | 7d9d570cd4195bfb8c71aeabd7d35820db911f94 |
| `crates/client-core/src/view_revisions.rs` | fa9997193c84f56af863318aa094debe15eedb28 | e4fedd217e05f1d4a761c3ab528516c3393b67d1 | fc81d4ff64297bce97d760aca069d7d7b957b45a |
| `crates/client-core/src/voice.rs` | 8a2f9c6844231f82aaba603c5fe8d94a35830f9f | b810c753337f12fe3f5221b2d2702fcdbd0ab165 | 01e7f40386b16aee15a8d2779f65de89ccabf45c |
| `crates/discord-api/Cargo.toml` | 111346ee7832d4ddc2103686e9cc0527e0bdfda2 | 34354a1425639d2d101fbdb7ea9ed0caed4e400b | 18e58e5cbff8e3d417c061f806d58e3a5a4d4376 |
| `crates/discord-api/src/channel_actions.rs` | 241eee517ca0831fd5e3b74568f88e70c897e8a8 | 204d6c93c51575e07540f3e76f56a78063e3ccfb | afb2b4841e7dc48f1a7abe633a0dccbcc1e9fe26 |
| `crates/discord-api/src/forum.rs` | cd66d41a66951d12c67c4eefeed49a6cd28f8d7d | 2c8c1867386aa1b8650c61ca1f63203d8ac4aba2 | e461da87572a4476f77e8bc1766adf94a9bcbade |
| `crates/discord-api/src/gif_favorites.rs` | a08a48dab6646ee986768bfef95bb59f1da9d84b | f0299464b7a3b6244b0556af575c3fcdec4c00ee | 06b994a5dd781e750a93634c116e538f6c21ac89 |
| `crates/discord-api/src/group_actions.rs` | ebb12806639614457809b783c55aad89dcc4f6a4 | d29afb57fe8ebd8dcac4e51437dcd7eddf9bbe26 | adc4876b4889c1d93658a04271e655fe33403b2a |
| `crates/discord-api/src/interactions.rs` | 4526b1603271b82f030f87e1ee65ef55f5e5494b | 69f42c49a1a33107d36a2e82c0ca60b2ac8b2cd1 | 37b875f6d2b7cf38febd07e1c70fd8d791cb8791 |
| `crates/discord-api/src/lib.rs` | 48b2f630d0e85fd91920a142574c9f82212d27c9 | 553987a5070d65522ee8a752e95081162c60bfcd | 2020a4c07272b816f8608dda5659b0b1a165e806 |
| `crates/discord-api/src/onboarding.rs` | 8974e9ee0b050f999a18cf3f9e57b3e90dc88b55 | 7938290210f34e4b7da9fc1cfff2d221e6b36999 | 858164f3a0efcb8306c250ed2616abf18e2c04ee |
| `crates/discord-api/src/profile_edit.rs` | db3ef8fb705c594e130375ef65b0b1a0147bfc34 | 98646a4b8e84ad0f22ac839dbfea96fae32920e8 | 53c27ab6714b624ff87e4d141fa54bdf193da8ad |
| `crates/discord-api/src/server_actions.rs` | c8c66b75ac476ef7b031b4b5afe03b43a32a06dc | 57150fafc0a5597762c056c7a8185c24a64ead46 | 355bd72830d1e04d9c8a66fafe65bac1a33dc8a6 |
| `crates/discord-api/src/server_admin.rs` | 7604b1a464fee19db9694e7cd8b275300a417449 | 5b52a5634efe88aad1fa38382cdfc939503dc2e4 | 5790ae04917b059803dfa8f1fcd825108564cb63 |
| `crates/discord-api/src/server_integrations.rs` | 13ed2b29cda123781652fbfeab10cef45ee10ce6 | a0afefab8fe81da4503f5c47bace7242a72f31dd | f8bb9f0926e22fcd345db94f0451d34dff8e005a |
| `crates/discord-api/src/server_roles.rs` | 65602debdf799c905927985d118715ade2e52f29 | f328fb2c66a816733868f0453876092d05cf6e01 | 6e9e03dd77223cb07a7d8330cfbb14c3caae8b4d |
| `crates/discord-api/src/upload.rs` | f339814c35c26e870f5c3b3b15a3519d5044f5de | a3e9055d5f512d67e86556bc5af35ac9ced5d3af | f40e6eb86402b6d0af212d792b2c1ad9ccf026c1 |
| `crates/discord-api/src/user_actions.rs` | 7596c485a69d1f460d9e5a062d19a3487eb55561 | c0f3cb59d497a79919a46a3e723b943b5a441bd9 | 7bd2f4715763fcb8e99e2c1d5adc7cb175f8dc7f |
| `crates/discord-gateway/Cargo.toml` | f941e9c43b066db0964088eedbfb06fa71d229ec | d656518369e20d710a43065646ec5af17fe74f7b | d8e10e08199c7f0a91182db801b253f6c0b3bb59 |
| `crates/discord-gateway/src/channel_events.rs` | 08c9811cab11b72e1d1bc37bd7362776eb389435 | 5627cf7ebba1d4fbec645970d716e6e649be4b1b | 2964996063db1b8aaddaba6a0a416278771cf50d |
| `crates/discord-gateway/src/lib.rs` | 0199447c5d0812cff1e4429b7d1ba3f5258b1183 | 38b37ee7ce85ff09bbfd12cc2594f3a794647dfd | 130df0f5b077ce7952546d8182161e06de90725f |
| `crates/discord-gateway/src/presence.rs` | 2aa872a2bd339fd71de791399561c4a126d7ab25 | fa9ee59c65e9d29cb10fe49979fea01eab453a31 | d5f0ef8e104770e11dc58d3c63717b469330a427 |
| `crates/discord-gateway/src/recovery_tests.rs` | 699473ea39d346c00230c1dda4ce3808e2fd46ae | 8d7a07b7a2369ebba18e74c0f3e87ec0af25bfe4 | fef480f17ae9da3f77d065b5a30e5a066e25c1c1 |
| `crates/discord-gateway/src/voice.rs` | 7f1b1cff1f4bef77d60881435a23b740282386a3 | 3ead0a2920a6633de786c406fc07682f32b35398 | 1598e4f55d8c1e0cdb37fa1f2f4d5c95cc248273 |
| `crates/discord-protocol/src/lib.rs` | 0e2fc8f5a35fe3086b5692ca1a781cf6938cab1d | 2efa8014a7c6689dd9fd01eb8220089f407b64f7 | bae517d31519f1c2bad0f0f301b628cdf445c883 |
| `crates/discord-protocol/src/notifications.rs` | 881f18d7d026f420b330570c506497ca827f7ba3 | ac49c0aa3fb69ae8c6c1fec905679154fce9c42a | ee7f8807dd4b0d2b825b634f83804188e5084ce1 |
| `crates/discord-protocol/src/permissions.rs` | 6141be65e1ffcdb3b1871bfb392f52ea016068d1 | 8ab59336e74d8a8f9fc016feb875761be65a3e64 | 5b317aad4bc34102a9315382e3ce88a7b9f8d4fa |
| `crates/discord-protocol/src/reactions.rs` | 1a3942a2a28a44848f409294a23906f5325b4298 | bfb94fa73f0bbe407878e2175ec86296a796395c | 5f6a3a2f3ee8b5b471d9088c7a1fd4090cb68cea |
| `crates/discord-protocol/src/ready.rs` | 6f304c4b9455dbf636efa5a1f8be34c7f1170a97 | 73fb19c3f003b3b6a71090d96cc77305cfaba4b4 | 3a6d0a8d2a6f62159b6f944f13cccc11b3054f96 |
| `crates/discord-protocol/src/relationships.rs` | 739eb376c3b564bc8e6980be7723c78d821dfe32 | cc66ab489290e8cc565b94fcce2af9db438fbe2d | ecc128280244ebc10a125225567dd2bf5d8c7a79 |
| `crates/discord-protocol/src/server_admin.rs` | cf07d59347ac6430fef6a41ec0fa437b37af93bb | 4cd878c2ebb429d3bdd5b79864eb3865d444048f | 4b7377cc18d67004958c9811c54ca3dcc13a8120 |
| `crates/discord-voice/Cargo.toml` | d4cca54cb719c2bc0edff62ef75278cfb374313f | 4e11993e17a4630d1b5d00a1603ff20c8f685e47 | e0367fc7db49d74a22ab33f7adc6c43150028f07 |
| `crates/discord-voice/README.md` | f1bba892b1734c1cf6b60e2e1354b4477dc6b9cc | 157bf331f1635ff766f472df4cea81ccf0e186f8 | 4266c05b8ef0d5a27098ce10db86e2c1c92fb6ea |
| `crates/discord-voice/examples/camera_format.rs` | bdfd294fee2ed7e3b9832e38fb93424ab13dcbd6 | e947cb2a86640634e1f118e50458c6eb7fb7d1d8 | ae38344a3adee585bc0f6ca1ef7b46e2225ebc7e |
| `crates/discord-voice/examples/echo.rs` | fd46abd76a294bea45afe00896c4c8e129bc73e3 | 313e9cc0082a9c4e65bee0853a35d766c0c7dc06 | f9d44f8a7ee51f063e6dcf656751e7b49d4b28d7 |
| `crates/discord-voice/examples/linux_screen.rs` | 0efdec758ba29f3e3ecfb50660b71a40d19ee66f | 490e98d30c8b798f3ec14b4baa84b0e7da280520 | de47f3990ceb9abaf21e774e4b72940ff2a4b485 |
| `crates/discord-voice/examples/stream_playback.rs` | 4b3e125398ed55254952b2ecb9869d4d20ff7c52 | 7c3e1dfa2500bd9acf8cc5f4bff38d112d6dbbb4 | 9599ad49ab9434ce087a31d668135d003931c8da |
| `crates/discord-voice/examples/video_interop.rs` | be1968f36200030669c32113bfc198cab59f7d0f | 6e7fd6885178ee5f265cb0319f171fabee88fc7d | 52d4ba389c4e6696f9f8cea7ca98c9467fbfa85c |
| `crates/discord-voice/examples/voice_diagnostics.rs` | 20be5c674336d6f9299b074cf9b9d7e5e07e625f | 160f6c399811f1ecacc62e3d9a4f3031cb48611f | 45e1082b7720b1f74f0bfbcaa278985f99c05fa0 |
| `crates/discord-voice/src/audio.rs` | 43f279e2a106d308984eab4db749c1f2d5829d90 | a968ac3a308ae58a77c2d4df8581a7d22da24678 | ef1308c1ceb96b7e03636fe0b40e5d30be5da314 |
| `crates/discord-voice/src/audio/echo.rs` | 0354e82996912beb7244460aa45f2741a4c20a0a | f6ca1b42119ed08fdfbee70cc02c3a8a3d2ccf21 | 2ed4a6f19a50aa9653c0743bad58eb9d75cfcf58 |
| `crates/discord-voice/src/camera.rs` | e1c6162be4909d13e663674ab80563620862a1ab | 8670ac3354d9e406376523f572c5aa9b53f21bb6 | c16422e682208593a1088a8f4d01c1d34ec45f25 |
| `crates/discord-voice/src/camera/encode_linux.rs` | 48f550292eff4d6db583859acb718f8de4d975e7 | — | 3f0c71576860a5355c4361385208288be9fde4f2 |
| `crates/discord-voice/src/camera/format.rs` | a1f16f3fb802ba4d344a5a04dd42bcc48a0e222a | 9b6d13090d22c2318bacacc32044c85414c182dc | 474c9cf35c916beeb350a7883ba4d9309257bef0 |
| `crates/discord-voice/src/camera/linux.rs` | c3c1a78d9fe010fc31453aced644cd50e0732523 | 0d15d0591a23c9e39dea5fd2ebe25006e49ade91 | e484668f1d77189aea4690e6bcea22ce59499898 |
| `crates/discord-voice/src/camera/windows.rs` | 529fc23d4b73c84a7ceea18b07c46f7a86bb0198 | b79af4e480331eea3b5983c75fcc76b9ad404e22 | df73c6fba27337da13d127190fe2d7082837c9ea |
| `crates/discord-voice/src/camera/windows/directshow.rs` | 050b0759abfc67bac7532cef032de6442667d741 | 00bae1fb37dfa6dafc5fbc52186aec13434b04c0 | fe9386fa00c774a4244cca3d0919c6742f115343 |
| `crates/discord-voice/src/camera_video.rs` | db5612f0154d10474cf2d311898f8a2f7222d473 | d1b8ff4c1bfda2db3bf5f1f389ba38964421a5d1 | aa92eace41321f2316c915cb4126e090220c3200 |
| `crates/discord-voice/src/crypto.rs` | 414a3423d6b6dd7dedf0541bbb1099e6490197ec | 18b4d2b846fdee786e36e02231f97dc10bb8a3c7 | ceeaa31646b876bedd45736325d6e15cf11ce786 |
| `crates/discord-voice/src/diagnostics.rs` | 84d0d17fcd67fdaab0c6ed9e0f3f3f0186502fcc | 49b064b4787311e679e7fff29af88381d3d71814 | 47950b3af4d9e03dac0f5812869c0ad4fa0b37c5 |
| `crates/discord-voice/src/lib.rs` | 1ba382a3adef970ebc55886bbd2d9a863b2e2379 | d739f4d826e760b846858fb9f30adba93b59da68 | d993363cc1d5d666cb3f8814e7f4eded620c1c1b |
| `crates/discord-voice/src/mixer.rs` | 2fe374743336cd8b5aeb88c1c52705c819024b47 | f0cd7e59b08e22455aad46b097fc004bc29e0250 | 718d7da4afc9ae1aeb5c3d35a73a1b372b039a92 |
| `crates/discord-voice/src/screen.rs` | 4e6ae75cdc01ffa400e637808f54d8f2b6952943 | 6ee014296d05d4439b2a24632496ab39b00d5a47 | 5c3da67f5b961085ecd5c0c77e88caf4e21745a0 |
| `crates/discord-voice/src/screen/audio_windows.rs` | 217f75c34206c1af70ea0f2969cbeddcd7091dff | 6f9c092447c2e63daf22fa09dbe30f50dff04bae | 7dfabf1ed78dcdd86f78fbd71205e38187539c75 |
| `crates/discord-voice/src/screen/capture_macos.rs` | 84321c365e883d4c812e8ff47a7257448554fd86 | 0368feaf7f21cc70a6d4d9ad98c1e461dc9678aa | 5c7f3f2df8105036b5e3f15b661a01d6fd51181e |
| `crates/discord-voice/src/screen/capture_windows.rs` | a69d258627112cd8012372553bd8df89ed820d2b | c9206aad2fa3a40d6d5a6062a7c9c4b4442b32ec | 23a263dd441282bfcb95607eb3763ef029b5f7d8 |
| `crates/discord-voice/src/screen/gstreamer.rs` | 6e0b5a4556cff1f98c259248ae2af6592346b44f | 1af7d694e8d40772ee6d8b2fd0c10e9b49c06c7d | ec0f93c983b3c74289393d180a91dd8c6cfaa2f1 |
| `crates/discord-voice/src/screen/linux.rs` | f00d25505210cd243b2c5e0cb59f8e01fb15b1ed | 83fa77db083f98a281d3d24606b02cdc8f989792 | e4e72bfcbb6d99e389ae6456b7eb79210ff98a1b |
| `crates/discord-voice/src/screen/portal_linux.rs` | f24a5d0ad2911e328f362059442149502c4c6513 | a8178441d9ed6f83685460691d665fc83dfd9bbe | 0ebaad9f5f3958bd757b24addc53eae550827be7 |
| `crates/discord-voice/src/stream_playout.rs` | 45b6d76392757dbc7453d3ff6387cfd9a3b28adf | c2bf9194e2698b73409363d029a5f908cd5361e3 | 44fa5dd5e9f5a5ebf3234e2315700c28037242cc |
| `crates/discord-voice/src/stream_sync.rs` | — | c753cecd1b094dba32dfd1caf54e0fb077557bb9 | e7b8487d8d19418464ed728a5568520341419e53 |
| `crates/discord-voice/src/test_stream.rs` | a1ce5ba6029c23f25f093c6ddb5859ef9bad4b5f | 7a23de299431c3cd77624682be2d5b3ca5baf1b1 | 9c86b07d37b5db6883a7508fca86e53cac4e11b1 |
| `crates/discord-voice/src/transport.rs` | b2b682df660d5b84a90c2b6959776c4c21490f86 | c404698008a19c608cabdb0e45cdb2cc2f16dfaa | 75d5d87e3f80d118927346f8ad991f03ff8290a2 |
| `crates/discord-voice/src/video_encode_windows.rs` | 07928274c34658682e6be020c3d348d415f4e710 | — | deb402b3e50682798d4959921603ede00d350faf |
| `crates/discord-voice/src/video_receive.rs` | abeb7346cfb6aab9a0253b520b6590de9a17bd85 | eb3ff06a98ab3382c167960e8f26d25f8000fd61 | 79f796b75ef937c73ea33279b45545c0f48d1c1e |
| `crates/extensions/examples/sdk_check.rs` | 98ad4d337840aba1e0a746d831c242576cc770a4 | b7a88abc24957af8c14419ded18e9dc9d0fe2e2b | d694c6241ba1a170740a413096c1877891761c94 |
| `crates/extensions/src/app.rs` | ec0f1231cff3e29d66cd62ee74ece8b698c3c1cb | d1c23b8c09076be9323ebecdf278899832fdf9c6 | ca9b0e1e359d85330ea262414f77bf1edb9a07a5 |
| `crates/extensions/src/discovery.rs` | 56adddbec797a1601ab08beef97eaedb0ab6a8aa | 98411c4d143e0047998d2e31ae43b785923ab8f3 | 53e4be1dacb0a674e7d8ad34c8a79dd16d52902e |
| `crates/extensions/src/lib.rs` | 09f84387ca46d7797f62a67bc5ec4ba9d09d239d | a3cf3a06e62cd320a89b7b6ff818e39513ebd528 | 44d54ae9f75fb3b6f77b2eac6e4c14a6724a185f |
| `crates/extensions/tests/app_contract.rs` | b12c351ba5f3f1de4575ef7f41196a6fd0951c6d | 7c6790acd3f8ff8c34fcf2391e329f0a05f03425 | e5ee76dd0a126cde0a963772a832e69faecb8da1 |
| `crates/local-store/src/lib.rs` | 357d1e74011e4165fe806d8ee29dfa7b1997ca8a | 41b10b874da900096dd7d77da787198be248be60 | 6edd564cfbd771ed7d8e7fd6989fd909e457062a |
| `crates/model/src/attachments.rs` | b43fac9ba1b3b19b7e2627442dfff054817ddbb6 | 94aa5b7873c12906eaeed15469f02f06be526b8b | 24a787719837df8607509ed2ee9ab8800f6f7072 |
| `crates/model/src/channel_preferences.rs` | 69ab52c3301a5f913121a20b524ec3f0dbc31a65 | a3034a89ae83320390dd67593fb79ad70bd40c28 | c97699c0fa544dc5fe9d7537c3dd42dc63bfa060 |
| `crates/model/src/cosmetics.rs` | e410ac80a64c8f84fe2f85e34245834bc89d22fa | cb7b041039430451ba1a87e970633bd696c93f0a | f7a7d8baba444493e4b30757b82372cd20675018 |
| `crates/model/src/graphics.rs` | a49f0788447890e3c75d37feda04d6f4e56bfcc1 | a151b3b13f680b357d52b5ed93c5447a574a3033 | 4111f8e6772bd3732148f2e85ae841f241b29975 |
| `crates/model/src/keybinds.rs` | 429bc3eafc155a86cd2f79a0c24ec943325c570c | 778e8d5dfaa6944eec577e491edb944122541e79 | 1ccd43e904bd741c677794ad8554d499248974af |
| `crates/model/src/lib.rs` | f2a4b916829cd656c0cdb4a5132f6c8870c36281 | 12713afab2e66c39e0de30fb2a8a583e809a005b | 7768b9bc001a0336d483d6a5744ab90bb63b0034 |
| `crates/model/src/permissions.rs` | db1a58a33b282447fa4bb8c55a62ffb895ef1651 | 834c6700f2426e244811e472091cb58241bb06c9 | ce9f3682846abb7b2f7a5f9a3367d9dc288fdbb6 |
| `crates/model/src/profile.rs` | 2c41f20680538ecb6687850de5146a8d6d97afb5 | d2376a495a04ff1caa1d39767ed265b3ee128229 | 84748ecee8013b2b781fe4bac0ad66978acc7d67 |
| `crates/model/src/server_admin.rs` | 9abca0fc8f1ce0351dbceb96618a96f3cb1a4a68 | af50aff02b48b62f30b74592ccd752d1e443f6ea | 2dbd46eb29b04cc51dc0861d90bf490ebc297acf |
| `crates/model/src/server_roles.rs` | 6eb818044f3886ef121fa3a5c41917f78a80e34a | c54f56de0d833ad698b2eab4e142510178b4a4c3 | c378ccf72449e1c4f58906c03d733ecd83100a85 |
| `crates/model/src/system_messages.rs` | e378dbe7cbbd01902287fc0d62b845bae58cfa2b | 43150742297e6f9d57b533d84eec96f3e8f4888d | b4512e6672b1628c0b0ff9091ded04a3fbc369bf |
| `crates/model/src/voice_settings.rs` | ff9ba2cc8c669d7d9af472118b7d39dbd90d8b74 | 31d5736a7622353f545802a722b101da98d124a1 | 3fa211187eeb8326801aecf2d8514d25325d3503 |
| `crates/platform/Cargo.toml` | 1de6a59df0da6eb155112e3d8763b7a3259f0017 | c4c8f3bd085e30a049f5fec9e861a7f38d6c98a1 | 59316ce1a02f5497643b219bd760316de8ca5374 |
| `crates/platform/src/captcha_linux.rs` | f231151990413c28856a72ca4cdfd5e60d3c839f | efffcd5a461153d385bcbf99adcc64c7096e9f10 | 6a293f71e1e72ab8e34735b834869119b2cc0dba |
| `crates/platform/src/compositor.rs` | 6d4a104295261968e8e199e05754ed3e665c5a68 | 608120b0f4fc0042b3e65e4b39d7b0372a939500 | 005cba079691a53c91d72c6da3349abe36081902 |
| `crates/platform/src/hotkeys.rs` | 5ca3c19c2838ff24bd0cbc1acbae806614fd8319 | ad130a7f364d2cf8a39ba05f51dfa5854ffc48b8 | 6143da4a746560e889e3fabae9b1649c12916f23 |
| `crates/platform/src/lib.rs` | 5aaf86b62990cd121ee710aa36f8f44cb3f26ab2 | 76cecd571b5326096275e42d8182bf8cb5286f97 | 0c9e202a912b381b8fe11f7da470768ca98bc7ce |
| `crates/platform/src/login_linux.rs` | b46cce54294552bea48f1bf3509367371592b009 | 1eed0e057edabf3d1ba09d62ff3cd69df5438618 | 9b1b4fe986c8ef63f1cd0ba8df3b9f462d1f7107 |
| `crates/platform/src/notifications.rs` | 682d2756fc5e2519217fb49dfba740fa2223d5d0 | e49aa11fdcd77949a2aa9a42a0107e3aae3fe200 | f7f30c79360db8f68404042babce493a2e6ac4cf |
| `crates/platform/src/processes.rs` | dc4dcdebddbcd5225af228e36e64e7bbf0246796 | 4df6e49815d0c7f79e9d9e4855957cc486fcd31f | 9c8ad77739c9b7172c94330269d978f2db81922c |
| `crates/platform/src/save.rs` | 0552d600a7915967ee836607467afbe5786d303e | 65049bb0560319138b5f4432e091c92164acd160 | 3d1f3fc93a79bd393c2f449e6fd7fcba483ef54c |
| `crates/platform/src/tray.rs` | f24990008f113fe00cc88c2ae834cb065ab82e3a | 2f37ae239962f4453743bc28bbc069307571c5e2 | ac9cd1823cea90fd7cf16ee88acbd2129be9de4f |
| `crates/platform/src/tray/linux.rs` | ea6e34c3496d1c624125cb3f27a5b97d8b4d1c39 | f480b94171c757ece4ec28484ccefd52152105d3 | c5fd01b19565812d48ed217e5a103489a499a56b |
| `crates/platform/src/tray/macos.rs` | 682f51d7a592669850568c065a91168de63b16a1 | 6386a1665bce64749b2f231767587f4ba4fc369a | bba6615ad1a209b484f180d27a8cb93ab10d69a7 |
| `crates/platform/src/video/gst.rs` | 60db5298276d4d613fcea0c009320698378d32fe | 51d4d004b1822536ae2e895693ad02820c4b9723 | 3102c9d67828a1ee366c8b337821927d88b585cf |
| `crates/platform/src/video/live_gst.rs` | aa8a41cdffc85e2560112af9f9b636b4dbd1176d | 296cb8d980cc10364be3cdff74cf06335fc027f6 | b3a2bc0c6f5773359bf24c47d2e176bec296a2ae |
| `crates/platform/src/video/live_windows.rs` | 03e3dcb21f0c8387b593c865e41e96ac60e83ebc | 6fce58fc2c8635989c8af4cebf266d53324e4bac | bbb2828c245c5d08353edb8b5d6ddac8f9bf4113 |
| `crates/platform/src/video/mod.rs` | cd441cbf410fc1ab579748b9a6cf513d77f0511a | df3646b32234006133e3cc057a509c1204af7f72 | 87a09b0987a63e3699424093534fd4cf5fd21bef |
| `crates/platform/src/video/mp4.rs` | f6678f156a334597adcd59597ca097dc4737fe02 | 45092056c03f694dfee03c2c96ffe701ff64d792 | a58733dd3679851ea9522bc214176c42e9588d3f |
| `crates/session-cache/src/lib.rs` | 2fd73adfeb4b590e46912c0ff04de75526adff29 | 33c8c422d686d98b7d99aca2090d734314df109f | d20497ddaa942dbc33b32402f1ff8f862e5e1d94 |
| `crates/test-support/src/lib.rs` | 1b7961f626632681890a5d78b062f956fb384eb5 | 7fd0794f62241856e0ff77683f4ef2a38a3f8f18 | b75266f45de92f822632403ec824e93511543809 |
| `crates/test-support/src/message_links.rs` | 5bf3ebdb3b5d5ad05e8c41b22fd3bf25a756ed0a | 5ba8a66d41828741a2d2ec70b02fa2fa76e58d80 | f090bb7263e3b16bc3ca4c261bd439c19da19ca7 |
| `crates/ui/Cargo.toml` | dcf5c725922b5c217cf13131f8886125c72078f6 | 5fe97781601736fbe80cd3d99b2172e80b6ea9df | 836ea8346e51e8cf8d40d40462d61587f52f7843 |
| `crates/ui/examples/chat_first_paint.rs` | 10284daab9ca3d5381abedfe2e38ee015e8362e9 | 590e7777a949bc48c91fbeb7269fc7e629951c7d | 4c105af9327f044d61d0a1afa606575142eb5827 |
| `crates/ui/examples/thread_member_groups.rs` | 0cdd5536623a0322dfc927df5b65a3654819b245 | 2b6fe4270bf7da646a331dea9e532839bd41581c | 8c823010ad443759d98d32e69393684d143cf2bd |
| `crates/ui/locales/cs/main.ftl` | c74174cd28adc7396fed077bc17e4a4027538db9 | 9f84ac5951600bc86acfeb53586e6defab1b6b38 | 698e21d1ba8b825fa2fb2b6e7965f72ffa40b52c |
| `crates/ui/locales/de/main.ftl` | 8e2cf057ec62fc5e061c0a1387842bf3d146457c | 0f0c971b323d60d219754ae4263bfb32d759e62c | d003ac83702795ad13f8c4cb460d9dc8c4dc0555 |
| `crates/ui/locales/en-US/main.ftl` | ce2e68b92b0d0225c7f82b75dbf5141c4a116105 | 2167998b2a3b3fdfb4a4437990baaf557c5bb8e0 | 9a224e149b5377d0c059794eda0b8748f5831119 |
| `crates/ui/locales/es/main.ftl` | 093382eab8da6b71e289a4cc5aa5e2118878c95a | 995780449b44a84005ba5990f86ed3ce8a5bbb7e | c4f93186dca7c8502a7f120344dc61ab2a430ffe |
| `crates/ui/locales/fr/main.ftl` | e1d2cc8bfd5eda1ecb5d9c568445c7e115109eeb | 73f440f96c3527a5fa825027978843a2012f0d9a | 9eb00c51b7b86c54761bfe14630277a00b86226a |
| `crates/ui/locales/it/main.ftl` | 5ae7d22c4ea6ecef32a919f01215905fac3909ab | 5e99239afb63c0e62c047e39fdd405775540175d | 651af1e560924edd23fe32480a5e7307cedc372b |
| `crates/ui/locales/ja/main.ftl` | f36517901f7c174842c573041d83242f20ea78ee | 2587f23a18ae7f77100a0ce76ead821846f500e7 | c80d266150eb1c794448680c301d239ccc4a1cd1 |
| `crates/ui/locales/pl/main.ftl` | 58b4d50e38f1cab4e63dd6cbcbb0806316cd43cc | 8a41ee4e652987f7d5b4bf91ed1c2489cb0e77fe | cd3255d7c2e75d8990f6d23cf00c87a6df78ba5d |
| `crates/ui/locales/pt-BR/main.ftl` | 9a0b8e690adf2bc0df9693e29a814ea6eb619c85 | 622b1173d67875e3fc84ba81bde18d45e95dd871 | 2cc1fcaf37b72999aba2fc901cbbd67bace1c45a |
| `crates/ui/locales/ru/main.ftl` | 85fcf64ef41a98fda8168a90ae9d1be22336e572 | 3354fa6a1126f217aeaa8aa7b9f440979b38d21a | de9e92c4390a49f2b4572ac4ddf21239cafc604c |
| `crates/ui/locales/tr/main.ftl` | dca8cb399e6ab4d17f6e154910991f7cae35933e | 8b87c8c7357578e7084721e1a2ea2369d6c83a3a | b1d1d393a7217bbc0309aebc8f126c2a0f650b9c |
| `crates/ui/locales/zh-CN/main.ftl` | bb8ac6c283b4d07da79372f3b32c087fdaa1b2e7 | 7ce9d3b793272b48e02257297ba3b071d4f3decb | bf7164f6cbcebaee096b52494f9e2a298924e152 |
| `crates/ui/locales/zh-TW/main.ftl` | 4344a831eebc5f10d8e361502231d31939205514 | ef93bb7e20b51b7aca68d5eafd7d2a3f638cdc10 | 3d3924a77cfbe5e7fc9a32cfae8ca579924b5306 |
| `crates/ui/src/account_badge.rs` | b5e263882013c37d3a7c039614f8f92cb37e932d | 8f0c27cc110a54b3e7b564ccc1a97be48379e4f4 | e047034e774abc28bf30102191f38e04ac30c1ee |
| `crates/ui/src/account_menu.rs` | d08e2bd7392a3d1507d091d2e2021f9548265868 | 3caca7418cdb73cbf7e524083960a2b6dd6a6745 | 93609eda65220df0ef1d6b2fda4d5a8971a37949 |
| `crates/ui/src/archives.rs` | 38957ae201761137309658113401707d8cb8fe1a | c7d56b79a0c0b363676fa16fbf366331a18c8b37 | 596f15f6f916694a59320a46f328992f3b1a06e1 |
| `crates/ui/src/attachments.rs` | 1826628d7736afe40259ce008e100434d25862e6 | c2f134a0ee977b3d0ae3439e1d0cd2a58ec84f47 | f8f7ff3076eab5ff16631e59e24267c03ad06003 |
| `crates/ui/src/attachments/context_tests.rs` | d01223691a064e7040592a46df3e4dc146ea8705 | 2e845e2a1dea7109a216d2968cedf74f0861425f | be16272f4d55f50fe565d4d51f2b576950c9ffc3 |
| `crates/ui/src/avatars.rs` | f20b007f98540a7382f7c17f7f90bc6a8c1fe589 | 8c5007ed845a615c6c89bd337ff98a33eb31fc4f | 228a0b46f467ae07a226643f9b5520b8948d7d4d |
| `crates/ui/src/avatars/media.rs` | 69435b1ef067cd4de298a9f8c5e28debf44bd4c8 | 367f3d88e6f221d58477a1f1d2394ddd85bb5a5d | 5b8cd4706610d8b34cf368c5487ccf074bd6de8e |
| `crates/ui/src/categories.rs` | 615e6f15163b4d7d560748179650198ec8ad29df | aa8d6a5ab083e86bc8a83d20a735ec7141490679 | 98aa019001bddb4c88b72743057936a56c076fd4 |
| `crates/ui/src/channel_marks.rs` | 2736b8179d86320b91140007025322972c9e2fdb | 54b86b3c19fc215449a85a15406f13180014f067 | 2bd42dbd080906c1ec7a73aeb0133fe7d8025c14 |
| `crates/ui/src/channel_menu.rs` | d3e5c2b1813d033837ed21b8fe7b8c2d2db1d90a | e7fe1cecdac0cd630ab99d9c497975f297132c01 | 378ba42b8bc678a7826b50e611ecd5adbc4b98a7 |
| `crates/ui/src/channel_permissions.rs` | 52ab719f6a8c6b384bd971cf08da246e5bf0c7e8 | 2a77b1cc1c423d85b05057562aab9a044dd0bfcf | 981c8536c080b59592c8b15a22e868473a51c202 |
| `crates/ui/src/channel_welcome_tests.rs` | 53871ebea7dae439ecb8cc11a32a3e09a1d54364 | 98810a2df47e3d012b2ce310643ff87115f9ec16 | e907003bbba8640eedc9287772b7fe7c2223247e |
| `crates/ui/src/components.rs` | 52186fe059eadc4a8f57e85c61def68694c627da | 253f30591bb2d642ef66d44d492a54a966d511a2 | a3f9bbe0983035d48863bbb17aa3379b7bae56ac |
| `crates/ui/src/composer_text.rs` | 76be7fc8ede49dcca3104f2f95c5b32d57e50ae0 | 8ebb4e57dcb7fc21d29f0351ef20398ebfbbcd32 | e1f48366388c0fe5fb79dfb698d33b7d9fb94db1 |
| `crates/ui/src/contact_editor.rs` | 6f0dad2ae2d19da845959fd39e6d4e4e3b69a141 | cd7d3ddb8d6606a942589322710263304db64b4d | ff69a7b1f2f60c96468696f790deb7afe42fd156 |
| `crates/ui/src/design.rs` | 1db802325744c7797d5bd8efa803557a0d78d2b3 | ef74a5d376e06669cdf2893e1f7c94e5b480353e | 15a17bf038eb2f34fec9b1e7ea964b6245ee49bf |
| `crates/ui/src/dialog.rs` | 568f268a68cfdebc843865253b040cc8da812210 | d2d9603687cba83e2e33e709b61d10cc9cf512be | 1e4078577432afd40527dd14a91c59c022a448db |
| `crates/ui/src/embeds.rs` | 8698bd48bfe6ec6879f57717fd43590e4e8cb13d | 8604dc8a501cd3c46b93ba093ec95c1af8ebed07 | 9d7fc01b5d3502658defdc46c68c28712789ee43 |
| `crates/ui/src/emoji.rs` | adda9a51ea5098d7d9961f658e299393e21de018 | 381b534029b27f150666051cc778af381a2b48ca | f08b95ef4480148f8103076fde06c65c7a9abb08 |
| `crates/ui/src/emoji_picker.rs` | 5a3362d2cc1726afd3aeb9bc54294dcf86b0afa8 | c8e1ec45820d4be253cd05cedd131c8e3dd963fa | 5c31dff4acb9b8501b956611c20fa7782cb6f8b8 |
| `crates/ui/src/extension_account_actions.rs` | 769a86bfa67acdba1e50b5f27b500a85cb62a865 | 23f601adc311e099d273f47871439eda4e6ed0d4 | 79216c5358d1a461794f281172446598bcbcf6b7 |
| `crates/ui/src/extension_app.rs` | 2510cf6c7ccf9b1e6f5965d0f2fbd042758e4ec3 | f91a4d2fa4da6a891b698f80a776a98e0e300dc8 | bf052e10e5f739188e7d30fad9af9af5937da169 |
| `crates/ui/src/extensions_ui.rs` | 0bbf1272b0d7ca8d788ad9fe0af27334d03f3652 | d503461b144d7fa0c2b6681fd48df759c291840c | a1f8c62b962d195e5ee741e4c5ec6ac9f7a28367 |
| `crates/ui/src/fonts.rs` | 58436516df34dd96d5e07824359b4027b587d9d0 | c1b9e7a5aa0ec926e5f8ce99b07841990c955757 | 616b05e2c604bf6fe51ac01151f836a6e6f32897 |
| `crates/ui/src/forum.rs` | cc3194136942cfd652f5d67d24c0cdec1c6ef436 | 648280efd57779a720c021b03572abd219ecb2d0 | 2ff7258a1ccf8710daaf018906f042a46fe74257 |
| `crates/ui/src/forwarding.rs` | afb0f46a6c4e693f932068a4b8522f638e00c0d7 | c38a247ace7fe123ed556336c4f2b7d5aa882b22 | 1ad7377313b07a174d3febb5f36361dd30320939 |
| `crates/ui/src/friends.rs` | 41115f0f723398269584386fdb08e214806ed336 | de878cc1f56fce0fa7b7ca878068ad7d2cad5231 | c0220a2988f0b6f12da74426e26de92e9c92dac3 |
| `crates/ui/src/group_menu.rs` | 62c09b404ae65569c0e3a12f265ac041c23ebd1a | 4d447bb73c16585b11f94ac67f534a335c7bb148 | 332a0ab470e31659bb1460b61936aa77b8b5c6c9 |
| `crates/ui/src/guild_folders.rs` | dee45d198af27a7b36c206ae1726ba28b6fc85a6 | 618da0a5843d5a20f75e15e9fd76b975d1da428e | 954f7970fe15a06dd71ec874383a7d94cd7cd9b5 |
| `crates/ui/src/i18n.rs` | 90b43d2dc485b8a88b60cc93a802b7defc75034a | 95bde5cc9bf13a5eca1e8c99b325aa5316e9e92c | 1ed898f5e5af5a07df545c1102c2e79f24c3425e |
| `crates/ui/src/icons.rs` | 76486592fa616826e0d80bdef02e10b9864fa1e1 | e47a7b0906c32aea836e955f4a236f855d52a341 | 07f2348f6254a160561bbb480c5657b0795093e9 |
| `crates/ui/src/join_server.rs` | 506bbbc386bbaab538d6d000c8d9925b55c5558b | 64b9fc13eb9cfe87d1dad1d03a8ae7fd543479c9 | 5ed8bad30e182080efcbfe26e6e1b1ac35a47fbf |
| `crates/ui/src/keybinds.rs` | f884addf319cfc7cc9af03808135b329b69a770b | 78d6ab5d5f2318328a822eb49a49a441f0cbb5af | c8a216a44e20cee2cd01114ea6314ae6157126b4 |
| `crates/ui/src/lib.rs` | 19a938762e3ef0651da923db2b96f68ab32bf6a7 | f19a5892842247ea5849681ec36897d5f7aeb578 | ab4e595e8eebe3a144f05ead818432a6f19a7fad |
| `crates/ui/src/local_time.rs` | 1e5605a6546179761856e59088dc89812d2dbba8 | 7df10a371d19cdb99aed99432da397302666c483 | 55138f0d9f5e21d7539b462c91c0a7f8f99c6188 |
| `crates/ui/src/markdown.rs` | 3a375b35e610890be1f7653cceed3f17767edbdd | 7721036520c5f8e579cdf2c8b25482696785562e | 63bd150696a860207e56fd8c339f5a18db36e3b0 |
| `crates/ui/src/mentions.rs` | bf71556f24aac792036d379e925d3440a2f29b97 | e6a23f4523bdfeb2ec896a93e9e9e44f3c275ff6 | 2429b5172b753b3f172e0ff48d29e40496a97993 |
| `crates/ui/src/messaging_permissions.rs` | 81a8869dd6510df0b0a39e64f8f1ab7ad479ba4d | 615f289411b0e3a9019dc61b7766dfdbff20cef0 | b5494ecd80e0ae049f221bbe04f187df80fa8bc2 |
| `crates/ui/src/notifications.rs` | 1dd65312abe13a49027919e58123c154a6ef3a8d | c53d03dbbc27153bac3baaf9c8b9aa24692542cc | 50f333a021b2bb909dbbeea5fd25164bad6bfaec |
| `crates/ui/src/onboarding.rs` | 7133dafe3d6640bd4e8afe74fdc1dc41f3f91272 | e3293721b68987b0dfd62151f41b78157e1dfa38 | fc688106ea2b74d8627047054850778cad16a20b |
| `crates/ui/src/post_menu.rs` | d5a997a5df620b62084391cbe47e430334380a93 | c38365074a25d9b2e6d6260fcb5feb024c6590ee | 3e57a74f6b11bc8e441727ba755252e47276898c |
| `crates/ui/src/profile_edit.rs` | 2e6457f7d19b90fda9cc4273dc25e803ed07e55d | 43be6e75a895653d0803d5ec8dd08c3ca81b840c | a984e4fb217c9d13a49507a134a3d3815729b627 |
| `crates/ui/src/profiles.rs` | 55967df489b1f6de23e863415a1c427b363925d7 | 7bc4959ae05d4642af0cb2ab149d214f7c7f0df5 | 1e3031031c4354ee4c54cd05050ec46eb9979d00 |
| `crates/ui/src/reactions.rs` | 958dcd65c119ed48b611871ee874ff630d5e9b12 | 7baf520dcf25ab22228e1df8cf1d87a44e1335aa | 31f7c09f4641648584ed4ec1c3fbe628494fce97 |
| `crates/ui/src/reading.rs` | c6d6d1dc52fb0fc36c83caa504274e88f8c091e2 | c9ef9cab0b8dc81e0597833f0c952c4403e30d7f | dea3ef4d5374c1893adb102e7f98e491709ed439 |
| `crates/ui/src/registered_games.rs` | 953315d5a469d5934445fa009819e1bcba681fa7 | b43e41b10efc515caebf4bb1fdfdad1c7ff23a5a | 2d44597a0ffef4dd6d837af5b9fdf5b25fd8261f |
| `crates/ui/src/rich_presence.rs` | 60524c458c4fd95e83e531501f37a12beef6f9e9 | f0b82600626f90ce3860d3572a889c84621c92f2 | 10b6aefd881ff3789d4ed66391c40b1f98f1b24d |
| `crates/ui/src/screen.rs` | f34d39d821530d44562cd85ddec00d4bcb1cd3c5 | be4f2ec20209cc8b4db119695fb3e0bfd5ab3ca3 | b57664748f036b116bbc9e3fd4acf502c75f17f0 |
| `crates/ui/src/search.rs` | 12b99ac0a3bbf181ddba263161d0e116ce63f982 | 70263d81537f345f5ed4f3890e73fbe984c76d77 | cabdfce6f258a60bdb72fae184b18c5eb9d46274 |
| `crates/ui/src/search_filters.rs` | a2e9ee14b3745d818884fbd8f1854f0195f91b52 | 0696875bda31b160d3b7171fcdf75876c7415d08 | faf72047f6967ef9340bb34b2a6992cb0442e42c |
| `crates/ui/src/search_navigation_tests.rs` | b058a2dea064a3f9ad39394fd032c2926257cb73 | 5968899fc952d5b942d4c580f23baa6c85899155 | 451d864d5edaf2411e1433df5087f7a6d46eaada |
| `crates/ui/src/server_admin.rs` | febb0c5ba494246ac024cc032ce316cd907b47b6 | 04bee82a90b56dc3cbc681d340ca7c616df4cd1b | b61a01af6d6b968907fba26a22cea4d3c49b7e79 |
| `crates/ui/src/server_audit_log.rs` | b761326a3a62c55efdf8dc1b011deaf3d77cd0ae | a330d1040aad4f890cfe8cefb5055de685bbad5b | 429ebad706549b74e5e5a8a06b7996708f6df4d3 |
| `crates/ui/src/server_integrations.rs` | cf4100cc823ed13b05e88487a12e5179c706eb3e | ef19e2db32534cc2c706642e9549b58485256861 | ab09e118e9bb0a217d60573464d654a0820b9bf7 |
| `crates/ui/src/server_invites.rs` | 2e7fd453cd971a02a3f87a9fb562549a9dd92f1c | 927a98b6ed5e02c8c320a1320d1922dcc761af08 | f37ff39affaf1320df1c02bebf36da077a094b7a |
| `crates/ui/src/server_menu.rs` | 0f6267a6eebe06806acb3acaecc8d5ee745ea8f3 | b1237a7b6d5c3dbe547842b6b1e7776dc13016ca | 4151f08ebaabf4de876cd7d15425057978ab14a8 |
| `crates/ui/src/server_notification_tests.rs` | 9c30ce0543be24188950a5e96a29820f1fbab3b4 | 1063156c56a673240261bdbf05d452a0e36d02a0 | d52ea6e2c88913b5d01239486d70bf4dc20ade4e |
| `crates/ui/src/server_roles.rs` | 7b0ff1d87db82c7758793c0ec503a7bb6ef86875 | 0c52edbe2581467da39e696f557841cf2b1abd05 | e29a502a2a5644007bcf4b9e6369cd4196b624ff |
| `crates/ui/src/server_settings.rs` | b4043a1e60be0dd669b8416782331a77a367ca64 | e8afe11813bc9d8e1b158b1cbe76c59e09237504 | 57da01c776a1e40f31df38495dd313772f3b6284 |
| `crates/ui/src/server_stickers.rs` | 57ea513c0f1805130f77fce2941f8f4b6ccba288 | d463349152db47e67f8753153cea189b1d82ce4e | cde482fd2e02e1abe073314e2b82e05cc9d63ea2 |
| `crates/ui/src/settings.rs` | af9128f4ec1776d4cd36849d62ad28833c164f3f | 66014fcd825f83526452a177ddd0237c82c32fe9 | 5fc9e58bca1c5878eb7ea2f7a679320f12bf627d |
| `crates/ui/src/shortcuts.rs` | 8467ef4a57eb5de6eb6b8b106e61e7670fa594c5 | e9a16e7abf7e77a28205acd4ccc6a3a018a36166 | eb4973d39ccdee9a7c4f28bc9c4a6b89fd6ef41f |
| `crates/ui/src/slash_builtin.rs` | d9be463389d65f6afc4afefd38c470db53a9672a | 2b1e252fa1529b806c9be972885ac98687d21573 | 4b55c849a8b24e78116be97908435d6001fc4d48 |
| `crates/ui/src/slash_commands.rs` | d07011f64e4745a3aa19c7334b9d5605c1291e69 | 1202356378b016b2470ca302145f7a180ec79993 | 423474e04888edd0b9c5c7a08e955dad59f4fde9 |
| `crates/ui/src/stickers.rs` | a12430dc553e4f1afadcf14f76530b3914bdfb04 | 2b6c937a4149893c00dbb88c7dc81095671c2112 | d9e9840f4302c8b9a9edff6bcf922ead91301617 |
| `crates/ui/src/switcher.rs` | 456738ff9994888878a5c1cbe32878019839364c | 7d677c9a48e9310754d1eae2a6670b4445ca5c52 | 4c4acc90eb1bdf6a4442357fbcd6153aa552f7f7 |
| `crates/ui/src/text_menu.rs` | cc3614edf95698f94bf3fe15a2aeb3e31d1bbaaf | d29f54841f045f7274a2d174ce07575fe68da768 | f1f87533ec4f4846622729c9e2ffb9f69f54056b |
| `crates/ui/src/theme_editor.rs` | 4e836a44bbd0811577ce155d7fe1879862328c71 | cb387367928a303a9117d6072f65127eea234fdf | 460aaeaeef8dd1168febca253e56a8336a1c6ebb |
| `crates/ui/src/thread_create.rs` | 5c6d7524290d69e07a91b0d5dcd47d8422b65eb1 | 0aa19df467adb2db96e34458151fa238232587fb | 00327315e66db9923a2612ed6e8151674d61a546 |
| `crates/ui/src/timeline.rs` | d3b49e6925f0b738746e24c1134956751d300f7e | 275b8ab0897b263feea0e161dd9c03cbbbf7d3a2 | be8d42ab3654e846dac6ce6af8867c6fa790bf6b |
| `crates/ui/src/toasts.rs` | 4b614ca539587d666ca32673667bea29b3dca1d2 | febfbddb102bbe43ec8a942eea572d691b9f2be8 | 7210fb721e81e038270b76bfbaf174aff8c6e08f |
| `crates/ui/src/typing.rs` | 89bd15b7869782cfeac153ee81dc8e46239e9e65 | 9f1adf692498b6de94f3898689148ac2d37d76d3 | 85a5450d3e2a43fa5dd85fcab050e8f6b67ee312 |
| `crates/ui/src/updates.rs` | 5dee10df0ceb4e847894991a546289d2e8ab530a | b0efee22c0717011956b61099bbce6ba8be2a445 | 20701a190d421da4340abf44b6e0557d146164fc |
| `crates/ui/src/user_direct.rs` | f8ee607747a68a70e9f61a78cafeefa8864f1269 | de59ca6717ea940ffb28060e6418628c1a902834 | d502f6f6dd4c0b504a03d8a46bedf766b9880621 |
| `crates/ui/src/user_menu.rs` | 4aaec7ccf14317be4ea928e34cafcbc725f7029a | 308bf38480c5b7f431f985b07f4bbf811a8c3c78 | dd2552814d38c19342ebe26ff962462f94d7348a |
| `crates/ui/src/verification.rs` | ae3a5a5aae7049c428c51f34726e18296274ac4f | c09c03165492723247fb6be5f93f935bf1fef5f6 | 7aac1ccc0f3e914c19d4013a8c932cb39f3d3e07 |
| `crates/ui/src/video.rs` | 1090313ccbd02c43c881c2e01bfafc3318d45604 | fd6212920f62e65acd744989b32e28e8b428e6c0 | 6060c13d6a3d1a911efd99a87381bf4475f0b961 |
| `crates/ui/src/voice.rs` | 3d4683d9bf52c9cf8052c3d9f0588dbc5233e024 | cbd612235ed3063d85220af80cf7a3713fb83211 | c96d1d1af614386f4323c7492f0566d2a1591361 |
| `crates/ui/tests/own_activity.rs` | acb3ff75fc33a226b975a2c5ea9bf4d46962000c | 102d1cd34fe706ee4d6f5fba35a944b722f4bd1e | 13175883a55b1e40b2d4062dd949a14826d3e0f4 |
| `deny.toml` | 6fe05fbcaf5be763b254a5be9c3333af7b1da811 | 5db19788a5ea741b9adef752523276fdb7756a97 | cef99a953e28e48f81d19a1b64d70e94b7ad00ca |
| `docs/architecture.md` | 9716bc70441846179de1304cf44597c9e70621c1 | 6dc86e36ea863ac2df63f570e2386d06dd8cc62a | a0b90c5595066b81771a321bafd0511cdbd91066 |
| `docs/authentication.md` | 81c656e89dc6bf529140cdbe081f3d76d5d4646f | 8826ffb41b52b53f99b9ca4e190e0ebde0578e0a | cc4f8845511f3e9563acd67362146607354b7f45 |
| `docs/design.md` | 43d94ff9f10af6f7ab5e15a611bfce8f63ada640 | 20a5a755962373e7f8c068b1c2ac074b451b0f2d | 4b23d629801e0254d8d349898f44180ebfaf6f80 |
| `docs/discord-compatibility.md` | 62684e8bfedd4f08f74399acc83327b43dd3d288 | 1125baa4c0e4fcc63be039c584aa2ed051ea5eb9 | d0c56cb5ed8b02f77b2e5ed70d1dfe2ded59b9c7 |
| `docs/extension-sdk-actions.md` | 5efc78398b003f0eb2f608a1a4cd8a0213502a1c | 0a6c6d086edb4e79aec0722c3fa21cf93bd6c25a | c431f20e6bbe95857b48dd2322f671d3f357ac8b |
| `docs/extension-sdk-overview.md` | 7b9c5367577b5a0faf8428dc8275693d5c24e7f3 | f9cc5f9d6df7d903240665626d0a71e801920e19 | b2c14462bf80b13c0b7a4483037781bfb2fae771 |
| `docs/extension-sdk-reference.md` | 861e4de57e1dc3c2befb24b8186e4eaf31c38ef0 | 5c7e8204c959d49263a498e57bf14dabefe290cd | c3e8d334a56c4247db9acbdbc29a0c07e2b8fea5 |
| `docs/extension-sdk-troubleshooting.md` | f184919d133f46039d78c2f535e88280a6c97958 | cba600d6974bbb56a40df7af27726a4ca893432d | 70da88e5ce43e36996073706114748204ac0b686 |
| `docs/extensions.md` | 8129a69726a71f0c4755033694883dff55a035ea | 7a49f4423ae7102e02e5c112ccec6fe3e25fb30d | 28c1cbf16b2cd0fbfe5f74f052b9664423b182a2 |
| `docs/performance.md` | 9efef005cdd779e370c1e3a386ad849787fb5282 | a903d6191018c43c5a860c28ddc4ba956605cbf4 | 42c4ca16101f3eaf7365785d14234186e42110ec |
| `docs/platform-support.md` | a88315f33b10c24dc2f09775ca748b520d11016a | 162f812bae4841e53a6044a048127746499b4ccd | 075896dd82fa16be1b3f450b402a20ac4dc285ab |
| `docs/storage-policy.md` | 047361018a422edc3dab50f8e15ad100d6413e8e | 4a36f6466eb44ee3ec3ad50d7610f034c4bd9b21 | c6bf4b11a8ce149f491030513990936005922fec |
| `docs/threat-model.md` | aa51882374d17fdfa2f56e7e718720026f89681e | 955347f822cfa27111d8a3fcdfdf52f839c9184a | be2fbfa72ca8187675f3c647dd54b4a157b9ab6b |
| `docs/voice.md` | d895b18501566c2970b0bc560a03accaa3a1e5a8 | f32625b9e1db654ed019b8df627c00c657cb3f51 | 4b0e1f4775e6062b4c7d5be4dd6bdd49165f59ab |
| `examples/extensions/README.md` | 3135ae66bc5059389e9b12ee7a00da0bd2086004 | 82375c0db848ebf0f0033a7c985dcc400962dee5 | 9baad5e925ec07eefecf7e08c2176fe1614d4880 |
| `extensions/Cargo.lock` | 1efcb604431232d198ac9c3b4181aa8a8a955f18 | 852c9d6e6787198f55f6b009ebc740844eedab26 | 67be3974ebb485337a8855579a77282e6baee2f1 |
| `extensions/Cargo.toml` | 1d0b5428aa7d2d2c3ead0c8ed6fcc184144e13f1 | 531c56791c4a662137692e02f8036d0dfe58c857 | 10747141f2b1aea1b432e5dd593a2da2dafe3c34 |
| `extensions/README.md` | df021534ddb552485a567151b90ffb2c2317934c | 7180ac41640d54138dd7b646c210f8ff0625254b | 97a5748bd8d1235b527862276c4eee525246905d |
| `extensions/catalog.json` | 075e53a830c65aaf27478e89cea3522637de0009 | d4bc3476ee6d7b4a0e112bca20cc47b9df50fd79 | c166b69ed2cef0e9aabeac7e89aef151b726d91a |
| `extensions/catalog.py` | 924559fa4160e6e8edb58679d4e205df70f4b5f0 | 24b324de277778da31a47b69cbcf63299d29f51a | f839fb0fb50eae969299079d894f91fd1349d432 |
| `extensions/plugins/README.md` | 4180c8c2a8d05bfa4a30eb98751e11e358380adf | fb2fa340819c09390dff2badcdf4bf793e26ee48 | 93523717c5c9bd082c7c887529dc45c171ccb924 |
| `extensions/sdk/src/lib.rs` | c6e77b3bf468a6c7afb59d6343c7aea843ae1607 | d2c5be3323b128c9a1c7e6635dfe12088e362570 | 0ae61fad078e641156ce1de9cf178c7bc61ff628 |
| `extensions/sdk/src/manifest.rs` | f14ea0130d4059bcc40b9c6286311b453e8d2298 | be6fd1860c633edb1eccbeb19dc2365b3205715b | 2220925102e08a0ab6e00382db37c8c7b8e5e208 |
| `extensions/test_catalog.py` | ab0b38524b9cef51b75e47fbea6dc6e003de550c | 3b7406878225fb5ea5b915d09ad17b72dba5ab45 | a1e46450a0d75e5ee9f72a12a98e22be2a2febef |
| `flake.lock` | fc8dcad33eb1b63e1482e061f8b2ef9eeafd8077 | d9eeba5623df0ac2b7280d420ac550ce7faffca2 | fe3dabb235f1dc817fdbf9c36ed12dfb1e45d7c2 |
| `flake.nix` | 987c873b5cd8cc95dc1ec77a8b830c4cb096a51f | deaafd57cb173001ac57d4bba28e1e2b2413b40c | 8edb4671015cd29c809a5f2b4ce002493acb009b |
| `fuzz/Cargo.lock` | 83f947ac5baaffde2fb92b41eb6c5b01a6e82b31 | 6f846c0f3643b4f21587a57954a2115114a22622 | fdafcc133312aaed7021e5ca153c40a8c75f623f |
| `fuzz/fuzz_targets/state_transitions.rs` | a22021245a0e0d0819a1d21b3eb8c09eb50dfbcc | 6074745ca0605135073c13779ddd44898d8870d6 | ee4299388fb60f0fce0ebfed09c3b7ada41f50a5 |
| `nix/README.md` | ca175e62d689ee708a058f26b46ca69cd4f4ac2b | 2127d443858265d53d0a87b16180bc658c35cd69 | — |
| `nix/package.nix` | e922667ae5177dc8631d58887275528366568259 | 4f318b1467ee8034d8233e935cc375bdb8c9bf18 | — |
| `packaging/appimage/README.md` | cae1ae77092cef0542d04093f5e3317507db5fe8 | c87a3aeebb697ec3a68a1c7707a8981443cce2ff | e48f60feb06dd3ddc0b235a6facb0acd43a2b515 |
| `packaging/flatpak/README.md` | f86334fc2dce8cd8df96765021f2e407c5686517 | 6770068905ae7d2f43213655d927d3fe6aa41594 | 0d2566d2aaff0664c462fa0669fe85baad6d1d4a |
| `packaging/flatpak/cz.viceverse.serein.json` | c5182a34366ab48150da7c1e67575aaac04007d6 | 69b32a0a3a9e0d83f023093ce288f7ca0238c66e | c2cfc3b370f37cb2538b0156ff2c9cc209beb3aa |
| `packaging/flatpak/test_build.py` | 2c70d844d2fd450f0644dcd6da260a4ad8b47a5d | e232a5e187358b295e6469d3984f0ad6113d6fcd | 3234f089a914fd01691c10857944154fb3fee36f |
| `packaging/linux/README.md` | c73c1b1495413443f341fb521be359f06b22e11c | f796adfb87a26304ff9e5c908715dfc09e842e63 | fa0fe58cc7b2de8022eb821642c0d8ea02797df6 |
| `packaging/linux/hicolor/scalable/apps/serein-symbolic.svg` | 6ed76ea0d768b25ab9eeed192b2776908d6add20 | f11bb07709d284ffe1e47b7d58e7e939d0f27ed9 | 2a08990d543614941a1c0c93ec2cdc3b2bdf9a97 |
| `packaging/linux/install-build-deps.sh` | 455963a29ba8ab9e2fb7b2af9fafc6eb93925c88 | 919e5abf428260245cdb65ff423aebffcf31aa60 | 93d20ce296673b6ccdd8d2ff595e2235b9eb5af9 |
| `packaging/linux/package.py` | 69111d0683fb1006ae641b6dccdf4c50a4ec444b | 981dde6d88ea88e5511f6378041f769fc332626a | 2b316822184608e6d4ce9e3eca90ae4a9cb68c83 |
| `packaging/linux/test_package.py` | 64196897e5e6b2fdedf6c337be68e4be3f299d24 | 7660767859c6074ddcd6707b5c6913cffd124d8d | 5ae5be17317d0e703058e75fb5dc0d7d86a953ef |
| `packaging/repositories/setup.sh` | 31c82113b559c0982941388fba3defdd0f85487c | 437337fd4a9fcbf55b10ed2c3ec0380d29db453f | ff81692af49c54a3d83dba68724674c87eaa366e |
| `packaging/repositories/test_setup.py` | 76615690197f5663db1a3612dee63951025e28a9 | c9e9be799b162dbdbd59692b94801bea22c528a9 | f976e3f1aec485ff2cb94b3a47ad86b903e4db04 |
| `packaging/windows/README.md` | 980ad3f30c9fab0ebbaef4e4fead347e7cdc15d5 | a02500ac2f53bca54ded0eec14f84fbace011987 | f08d066364e3cc3ad2352aecf88262149bdbbdaa |
| `tools/generate-icons.py` | 8dc9ce312d8387776f97597e5037e06eea40f0a8 | d410cd21d33a530ca5ed149876c476ffbbf8fe76 | 44a8e84b804b6825a986c87e65f977a3826619fe |
| `tools/replay-bench/src/main.rs` | 7da6bba511427447f150fed3fb35522284566de4 | f08a97624579e33bfa25b93e85c67e48f111b092 | a4191371f4eacdd9fbb6d0ff82519163fc4de383 |
| `tools/replay-bench/src/soak.rs` | 0d366768834270eecafd54411ea6b9fdf42e1fe4 | 1f4bbc36c83e08748ce899d3d9e8b773c18009e5 | cfe3d245715826ff2a972e81c10418519b370950 |
| `tools/xtask/src/main.rs` | 84053f17b0fd6ab25b4cc9ee03a62fd00b33dbea | ef9dc39488745efef5b3678d1168394853cd0184 | a2bdaa5234e3d3a70d081de264cea8e985cfd8db |

## Follow-up: PR file/patch inventory (paginated)

Each block is a REST `/pulls/{number}/files?per_page=100&page=N` observation. Columns: path, status, additions, deletions, patch availability/line-count check, normalized changed-lines FNV-1a 64 fingerprint (candidate only, NOT git patch-id), previous path. No raw patch or secrets retained. complete-lines checks hunk +/- counts against REST stats, not semantic review. Missing may be binary or omitted. A 100-row page requires next page; exact totals checked separately. Open #53 isolated. PR refs are mutable; compare head before/after follow-up. 

### PR 1 page 1

rows=100; complete-lines=99; partial-lines=0; missing=1

```tsv
.github/release/check.mjs	modified	49	21	complete-lines	3bdeaf7e420d4a37	-
.github/release/notes.mjs	modified	10	1	complete-lines	d73bb1aea2ba10cc	-
.github/workflows/ci.yml	modified	57	2	complete-lines	67a233200c543f90	-
.github/workflows/linux-packages.yml	modified	5	1	complete-lines	eff3654f5af52c80	-
.github/workflows/nix.yml	modified	1	0	complete-lines	93698d445869feef	-
.github/workflows/release.yml	modified	36	5	complete-lines	7ce46a818cceffbb	-
Cargo.lock	modified	2	0	complete-lines	e38db348706e0806	-
README.md	modified	28	5	complete-lines	be241c4f2372f746	-
THIRD_PARTY_NOTICES.md	modified	31	3	complete-lines	4cf8f43e86ce22de	-
apps/desktop/build.rs	modified	16	0	complete-lines	2b28d868195d2321	-
apps/desktop/examples/profile_preview.rs	modified	30	3	complete-lines	84ce3d86297ac2f3	-
apps/desktop/src/app_settings.rs	modified	23	0	complete-lines	d5554ae7a2b72679	-
apps/desktop/src/extension_data_events.rs	modified	19	0	complete-lines	c39e6d57e937a2fa	-
apps/desktop/src/main.rs	modified	3	1	complete-lines	86c315cbbccc0360	-
apps/desktop/src/registered_games.rs	modified	152	24	complete-lines	93be4631816cc5ba	-
apps/desktop/src/screen.rs	modified	6	1	complete-lines	a2f7f3ec49c150be	-
apps/desktop/src/updater.rs	modified	138	2	complete-lines	f6f7e0299790eafc	-
apps/desktop/src/updater_install.rs	modified	78	2	complete-lines	91495108095cc4da	-
apps/desktop/src/voice.rs	modified	84	19	complete-lines	4a108e621d887f81	-
assets/licenses/voice/AMF-1.4.36-LICENSE.txt	added	31	0	complete-lines	60bc751037d5adba	-
assets/licenses/voice/PROVENANCE.md	modified	94	0	complete-lines	02e64f3559b14c22	-
assets/licenses/voice/ffmpeg-COPYING.LGPLv2.1.txt	added	502	0	complete-lines	5083afa3f6010ed8	-
assets/licenses/voice/nv-codec-headers-LICENSE.txt	added	26	0	complete-lines	183cf18e8de29558	-
assets/licenses/voice/oneVPL-2.14.0-LICENSE.txt	added	21	0	complete-lines	40961dceda1f6c6c	-
assets/licenses/voice/oneVPL-2.14.0-third-party-programs.txt	added	250	0	complete-lines	638d93b4ec479d3f	-
crates/client-core/src/forum.rs	modified	106	2	complete-lines	ce75be38ebcaa4f0	-
crates/client-core/src/lib.rs	modified	87	1	complete-lines	aa2ab3d4dea7bf95	-
crates/client-core/src/presence.rs	modified	42	1	complete-lines	16b312a60a594cd3	-
crates/client-core/src/server_actions.rs	modified	46	1	complete-lines	e1e60c766506dfd2	-
crates/client-core/src/thread_starter.rs	modified	413	6	complete-lines	6696204ecc220e50	-
crates/discord-api/src/lib.rs	modified	48	5	complete-lines	3b54962a1d2ff520	-
crates/discord-api/src/onboarding.rs	modified	112	6	complete-lines	69bcb596a81ece18	-
crates/discord-api/src/upload.rs	modified	70	2	complete-lines	33422bc94953e4e3	-
crates/discord-gateway/src/lib.rs	modified	90	2	complete-lines	a01d4541f1e74cde	-
crates/discord-protocol/src/thread_members.rs	modified	31	5	complete-lines	432cae825cc075fb	-
crates/discord-voice/Cargo.toml	modified	4	0	complete-lines	5ece2ec1d476a03b	-
crates/discord-voice/README.md	modified	8	2	complete-lines	c5f9be31533ed8c0	-
crates/discord-voice/build.rs	modified	51	0	complete-lines	45f091456d202450	-
crates/discord-voice/examples/echo.rs	modified	23	16	complete-lines	909b7b6e36991626	-
crates/discord-voice/examples/linux_screen.rs	modified	16	29	complete-lines	3006fdfc1b9304aa	-
crates/discord-voice/examples/stream_playback.rs	modified	2	0	complete-lines	9f0497647d30ec9b	-
crates/discord-voice/examples/video_interop.rs	modified	1	2	complete-lines	9a25294fc7b66c21	-
crates/discord-voice/src/audio.rs	modified	100	22	complete-lines	f35cc9bd5e4bad3f	-
crates/discord-voice/src/camera.rs	modified	122	166	complete-lines	2dbb24b325948329	-
crates/discord-voice/src/camera/encode_linux.rs	removed	0	314	complete-lines	f2529258a754645e	-
crates/discord-voice/src/camera_video.rs	modified	47	79	complete-lines	1d46d16f5ba4a987	-
crates/discord-voice/src/capture.rs	modified	82	8	complete-lines	2c9205d8adf75ef0	-
crates/discord-voice/src/crypto.rs	modified	2	2	complete-lines	b8f3fab17e10fb68	-
crates/discord-voice/src/lib.rs	modified	13	3	complete-lines	3b56334ef3d77164	-
crates/discord-voice/src/screen.rs	modified	107	278	complete-lines	d0e917e11ebb5a54	-
crates/discord-voice/src/screen/convert.rs	modified	31	71	complete-lines	0b83c57683d98b28	-
crates/discord-voice/src/screen/gstreamer.rs	modified	230	176	complete-lines	bd70a60708826460	-
crates/discord-voice/src/screen/linux.rs	modified	221	240	complete-lines	0ea7c029cf2d1a3e	-
crates/discord-voice/src/test_stream.rs	modified	84	1	complete-lines	b347e815d4ec74d7	-
crates/discord-voice/src/transport.rs	modified	112	27	complete-lines	4ec63a14786c168b	-
crates/discord-voice/src/video.rs	modified	431	8	complete-lines	7799788a45439dcb	-
crates/discord-voice/src/video_backend.rs	added	535	0	complete-lines	455cfd17b4fa89cd	-
crates/discord-voice/src/video_bitstream.rs	added	253	0	complete-lines	0c1aec256d1538d0	-
crates/discord-voice/src/video_encode.rs	modified	501	38	complete-lines	90c32197b7125b9a	-
crates/discord-voice/src/video_encode_ffmpeg.c	added	518	0	complete-lines	ac35ff7c525a47f4	-
crates/discord-voice/src/video_encode_ffmpeg.h	added	36	0	complete-lines	2c6a4ae6b0ce569f	-
crates/discord-voice/src/video_encode_linux.rs	added	394	0	complete-lines	6bf4c434788e231b	-
crates/discord-voice/src/video_encode_macos.rs	modified	18	13	complete-lines	f1c2f079180389a3	-
crates/discord-voice/src/video_encode_windows.rs	modified	1	1	complete-lines	0b35ae901ec32cd5	-
crates/discord-voice/src/video_receive.rs	modified	149	4	complete-lines	164dd13a8d2ff1de	-
crates/discord-voice/src/video_sps.rs	modified	223	31	complete-lines	a8f593c18698e9a4	-
crates/local-store/src/lib.rs	modified	29	0	complete-lines	cba16e58222f1168	-
crates/model/src/voice_settings.rs	modified	28	1	complete-lines	ed16fb568b9690f3	-
crates/platform/Cargo.toml	modified	1	1	complete-lines	6b2eff73988210df	-
crates/platform/src/captcha_linux.rs	modified	5	0	complete-lines	7047fdb4d0391958	-
crates/platform/src/compositor.rs	modified	186	50	complete-lines	bc5aa2683b068794	-
crates/platform/src/notifications.rs	modified	51	0	complete-lines	5fa3ec29c8171046	-
crates/platform/src/processes.rs	modified	385	32	complete-lines	29dbe6fc757ca9b1	-
crates/platform/src/video/gst.rs	modified	97	3	complete-lines	6b16c07b54ea328b	-
crates/platform/src/video/live_gst.rs	modified	30	3	complete-lines	17432e935691beb0	-
crates/platform/src/video/mp4.rs	modified	9	1	complete-lines	070174a094fcd4fc	-
crates/ui/locales/en-US/main.ftl	modified	8	0	complete-lines	57fbb590b20941d9	-
crates/ui/src/avatars.rs	modified	47	0	complete-lines	3132f36f35a38074	-
crates/ui/src/avatars/media.rs	modified	8	8	complete-lines	6d49189e15336399	-
crates/ui/src/components.rs	modified	258	18	complete-lines	eee10fce75f3f8b4	-
crates/ui/src/extensions_ui.rs	modified	243	9	complete-lines	e9e0c71a991da529	-
crates/ui/src/lib.rs	modified	1	0	complete-lines	e7e9dbd07f6c10e7	-
crates/ui/src/rich_presence.rs	modified	16	8	complete-lines	d67e713944754b16	-
crates/ui/src/voice.rs	modified	115	2	complete-lines	f8870d6c70fb073e	-
docs/discord-compatibility.md	modified	49	14	complete-lines	973d80c717560a49	-
docs/extension-sdk-actions.md	modified	4	2	complete-lines	cbaf5c0c841f300b	-
docs/performance.md	modified	306	0	complete-lines	7df9bd069b84ddec	-
docs/platform-support.md	modified	41	15	complete-lines	3815ff7fb4c2ada6	-
docs/pr-evidence/encoder-regression-fixes/measurements.json	added	58	0	complete-lines	cec528161d8b94f0	-
docs/pr-evidence/ffmpeg-vendor-encoding/README.md	added	118	0	complete-lines	41af0ccabd8a106e	-
docs/pr-evidence/ffmpeg-vendor-encoding/measurements.json	added	879	0	complete-lines	2fde678faef8a406	-
docs/pr-evidence/ffmpeg-video-encoding/README.md	added	153	0	complete-lines	57e25623084aaf15	-
docs/pr-evidence/ffmpeg-video-encoding/measure.py	added	107	0	complete-lines	452f1318c2dc2e8f	-
docs/pr-evidence/ffmpeg-video-encoding/measurements.json	added	800	0	complete-lines	7b39f91816ad2cb6	-
docs/pr-evidence/ffmpeg-video-encoding/native_codecs.c	added	86	0	complete-lines	636cdf567fb286fb	-
docs/pr-evidence/ffmpeg-video-encoding/native_encoder.c	added	158	0	complete-lines	9a61dc5a72fed403	-
docs/pr-evidence/ffmpeg-video-encoding/native_nv12.c	added	81	0	complete-lines	ef9b46c492ee8a3a	-
docs/pr-evidence/repository-bug-hunt/measurements.json	added	78	0	complete-lines	8d6eb6499befa97d	-
docs/pr-evidence/video-backend-settings/README.md	added	136	0	complete-lines	9edda3480e6b2148	-
docs/pr-evidence/video-backend-settings/after-light-narrow.png	added	0	0	missing	-	-
```

### PR 2 page 1

rows=1; complete-lines=1; partial-lines=0; missing=0

```tsv
.github/workflows/windows-installers.yml	added	104	0	complete-lines	0e9b06888c0d6ff4	-
```

### PR 3 page 1

rows=43; complete-lines=34; partial-lines=0; missing=9

```tsv
THIRD_PARTY_NOTICES.md	modified	6	0	complete-lines	86ab8d9becf949db	-
apps/desktop/build.rs	modified	3	0	complete-lines	00e45516c382d452	-
assets/licenses/voice/PROVENANCE.md	modified	7	0	complete-lines	d6661a8f32426df2	-
crates/discord-voice/build.rs	modified	3	0	complete-lines	44cb83c305dce6f4	-
crates/discord-voice/src/video_encode_ffmpeg.c	modified	14	11	complete-lines	36f5a0a0d91879d5	-
crates/discord-voice/src/video_encode_linux.rs	modified	0	11	complete-lines	0fd5bf5e65a21466	-
crates/discord-voice/src/video_encode_macos.rs	modified	1	1	complete-lines	06be588c8cc7ac04	-
crates/discord-voice/src/video_encode_windows.rs	modified	0	2	complete-lines	5c049f4dc84f2e1f	-
crates/ui/src/design.rs	modified	73	10	complete-lines	8e0c79cafa489e95	-
crates/ui/src/dialog.rs	modified	15	5	complete-lines	08b78786a0f7ce6c	-
crates/ui/src/friends.rs	modified	62	1	complete-lines	c005865f3500339b	-
crates/ui/src/lib.rs	modified	337	121	complete-lines	7e5959c35dcb1c3e	-
crates/ui/src/settings.rs	modified	95	16	complete-lines	b496f1e947e80f24	-
crates/ui/src/timeline.rs	modified	146	8	complete-lines	e25209bc77b263e1	-
crates/ui/src/voice.rs	modified	5	5	complete-lines	2ff4f536403953b3	-
docs/design.md	modified	13	2	complete-lines	a14a18b128b109a3	-
docs/performance.md	modified	125	0	complete-lines	9815fa2da397ae40	-
docs/pr-evidence/amd-quality-ui/README.md	added	51	0	complete-lines	610f99f3a73ddb12	-
docs/pr-evidence/amd-quality-ui/after.png	added	0	0	missing	-	-
docs/pr-evidence/amd-quality-ui/before.png	added	0	0	missing	-	-
docs/pr-evidence/amd-quality-ui/friends-after.png	added	0	0	missing	-	-
docs/pr-evidence/amd-quality-ui/friends-before.png	added	0	0	missing	-	-
docs/pr-evidence/amd-quality-ui/measurements.json	added	230	0	complete-lines	56daed3a224fdbde	-
docs/pr-evidence/amd-quality-ui/prepare-preview.py	added	69	0	complete-lines	c34fb7a16c292713	-
docs/pr-evidence/amd-quality-ui/reply-after.png	added	0	0	missing	-	-
docs/pr-evidence/amd-quality-ui/reply-before.png	added	0	0	missing	-	-
docs/pr-evidence/amd-quality-ui/sample-native.py	added	51	0	complete-lines	b696d7ccdbb63fe6	-
docs/pr-evidence/amd-quality-ui/settings-after.png	added	0	0	missing	-	-
docs/pr-evidence/amd-quality-ui/settings-before.png	added	0	0	missing	-	-
docs/pr-evidence/amd-quality-ui/voice-bottom-after.png	added	0	0	missing	-	-
docs/pr-evidence/openh264-isolation/README.md	added	66	0	complete-lines	f82f1db36737668e	-
docs/pr-evidence/openh264-isolation/verification.json	added	215	0	complete-lines	02bd32cb8fec27dd	-
docs/pr-evidence/openh264-isolation/voice-build.json	added	362	0	complete-lines	f7b5bf2229f49d57	-
docs/pr-evidence/video-normal-modes/encoder-check.c	added	104	0	complete-lines	0375d9bf8e6f68e5	-
docs/pr-evidence/video-normal-modes/measurements.json	added	74	0	complete-lines	350e4edd668ccbe0	-
docs/storage-policy.md	modified	5	2	complete-lines	23a9f682820c0483	-
docs/voice.md	modified	20	1	complete-lines	c5cd6a24fbdea715	-
packaging/ffmpeg/README.md	modified	12	0	complete-lines	1e3724ee847be4a4	-
packaging/ffmpeg/bundle.py	modified	3	1	complete-lines	2f4f8567a9b48815	-
packaging/ffmpeg/test_bundle.py	modified	67	0	complete-lines	6c1a021416f5d412	-
packaging/linux/package.py	modified	5	5	complete-lines	6830f25fa719a364	-
packaging/linux/test_package.py	modified	3	3	complete-lines	087c2118ff20c9fc	-
scripts/build-ffmpeg.py	modified	50	1	complete-lines	8aaf56c9f1e2ee5a	-
```

### PR 4 page 1

rows=39; complete-lines=35; partial-lines=0; missing=4

```tsv
apps/desktop/src/main.rs	modified	4	0	complete-lines	880f215470c0bfb1	-
apps/desktop/src/video_capabilities.rs	added	449	0	complete-lines	d3d5d92db524cd2b	-
apps/desktop/src/voice.rs	modified	3	0	complete-lines	84ef10f89e034dc9	-
crates/discord-voice/src/lib.rs	modified	1	0	complete-lines	ca7acc1f8d44ddaa	-
crates/discord-voice/src/video_capabilities.rs	added	245	0	complete-lines	40acee074124d981	-
crates/discord-voice/src/video_encode.rs	modified	67	1	complete-lines	c4064ff6aab66e6b	-
crates/model/src/voice_settings.rs	modified	99	0	complete-lines	c77d1af0fa891555	-
crates/ui/locales/en-US/main.ftl	modified	11	0	complete-lines	0eff1a23ac1bf7dc	-
crates/ui/src/lib.rs	modified	4	0	complete-lines	96311ec9d01c9292	-
crates/ui/src/voice.rs	modified	449	17	complete-lines	ca8a3f2e2b92ba45	-
docs/performance.md	modified	32	0	complete-lines	d1f413ae9d452e3b	-
docs/pr-evidence/video-hardware-capabilities/README.md	added	73	0	complete-lines	06fda70b12c66735	-
docs/pr-evidence/video-hardware-capabilities/after-narrow.png	added	0	0	missing	-	-
docs/pr-evidence/video-hardware-capabilities/after.png	added	0	0	missing	-	-
docs/pr-evidence/video-hardware-capabilities/before-narrow.png	added	0	0	missing	-	-
docs/pr-evidence/video-hardware-capabilities/before.png	added	0	0	missing	-	-
docs/pr-evidence/video-hardware-capabilities/build-scanner.py	added	26	0	complete-lines	4a7a08ce8613cbe2	-
docs/pr-evidence/video-hardware-capabilities/build-voice-tests.py	added	185	0	complete-lines	7539a77eda11b9d9	-
docs/pr-evidence/video-hardware-capabilities/capability-fixture.rs	added	18	0	complete-lines	0aab6ade8d9dfe56	-
docs/pr-evidence/video-hardware-capabilities/measure-probe.py	added	22	0	complete-lines	ec1fb0d7486f8d49	-
docs/pr-evidence/video-hardware-capabilities/measurements.json	added	246	0	complete-lines	1bb7926eaca43cfd	-
docs/pr-evidence/video-hardware-capabilities/native-build-metadata.json	added	61	0	complete-lines	886d86224eb29a3b	-
docs/pr-evidence/video-hardware-capabilities/native-commands.json	added	263	0	complete-lines	f276be8a33a60b08	-
docs/pr-evidence/video-hardware-capabilities/native-dependencies.json	added	152	0	complete-lines	995e16c2a6994f33	-
docs/pr-evidence/video-hardware-capabilities/native-link-context.json	added	36	0	complete-lines	13a9edb2e7de045c	-
docs/pr-evidence/video-hardware-capabilities/old-serial-repeat.json	added	14	0	complete-lines	2cf1240a9cc58076	-
docs/pr-evidence/video-hardware-capabilities/package.log	added	48	0	complete-lines	a0a6c15ec2c18e9b	-
docs/pr-evidence/video-hardware-capabilities/prepare-preview.py	added	14	0	complete-lines	fde888419766c5a2	-
docs/pr-evidence/video-hardware-capabilities/sample-native.py	added	30	0	complete-lines	7f810fd256bcfb3a	-
docs/pr-evidence/video-hardware-capabilities/scanner-command.json	added	53	0	complete-lines	8ecab7dd9000f87d	-
docs/pr-evidence/video-hardware-capabilities/scanner.rs	added	25	0	complete-lines	e0e9c3b323e5cf9d	-
docs/pr-evidence/video-hardware-capabilities/test-ui.py	added	19	0	complete-lines	82375eec4228619c	-
docs/pr-evidence/video-hardware-capabilities/ui-test-command.json	added	52	0	complete-lines	9e0f2b6298bd99db	-
docs/pr-evidence/video-hardware-capabilities/verification.json	added	35	0	complete-lines	72edc81c5ea8bb7c	-
docs/pr-evidence/video-hardware-capabilities/voice-test-results.json	added	65	0	complete-lines	98a7fc4d56214574	-
docs/pr-evidence/video-hardware-capabilities/voice-ubuntu-parallel-initial.log	added	122	0	complete-lines	b48e8fd2a471cda4	-
docs/pr-evidence/video-hardware-capabilities/xtask-check.log	added	48	0	complete-lines	efd2e484ddc95406	-
docs/voice.md	modified	21	0	complete-lines	6caa3eb8dbb91412	-
packaging/ffmpeg/README.md	modified	9	0	complete-lines	841ceb4b499ac6f3	-
```

### PR 5 page 1

rows=41; complete-lines=38; partial-lines=0; missing=3

```tsv
.github/workflows/ci.yml	modified	21	12	complete-lines	c021a11f25788fe4	-
Cargo.lock	modified	1	0	complete-lines	45813120ceb80802	-
apps/desktop/Cargo.toml	modified	4	0	complete-lines	38b0f1ad2795ec0d	-
apps/desktop/src/avatars.rs	modified	77	77	complete-lines	11d934a05706bfab	-
apps/desktop/src/cache.rs	modified	43	1	complete-lines	7eeb6608cb206c69	-
apps/desktop/src/connection.rs	modified	297	9	complete-lines	d2007705c6cac07b	-
apps/desktop/src/credentials.rs	modified	554	15	complete-lines	f3b20e65a437f3df	-
apps/desktop/src/extensions.rs	modified	89	2	complete-lines	6cd8d70025a1734b	-
apps/desktop/src/main.rs	modified	124	113	complete-lines	5db758c1d68a5016	-
apps/desktop/src/rendering_demo.rs	modified	3	1	complete-lines	ab6c2f3da639621d	-
apps/desktop/src/screen.rs	modified	48	1	complete-lines	cc33a3c89b4ac914	-
apps/desktop/src/uploads.rs	modified	250	56	complete-lines	384d4ee4b2d2015a	-
apps/desktop/src/voice.rs	modified	87	10	complete-lines	4dc95eb281283cb9	-
crates/client-core/src/lib.rs	modified	9	4	complete-lines	da86e7d825707d3c	-
crates/client-core/src/search.rs	modified	165	0	complete-lines	4474a2fcf170779b	-
crates/discord-api/src/lib.rs	modified	197	10	complete-lines	fba109be0f092766	-
crates/discord-api/src/proxy_tests.rs	modified	76	0	complete-lines	9094e32d19715d96	-
crates/discord-voice/src/audio.rs	modified	51	0	complete-lines	affc49be741b8b61	-
crates/discord-voice/src/audio/permission_macos.rs	modified	37	2	complete-lines	66b8a5293519206a	-
crates/discord-voice/src/transport.rs	modified	181	16	complete-lines	91d229825b2355dc	-
crates/discord-voice/src/video_receive.rs	modified	131	32	complete-lines	98f420323494a8c3	-
crates/local-store/src/lib.rs	modified	71	2	complete-lines	66e45fe31d6a9947	-
crates/model/src/lib.rs	modified	45	2	complete-lines	afc3389167317401	-
crates/model/src/message_options.rs	modified	15	0	complete-lines	9e49caf20ed82b63	-
crates/platform/src/video/live_windows.rs	modified	25	7	complete-lines	bc4aa83c09abe00c	-
crates/ui/src/avatars.rs	modified	45	3	complete-lines	8e08c202200e0575	-
crates/ui/src/fonts.rs	modified	89	2	complete-lines	b3ba65d74d748a91	-
crates/ui/src/lib.rs	modified	1	0	complete-lines	f04fb68e0f608032	-
docs/performance.md	modified	44	0	complete-lines	5b27862ecb417fd0	-
docs/pr-evidence/codebase-bug-hunt/README.md	added	130	0	complete-lines	e1e2874d9b38914b	-
docs/pr-evidence/codebase-bug-hunt/after-light-narrow.png	added	0	0	missing	-	-
docs/pr-evidence/codebase-bug-hunt/after.png	added	0	0	missing	-	-
docs/pr-evidence/codebase-bug-hunt/before.png	added	0	0	missing	-	-
docs/pr-evidence/codebase-bug-hunt/measure-ui.py	added	30	0	complete-lines	3515ea051e5c1b54	-
docs/pr-evidence/codebase-bug-hunt/measurements.json	added	234	0	complete-lines	dba06e14e90817f9	-
docs/storage-policy.md	modified	4	4	complete-lines	f274cb75263e5d7e	-
docs/voice.md	modified	4	2	complete-lines	887c2af483d9fd4a	-
extensions/catalog.py	modified	58	10	complete-lines	746e29d7215b7d86	-
extensions/test_catalog.py	modified	50	0	complete-lines	3e34f37fa6c77844	-
packaging/windows/installer.nsi	modified	8	2	complete-lines	547b7506e3637d62	-
packaging/windows/test_installer.py	modified	15	3	complete-lines	de0a512e5b6113fa	-
```

### PR 6 page 1

rows=100; complete-lines=100; partial-lines=0; missing=0

```tsv
.github/workflows/ci.yml	modified	8	0	complete-lines	936625f54fc77816	-
Cargo.lock	modified	110	60	complete-lines	19e55d6f1607780a	-
Cargo.toml	modified	2	2	complete-lines	536cec5cf84bddd9	-
THIRD_PARTY_NOTICES.md	modified	10	2	complete-lines	0bd2343d7a881de9	-
apps/desktop/Cargo.toml	modified	16	2	complete-lines	89b4689bfb7f1ffa	-
apps/desktop/examples/focused_keybinds.rs	modified	62	1	complete-lines	bd46b9925490ad47	-
apps/desktop/examples/gif_favorites.rs	added	36	0	complete-lines	aedfa865aa63f240	-
apps/desktop/examples/gif_favorites_long.json	added	1	0	complete-lines	0b7c1365611cbb97	-
apps/desktop/examples/profile_preview.rs	modified	40	3	complete-lines	d57e52fe3b6ee129	-
apps/desktop/examples/scrolling_preferences.rs	modified	1	0	complete-lines	fc92da62732085c0	-
apps/desktop/src/app_settings.rs	modified	9	1	complete-lines	ca33d3d5282c7c7d	-
apps/desktop/src/gpu.rs	modified	181	1	complete-lines	3fb3316046cfd408	-
apps/desktop/src/main.rs	modified	17	2	complete-lines	e6269c9354bd544b	-
apps/desktop/src/pointer.rs	modified	2	0	complete-lines	c011dc73278bc1a5	-
apps/desktop/src/screen.rs	modified	24	3	complete-lines	125d9e810f4e80ed	-
apps/desktop/src/video_capabilities.rs	modified	571	178	complete-lines	b88a5d378089350f	-
apps/desktop/src/voice.rs	modified	179	29	complete-lines	1402c34b908dede0	-
assets/licenses/dependencies/PROVENANCE.md	modified	9	7	complete-lines	6acaaa1b0ca2a9e5	-
assets/licenses/dependencies/overrides.json	modified	10	10	complete-lines	036a4582b2c40795	-
assets/licenses/voice/PROVENANCE.md	modified	16	0	complete-lines	52a9541093f6edd8	-
assets/licenses/voice/Vulkan-Headers-1.3.290-Apache-2.0.txt	added	202	0	complete-lines	568ac726d983e990	-
assets/licenses/voice/Vulkan-Headers-1.3.290-LICENSE.md	added	18	0	complete-lines	1a876ae96b0a9ce7	-
assets/licenses/voice/Vulkan-Headers-1.3.290-MIT.txt	added	9	0	complete-lines	aceb48ac5c508b1c	-
crates/client-core/src/gifs.rs	modified	6	0	complete-lines	4287e4edec3f0447	-
crates/client-core/src/screen.rs	modified	62	6	complete-lines	d1f18d020a1e4a8e	-
crates/discord-api/src/forum.rs	modified	219	79	complete-lines	b8afab3c2c5ada30	-
crates/discord-protocol/src/gif_favorites.rs	modified	4	6	complete-lines	4749a04b25761b97	-
crates/discord-voice/build.rs	modified	96	1	complete-lines	2ec59954ecc23ca3	-
crates/discord-voice/examples/camera_format.rs	modified	44	1	complete-lines	07a89051f41b46be	-
crates/discord-voice/examples/linux_screen.rs	modified	8	5	complete-lines	0161eea245fdc33d	-
crates/discord-voice/src/camera.rs	modified	587	71	complete-lines	f9da9dad3e6eae80	-
crates/discord-voice/src/camera/format.rs	modified	258	1	complete-lines	a98920c5fd1ad2e0	-
crates/discord-voice/src/camera/linux.rs	modified	187	44	complete-lines	062a35773e2c79e3	-
crates/discord-voice/src/camera/windows.rs	modified	156	49	complete-lines	501fa1e2cb2149c0	-
crates/discord-voice/src/camera/windows/directshow.rs	modified	137	31	complete-lines	9a4222920cfbc549	-
crates/discord-voice/src/camera_video.rs	modified	422	31	complete-lines	7570e4a6ba7c2a46	-
crates/discord-voice/src/lib.rs	modified	1	0	complete-lines	21a2a8fa313d955d	-
crates/discord-voice/src/screen.rs	modified	247	32	complete-lines	20cfa107e175d592	-
crates/discord-voice/src/screen/capture.rs	modified	5	5	complete-lines	b97222bde307efa2	-
crates/discord-voice/src/screen/capture_macos.rs	modified	1	6	complete-lines	fd2f2ba35ee30480	-
crates/discord-voice/src/screen/capture_windows.rs	modified	11	11	complete-lines	f1817a8d9912ecb2	-
crates/discord-voice/src/screen/convert.rs	modified	2	0	complete-lines	64f8a131ce1244cd	-
crates/discord-voice/src/screen/gstreamer.rs	modified	47	6	complete-lines	690c4791b434093b	-
crates/discord-voice/src/screen/linux.rs	modified	64	14	complete-lines	085cbfa8e5c5f1b2	-
crates/discord-voice/src/test_stream.rs	modified	2	1	complete-lines	85906c389e930080	-
crates/discord-voice/src/transport.rs	modified	112	31	complete-lines	734f591e58692dbb	-
crates/discord-voice/src/video_backend.rs	modified	266	76	complete-lines	a4cecf3bfd29b01d	-
crates/discord-voice/src/video_capabilities.rs	modified	77	12	complete-lines	92c507294ab0edda	-
crates/discord-voice/src/video_encode.rs	modified	398	58	complete-lines	42e9ef4f87a697f9	-
crates/discord-voice/src/video_encode_ffmpeg.c	modified	61	15	complete-lines	d36f97db13b94608	-
crates/discord-voice/src/video_encode_ffmpeg.h	modified	13	2	complete-lines	443cc7b2bc191c21	-
crates/discord-voice/src/video_encode_linux.rs	modified	63	0	complete-lines	8529af8ecd4a2bed	-
crates/discord-voice/src/video_encode_macos.rs	modified	27	7	complete-lines	49fb7da1720d8934	-
crates/discord-voice/src/video_encode_windows.rs	modified	51	13	complete-lines	e4e4145b9a9c9f80	-
crates/discord-voice/src/video_gpu.c	added	354	0	complete-lines	53eeee72802756cd	-
crates/discord-voice/src/video_gpu.h	added	58	0	complete-lines	140784f7137d46c1	-
crates/discord-voice/src/video_gpu.rs	added	125	0	complete-lines	4d821895eb066e2c	-
crates/discord-voice/src/video_query.c	added	63	0	complete-lines	e41eafe8a02ebaf2	-
crates/discord-voice/src/video_query_amf.cpp	added	308	0	complete-lines	03ce37890e8d82b5	-
crates/discord-voice/src/video_query_nvenc.c	added	288	0	complete-lines	2223e9eff18d8b4a	-
crates/discord-voice/src/video_query_qsv.c	added	149	0	complete-lines	16b84fdc986da0ce	-
crates/discord-voice/src/video_query_videotoolbox.c	added	128	0	complete-lines	b65b8a6930c9996e	-
crates/discord-voice/tests/native/test_amf_query.py	added	141	0	complete-lines	4167c281df2c2c21	-
crates/discord-voice/tests/native/test_ffmpeg_gpu_patch.py	added	59	0	complete-lines	e09637748ec84036	-
crates/discord-voice/tests/native/test_video_encoding.py	added	28	0	complete-lines	5ac61c1debea9430	-
crates/discord-voice/tests/native/test_video_queries.py	added	95	0	complete-lines	e61ca7945294ee55	-
crates/discord-voice/tests/native/video_encode_timing_test.c	added	115	0	complete-lines	bd23a68a30890f08	-
crates/discord-voice/tests/native/video_gpu_binding_test.c	added	116	0	complete-lines	fa49dc9d4f788dbe	-
crates/discord-voice/tests/native/video_gpu_identity_test.c	added	52	0	complete-lines	dac58c0646cd0158	-
crates/discord-voice/tests/native/video_qsv_quality_test.c	added	28	0	complete-lines	6d1504bb6f94fa40	-
crates/discord-voice/tests/native/video_query_amf_mock.c	added	116	0	complete-lines	a9d075aa82bff696	-
crates/discord-voice/tests/native/video_query_amf_scoped_test.cpp	added	61	0	complete-lines	f7933dafe1edbeb3	-
crates/discord-voice/tests/native/video_query_amf_test.cpp	added	22	0	complete-lines	f74b68b58d1ab23c	-
crates/discord-voice/tests/native/video_query_dispatcher_test.c	added	61	0	complete-lines	fdf5b2b99ab1b73a	-
crates/discord-voice/tests/native/video_query_no_sdk_test.c	added	24	0	complete-lines	3f84d93cb35555ae	-
crates/discord-voice/tests/native/video_query_nvenc_cuda.c	added	50	0	complete-lines	b8d4094075ea636b	-
crates/discord-voice/tests/native/video_query_nvenc_nvenc.c	added	84	0	complete-lines	56ecbea36485c19b	-
crates/discord-voice/tests/native/video_query_nvenc_test.c	added	67	0	complete-lines	5ffe3f0fc31531f4	-
crates/discord-voice/tests/native/video_query_qsv_test.c	added	130	0	complete-lines	70c7e2e3eccb9196	-
crates/local-store/src/lib.rs	modified	65	10	complete-lines	d0c7d9c1e1948189	-
crates/model/src/gifs.rs	modified	25	2	complete-lines	731a8ec4908657f2	-
crates/model/src/graphics.rs	modified	119	0	complete-lines	b9fafb7cf4e7816e	-
crates/model/src/lib.rs	modified	1	1	complete-lines	969f2b99e7e1f831	-
crates/model/src/voice_settings.rs	modified	112	2	complete-lines	bec28bce2154b1ff	-
crates/ui/examples/autoscroll.rs	modified	2	0	complete-lines	28d38c64524742fb	-
crates/ui/examples/composer_scroll.rs	modified	1	0	complete-lines	fc92da62732085c0	-
crates/ui/examples/member_paging.rs	modified	1	0	complete-lines	fc92da62732085c0	-
crates/ui/locales/cs/main.ftl	modified	3	0	complete-lines	36d44a7626724c51	-
crates/ui/locales/en-US/main.ftl	modified	25	4	complete-lines	e3b2af1490b1c9a5	-
crates/ui/src/attachments.rs	modified	34	8	complete-lines	48d66a310f9722fd	-
crates/ui/src/avatars.rs	modified	5	2	complete-lines	cb630b7ba1982dd6	-
crates/ui/src/categories.rs	modified	31	18	complete-lines	04949e84e26e4027	-
crates/ui/src/channel_menu.rs	modified	2	0	complete-lines	28d38c64524742fb	-
crates/ui/src/design.rs	modified	2	0	complete-lines	026618011d722a70	-
crates/ui/src/embeds.rs	modified	121	69	complete-lines	a41aeb12b31af2ae	-
crates/ui/src/emoji_picker.rs	modified	40	6	complete-lines	79c94edb149eb9d8	-
crates/ui/src/emoticons.rs	added	116	0	complete-lines	c018d69a56f92bf4	-
crates/ui/src/friends.rs	modified	1	0	complete-lines	fc92da62732085c0	-
crates/ui/src/gif_favorite_tests.rs	added	146	0	complete-lines	d9bb4828490dc2ab	-
crates/ui/src/keybinds.rs	modified	42	0	complete-lines	941ed469abcd95fb	-
```

### PR 7 page 1

rows=14; complete-lines=13; partial-lines=0; missing=1

```tsv
apps/desktop/examples/video_formats.rs	modified	48	11	complete-lines	8efdf7a62405a0c4	-
apps/desktop/src/audio.rs	modified	257	18	complete-lines	2876fecad0139934	-
apps/desktop/src/avatars.rs	modified	133	30	complete-lines	acdeb1f581629f2a	-
apps/desktop/src/video.rs	modified	45	72	complete-lines	9dde9fe5a5980ac5	-
apps/desktop/src/video/fallback.rs	modified	7	4	complete-lines	8e4454f88385ebeb	-
apps/desktop/tests/fixtures/README.md	modified	9	1	complete-lines	f27a8ad2a5b481b8	-
apps/desktop/tests/fixtures/audio-tone.ogg	added	0	0	missing	-	-
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	complete-lines	796fb6f62f978197	-
crates/platform/src/video/ffmpeg.rs	modified	364	2	complete-lines	2b0f720c7dee950c	-
crates/platform/src/video/video_decode_ffmpeg.c	modified	109	0	complete-lines	deacda6fe460f799	-
crates/platform/src/video/video_encode_ffmpeg.h	modified	8	0	complete-lines	31d20cb394957cbf	-
docs/performance.md	modified	35	0	complete-lines	e5c43fd7dd8112ab	-
docs/platform-support.md	modified	13	1	complete-lines	531735aeeb3e5ae1	-
packaging/ffmpeg/README.md	modified	4	0	complete-lines	141027898b5e6191	-
```

### PR 8 page 1

rows=45; complete-lines=43; partial-lines=0; missing=2

```tsv
apps/desktop/src/main.rs	modified	7	3	complete-lines	456776acf51a7dfc	-
apps/desktop/src/notification_runtime.rs	modified	2	0	complete-lines	d882396937cf8db6	-
crates/client-core/src/channel_actions.rs	modified	16	1	complete-lines	e1e0ef31dfcb55e7	-
crates/client-core/src/notifications.rs	modified	572	14	complete-lines	0b03a3e46346f9a1	-
crates/client-core/src/permissions.rs	modified	1	1	complete-lines	387c280a97194856	-
crates/client-core/src/read_state.rs	modified	166	14	complete-lines	4864020573705e30	-
crates/client-core/src/server_actions.rs	modified	71	1	complete-lines	8ec94c4a18025dbb	-
crates/client-core/src/user_actions.rs	modified	75	10	complete-lines	2855ee8563d4e4f2	-
crates/discord-api/src/server_actions.rs	modified	72	10	complete-lines	14cc154ed481ac1d	-
crates/discord-api/src/user_actions.rs	modified	85	16	complete-lines	1e0469846c391941	-
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	complete-lines	796fb6f62f978197	-
crates/local-store/src/lib.rs	modified	38	0	complete-lines	c9bf87781316d6e4	-
crates/model/src/channel_preferences.rs	modified	64	0	complete-lines	d8476f5687bff49f	-
crates/model/src/keybinds.rs	modified	22	1	complete-lines	1dae8956abc47291	-
crates/platform/src/notifications.rs	modified	52	13	complete-lines	71a03e9e5d411b2f	-
crates/ui/locales/cs/main.ftl	modified	21	0	complete-lines	b751220ac0c80033	-
crates/ui/locales/de/main.ftl	modified	21	0	complete-lines	c5d3c59fcabd5b0f	-
crates/ui/locales/en-US/main.ftl	modified	21	0	complete-lines	28e728be632e3365	-
crates/ui/locales/es/main.ftl	modified	21	0	complete-lines	b4d850b52f4abf6a	-
crates/ui/locales/fr/main.ftl	modified	21	0	complete-lines	7abf6c5476fe8934	-
crates/ui/locales/it/main.ftl	modified	21	0	complete-lines	0a8848bea282423f	-
crates/ui/locales/ja/main.ftl	modified	21	0	complete-lines	35ff019e3e1a84a7	-
crates/ui/locales/pl/main.ftl	modified	21	0	complete-lines	9101f9e2e2a82e7d	-
crates/ui/locales/pt-BR/main.ftl	modified	21	0	complete-lines	bb0d6fa8baccaff9	-
crates/ui/locales/ru/main.ftl	modified	21	0	complete-lines	c01eefbeb7c62783	-
crates/ui/locales/tr/main.ftl	modified	21	0	complete-lines	c942d13d9d6d3011	-
crates/ui/locales/zh-CN/main.ftl	modified	21	0	complete-lines	3697049b925a0d9f	-
crates/ui/locales/zh-TW/main.ftl	modified	21	0	complete-lines	ad05a20feab8368c	-
crates/ui/src/categories.rs	modified	186	8	complete-lines	cffaa74a376a5634	-
crates/ui/src/channel_menu.rs	modified	32	27	complete-lines	884d1c59fd3dd960	-
crates/ui/src/group_menu.rs	modified	33	17	complete-lines	a16bb86c23215303	-
crates/ui/src/guild_folders.rs	modified	27	0	complete-lines	10ab12fa3cef6965	-
crates/ui/src/keybinds.rs	modified	14	2	complete-lines	a8242de744d35ca7	-
crates/ui/src/lib.rs	modified	249	1	complete-lines	bb6414f02ab587ba	-
crates/ui/src/notifications.rs	modified	42	1	complete-lines	af1f0a8f19d48965	-
crates/ui/src/server_menu.rs	modified	32	0	complete-lines	6ac8a66dc4f8cd55	-
crates/ui/src/server_notification_tests.rs	modified	77	1	complete-lines	0dc4dc0c6a1e4ff3	-
crates/ui/src/server_notifications.rs	modified	165	3	complete-lines	25abea40d4fe2562	-
crates/ui/src/user_menu.rs	modified	72	26	complete-lines	cdabb733b583fc24	-
docs/design.md	modified	27	1	complete-lines	65b612296b06b84b	-
docs/discord-compatibility.md	modified	18	1	complete-lines	c5d012c9454deba4	-
docs/performance.md	modified	47	0	complete-lines	54ceebe37c35a4b5	-
docs/pr-evidence/user-controls-qol/after.png	added	0	0	missing	-	-
docs/pr-evidence/user-controls-qol/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	11	2	complete-lines	c7e632abad5f592b	-
```

### PR 9 page 1

rows=70; complete-lines=68; partial-lines=0; missing=2

```tsv
.github/workflows/ci.yml	modified	32	0	complete-lines	b3a00441b4f6012f	-
README.md	modified	1	0	complete-lines	8913bd4a2b17e467	-
apps/desktop/examples/profile_preview.rs	modified	6	0	complete-lines	65fcb032cb966774	-
apps/desktop/src/avatars.rs	modified	0	129	complete-lines	ea98baa0934b7f9e	-
apps/desktop/src/channel_demo.rs	modified	30	3	complete-lines	4e1f67f66b449864	-
apps/desktop/src/connection.rs	modified	88	3	complete-lines	d3691b969d6c29c3	-
apps/desktop/src/group_demo.rs	added	129	0	complete-lines	0edb3b39f3ac3572	-
apps/desktop/src/inbox_demo.rs	added	112	0	complete-lines	6782619af8737e7e	-
apps/desktop/src/main.rs	modified	28	35	complete-lines	28a54972033f2d1f	-
crates/client-core/src/channel_actions.rs	modified	673	13	complete-lines	10b73403e002cad8	-
crates/client-core/src/group_actions.rs	modified	605	9	complete-lines	df15b177ff5507f4	-
crates/client-core/src/inbox.rs	added	305	0	complete-lines	5982f1460900b59a	-
crates/client-core/src/lib.rs	modified	150	13	complete-lines	d591a289cfc2a89f	-
crates/client-core/src/message_actions.rs	modified	18	0	complete-lines	48ea42d4de7fc446	-
crates/client-core/src/notifications.rs	modified	55	6	complete-lines	790eef7796da11fb	-
crates/client-core/src/polls.rs	modified	78	1	complete-lines	c4f8823146e773c5	-
crates/client-core/src/read_state.rs	modified	56	0	complete-lines	f58c90eee60ac0e4	-
crates/client-core/src/user_actions.rs	modified	20	3	complete-lines	a14184475089d8df	-
crates/discord-api/src/channel_actions.rs	modified	255	2	complete-lines	19c761b32a99c84c	-
crates/discord-api/src/group_actions.rs	modified	374	1	complete-lines	d371e0687560057f	-
crates/discord-api/src/inbox.rs	added	217	0	complete-lines	885011cac1d2009d	-
crates/discord-api/src/lib.rs	modified	31	1	complete-lines	2ae184bb81e67acc	-
crates/discord-gateway/src/lib.rs	modified	1	0	complete-lines	e06b676157b1ca7a	-
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	complete-lines	796fb6f62f978197	-
crates/discord-protocol/src/group_actions.rs	modified	11	0	complete-lines	749f8de6277215d2	-
crates/discord-protocol/src/inbox.rs	added	80	0	complete-lines	3308d53611101ce4	-
crates/discord-protocol/src/lib.rs	modified	5	0	complete-lines	df976dbc40c6734c	-
crates/model/src/inbox.rs	added	40	0	complete-lines	4b3415b66600c4d7	-
crates/model/src/lib.rs	modified	1	0	complete-lines	dd776c80cb2df62a	-
crates/test-support/src/lib.rs	modified	2	0	complete-lines	e9a01d0a2301486b	-
crates/ui/locales/cs/main.ftl	modified	33	0	complete-lines	8a8b6d99864ea147	-
crates/ui/locales/de/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/en-US/main.ftl	modified	79	0	complete-lines	5592d82992f1bbc3	-
crates/ui/locales/es/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/fr/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/it/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/ja/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/pl/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/pt-BR/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/ru/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/tr/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/zh-CN/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/locales/zh-TW/main.ftl	modified	33	0	complete-lines	7a1f0d855485ee21	-
crates/ui/src/announcements.rs	added	126	0	complete-lines	e3dd4b8476a1f790	-
crates/ui/src/archives.rs	modified	1	1	complete-lines	e79597da20b6398b	-
crates/ui/src/emoji_picker.rs	modified	6	0	complete-lines	9d7dcc52190e4c0e	-
crates/ui/src/forwarding.rs	modified	25	2	complete-lines	afedd4d9453bdeba	-
crates/ui/src/friends.rs	modified	6	0	complete-lines	b4f304030a135043	-
crates/ui/src/group_members.rs	added	377	0	complete-lines	987b4416a6540e7b	-
crates/ui/src/group_menu.rs	modified	6	0	complete-lines	7cf79e83094a2465	-
crates/ui/src/inbox.rs	added	1127	0	complete-lines	cd446dd2b5446b9f	-
crates/ui/src/lib.rs	modified	130	9	complete-lines	c3451e736069aa76	-
crates/ui/src/post_menu.rs	modified	158	0	complete-lines	b757901c1435b307	-
crates/ui/src/restricted.rs	added	328	0	complete-lines	95590da7460fab55	-
crates/ui/src/search.rs	modified	195	13	complete-lines	d2f98de21dda0c4a	-
crates/ui/src/thread_create.rs	modified	217	31	complete-lines	69e0a718169585cf	-
crates/ui/src/thread_members.rs	added	249	0	complete-lines	16709be08df09663	-
crates/ui/src/timeline.rs	modified	183	1	complete-lines	2ed4b4e9a2dda045	-
docs/design.md	modified	20	0	complete-lines	32bc36bac4bfb850	-
docs/discord-compatibility.md	modified	167	0	complete-lines	3d96fef537d54200	-
docs/performance.md	modified	189	0	complete-lines	55501dbeff9f2d4e	-
docs/pr-evidence/desktop-inbox/README.md	added	11	0	complete-lines	3a9cca642949ac3f	-
docs/pr-evidence/desktop-inbox/after.png	added	0	0	missing	-	-
docs/pr-evidence/desktop-inbox/before.png	added	0	0	missing	-	-
docs/pr-evidence/desktop-messaging-parity/README.md	added	67	0	complete-lines	d71bde18d3e1ca1b	-
docs/storage-policy.md	modified	32	0	complete-lines	f9d436a0cae87118	-
fuzz/README.md	modified	1	1	complete-lines	dbd6a4ed3ab1d2ae	-
fuzz/fuzz_targets/decode.rs	modified	4	0	complete-lines	a91443a050f981e1	-
fuzz/seeds/decode/inbox-synthetic.json	added	1	0	complete-lines	c3342fc3b9dea436	-
scripts/compare-replay.py	added	139	0	complete-lines	668d657f74832988	-
```

### PR 10 page 1

rows=51; complete-lines=49; partial-lines=0; missing=2

```tsv
.github/workflows/ci.yml	modified	32	0	complete-lines	b3a00441b4f6012f	-
README.md	modified	1	0	complete-lines	2aa92e5024cd9aca	-
apps/desktop/examples/profile_preview.rs	modified	2	0	complete-lines	e46d611162ecc749	-
apps/desktop/src/avatars.rs	modified	0	129	complete-lines	ea98baa0934b7f9e	-
apps/desktop/src/connection.rs	modified	14	0	complete-lines	a14109864e72886a	-
apps/desktop/src/interaction_uploads.rs	modified	249	49	complete-lines	b9b122c6ae99e419	-
apps/desktop/src/main.rs	modified	19	2	complete-lines	525f2fb9bae9dccc	-
apps/desktop/src/slash_demo.rs	modified	35	4	complete-lines	a8cdf3f7441ef9c2	-
apps/desktop/src/uploads.rs	modified	3	0	complete-lines	b935fc682859eb52	-
crates/client-core/src/application_commands.rs	modified	665	12	complete-lines	2b57b17ff11aadd8	-
crates/client-core/src/interactions.rs	modified	71	10	complete-lines	52181e5c113e237a	-
crates/client-core/src/lib.rs	modified	15	0	complete-lines	b2af6a153241ab78	-
crates/client-core/src/member_search.rs	modified	57	0	complete-lines	759f7fada436e810	-
crates/discord-api/src/interactions.rs	modified	170	24	complete-lines	d11df9d6fbb6524f	-
crates/discord-api/src/lib.rs	modified	14	1	complete-lines	c1beb09079bf2064	-
crates/discord-api/src/upload.rs	modified	67	5	complete-lines	fc8763e362950db3	-
crates/discord-gateway/src/interactions.rs	modified	9	0	complete-lines	96e6256c95a3d32c	-
crates/discord-gateway/src/lib.rs	modified	1	1	complete-lines	bc324c369862bb8c	-
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	complete-lines	796fb6f62f978197	-
crates/discord-protocol/src/application_commands.rs	modified	91	3	complete-lines	a013a1949a366bb4	-
crates/model/src/application_commands.rs	modified	240	12	complete-lines	655834540195835a	-
crates/ui/locales/cs/main.ftl	modified	12	0	complete-lines	c1cc86b873dd7650	-
crates/ui/locales/de/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/en-US/main.ftl	modified	12	0	complete-lines	716a9c5b7fb666d7	-
crates/ui/locales/es/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/fr/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/it/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/ja/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/pl/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/pt-BR/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/ru/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/tr/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/zh-CN/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/locales/zh-TW/main.ftl	modified	7	0	complete-lines	0b44026eb93b78d2	-
crates/ui/src/lib.rs	modified	19	2	complete-lines	c937e1f9939b3f50	-
crates/ui/src/mentions.rs	modified	122	14	complete-lines	2e83643c313c0bab	-
crates/ui/src/slash_commands.rs	modified	521	36	complete-lines	dd8ee97c015dd04f	-
crates/ui/src/timeline.rs	modified	9	0	complete-lines	80a0d3e1b8eb9dc2	-
crates/ui/src/user_menu.rs	modified	104	4	complete-lines	3f482ac063cb8749	-
docs/design.md	modified	6	0	complete-lines	03644ac75da1ef7a	-
docs/discord-compatibility.md	modified	47	0	complete-lines	dceaa70683f168a2	-
docs/performance.md	modified	81	0	complete-lines	8f11f8638cdae361	-
docs/pr-evidence/application-commands/README.md	added	13	0	complete-lines	0be215c8727e35ce	-
docs/pr-evidence/application-commands/after.png	added	0	0	missing	-	-
docs/pr-evidence/application-commands/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	20	0	complete-lines	0aebcaee5c8c8cce	-
fuzz/README.md	modified	2	0	complete-lines	ebe7d18b01a2fc2d	-
fuzz/fuzz_targets/decode.rs	modified	10	0	complete-lines	7d2a18561082dd7d	-
fuzz/seeds/decode/account-command-index.json	added	1	0	complete-lines	266f9cfc1766a780	-
fuzz/seeds/decode/command-choices.json	added	1	0	complete-lines	550e0c8068f38642	-
scripts/compare-replay.py	added	139	0	complete-lines	668d657f74832988	-
```

### PR 11 page 1

rows=49; complete-lines=47; partial-lines=0; missing=2

```tsv
.github/workflows/ci.yml	modified	32	0	complete-lines	b3a00441b4f6012f	-
README.md	modified	1	1	complete-lines	2ccae071945222cd	-
apps/desktop/examples/profile_preview.rs	modified	4	2	complete-lines	69d381acca2cf4f8	-
apps/desktop/src/avatars.rs	modified	0	129	complete-lines	ea98baa0934b7f9e	-
apps/desktop/src/server_settings_demo.rs	modified	330	226	complete-lines	8bb57acc6de918bd	-
crates/client-core/src/lib.rs	modified	1	0	complete-lines	85e59ea1b4e3e923	-
crates/client-core/src/server_admin.rs	modified	155	8	complete-lines	e7d481d7bb6c9966	-
crates/client-core/src/server_moderation.rs	added	554	0	complete-lines	f291e9c5e0237448	-
crates/discord-api/src/lib.rs	modified	45	1	complete-lines	6c301b09c90524c4	-
crates/discord-api/src/server_admin.rs	modified	6	1	complete-lines	6b50fd68a9a0f410	-
crates/discord-api/src/server_moderation.rs	added	417	0	complete-lines	ed86b3bfa09433d7	-
crates/discord-protocol/src/automod.rs	added	135	0	complete-lines	5415a2a21b90ea55	-
crates/discord-protocol/src/lib.rs	modified	2	0	complete-lines	fe16af171f450ad0	-
crates/discord-protocol/src/moderation.rs	added	33	0	complete-lines	29a8f0c61638e1a2	-
crates/model/src/automod.rs	added	436	0	complete-lines	923070ae9cc13155	-
crates/model/src/lib.rs	modified	2	0	complete-lines	fe16af171f450ad0	-
crates/model/src/moderation.rs	added	128	0	complete-lines	15597895824864fa	-
crates/model/src/permissions.rs	modified	1	0	complete-lines	1e8db73a6a4c3ed4	-
crates/model/src/server_admin.rs	modified	16	0	complete-lines	7cfd71a89cbf5c9d	-
crates/ui/locales/cs/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/de/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/en-US/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/es/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/fr/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/it/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/ja/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/pl/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/pt-BR/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/ru/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/tr/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/zh-CN/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/zh-TW/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/src/lib.rs	modified	3	1	complete-lines	4f0752c61ec3c60a	-
crates/ui/src/server_automod.rs	added	687	0	complete-lines	1e6d636337b641b7	-
crates/ui/src/server_menu.rs	modified	2	1	complete-lines	2da87cd50747a353	-
crates/ui/src/server_moderation.rs	added	427	0	complete-lines	b4f95efaed8f10c0	-
crates/ui/src/server_roles.rs	modified	1	0	complete-lines	136fc359e3c70994	-
crates/ui/src/server_settings.rs	modified	87	3	complete-lines	996cfb7b0ac330d5	-
docs/design.md	modified	8	0	complete-lines	f74bf4f340e3ac79	-
docs/discord-compatibility.md	modified	35	0	complete-lines	86f7df2e4bb02607	-
docs/performance.md	modified	107	0	complete-lines	3ce889c7f807f2a5	-
docs/pr-evidence/server-moderation/after.png	added	0	0	missing	-	-
docs/pr-evidence/server-moderation/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	12	0	complete-lines	5b52aded324a306b	-
fuzz/README.md	modified	1	1	complete-lines	b47f5059f0d741be	-
fuzz/fuzz_targets/decode.rs	modified	12	0	complete-lines	86cd632db60c8041	-
fuzz/seeds/decode/automod-synthetic.json	added	1	0	complete-lines	95297f80ab96a9b2	-
fuzz/seeds/decode/bans-synthetic.json	added	2	0	complete-lines	722b11bf84511d30	-
scripts/compare-replay.py	added	139	0	complete-lines	668d657f74832988	-
```

### PR 12 page 1

rows=100; complete-lines=99; partial-lines=0; missing=1

```tsv
.github/workflows/ci.yml	modified	32	0	complete-lines	b3a00441b4f6012f	-
Cargo.lock	modified	1	0	complete-lines	0a19236473a02642	-
README.md	modified	3	2	complete-lines	38c411fe2f690045	-
apps/desktop/examples/profile_preview.rs	modified	3	2	complete-lines	dcee390315edef8d	-
apps/desktop/examples/video_formats.rs	modified	48	11	complete-lines	8efdf7a62405a0c4	-
apps/desktop/src/app_settings.rs	modified	2	0	complete-lines	2be1ac2348ba3d54	-
apps/desktop/src/audio.rs	modified	439	30	complete-lines	342f0af4886e0b0c	-
apps/desktop/src/audio/source.rs	modified	22	5	complete-lines	02dcd874cdec1a1e	-
apps/desktop/src/audio/streaming.rs	modified	72	34	complete-lines	59860e3e244b7aaa	-
apps/desktop/src/audio/stretch.rs	added	195	0	complete-lines	c09740aee261ac71	-
apps/desktop/src/avatars.rs	modified	133	159	complete-lines	d1c71ed6a2d8e6db	-
apps/desktop/src/cache.rs	modified	1	0	complete-lines	f6686dbfe2ddb2af	-
apps/desktop/src/connection.rs	modified	147	2	complete-lines	13da828766be258c	-
apps/desktop/src/extension_bridge.rs	modified	47	0	complete-lines	8bd0890793558e66	-
apps/desktop/src/extensions.rs	modified	30	5	complete-lines	09d947cb5433d19f	-
apps/desktop/src/interaction_uploads.rs	modified	1	0	complete-lines	b8c00e93e18be918	-
apps/desktop/src/main.rs	modified	167	2	complete-lines	89a605a5b2a105f7	-
apps/desktop/src/media_output.rs	added	264	0	complete-lines	9c74ec9b93ec26a3	-
apps/desktop/src/notification_sounds.rs	modified	58	6	complete-lines	a162110fed23960a	-
apps/desktop/src/ogg_opus.rs	added	154	0	complete-lines	baedda3545ec712e	-
apps/desktop/src/screen.rs	modified	5	0	complete-lines	5cf6a51ca1ed3cc5	-
apps/desktop/src/server_settings_demo.rs	modified	67	1	complete-lines	d0cba1b7474f3912	-
apps/desktop/src/sign_in.rs	modified	6	0	complete-lines	dfde4cae7a6519b1	-
apps/desktop/src/sound_upload.rs	added	396	0	complete-lines	b4a286788cd1d529	-
apps/desktop/src/soundboard.rs	added	379	0	complete-lines	1f40e512b0bf544d	-
apps/desktop/src/uploads.rs	modified	1	0	complete-lines	bc37f32e1d680fad	-
apps/desktop/src/video.rs	modified	88	78	complete-lines	73a150ea9a2d4b52	-
apps/desktop/src/video/fallback.rs	modified	7	4	complete-lines	8e4454f88385ebeb	-
apps/desktop/src/video/output.rs	modified	56	9	complete-lines	2f28c52e96f4df76	-
apps/desktop/src/video/source.rs	modified	121	2	complete-lines	ce17904a15b4ec87	-
apps/desktop/src/voice.rs	modified	120	3	complete-lines	01a7b6c9fcca4a94	-
apps/desktop/src/voice_messages.rs	added	500	0	complete-lines	a7423390d0ab1f9f	-
apps/desktop/src/watch.rs	modified	73	7	complete-lines	68c80a4a7072fb02	-
apps/desktop/tests/fixtures/README.md	modified	9	1	complete-lines	f27a8ad2a5b481b8	-
apps/desktop/tests/fixtures/audio-tone.ogg	added	0	0	missing	-	-
crates/client-core/src/lib.rs	modified	69	0	complete-lines	72cb351cea1941e8	-
crates/client-core/src/permissions.rs	modified	5	0	complete-lines	5c510e02c3517273	-
crates/client-core/src/server_admin.rs	modified	445	2	complete-lines	f3fad641d9513976	-
crates/client-core/src/soundboard.rs	added	789	0	complete-lines	85810ef12f33e71d	-
crates/discord-api/Cargo.toml	modified	1	0	complete-lines	b4c989ff0bde6ec1	-
crates/discord-api/src/lib.rs	modified	265	0	complete-lines	c45ff82f263790f8	-
crates/discord-api/src/server_admin.rs	modified	286	0	complete-lines	eb484877235ed0f1	-
crates/discord-api/src/upload.rs	modified	127	0	complete-lines	e83566a5526c13a6	-
crates/discord-api/src/upload/voice.rs	added	130	0	complete-lines	c1194fd3fe1accc1	-
crates/discord-gateway/src/lib.rs	modified	26	1	complete-lines	e10315e1cbda20c7	-
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	complete-lines	796fb6f62f978197	-
crates/discord-protocol/src/lib.rs	modified	1	0	complete-lines	1e037d2f4691bf07	-
crates/discord-protocol/src/server_admin.rs	modified	2	0	complete-lines	cd9eaab6f1fac793	-
crates/discord-protocol/src/soundboard.rs	added	364	0	complete-lines	c967fd830e4f7944	-
crates/discord-voice/README.md	modified	2	0	complete-lines	57e7badd8cea219b	-
crates/discord-voice/src/audio.rs	modified	35	0	complete-lines	788d94fef519307d	-
crates/discord-voice/src/audio/recording.rs	added	567	0	complete-lines	4cfcc83cbae24961	-
crates/discord-voice/src/crypto.rs	modified	63	9	complete-lines	f45205b49d4575fc	-
crates/discord-voice/src/effects.rs	added	167	0	complete-lines	2150d8deca0fba4c	-
crates/discord-voice/src/jitter.rs	modified	33	9	complete-lines	fd1dc2e218467c69	-
crates/discord-voice/src/lib.rs	modified	5	1	complete-lines	04b27d5432c3e7b2	-
crates/discord-voice/src/mixer.rs	modified	93	2	complete-lines	a8bdb4ca60bf00dc	-
crates/discord-voice/src/screen.rs	modified	16	0	complete-lines	1354def498d37fa6	-
crates/discord-voice/src/stream_playout.rs	modified	1	1	complete-lines	6cda7134170b50c5	-
crates/discord-voice/src/stream_sync.rs	added	335	0	complete-lines	861eb1e32a8903fa	-
crates/discord-voice/src/transport.rs	modified	78	9	complete-lines	6fc79812e85add88	-
crates/discord-voice/src/video.rs	modified	53	0	complete-lines	86191e4103888261	-
crates/discord-voice/src/video_receive.rs	modified	14	0	complete-lines	03757fbbe43f7b8d	-
crates/extensions/examples/sdk_check.rs	modified	57	0	complete-lines	41a507760ee7aea5	-
crates/extensions/src/discovery.rs	modified	1	0	complete-lines	302ffa19c3f25c2a	-
crates/extensions/src/lib.rs	modified	14	0	complete-lines	6c2216a324ff26b6	-
crates/extensions/src/voice_messages.rs	added	38	0	complete-lines	017371adc51254c7	-
crates/extensions/tests/app_contract.rs	modified	3	2	complete-lines	d184d0acc88cd16b	-
crates/extensions/tests/voice_messages.rs	added	154	0	complete-lines	3282eb970fa23369	-
crates/local-store/src/lib.rs	modified	9	1	complete-lines	1904db2780fd800a	-
crates/model/src/lib.rs	modified	1	0	complete-lines	1e037d2f4691bf07	-
crates/model/src/permissions.rs	modified	3	0	complete-lines	94ff3b8329311af7	-
crates/model/src/server_admin.rs	modified	169	0	complete-lines	cd8c56c18374ef35	-
crates/model/src/soundboard.rs	added	46	0	complete-lines	1235adf37ab346d4	-
crates/platform/src/save.rs	modified	15	0	complete-lines	82ab45221d06ab66	-
crates/platform/src/video/ffmpeg.rs	modified	364	2	complete-lines	2b0f720c7dee950c	-
crates/platform/src/video/video_decode_ffmpeg.c	modified	109	0	complete-lines	deacda6fe460f799	-
crates/platform/src/video/video_encode_ffmpeg.h	modified	8	0	complete-lines	31d20cb394957cbf	-
crates/test-support/src/lib.rs	modified	50	0	complete-lines	8eae63028b59be84	-
crates/ui/locales/cs/main.ftl	modified	130	0	complete-lines	c60c56e6753ac736	-
crates/ui/locales/de/main.ftl	modified	132	0	complete-lines	9c880d26983d5ab0	-
crates/ui/locales/en-US/main.ftl	modified	134	0	complete-lines	12c609080cc86f5d	-
crates/ui/locales/es/main.ftl	modified	132	0	complete-lines	7db72e5ae5165c43	-
crates/ui/locales/fr/main.ftl	modified	132	0	complete-lines	e4e6f332936f2e93	-
crates/ui/locales/it/main.ftl	modified	132	0	complete-lines	fb658d24f072b6bb	-
crates/ui/locales/ja/main.ftl	modified	128	0	complete-lines	d70bea02f3c89169	-
crates/ui/locales/pl/main.ftl	modified	128	0	complete-lines	2aa0d296984cf419	-
crates/ui/locales/pt-BR/main.ftl	modified	132	0	complete-lines	0b7b04903a14f98d	-
crates/ui/locales/ru/main.ftl	modified	128	0	complete-lines	be644ae5ee67b68e	-
crates/ui/locales/tr/main.ftl	modified	128	0	complete-lines	ec2ae6772d888067	-
crates/ui/locales/zh-CN/main.ftl	modified	126	0	complete-lines	91eed1624cd3d048	-
crates/ui/locales/zh-TW/main.ftl	modified	126	0	complete-lines	c3667c46c786cfad	-
crates/ui/src/attachments/context_tests.rs	modified	1	0	complete-lines	407a1fac394545af	-
crates/ui/src/audio.rs	modified	300	1	complete-lines	e3d627be25ac8fbb	-
crates/ui/src/embeds.rs	modified	210	16	complete-lines	8d6ef169c66926ee	-
crates/ui/src/extensions_ui.rs	modified	3	0	complete-lines	dacdcbc494a561e5	-
crates/ui/src/lib.rs	modified	13	2	complete-lines	b3a04627e6c680ef	-
crates/ui/src/screen.rs	modified	3	0	complete-lines	2a63d7731f7c05d1	-
crates/ui/src/search.rs	modified	1	0	complete-lines	02783d6a8b2cb051	-
crates/ui/src/server_settings.rs	modified	90	2	complete-lines	bf853ac6f51aff4d	-
```

### PR 13 page 1

rows=51; complete-lines=49; partial-lines=0; missing=2

```tsv
.github/workflows/ci.yml	modified	32	0	complete-lines	b3a00441b4f6012f	-
apps/desktop/examples/profile_preview.rs	modified	29	0	complete-lines	f6009c05431bde9c	-
apps/desktop/src/connection.rs	modified	1	1	complete-lines	a07e0d20f1ec267a	-
apps/desktop/src/extension_app.rs	modified	49	2	complete-lines	73d4c5dbf01df14b	-
apps/desktop/src/extension_member_details.rs	modified	18	0	complete-lines	33f4751edf6350d9	-
apps/desktop/src/group_icon.rs	modified	70	7	complete-lines	3353d8fca1c7ed3f	-
apps/desktop/src/main.rs	modified	126	49	complete-lines	d4664cbb310040d1	-
apps/desktop/src/profile_settings_demo.rs	added	193	0	complete-lines	bbd284bc95c31c1a	-
crates/client-core/src/account_settings.rs	added	489	0	complete-lines	9063fcdf1932d7eb	-
crates/client-core/src/lib.rs	modified	156	0	complete-lines	e981a7c22db0f26d	-
crates/client-core/src/messaging_permissions.rs	modified	80	1	complete-lines	1170e404fd7a5825	-
crates/client-core/src/owned_cosmetics.rs	added	376	0	complete-lines	4562be58c3867fe6	-
crates/client-core/src/profile.rs	modified	61	1	complete-lines	aac0c0511b56d8a2	-
crates/client-core/src/server_profile.rs	added	484	0	complete-lines	7ac98d12a171f9f1	-
crates/discord-api/src/account_settings.rs	added	146	0	complete-lines	651e116b32c50b68	-
crates/discord-api/src/lib.rs	modified	44	0	complete-lines	83e8ad28a15d1ccd	-
crates/discord-api/src/owned_cosmetics.rs	added	123	0	complete-lines	473d6336fbb95fc9	-
crates/discord-api/src/profile_edit.rs	modified	112	21	complete-lines	ac88f46b4eea8392	-
crates/discord-api/src/server_profile.rs	added	183	0	complete-lines	d2756db8db04d8a4	-
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	complete-lines	796fb6f62f978197	-
crates/discord-protocol/src/account_settings.rs	added	230	0	complete-lines	7e83c498b179621e	-
crates/discord-protocol/src/lib.rs	modified	3	0	complete-lines	864f6e95f41bbcb2	-
crates/discord-protocol/src/messaging_permissions.rs	modified	248	2	complete-lines	304faa2ee7371da5	-
crates/discord-protocol/src/profile.rs	modified	75	1	complete-lines	ba9fa9c59d0eb236	-
crates/discord-protocol/src/profile_cosmetics.rs	added	381	0	complete-lines	e8e1e3e38c314e13	-
crates/discord-protocol/src/server_profile.rs	added	284	0	complete-lines	355a0e890bf9e5b3	-
crates/model/src/account_settings.rs	added	172	0	complete-lines	1137f8a4089c878d	-
crates/model/src/cosmetics.rs	modified	12	0	complete-lines	689ce49e10095459	-
crates/model/src/lib.rs	modified	4	0	complete-lines	da851fa6aa52acea	-
crates/model/src/messaging_permissions.rs	modified	5	0	complete-lines	d602ef42723480a1	-
crates/model/src/privacy_preferences.rs	added	198	0	complete-lines	d91ecd07983f1dad	-
crates/model/src/profile.rs	modified	100	3	complete-lines	0a1f6467b007b6ac	-
crates/model/src/profile_cosmetics.rs	added	189	0	complete-lines	927e4684eab9c5b2	-
crates/model/src/server_profile.rs	added	225	0	complete-lines	d91a0c76ecbe7982	-
crates/ui/locales/en-US/main.ftl	modified	9	0	complete-lines	ffd0e4f96331ba03	-
crates/ui/src/account_settings.rs	added	323	0	complete-lines	668dc60533f6e838	-
crates/ui/src/extension_account_actions.rs	modified	1	0	complete-lines	7f67c91236ea993f	-
crates/ui/src/extension_actions.rs	modified	2	1	complete-lines	d22bfa8ef7f6a261	-
crates/ui/src/lib.rs	modified	5	1	complete-lines	362bd5d9483d0231	-
crates/ui/src/messaging_permissions.rs	modified	4	56	complete-lines	b4cf4bdbffd426ba	-
crates/ui/src/owned_cosmetics.rs	added	91	0	complete-lines	ed7587bb9c107768	-
crates/ui/src/privacy_settings.rs	added	274	0	complete-lines	b4a1f20bf86ae270	-
crates/ui/src/profile_edit.rs	modified	196	50	complete-lines	9c70ed1569c67825	-
crates/ui/src/server_profile.rs	added	890	0	complete-lines	33d4184c9819ff07	-
crates/ui/src/settings.rs	modified	213	18	complete-lines	63fd6ad80fc6a84b	-
docs/discord-compatibility.md	modified	77	2	complete-lines	6240f3dbd9d73e67	-
docs/pr-evidence/profile-settings-parity/README.md	added	11	0	complete-lines	379643818ceb2444	-
docs/pr-evidence/profile-settings-parity/after.png	added	0	0	missing	-	-
docs/pr-evidence/profile-settings-parity/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	36	0	complete-lines	435ae7a839f5ded5	-
scripts/compare-replay.py	added	139	0	complete-lines	668d657f74832988	-
```

### PR 14 page 1

rows=75; complete-lines=71; partial-lines=0; missing=4

```tsv
.github/workflows/ci.yml	modified	32	0	complete-lines	b3a00441b4f6012f	-
README.md	modified	1	1	complete-lines	2ccae071945222cd	-
apps/desktop/examples/profile_preview.rs	modified	7	2	complete-lines	8162630338e5ddf2	-
apps/desktop/src/avatars.rs	modified	38	129	complete-lines	9db2a253cfa839f6	-
apps/desktop/src/channel_demo.rs	modified	20	0	complete-lines	5f394edc6e04fb70	-
apps/desktop/src/community_admin_demo.rs	added	216	0	complete-lines	f81ae08c3631d4f6	-
apps/desktop/src/connection.rs	modified	1	1	complete-lines	2e272911dd70fbf7	-
apps/desktop/src/extension_app.rs	modified	1	0	complete-lines	927ad65dd1759dfc	-
apps/desktop/src/group_icon.rs	modified	48	6	complete-lines	008625bf77914fc4	-
apps/desktop/src/main.rs	modified	78	0	complete-lines	e8c6b6748e50c467	-
apps/desktop/src/server_settings_demo.rs	modified	333	226	complete-lines	3c35748cf954f477	-
crates/client-core/src/channel_actions.rs	modified	191	7	complete-lines	745f586d626d7916	-
crates/client-core/src/community_admin.rs	added	578	0	complete-lines	6bcfd36ac2c2560c	-
crates/client-core/src/lib.rs	modified	47	0	complete-lines	80ed5e517b5b06e5	-
crates/client-core/src/member_guide.rs	added	463	0	complete-lines	6fca0441c595bf9b	-
crates/client-core/src/server_admin.rs	modified	197	8	complete-lines	989dc012c6ca0ca4	-
crates/client-core/src/server_moderation.rs	added	554	0	complete-lines	f291e9c5e0237448	-
crates/discord-api/src/channel_actions.rs	modified	254	7	complete-lines	8803ee747f5a1d2c	-
crates/discord-api/src/community_admin.rs	added	490	0	complete-lines	944ef3a4251d11ae	-
crates/discord-api/src/lib.rs	modified	53	1	complete-lines	efd6f1026e652b77	-
crates/discord-api/src/member_guide.rs	added	187	0	complete-lines	11ca127f2e1c6582	-
crates/discord-api/src/server_admin.rs	modified	10	1	complete-lines	099efabc55c00724	-
crates/discord-api/src/server_moderation.rs	added	417	0	complete-lines	ed86b3bfa09433d7	-
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	complete-lines	796fb6f62f978197	-
crates/discord-protocol/src/automod.rs	added	135	0	complete-lines	5415a2a21b90ea55	-
crates/discord-protocol/src/community_admin.rs	added	566	0	complete-lines	76aa06d045dfa23b	-
crates/discord-protocol/src/group_actions.rs	modified	29	5	complete-lines	a089feec473c167c	-
crates/discord-protocol/src/lib.rs	modified	4	0	complete-lines	5e74cee73e68037a	-
crates/discord-protocol/src/member_guide.rs	added	101	0	complete-lines	3fe58498b6cd5615	-
crates/discord-protocol/src/moderation.rs	added	33	0	complete-lines	29a8f0c61638e1a2	-
crates/model/src/automod.rs	added	436	0	complete-lines	923070ae9cc13155	-
crates/model/src/community_admin.rs	added	683	0	complete-lines	8c3eaec549330383	-
crates/model/src/lib.rs	modified	4	0	complete-lines	9174f23043107bcc	-
crates/model/src/member_guide.rs	added	31	0	complete-lines	dc538507b79aaae1	-
crates/model/src/moderation.rs	added	128	0	complete-lines	15597895824864fa	-
crates/model/src/permissions.rs	modified	1	0	complete-lines	1e8db73a6a4c3ed4	-
crates/model/src/server_admin.rs	modified	24	0	complete-lines	f46da77a89b39a20	-
crates/ui/locales/cs/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/de/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/en-US/main.ftl	modified	174	0	complete-lines	f88f76976ba78636	-
crates/ui/locales/es/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/fr/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/it/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/ja/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/pl/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/pt-BR/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/ru/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/tr/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/zh-CN/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/locales/zh-TW/main.ftl	modified	71	0	complete-lines	32cf941cea6eea6e	-
crates/ui/src/avatars.rs	modified	68	0	complete-lines	086b36843d6c01a0	-
crates/ui/src/channel_menu.rs	modified	183	0	complete-lines	f9661ab4b57e7796	-
crates/ui/src/community_admin.rs	added	1423	0	complete-lines	1975e58dd50afc29	-
crates/ui/src/extension_admin_actions.rs	modified	1	0	complete-lines	927ad65dd1759dfc	-
crates/ui/src/lib.rs	modified	11	1	complete-lines	1f4c3c500ac6eca8	-
crates/ui/src/member_guide.rs	added	355	0	complete-lines	1edc77479bab8074	-
crates/ui/src/server_automod.rs	added	687	0	complete-lines	1e6d636337b641b7	-
crates/ui/src/server_menu.rs	modified	20	1	complete-lines	dd8a5b79354b2be7	-
crates/ui/src/server_moderation.rs	added	427	0	complete-lines	b4f95efaed8f10c0	-
crates/ui/src/server_roles.rs	modified	1	0	complete-lines	136fc359e3c70994	-
crates/ui/src/server_settings.rs	modified	174	5	complete-lines	cbc3a827496fb061	-
docs/design.md	modified	8	0	complete-lines	f74bf4f340e3ac79	-
docs/discord-compatibility.md	modified	130	0	complete-lines	075490c1afe0ae92	-
docs/performance.md	modified	107	0	complete-lines	3ce889c7f807f2a5	-
docs/pr-evidence/community-onboarding/README.md	added	11	0	complete-lines	e4531f77445f241c	-
docs/pr-evidence/community-onboarding/after.png	added	0	0	missing	-	-
docs/pr-evidence/community-onboarding/before.png	added	0	0	missing	-	-
docs/pr-evidence/server-moderation/after.png	added	0	0	missing	-	-
docs/pr-evidence/server-moderation/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	21	0	complete-lines	79ef00a90149663d	-
fuzz/README.md	modified	1	1	complete-lines	b47f5059f0d741be	-
fuzz/fuzz_targets/decode.rs	modified	12	0	complete-lines	86cd632db60c8041	-
fuzz/seeds/decode/automod-synthetic.json	added	1	0	complete-lines	95297f80ab96a9b2	-
fuzz/seeds/decode/bans-synthetic.json	added	2	0	complete-lines	722b11bf84511d30	-
scripts/compare-replay.py	added	139	0	complete-lines	668d657f74832988	-
```

### PR 15 page 1

rows=46; complete-lines=44; partial-lines=0; missing=2

```tsv
.github/workflows/ci.yml	modified	32	0	complete-lines	b3a00441b4f6012f	-
apps/desktop/examples/group_call.rs	modified	1	0	complete-lines	15c6499aa57ef86d	-
apps/desktop/examples/profile_preview.rs	modified	30	7	complete-lines	d91dcade3ddcbab4	-
apps/desktop/src/community_demo.rs	added	179	0	complete-lines	525cd2033d40e871	-
apps/desktop/src/connection.rs	modified	41	0	complete-lines	3091384a64dc013c	-
apps/desktop/src/main.rs	modified	23	0	complete-lines	281838553b356edc	-
apps/desktop/src/screen.rs	modified	5	0	complete-lines	e983b27af4825182	-
apps/desktop/src/voice.rs	modified	19	2	complete-lines	58092c0c32b20a7e	-
apps/desktop/src/watch.rs	modified	1	0	complete-lines	493b4b73986f0944	-
crates/client-core/src/community.rs	added	1511	0	complete-lines	74de38bd95c46899	-
crates/client-core/src/lib.rs	modified	64	1	complete-lines	67692b3e2d1bc482	-
crates/client-core/src/permissions.rs	modified	10	2	complete-lines	88d43adfa78b3a0a	-
crates/client-core/src/server_admin.rs	modified	5	5	complete-lines	781bcf6a3f51b7ce	-
crates/client-core/src/voice.rs	modified	183	24	complete-lines	19b0d31cde6103d4	-
crates/discord-api/src/community.rs	added	558	0	complete-lines	3920153079fbb106	-
crates/discord-api/src/lib.rs	modified	8	0	complete-lines	b992e6918c2579a6	-
crates/discord-gateway/src/channel_events.rs	modified	2	2	complete-lines	a6157846ae61f545	-
crates/discord-gateway/src/lib.rs	modified	5	1	complete-lines	ef1c19c5dbf86f10	-
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	complete-lines	796fb6f62f978197	-
crates/discord-gateway/src/voice.rs	modified	27	4	complete-lines	3c7d1eccedd73cb7	-
crates/discord-protocol/src/community.rs	added	482	0	complete-lines	c7dee695d41807a2	-
crates/discord-protocol/src/lib.rs	modified	5	2	complete-lines	c41f521841aadb3c	-
crates/discord-voice/README.md	modified	17	2	complete-lines	227e7ba14061e6dc	-
crates/discord-voice/src/audio.rs	modified	42	0	complete-lines	8704c57e5ac67c40	-
crates/discord-voice/src/lib.rs	modified	3	0	complete-lines	d6b9d5c8cc896e0e	-
crates/discord-voice/src/test_stream.rs	modified	1	0	complete-lines	493b4b73986f0944	-
crates/discord-voice/src/transport.rs	modified	162	27	complete-lines	4405b2379ba5b36e	-
crates/model/src/community.rs	added	689	0	complete-lines	b5552932b1b4c219	-
crates/model/src/lib.rs	modified	1	0	complete-lines	f9f48b568237ae91	-
crates/model/src/permissions.rs	modified	3	0	complete-lines	7714922c43dc8829	-
crates/test-support/src/community.rs	added	94	0	complete-lines	f8e664ac2b1170d0	-
crates/test-support/src/lib.rs	modified	12	0	complete-lines	47a3892fd582f18e	-
crates/ui/Cargo.toml	modified	1	1	complete-lines	5e149760f823fd38	-
crates/ui/src/categories.rs	modified	7	4	complete-lines	cad4e54a71c0c276	-
crates/ui/src/community.rs	added	2034	0	complete-lines	ae25f0e28ff89133	-
crates/ui/src/lib.rs	modified	27	3	complete-lines	d817361e625cba6a	-
crates/ui/src/server_menu.rs	modified	5	0	complete-lines	bd50a84192c1720f	-
crates/ui/src/user_menu.rs	modified	4	0	complete-lines	f49bfe1f277bcec3	-
crates/ui/src/voice.rs	modified	35	8	complete-lines	1081bb6d8d84b7ae	-
docs/discord-compatibility.md	modified	66	0	complete-lines	e9418ee66047ad47	-
docs/pr-evidence/community-events/README.md	added	11	0	complete-lines	b615dc5f40be1a5d	-
docs/pr-evidence/community-events/after.png	added	0	0	missing	-	-
docs/pr-evidence/community-events/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	19	0	complete-lines	8f1e5a578817e7a0	-
docs/voice.md	modified	30	3	complete-lines	3edc0e540739123b	-
scripts/compare-replay.py	added	139	0	complete-lines	668d657f74832988	-
```

### PR 16 page 1

rows=80; complete-lines=74; partial-lines=0; missing=6

```tsv
.github/release/check.mjs	modified	2	2	complete-lines	126039369f16e7cb	-
.github/release/notes.mjs	modified	2	2	complete-lines	4169b8aa38a35943	-
.github/workflows/ci.yml	modified	21	2	complete-lines	ee4c39b7b971bbfc	-
.github/workflows/linux-packages.yml	modified	1	1	complete-lines	e1d3f19249bfc93d	-
.github/workflows/release.yml	modified	8	1	complete-lines	7dfc325754a5f1a0	-
.github/workflows/windows-installers.yml	modified	5	1	complete-lines	f3e213e66f58e464	-
Cargo.lock	modified	69	6	complete-lines	7d4b93b566f35fb7	-
THIRD_PARTY_NOTICES.md	modified	12	0	complete-lines	5b8b39e5294762e6	-
apps/desktop/examples/profile_preview.rs	modified	21	1	complete-lines	facd0ea913f2b438	-
apps/desktop/src/connection.rs	modified	10	1	complete-lines	11d6ed207a9358d8	-
apps/desktop/src/main.rs	modified	3	0	complete-lines	ce4a804c11595ff7	-
apps/desktop/src/screen.rs	modified	26	0	complete-lines	355610bc7e51a0c7	-
apps/desktop/src/updater.rs	modified	5	5	complete-lines	3bf7ab06b8222639	-
apps/desktop/src/updater_install.rs	modified	40	1	complete-lines	d0e9d25de6c79961	-
apps/desktop/src/voice.rs	modified	37	0	complete-lines	fdfcfc67a9399038	-
apps/desktop/src/watch.rs	modified	81	0	complete-lines	92a593b5e21ef0dc	-
assets/licenses/voice/lavasr/LavaSR-LICENSE	added	201	0	complete-lines	cf46d9fd50a55171	-
assets/licenses/voice/lavasr/LavaSR-ONNX-LICENSE	added	190	0	complete-lines	0191b972d3dfcdc2	-
assets/licenses/voice/lavasr/MSVC-LICENSE.txt	added	63	0	complete-lines	3ed49af2197345f8	-
assets/licenses/voice/lavasr/PROVENANCE.md	added	73	0	complete-lines	58c8991dcec603ec	-
assets/licenses/voice/lavasr/RUST-NOTICES.txt	added	157	0	complete-lines	2dcb12297e1820b5	-
assets/licenses/voice/lavasr/UL-UNAS-LICENSE	added	21	0	complete-lines	7714d94d88c98ea8	-
assets/licenses/voice/lavasr/Vocos-LICENSE	added	21	0	complete-lines	8ead7e2fe0c9c245	-
crates/client-core/src/lib.rs	modified	12	0	complete-lines	bd7cdda13e6141a3	-
crates/client-core/src/voice.rs	modified	282	0	complete-lines	94a22d5ae267093c	-
crates/discord-gateway/src/lib.rs	modified	1	1	complete-lines	68c5b4a82b53bbea	-
crates/discord-gateway/src/voice.rs	modified	154	10	complete-lines	50ada3d7439321bf	-
crates/discord-protocol/src/lib.rs	modified	9	0	complete-lines	96d77b01c784f4dc	-
crates/discord-voice/examples/stream_playback.rs	modified	2	0	complete-lines	df79b25361e8c57a	-
crates/discord-voice/src/audio.rs	modified	174	29	complete-lines	e87407144cabff64	-
crates/discord-voice/src/audio/echo.rs	modified	48	4	complete-lines	475abc41dab55e80	-
crates/discord-voice/src/audio/lavasr.rs	added	752	0	complete-lines	516a8f330a93f0d7	-
crates/discord-voice/src/connection_diagnostics.rs	added	580	0	complete-lines	3e15e7c09fb1546f	-
crates/discord-voice/src/diagnostics.rs	modified	107	1	complete-lines	9bd120f372c20d51	-
crates/discord-voice/src/lib.rs	modified	3	0	complete-lines	930ef040fd14ac4b	-
crates/discord-voice/src/mixer.rs	modified	61	0	complete-lines	3458fad762952f31	-
crates/discord-voice/src/transport.rs	modified	153	8	complete-lines	670b4c2eef85bb0e	-
crates/discord-voice/src/video_receive.rs	modified	143	0	complete-lines	7d8c7de0e0f50d71	-
crates/extensions/src/app.rs	modified	1	1	complete-lines	d4f48ffb3168e30f	-
crates/model/src/lib.rs	modified	1	0	complete-lines	e5f4cdeee0fc8711	-
crates/model/src/voice_diagnostics.rs	added	272	0	complete-lines	95af9d4932182bab	-
crates/model/src/voice_settings.rs	modified	1	0	complete-lines	358ed130656ca3b7	-
crates/platform/Cargo.toml	modified	3	0	complete-lines	eda353b19aa950b4	-
crates/platform/src/lib.rs	modified	1	0	complete-lines	00fe1656f080cb7e	-
crates/platform/src/speech.rs	added	526	0	complete-lines	1f2e0975d7a7671f	-
crates/ui/locales/en-US/main.ftl	modified	80	0	complete-lines	150da3a0feb5429b	-
crates/ui/src/extension_account_actions.rs	modified	27	0	complete-lines	dd1ca16e0bd0932e	-
crates/ui/src/lib.rs	modified	11	0	complete-lines	65d6995de6379a59	-
crates/ui/src/reactions.rs	modified	221	56	complete-lines	49927c3db7209fd0	-
crates/ui/src/voice.rs	modified	134	13	complete-lines	d4f52b799e33c39c	-
crates/ui/src/voice_connection.rs	added	1507	0	complete-lines	966eeea1ef34c0e0	-
docs/design.md	modified	3	0	complete-lines	c7c12afbc4b4255e	-
docs/extension-sdk-actions.md	modified	1	1	complete-lines	9a2e54bb53eeccf9	-
docs/extension-sdk-reference.md	modified	1	1	complete-lines	c397f025c033e419	-
docs/performance.md	modified	196	0	complete-lines	8d8fe1ca38d9e67a	-
docs/platform-support.md	modified	9	0	complete-lines	d34a8847ad670d01	-
docs/pr-evidence/voice-connection/after.png	added	0	0	missing	-	-
docs/pr-evidence/voice-connection/before.png	added	0	0	missing	-	-
docs/pr-evidence/voice-connection/per-user.png	added	0	0	missing	-	-
docs/pr-evidence/voice-status/after.png	added	0	0	missing	-	-
docs/pr-evidence/voice-status/before.png	added	0	0	missing	-	-
docs/pr-evidence/voice-status/lavasr.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	8	0	complete-lines	3e26afecf6626695	-
docs/voice.md	modified	82	1	complete-lines	4db69d439875bfee	-
nix/package.nix	modified	59	0	complete-lines	0988eed6940d2222	-
packaging/appimage/build.py	modified	5	1	complete-lines	0482ed597386d2bf	-
packaging/flatpak/README.md	modified	6	0	complete-lines	11e30ce818f64a19	-
packaging/flatpak/cz.viceverse.serein.json	modified	56	1	complete-lines	7bee8a341240a966	-
packaging/flatpak/test_build.py	modified	5	0	complete-lines	fc399586741c9982	-
packaging/lavasr/bundle.py	added	192	0	complete-lines	5512e3a8c20af2b4	-
packaging/lavasr/test_bundle.py	added	137	0	complete-lines	39f4d9966a435ca9	-
packaging/linux/package.py	modified	18	5	complete-lines	2a6ce72d1f1a707a	-
packaging/linux/test_package.py	modified	12	0	complete-lines	17f2c559ad9bfe62	-
packaging/windows/README.md	modified	15	11	complete-lines	9f97adb8ed8e24da	-
packaging/windows/check_update_archive.py	modified	11	4	complete-lines	fc7c7e63d4409280	-
packaging/windows/installer.nsi	modified	5	0	complete-lines	239deb38b936d179	-
packaging/windows/test_installer.py	modified	7	1	complete-lines	bf74dcbb06280c3e	-
packaging/windows/test_update_archive.py	modified	14	5	complete-lines	f113b99f4777005b	-
tests/xtask-package.cjs	modified	1	0	complete-lines	91a73efa331243fe	-
tools/xtask/src/main.rs	modified	8	0	complete-lines	a5039d264cd06568	-
```

### PR 17 page 1

rows=13; complete-lines=9; partial-lines=0; missing=4

```tsv
apps/desktop/examples/profile_preview.rs	modified	14	2	complete-lines	09708fe336cddc44	-
crates/client-core/src/gifs.rs	modified	72	41	complete-lines	97043c5aecd897f5	-
crates/client-core/src/permissions.rs	modified	1	4	complete-lines	876aa435d11a7af7	-
crates/client-core/src/permissions_tests.rs	modified	59	0	complete-lines	2cb13373d0b99baa	-
crates/ui/src/emoji_picker.rs	modified	316	33	complete-lines	2fbcb1586d321593	-
crates/ui/src/lib.rs	modified	1	1	complete-lines	76d82607879744e0	-
crates/ui/src/mentions.rs	modified	58	11	complete-lines	5f0cbd115ded96c1	-
docs/discord-compatibility.md	modified	17	3	complete-lines	6bffc119b1ad50be	-
docs/performance.md	modified	80	0	complete-lines	95dd3df64f829dbf	-
docs/pr-evidence/emoji-gif/emoji-after.png	added	0	0	missing	-	-
docs/pr-evidence/emoji-gif/emoji-before.png	added	0	0	missing	-	-
docs/pr-evidence/emoji-gif/gif-favorites-after.png	added	0	0	missing	-	-
docs/pr-evidence/emoji-gif/gif-favorites-before.png	added	0	0	missing	-	-
```

### PR 18 page 1

rows=31; complete-lines=26; partial-lines=0; missing=5

```tsv
README.md	modified	2	2	complete-lines	b7d38819f65e7a56	-
apps/desktop/examples/profile_preview.rs	modified	237	3	complete-lines	d27ee7d640623f8e	-
apps/desktop/src/main.rs	modified	13	1	complete-lines	201a9bc1073f27c3	-
apps/desktop/src/video.rs	modified	107	16	complete-lines	ec5570de93312f5e	-
apps/desktop/src/video/source.rs	modified	320	8	complete-lines	62c08b2260dce5dc	-
assets/README.md	modified	1	1	complete-lines	34716c045e4f981e	-
crates/model/src/embeds.rs	modified	25	0	complete-lines	e137f58b9726c0af	-
crates/platform/src/embed_player.rs	added	141	0	complete-lines	f1331203e05b5863	-
crates/platform/src/embed_player_linux.rs	added	249	0	complete-lines	842ce5ec7b0113de	-
crates/platform/src/lib.rs	modified	1	0	complete-lines	3c681446a1f9aab9	-
crates/ui/locales/en-US/main.ftl	modified	8	0	complete-lines	f5215328d853574b	-
crates/ui/src/categories.rs	modified	23	4	complete-lines	b6e6517da5da7574	-
crates/ui/src/composer_text.rs	modified	5	1	complete-lines	892405270274bd8b	-
crates/ui/src/design.rs	modified	2	1	complete-lines	c7214fb901ad92bf	-
crates/ui/src/embeds.rs	modified	432	42	complete-lines	2bfa95713f15c0be	-
crates/ui/src/fonts.rs	modified	1	1	complete-lines	e5258bee5566422e	-
crates/ui/src/lib.rs	modified	3	3	complete-lines	e39716a93886fb3b	-
crates/ui/src/markdown.rs	modified	336	15	complete-lines	65351328117853de	-
crates/ui/src/mentions.rs	modified	55	0	complete-lines	12eed58ac02c2d6c	-
crates/ui/src/timeline.rs	modified	126	2	complete-lines	66e4aacbeeaa1a41	-
crates/ui/src/video.rs	modified	316	2	complete-lines	80e58fafdd180327	-
docs/design.md	modified	25	6	complete-lines	0abaf814fbc72f1a	-
docs/discord-compatibility.md	modified	16	7	complete-lines	fe006e1ab23e180f	-
docs/performance.md	modified	241	0	complete-lines	5af26405e83f00dc	-
docs/platform-support.md	modified	29	3	complete-lines	dc829f96a2799f12	-
docs/pr-evidence/chat-typography/after.png	added	0	0	missing	-	-
docs/pr-evidence/chat-typography/before.png	added	0	0	missing	-	-
docs/pr-evidence/chat-typography/inline-media.png	added	0	0	missing	-	-
docs/pr-evidence/media-embeds/after.png	added	0	0	missing	-	-
docs/pr-evidence/media-embeds/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	35	1	complete-lines	b827d9d22c87dde1	-
```

### PR 19 page 1

rows=32; complete-lines=29; partial-lines=0; missing=3

```tsv
.github/workflows/ci.yml	modified	1	0	complete-lines	dc97fd2233762b96	-
apps/desktop/examples/video_formats.rs	modified	3	0	complete-lines	ac3dd184359ae853	-
apps/desktop/src/main.rs	modified	2	2	complete-lines	454f23d19d7d6855	-
apps/desktop/src/video.rs	modified	499	40	complete-lines	44ba9eb078ec47ca	-
apps/desktop/src/video/fallback.rs	modified	14	3	complete-lines	08a4a0c3a6f057e1	-
apps/desktop/src/video/output.rs	modified	68	2	complete-lines	cb98e7b0c09d274f	-
apps/desktop/src/video/source.rs	modified	212	13	complete-lines	324d3c23563f8fb1	-
crates/model/src/embeds.rs	modified	6	0	complete-lines	78402948a8e7668c	-
crates/platform/src/embed_player.html	added	47	0	complete-lines	7ec5e93bc54e933a	-
crates/platform/src/embed_player.rs	modified	308	48	complete-lines	575b46721382c1ee	-
crates/platform/src/embed_player_linux.rs	modified	105	16	complete-lines	0cc2e2cad1c84edd	-
crates/platform/src/embed_player_macos.rs	added	54	0	complete-lines	f4b7537002adf1ee	-
crates/platform/src/video/ffmpeg.rs	modified	5	2	complete-lines	50159c944a9cb376	-
crates/platform/src/video/video_decode_ffmpeg.c	modified	85	13	complete-lines	844b08aaf5249408	-
crates/platform/src/video/video_encode_ffmpeg.h	modified	2	1	complete-lines	fc88f588d674d3dc	-
crates/test-support/fixtures/queued-video.mov	added	0	0	missing	-	-
crates/test-support/src/lib.rs	modified	76	0	complete-lines	89bc96290166ee1a	-
crates/ui/locales/en-US/main.ftl	modified	10	0	complete-lines	0192c295849c11d3	-
crates/ui/src/embeds.rs	modified	87	24	complete-lines	833c6edfc4e3e450	-
crates/ui/src/lib.rs	modified	127	2	complete-lines	4828f423bd4d868f	-
crates/ui/src/search.rs	modified	111	0	complete-lines	b9300e3680270093	-
crates/ui/src/timeline.rs	modified	96	35	complete-lines	5770150ac7b170ea	-
crates/ui/src/video.rs	modified	468	62	complete-lines	b532460eba0906b6	-
docs/design.md	modified	6	3	complete-lines	c51d8c3988312850	-
docs/discord-compatibility.md	modified	13	0	complete-lines	f8cff1df2ee5f8cd	-
docs/performance.md	modified	80	0	complete-lines	fb89e617dd68f566	-
docs/platform-support.md	modified	15	7	complete-lines	cc70165449664706	-
docs/pr-evidence/embed-playback/README.md	added	28	0	complete-lines	5c8b2b4675c96c4a	-
docs/pr-evidence/embed-playback/after.png	added	0	0	missing	-	-
docs/pr-evidence/embed-playback/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	26	13	complete-lines	030e98350630006c	-
tests/embed-player.cjs	added	46	0	complete-lines	e4cf797eeebed09e	-
```

### PR 20 page 1

rows=100; complete-lines=100; partial-lines=0; missing=0

```tsv
.github/workflows/ci.yml	modified	8	4	complete-lines	10f777adbe92222f	-
Cargo.lock	modified	101	0	complete-lines	8ae993f920174db2	-
Cargo.toml	modified	2	0	complete-lines	35a4799f41da20ab	-
THIRD_PARTY_NOTICES.md	modified	7	0	complete-lines	4a6db8c88c2c425d	-
apps/desktop/examples/fixtures/conversation_qol.rs	added	195	0	complete-lines	9cf229483372a810	-
apps/desktop/examples/fixtures/native_metrics.rs	added	49	0	complete-lines	c8efd317dafcf975	-
apps/desktop/examples/profile_preview.rs	modified	76	2	complete-lines	69873e484e7b16d4	-
apps/desktop/src/app_settings.rs	modified	3	0	complete-lines	fa5d69fb2f45a702	-
apps/desktop/src/connection.rs	modified	21	1	complete-lines	aadfa560e4664343	-
apps/desktop/src/game_activity.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
apps/desktop/src/main.rs	modified	86	16	complete-lines	dafee2a2b0d4fcdb	-
apps/desktop/src/message_speech.rs	added	64	0	complete-lines	bb3c7dd66a018d3e	-
apps/desktop/src/post_menu_demo.rs	modified	3	0	complete-lines	4ae50f9be82bea01	-
apps/desktop/src/video.rs	modified	102	0	complete-lines	c9892dd61f879faa	-
apps/desktop/src/voice.rs	modified	2	0	complete-lines	fbafaec7f6e90df6	-
assets/licenses/files/iana-time-zone-0.1.65-LICENSE-MIT	added	25	0	complete-lines	9805fb97fa25dd09	-
assets/licenses/files/iana-time-zone-haiku-0.1.2-LICENSE-MIT	added	25	0	complete-lines	9805fb97fa25dd09	-
assets/licenses/files/jiff-0.2.38-LICENSE-MIT	added	21	0	complete-lines	15b1af7b62734bee	-
assets/licenses/files/jiff-core-0.1.1-LICENSE-MIT	added	21	0	complete-lines	15b1af7b62734bee	-
assets/licenses/files/jiff-tzdb-0.1.9-COPYING	added	3	0	complete-lines	e69b182b8208974a	-
assets/licenses/files/jiff-tzdb-0.1.9-LICENSE-MIT	added	21	0	complete-lines	15b1af7b62734bee	-
assets/licenses/files/timezone-PROVENANCE.md	added	30	0	complete-lines	2824ca949a6bdb37	-
crates/client-core/src/account_settings.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/client-core/src/application_commands.rs	modified	5	0	complete-lines	1bc136d471224dd4	-
crates/client-core/src/archives.rs	modified	5	0	complete-lines	975764888170f212	-
crates/client-core/src/channel_actions.rs	modified	8	0	complete-lines	3c32da606ec67a61	-
crates/client-core/src/community.rs	modified	3	0	complete-lines	df05a339ec7142ab	-
crates/client-core/src/community_admin.rs	modified	3	0	complete-lines	4ae50f9be82bea01	-
crates/client-core/src/forum.rs	modified	4	0	complete-lines	1146412cc34ba193	-
crates/client-core/src/gifs.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/client-core/src/group_actions.rs	modified	2	0	complete-lines	9c052aa7f2877a81	-
crates/client-core/src/lib.rs	modified	170	6	complete-lines	4098b290564de87e	-
crates/client-core/src/member_search.rs	modified	55	4	complete-lines	f20496fe9eaa1476	-
crates/client-core/src/notifications.rs	modified	327	1	complete-lines	3802eb4f40f9ed0b	-
crates/client-core/src/owned_cosmetics.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/client-core/src/permissions.rs	modified	2	0	complete-lines	fbafaec7f6e90df6	-
crates/client-core/src/permissions_tests.rs	modified	16	0	complete-lines	c6a14866d7bf90b3	-
crates/client-core/src/polls.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/client-core/src/preload.rs	modified	2	0	complete-lines	800e8c633b46d26e	-
crates/client-core/src/presence.rs	modified	2	0	complete-lines	9c052aa7f2877a81	-
crates/client-core/src/profile.rs	modified	7	0	complete-lines	6f99b8b0307db068	-
crates/client-core/src/reactions.rs	modified	196	0	complete-lines	3e6c5969016d13d2	-
crates/client-core/src/read_state.rs	modified	60	8	complete-lines	c7348426c8bed4a8	-
crates/client-core/src/replies.rs	modified	1665	159	complete-lines	89b2326e5c0b1b59	-
crates/client-core/src/reply_previews.rs	added	473	0	complete-lines	ba5580fef1f517b5	-
crates/client-core/src/reporting.rs	added	242	0	complete-lines	4acf74feef82c116	-
crates/client-core/src/resident.rs	modified	40	5	complete-lines	5f3fda2b11e9ec91	-
crates/client-core/src/search.rs	modified	2	0	complete-lines	fbafaec7f6e90df6	-
crates/client-core/src/server_actions.rs	modified	4	0	complete-lines	f0aeab077777e508	-
crates/client-core/src/server_admin.rs	modified	9	0	complete-lines	c60ca4d84fb5b73b	-
crates/client-core/src/server_audit_log.rs	modified	3	0	complete-lines	df05a339ec7142ab	-
crates/client-core/src/server_integrations.rs	modified	3	0	complete-lines	df05a339ec7142ab	-
crates/client-core/src/server_moderation.rs	modified	3	0	complete-lines	df05a339ec7142ab	-
crates/client-core/src/server_profile.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/client-core/src/server_roles.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/client-core/src/soundboard.rs	modified	3	0	complete-lines	4ae50f9be82bea01	-
crates/client-core/src/threads.rs	modified	5	0	complete-lines	d9b93764b1c67500	-
crates/client-core/src/typing.rs	modified	3	0	complete-lines	01dd94edf1c79e73	-
crates/client-core/src/user_actions.rs	modified	9	18	complete-lines	452a93c6198738be	-
crates/client-core/src/view_revisions.rs	modified	111	2	complete-lines	a73f4f931fe8c0a8	-
crates/client-core/src/voice.rs	modified	14	0	complete-lines	a7cd1331f7016880	-
crates/discord-api/src/gif_favorites.rs	modified	16	0	complete-lines	f9196b3fa27fa069	-
crates/discord-api/src/lib.rs	modified	118	1	complete-lines	e2b972a7582124fa	-
crates/discord-api/src/reporting.rs	added	113	0	complete-lines	4c9d6750025c3cb4	-
crates/discord-gateway/src/lib.rs	modified	3	0	complete-lines	1a6702d6e9a2e4c6	-
crates/discord-protocol/src/lib.rs	modified	195	4	complete-lines	f33b0b7e78077cf4	-
crates/discord-protocol/src/permissions.rs	modified	37	0	complete-lines	68fb7698aeedc6d4	-
crates/discord-protocol/src/reactions.rs	modified	187	0	complete-lines	6ad7d0314e5acd0e	-
crates/discord-protocol/src/relationships.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/discord-protocol/src/reporting.rs	added	229	0	complete-lines	df6748f460d19e08	-
crates/discord-protocol/src/settings_update.rs	modified	47	0	complete-lines	f112e9c98fbdbe7b	-
crates/local-store/src/lib.rs	modified	58	0	complete-lines	e2efc1e559bfcd19	-
crates/model/src/lib.rs	modified	17	0	complete-lines	5f7410408f6c56fe	-
crates/model/src/permissions.rs	modified	45	2	complete-lines	7df2b8c3be62be8f	-
crates/model/src/profile.rs	modified	2	0	complete-lines	9c052aa7f2877a81	-
crates/model/src/reply_preview.rs	added	93	0	complete-lines	6b0c3e5cb3cc8ee6	-
crates/model/src/reporting.rs	added	282	0	complete-lines	4d4b9f02d7dfb3ff	-
crates/model/src/server_admin.rs	modified	1	1	complete-lines	d185107608f0a040	-
crates/model/src/server_roles.rs	modified	2	0	complete-lines	bb0b96906454a8b3	-
crates/model/src/system_messages.rs	modified	3	0	complete-lines	5566266f7effc489	-
crates/model/src/time_zone.rs	added	133	0	complete-lines	d593633a6499a67f	-
crates/platform/src/lib.rs	modified	1	0	complete-lines	59ef67ddd74ba39a	-
crates/platform/src/message_speech.rs	added	570	0	complete-lines	98ea7e769f689267	-
crates/session-cache/src/lib.rs	modified	22	0	complete-lines	e988066518e05cc4	-
crates/test-support/src/lib.rs	modified	420	24	complete-lines	4b93237c090808a0	-
crates/test-support/src/message_links.rs	modified	86	61	complete-lines	faee7017d72c0567	-
crates/ui/Cargo.toml	modified	2	0	complete-lines	7e59140314c3f2ee	-
crates/ui/examples/chat_first_paint.rs	modified	2	0	complete-lines	fbafaec7f6e90df6	-
crates/ui/examples/thread_member_groups.rs	modified	2	0	complete-lines	fbafaec7f6e90df6	-
crates/ui/locales/cs/main.ftl	modified	50	0	complete-lines	5cd67dbc25392af1	-
crates/ui/locales/de/main.ftl	modified	50	0	complete-lines	e6bbdf7c5f2c1792	-
crates/ui/locales/en-US/main.ftl	modified	56	6	complete-lines	94973f7eff9e0604	-
crates/ui/locales/es/main.ftl	modified	50	0	complete-lines	a58b21e5b6a7d152	-
crates/ui/locales/fr/main.ftl	modified	50	0	complete-lines	21ce6f48c3781ae7	-
crates/ui/locales/it/main.ftl	modified	50	0	complete-lines	7d5a561f45ccf313	-
crates/ui/locales/ja/main.ftl	modified	50	0	complete-lines	f4a254129afa0e5f	-
crates/ui/locales/pl/main.ftl	modified	50	0	complete-lines	8dd014d2f25d82ed	-
crates/ui/locales/pt-BR/main.ftl	modified	50	0	complete-lines	829e4a94c29f4f68	-
crates/ui/locales/ru/main.ftl	modified	50	0	complete-lines	0aa60c29608d7771	-
crates/ui/locales/tr/main.ftl	modified	50	0	complete-lines	eb084bf708cc73a4	-
```

### PR 21 page 1

rows=100; complete-lines=70; partial-lines=0; missing=30

```tsv
.github/workflows/ci.yml	modified	1	1	complete-lines	4ce39ea768ca0d3b	-
apps/desktop/examples/profile_preview.rs	modified	169	3	complete-lines	d9c08e3958484ee4	-
apps/desktop/src/channel_demo.rs	modified	4	0	complete-lines	a679069973b9af4a	-
apps/desktop/src/connection.rs	modified	376	1	complete-lines	a5f5a967da2da935	-
apps/desktop/src/main.rs	modified	69	0	complete-lines	804e51dacd683cd9	-
apps/desktop/src/server_settings_demo.rs	modified	1064	370	complete-lines	c0df9720b05fb399	-
crates/client-core/src/admin_resources.rs	added	369	0	complete-lines	630415963ba50710	-
crates/client-core/src/channel_actions.rs	modified	325	14	complete-lines	2803c15664466685	-
crates/client-core/src/community.rs	modified	6	0	complete-lines	f41f147c0f32f3c3	-
crates/client-core/src/lib.rs	modified	184	2	complete-lines	da38c6ea16b75e92	-
crates/client-core/src/mfa.rs	added	858	0	complete-lines	bf5f88e97ced23db	-
crates/client-core/src/notifications.rs	modified	93	3	complete-lines	f3aacba6f889f3ee	-
crates/client-core/src/onboarding.rs	modified	22	0	complete-lines	421112cea2d323d2	-
crates/client-core/src/personal_channels.rs	added	693	0	complete-lines	fb677902bff8345e	-
crates/client-core/src/read_state.rs	modified	9	0	complete-lines	02c4f847cd69b912	-
crates/client-core/src/server_access.rs	added	724	0	complete-lines	6c44ebc39de015a3	-
crates/client-core/src/server_actions.rs	modified	9	0	complete-lines	1cda7f86e7f2940a	-
crates/client-core/src/server_admin.rs	modified	660	13	complete-lines	39d50543cf9dafba	-
crates/client-core/src/server_integrations.rs	modified	173	0	complete-lines	2227553685483c15	-
crates/client-core/src/server_moderation.rs	modified	475	2	complete-lines	a721c9288d263e1f	-
crates/client-core/src/server_roles.rs	modified	61	10	complete-lines	fa2f16ab4453eb96	-
crates/client-core/src/server_settings.rs	modified	10	1	complete-lines	e27330b8fffdf264	-
crates/discord-api/src/channel_actions.rs	modified	140	2	complete-lines	74349e1dc0adaadd	-
crates/discord-api/src/command_permissions.rs	added	198	0	complete-lines	55a68d8b8a91f591	-
crates/discord-api/src/lib.rs	modified	169	29	complete-lines	a975ed7be8cd1931	-
crates/discord-api/src/mfa.rs	added	932	0	complete-lines	bd2dd68922ec4f01	-
crates/discord-api/src/server_access.rs	added	447	0	complete-lines	335211f48185d710	-
crates/discord-api/src/server_admin.rs	modified	23	2	complete-lines	9996971dd1e9619d	-
crates/discord-api/src/server_integrations.rs	modified	131	1	complete-lines	a77ca67b6b206b64	-
crates/discord-api/src/server_moderation.rs	modified	500	0	complete-lines	e299267c59883009	-
crates/discord-api/src/server_roles.rs	modified	31	2	complete-lines	cfbd8553544b6d4c	-
crates/discord-gateway/src/lib.rs	modified	19	0	complete-lines	6748fdd0fb5685ef	-
crates/discord-protocol/src/command_permissions.rs	added	57	0	complete-lines	b1540fde26d7264e	-
crates/discord-protocol/src/lib.rs	modified	13	0	complete-lines	e74f0118c4b0d89b	-
crates/discord-protocol/src/moderation.rs	modified	70	0	complete-lines	46729d6341ccc90f	-
crates/discord-protocol/src/notifications.rs	modified	57	0	complete-lines	2ba25497e25dfb7f	-
crates/discord-protocol/src/ready.rs	modified	30	0	complete-lines	563e1e3e632a8d40	-
crates/discord-protocol/src/server_access.rs	added	428	0	complete-lines	53c3cba7338ddd9b	-
crates/discord-protocol/src/server_admin.rs	modified	105	2	complete-lines	dba6004a2a597d3c	-
crates/model/src/channel_visibility.rs	added	55	0	complete-lines	5fe28d2c37da6d6d	-
crates/model/src/command_permissions.rs	added	298	0	complete-lines	1a36148b6e6acac8	-
crates/model/src/lib.rs	modified	3	0	complete-lines	9e36b646c2342fa2	-
crates/model/src/moderation.rs	modified	189	1	complete-lines	67f111c8ecbb13c6	-
crates/model/src/permissions.rs	modified	174	6	complete-lines	c530f03785dadd89	-
crates/model/src/server_access.rs	added	391	0	complete-lines	463fec5b7b031972	-
crates/model/src/server_admin.rs	modified	252	1	complete-lines	f91a0fb0e96c3c6a	-
crates/model/src/server_integrations.rs	modified	27	1	complete-lines	847884b422f26b36	-
crates/model/src/server_roles.rs	modified	110	4	complete-lines	693567af2e7ff1e0	-
crates/model/src/server_settings.rs	modified	9	0	complete-lines	4f6cda22cfcf58ac	-
crates/test-support/src/lib.rs	modified	14	0	complete-lines	0b33402dc6f4bcb1	-
crates/ui/locales/en-US/main.ftl	modified	37	0	complete-lines	7498057fa03bc563	-
crates/ui/src/activity_alerts.rs	added	216	0	complete-lines	7a30fc66b9981a9f	-
crates/ui/src/browse_channels.rs	added	534	0	complete-lines	0cff2f8473781a2c	-
crates/ui/src/categories.rs	modified	224	23	complete-lines	7fe83f9f4448a80a	-
crates/ui/src/channel_menu.rs	modified	223	12	complete-lines	b484b1c888907111	-
crates/ui/src/channel_permissions.rs	modified	169	12	complete-lines	f25d29194fb1e4a8	-
crates/ui/src/command_permissions.rs	added	528	0	complete-lines	0188e1fc49d511dc	-
crates/ui/src/community_admin.rs	modified	273	0	complete-lines	f7e07aafeaa4c975	-
crates/ui/src/extension_server_actions.rs	modified	20	7	complete-lines	c3340a2bd6f00b99	-
crates/ui/src/lib.rs	modified	106	35	complete-lines	bcefc903b0ec9efe	-
crates/ui/src/mfa.rs	added	156	0	complete-lines	efe690324183bd2e	-
crates/ui/src/mod_view.rs	added	518	0	complete-lines	26102f763286dc41	-
crates/ui/src/moderation_bulk.rs	added	237	0	complete-lines	20e8b1c54f67eb12	-
crates/ui/src/post_menu.rs	modified	17	5	complete-lines	28aa7e75028c5636	-
crates/ui/src/profiles.rs	modified	16	0	complete-lines	e1720c2a7d65c768	-
crates/ui/src/role_preview.rs	added	394	0	complete-lines	26c35959db3d914c	-
crates/ui/src/server_access.rs	added	1005	0	complete-lines	b94d5bae4139ce68	-
crates/ui/src/server_admin.rs	modified	157	16	complete-lines	b9b00660c8aa2b30	-
crates/ui/src/server_audit_log.rs	modified	261	13	complete-lines	ea42a7671b53cb8d	-
crates/ui/src/server_automod.rs	modified	209	6	complete-lines	fa2a5fd66e3c4f57	-
crates/ui/src/server_integrations.rs	modified	0	0	missing	-	-
crates/ui/src/server_invites.rs	modified	0	0	missing	-	-
crates/ui/src/server_menu.rs	modified	0	0	missing	-	-
crates/ui/src/server_moderation.rs	modified	0	0	missing	-	-
crates/ui/src/server_roles.rs	modified	0	0	missing	-	-
crates/ui/src/server_settings.rs	modified	0	0	missing	-	-
crates/ui/src/settings.rs	modified	0	0	missing	-	-
crates/ui/src/shortcuts.rs	modified	0	0	missing	-	-
crates/ui/src/timeline.rs	modified	0	0	missing	-	-
crates/ui/src/user_menu.rs	modified	0	0	missing	-	-
crates/ui/src/voice.rs	modified	0	0	missing	-	-
docs/authentication.md	modified	0	0	missing	-	-
docs/design.md	modified	0	0	missing	-	-
docs/discord-compatibility.md	modified	0	0	missing	-	-
docs/performance.md	modified	0	0	missing	-	-
docs/pr-evidence/server-controls/README.md	added	0	0	missing	-	-
docs/pr-evidence/server-controls/after-narrow.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/after.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/application-confirm.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/before-narrow.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/before.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/channels.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/community-preview.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/measurements.json	added	0	0	missing	-	-
docs/pr-evidence/server-controls/mfa.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/mod-view-actions.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/mod-view.png	added	0	0	missing	-	-
docs/pr-evidence/server-controls/role-preview.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	0	0	missing	-	-
fuzz/README.md	modified	0	0	missing	-	-
```

### PR 22 page 1

rows=28; complete-lines=28; partial-lines=0; missing=0

```tsv
.github/workflows/ci.yml	modified	53	0	complete-lines	265dd8845fc39b4c	-
Cargo.lock	modified	2	0	complete-lines	ef4144635e3b191d	-
apps/desktop/src/main.rs	modified	2	0	complete-lines	1ac0abcda1d721b7	-
apps/desktop/src/screen.rs	modified	7	6	complete-lines	a299b3587ec1a87c	-
crates/discord-voice/Cargo.toml	modified	2	0	complete-lines	3ec42fcf4ab5a693	-
crates/discord-voice/examples/windows_capture.rs	added	382	0	complete-lines	c1e57b8c5e29446e	-
crates/discord-voice/src/screen.rs	modified	556	45	complete-lines	152639352514e643	-
crates/discord-voice/src/screen/capture.rs	modified	4	4	complete-lines	96eeda3bfbd99aa0	-
crates/discord-voice/src/screen/capture_macos.rs	modified	12	10	complete-lines	958bc06e9d0885cd	-
crates/discord-voice/src/screen/capture_probe.rs	added	485	0	complete-lines	537fe43ea1334e07	-
crates/discord-voice/src/screen/capture_windows.rs	modified	388	81	complete-lines	269aebcb2354f013	-
crates/discord-voice/src/screen/convert.rs	modified	372	148	complete-lines	5af60d57e3fac519	-
crates/discord-voice/src/video_backend.rs	modified	52	0	complete-lines	1a88a6e952e5b808	-
crates/discord-voice/src/video_encode.rs	modified	259	22	complete-lines	6d37401f05fa18fa	-
crates/discord-voice/tests/native/video_encode_timing_test.c	modified	71	1	complete-lines	8bef66624ac2be9c	-
crates/platform/build.rs	modified	4	0	complete-lines	8f1cf9b7b223ca8d	-
crates/platform/src/video/capture.rs	added	519	0	complete-lines	1a84931d8572a40a	-
crates/platform/src/video/capture_windows.c	added	1100	0	complete-lines	1db096892b49eac0	-
crates/platform/src/video/capture_windows.h	added	49	0	complete-lines	434005c2e5fa2693	-
crates/platform/src/video/mod.rs	modified	2	0	complete-lines	ff9c58107fbee233	-
crates/platform/src/video/video_encode_ffmpeg.c	modified	216	39	complete-lines	48ba941fe5e10683	-
crates/platform/src/video/video_encode_ffmpeg.h	modified	21	0	complete-lines	2fc3d10ecede9ed7	-
crates/ui/src/screen.rs	modified	68	0	complete-lines	88344b7d1f947e02	-
crates/ui/src/voice.rs	modified	65	2	complete-lines	a2a3cc5bbf180550	-
docs/performance.md	modified	87	0	complete-lines	5c5d3c15e3d44e09	-
docs/pr-evidence/capture-overhead/README.md	added	98	0	complete-lines	c50eb176d93f9622	-
docs/voice.md	modified	7	0	complete-lines	a1500e5f1aa6a7b1	-
scripts/stream-capture-sample.ps1	added	213	0	complete-lines	3f358057ff8573d6	-
```

### PR 23 page 1

rows=76; complete-lines=35; partial-lines=0; missing=41

```tsv
.github/workflows/ci.yml	modified	2	3	complete-lines	d9be6e03e8126376	-
apps/desktop/src/components_demo.rs	modified	4	1	complete-lines	e3a9d334583d409f	-
apps/desktop/src/connection.rs	modified	10	2015	complete-lines	00241a18c6d55e22	-
apps/desktop/src/connection/events.rs	added	145	0	complete-lines	992ea8b62bac4f03	-
apps/desktop/src/connection/lanes.rs	added	161	0	complete-lines	bf72a715b10e85f6	-
apps/desktop/src/connection/presence.rs	added	206	0	complete-lines	6948137b3d01bb22	-
apps/desktop/src/connection/session.rs	added	813	0	complete-lines	48090722b62b8d7b	-
apps/desktop/src/connection/voice.rs	added	755	0	complete-lines	3a38b5a8a09ed115	-
apps/desktop/src/desktop_commands.rs	added	1169	0	complete-lines	35f03573a19d7a46	-
apps/desktop/src/desktop_events.rs	added	931	0	complete-lines	4d411768b9ab9be0	-
apps/desktop/src/desktop_frame.rs	added	1556	0	complete-lines	bf05fdacb62dbfd0	-
apps/desktop/src/desktop_history.rs	added	137	0	complete-lines	9613f5e98d99dd46	-
apps/desktop/src/desktop_preferences.rs	added	215	0	complete-lines	52befbeb9226a645	-
apps/desktop/src/desktop_presence.rs	added	329	0	complete-lines	460ffa477642e236	-
apps/desktop/src/desktop_startup.rs	added	1024	0	complete-lines	88a3df78af501d85	-
apps/desktop/src/desktop_window.rs	added	218	0	complete-lines	d1b8b587dcd20388	-
apps/desktop/src/main.rs	modified	84	6117	missing	-	-
apps/desktop/src/offline_checks.rs	added	563	0	complete-lines	c70b3dbd5d9a7f3b	-
crates/client-core/src/commands.rs	added	975	0	complete-lines	86e7603a64c20f77	-
crates/client-core/src/events.rs	added	722	0	complete-lines	55f6ccd627bdfa53	-
crates/client-core/src/history.rs	added	150	0	complete-lines	3108ae095905d7e1	-
crates/client-core/src/lib.rs	modified	13	4824	missing	-	-
crates/client-core/src/member_list.rs	added	206	0	complete-lines	d9c0cb09b0907890	-
crates/client-core/src/messages.rs	added	61	0	complete-lines	521b054f3fbada8f	-
crates/client-core/src/navigation.rs	added	435	0	complete-lines	56e0f79b303ea97c	-
crates/client-core/src/outgoing.rs	added	417	0	complete-lines	163ccef3a3d0293e	-
crates/client-core/src/permissions.rs	modified	89	0	complete-lines	75558de183bd42ea	-
crates/client-core/src/permissions_tests.rs	modified	28	0	complete-lines	c6a314a819a86328	-
crates/client-core/src/reducer.rs	added	1634	0	complete-lines	414c5c0967f1bacd	-
crates/client-core/src/startup.rs	added	226	0	complete-lines	3bdea22626c7d210	-
crates/discord-api/src/commands.rs	added	1053	0	complete-lines	0d7672e322b65ecd	-
crates/discord-api/src/history.rs	added	202	0	complete-lines	f596dc15edb1a08b	-
crates/discord-api/src/http.rs	added	555	0	complete-lines	155f4bcebda389aa	-
crates/discord-api/src/lib.rs	modified	53	2027	complete-lines	20aacbde8b38ffce	-
crates/discord-api/src/messages.rs	added	111	0	complete-lines	3d2864a612da9e38	-
crates/discord-api/src/read_state.rs	added	96	0	complete-lines	d1a342fdc24efb8d	-
crates/discord-protocol/src/channels.rs	added	232	0	complete-lines	3e6ab4d89ea26953	-
crates/discord-protocol/src/lib.rs	modified	0	0	missing	-	-
crates/discord-protocol/src/users.rs	added	0	0	missing	-	-
crates/extensions/src/lib.rs	modified	0	0	missing	-	-
crates/extensions/src/validation.rs	added	0	0	missing	-	-
crates/local-store/src/accounts.rs	added	0	0	missing	-	-
crates/local-store/src/history.rs	added	0	0	missing	-	-
crates/local-store/src/lib.rs	modified	0	0	missing	-	-
crates/local-store/src/preferences.rs	added	0	0	missing	-	-
crates/local-store/src/schema.rs	added	0	0	missing	-	-
crates/model/src/lib.rs	modified	0	0	missing	-	-
crates/model/src/members.rs	added	0	0	missing	-	-
crates/model/src/messages.rs	added	0	0	missing	-	-
crates/model/src/navigation.rs	added	0	0	missing	-	-
crates/model/src/presence.rs	added	0	0	missing	-	-
crates/model/src/users.rs	added	0	0	missing	-	-
crates/platform/src/video/ffmpeg.rs	modified	0	0	missing	-	-
crates/platform/src/video/ffmpeg/audio.rs	added	0	0	missing	-	-
crates/platform/src/video/ffmpeg/decode.rs	added	0	0	missing	-	-
crates/platform/src/video/ffmpeg/media.rs	added	0	0	missing	-	-
crates/ui/src/channel_welcome_tests.rs	modified	0	0	missing	-	-
crates/ui/src/composer.rs	added	0	0	missing	-	-
crates/ui/src/extension_app.rs	modified	0	0	missing	-	-
crates/ui/src/extensions_ui.rs	modified	0	0	missing	-	-
crates/ui/src/join_server.rs	modified	0	0	missing	-	-
crates/ui/src/lib.rs	modified	0	0	missing	-	-
crates/ui/src/panels.rs	added	0	0	missing	-	-
crates/ui/src/reading.rs	modified	0	0	missing	-	-
crates/ui/src/restricted.rs	modified	0	0	missing	-	-
crates/ui/src/test_ui.rs	added	0	0	missing	-	-
crates/ui/src/theme_editor.rs	modified	0	0	missing	-	-
crates/ui/src/thread_create.rs	modified	0	0	missing	-	-
crates/ui/src/timeline.rs	modified	0	0	missing	-	-
crates/ui/src/timeline/row.rs	added	0	0	missing	-	-
crates/ui/src/verification.rs	modified	0	0	missing	-	-
crates/ui/src/view.rs	added	0	0	missing	-	-
crates/ui/src/voice.rs	modified	0	0	missing	-	-
docs/architecture.md	modified	0	0	missing	-	-
docs/performance.md	modified	0	0	missing	-	-
docs/pr-evidence/codebase-refactor/README.md	added	0	0	missing	-	-
```

### PR 24 page 1

rows=62; complete-lines=58; partial-lines=0; missing=4

```tsv
Cargo.lock	modified	0	1	complete-lines	06d9d22d3dc19160	-
README.md	modified	6	5	complete-lines	68536f0f729539b9	-
apps/desktop/examples/profile_preview.rs	modified	5	12	complete-lines	1899a569562aac77	-
apps/desktop/src/app_settings.rs	modified	2	4	complete-lines	89bbbc3f433a4534	-
apps/desktop/src/video_capabilities.rs	modified	277	51	complete-lines	db0b28f33ccce660	-
apps/desktop/src/voice.rs	modified	1	18	complete-lines	2ec091a9e1ee98ee	-
assets/licenses/voice/PROVENANCE.md	modified	5	3	complete-lines	320fd3c58f4d65dd	-
crates/client-core/src/screen.rs	modified	15	28	complete-lines	d928e090afdf8708	-
crates/discord-voice/Cargo.toml	modified	0	1	complete-lines	1ae481689d041b26	-
crates/discord-voice/examples/linux_screen.rs	modified	3	7	complete-lines	d627502928c1025e	-
crates/discord-voice/examples/stream_playback.rs	modified	1	4	complete-lines	e3f72df4096c4534	-
crates/discord-voice/examples/windows_capture.rs	modified	4	10	complete-lines	64d205f5b213308d	-
crates/discord-voice/src/camera.rs	modified	41	64	complete-lines	6bfca772333882ec	-
crates/discord-voice/src/camera_video.rs	modified	28	23	complete-lines	fcbdcb4ac4a53af1	-
crates/discord-voice/src/lib.rs	modified	0	1	complete-lines	843d7f8548456a51	-
crates/discord-voice/src/screen.rs	modified	429	66	complete-lines	1904523537f80d81	-
crates/discord-voice/src/screen/capture_probe.rs	modified	1	2	complete-lines	d79fd4a62756fc5d	-
crates/discord-voice/src/screen/gstreamer.rs	modified	4	1	complete-lines	92a15731d07d495d	-
crates/discord-voice/src/screen/linux.rs	modified	94	51	complete-lines	b6fc8f24b90e36a5	-
crates/discord-voice/src/test_stream.rs	modified	5	7	complete-lines	1885c3c432b03b0d	-
crates/discord-voice/src/transport.rs	modified	43	12	complete-lines	ab6ab4b62b881898	-
crates/discord-voice/src/video.rs	modified	9	5	complete-lines	203945107c629ea6	-
crates/discord-voice/src/video_backend.rs	removed	0	820	complete-lines	e89002b8f844d40a	-
crates/discord-voice/src/video_capabilities.rs	modified	34	5	complete-lines	80da9c811aa35124	-
crates/discord-voice/src/video_encode.rs	modified	136	15	complete-lines	e883925b3f88a3fa	-
crates/discord-voice/src/video_encode_linux.rs	removed	0	447	complete-lines	357d9a90ab996e57	-
crates/discord-voice/src/video_encode_macos.rs	removed	0	601	complete-lines	889d18c0359c985d	-
crates/discord-voice/src/video_encode_windows.rs	removed	0	625	complete-lines	79e89c58c5108e68	-
crates/discord-voice/src/video_receive.rs	modified	2	0	complete-lines	e3a73a5edd1dbe39	-
crates/discord-voice/tests/native/test_video_queries.py	modified	9	4	complete-lines	04c2968dde7e9270	-
crates/discord-voice/tests/native/video_encode_timing_test.c	modified	69	9	complete-lines	fbe4a024616e178b	-
crates/discord-voice/tests/native/video_query_amf_mock.c	modified	17	1	complete-lines	034b84a5e0dace5d	-
crates/discord-voice/tests/native/video_query_amf_test.cpp	modified	41	2	complete-lines	fa0003c6f2266a3a	-
crates/discord-voice/tests/native/video_query_dispatcher_test.c	modified	22	1	complete-lines	a8b51ac9d18dc3dc	-
crates/discord-voice/tests/native/video_query_nvenc_test.c	modified	33	0	complete-lines	94e5a3a0378d49a6	-
crates/discord-voice/tests/native/video_query_qsv_test.c	modified	40	20	complete-lines	d23a1837853e2422	-
crates/local-store/src/lib.rs	modified	54	12	complete-lines	13f4b0f6fbadebd6	-
crates/local-store/src/preferences.rs	modified	0	1	complete-lines	f9a4d363bbe68b6b	-
crates/model/src/voice_settings.rs	modified	365	21	complete-lines	b22911faf12651a3	-
crates/platform/src/video/ffmpeg.rs	modified	11	0	complete-lines	c670b9f20f319817	-
crates/platform/src/video/video_encode_ffmpeg.c	modified	24	20	complete-lines	8b58d33dab8d2b9c	-
crates/platform/src/video/video_encode_ffmpeg.h	modified	17	4	complete-lines	7a3ade3897059c49	-
crates/platform/src/video/video_query.c	modified	90	17	complete-lines	c66e57549ae6193a	-
crates/platform/src/video/video_query_amf.cpp	modified	30	3	complete-lines	5a735aa5c2cfeefd	-
crates/ui/locales/en-US/main.ftl	modified	18	7	complete-lines	27fa035180650601	-
crates/ui/src/lib.rs	modified	4	0	complete-lines	2cb812e3ff55a8a7	-
crates/ui/src/screen.rs	modified	1	1	complete-lines	7532131048392a4c	-
crates/ui/src/voice.rs	modified	410	201	complete-lines	a8fd479412643199	-
docs/discord-compatibility.md	modified	7	7	complete-lines	600d5cb1bac756e8	-
docs/performance.md	modified	290	0	complete-lines	11146b2c3fff07ee	-
docs/platform-support.md	modified	8	10	complete-lines	b0ae3aba7d08d064	-
docs/pr-evidence/ffmpeg-video-controls/after.png	added	0	0	missing	-	-
docs/pr-evidence/ffmpeg-video-controls/before.png	added	0	0	missing	-	-
docs/pr-evidence/ffmpeg-video-controls/recovery-after.png	added	0	0	missing	-	-
docs/pr-evidence/ffmpeg-video-controls/recovery-before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	10	12	complete-lines	ba1c2e4eb1799bff	-
docs/voice.md	modified	84	88	complete-lines	49c75a3418f53e62	-
packaging/ffmpeg/README.md	modified	11	12	complete-lines	ed1c0a7d8eaeb2d3	-
packaging/ffmpeg/test_bundle.py	modified	4	0	complete-lines	9ae6d6d80e821258	-
packaging/linux/README.md	modified	1	12	complete-lines	9f2faa8a228e8922	-
scripts/build-ffmpeg.py	modified	15	6	complete-lines	b9f5c2108ea2ba37	-
scripts/compare-replay.py	modified	9	0	complete-lines	be9a1eef2dbed809	-
```

### PR 25 page 1

rows=2; complete-lines=2; partial-lines=0; missing=0

```tsv
packaging/ffmpeg/README.md	modified	5	0	complete-lines	92840012729e0f09	-
scripts/build-ffmpeg.py	modified	1	1	complete-lines	869f902516e42b9d	-
```

### PR 26 page 1

rows=25; complete-lines=25; partial-lines=0; missing=0

```tsv
apps/desktop/src/connection/session.rs	modified	507	11	complete-lines	e67439509ae1fd40	-
apps/desktop/src/screen.rs	modified	244	22	complete-lines	45025b153a7b63ce	-
assets/licenses/voice/PROVENANCE.md	modified	3	0	complete-lines	2f3462d9fa272101	-
crates/discord-gateway/src/lib.rs	modified	1	0	complete-lines	b1615c0f9c9afcf8	-
crates/discord-gateway/src/voice.rs	modified	159	0	complete-lines	f35eb4cf4d6f4a2d	-
crates/discord-voice/examples/linux_screen.rs	modified	1	1	complete-lines	fc94ee69ab382042	-
crates/discord-voice/src/screen.rs	modified	466	27	complete-lines	2680fca015ecadfa	-
crates/discord-voice/src/screen/audio_windows.rs	modified	26	12	complete-lines	a2ac9912f42b72e9	-
crates/discord-voice/src/screen/capture.rs	modified	2	0	complete-lines	3d7c6185caeb02cb	-
crates/discord-voice/src/screen/capture_macos.rs	modified	27	5	complete-lines	463ae95743e04e9f	-
crates/discord-voice/src/screen/capture_windows.rs	modified	93	6	complete-lines	e015f7c439cf2677	-
crates/discord-voice/src/screen/linux.rs	modified	42	19	complete-lines	a63e7ee8922569e9	-
crates/discord-voice/src/test_stream.rs	modified	120	13	complete-lines	0a29ea4eec01a3f8	-
crates/discord-voice/src/transport.rs	modified	367	21	complete-lines	ef298df0a828d622	-
crates/discord-voice/src/video_encode.rs	modified	247	50	complete-lines	45b9ffb31fd07d8d	-
crates/discord-voice/tests/native/test_video_queries.py	modified	58	5	complete-lines	8135c00c1e86f5f5	-
crates/discord-voice/tests/native/video_amf_control_test.c	added	360	0	complete-lines	0dddf501deb753f0	-
crates/discord-voice/tests/native/video_encode_timing_test.c	modified	108	0	complete-lines	6d57a51a343acb96	-
crates/platform/src/video/video_encode_ffmpeg.c	modified	77	19	complete-lines	766a72dcd0abf164	-
crates/platform/src/video/video_encode_ffmpeg.h	modified	18	0	complete-lines	2afbfe04690f750b	-
docs/performance.md	modified	43	0	complete-lines	f24d603803a1743b	-
docs/voice.md	modified	16	0	complete-lines	a0352db21258bc76	-
packaging/ffmpeg/README.md	modified	10	1	complete-lines	68e7617f71c0a590	-
packaging/ffmpeg/test_bundle.py	modified	10	0	complete-lines	7ea10dcfa741bae8	-
scripts/build-ffmpeg.py	modified	177	0	complete-lines	062c4c00e13cca7a	-
```

### PR 27 page 1

rows=42; complete-lines=40; partial-lines=0; missing=2

```tsv
apps/desktop/examples/profile_preview.rs	modified	31	5	complete-lines	b773ed19f6d69472	-
apps/desktop/src/connection.rs	modified	10	0	complete-lines	575defe251d969bb	-
apps/desktop/src/connection/lanes.rs	modified	256	0	complete-lines	b33f2f0d1a6443d6	-
apps/desktop/src/connection/session.rs	modified	39	2	complete-lines	48777872b0b1f113	-
apps/desktop/src/desktop_commands.rs	modified	9	0	complete-lines	b26aafc88cf329e1	-
apps/desktop/src/desktop_frame.rs	modified	15	0	complete-lines	6c55fa7fe9bfbdd6	-
crates/client-core/src/channel_actions.rs	modified	7	0	complete-lines	6cc1f62440646344	-
crates/client-core/src/commands.rs	modified	12	0	complete-lines	09c78b3a86546bf1	-
crates/client-core/src/events.rs	modified	4	0	complete-lines	cbe94f02849620fe	-
crates/client-core/src/lib.rs	modified	5	0	complete-lines	d4d87be6d30e50d2	-
crates/client-core/src/navigation.rs	modified	135	3	complete-lines	bc68c152a13b8f26	-
crates/client-core/src/notifications.rs	modified	94	60	complete-lines	3efd73bed776d553	-
crates/client-core/src/personal_channels.rs	modified	119	91	complete-lines	2d356681ad116dae	-
crates/client-core/src/preferences_sync.rs	added	2305	0	complete-lines	2bdd6c7dc08fce6f	-
crates/client-core/src/reducer.rs	modified	5	1	complete-lines	08431b6a11e5c3d7	-
crates/client-core/src/server_actions.rs	modified	141	102	complete-lines	1be09d34f910f117	-
crates/client-core/src/trail.rs	modified	1	0	complete-lines	b61363b3cedfd268	-
crates/discord-api/src/channel_actions.rs	modified	2	2	complete-lines	203b7d7b0329c986	-
crates/discord-api/src/commands.rs	modified	8	0	complete-lines	96bbc145ef12c073	-
crates/discord-api/src/lib.rs	modified	1	0	complete-lines	f5e8078486c7e1ef	-
crates/discord-api/src/preferences_sync.rs	added	135	0	complete-lines	a51697d3a56be38c	-
crates/discord-gateway/src/lib.rs	modified	77	61	complete-lines	b1227fcf37e15423	-
crates/discord-protocol/src/notifications.rs	modified	137	14	complete-lines	329831db69c278e0	-
crates/model/src/guild_preferences.rs	added	95	0	complete-lines	87095490360b4b36	-
crates/model/src/lib.rs	modified	1	0	complete-lines	0433aa3eb8ff87e8	-
crates/ui/src/browse_channels.rs	modified	1255	280	complete-lines	1bd7b9c1455254c5	-
crates/ui/src/categories.rs	modified	80	37	complete-lines	c74e6c4d99edeb5c	-
crates/ui/src/channel_menu.rs	modified	105	67	complete-lines	501c6034598660ac	-
crates/ui/src/extension_admin_actions.rs	modified	141	26	complete-lines	6eac8200e5a3a5d6	-
crates/ui/src/lib.rs	modified	1	0	complete-lines	3994027d749d5d05	-
crates/ui/src/panels.rs	modified	14	1	complete-lines	6504b38db2328438	-
crates/ui/src/server_notification_tests.rs	modified	171	107	complete-lines	7f80f378c5f5c92b	-
crates/ui/src/server_notifications.rs	modified	25	37	complete-lines	784a6c96c489b830	-
crates/ui/src/view.rs	modified	71	19	complete-lines	6924558cdf4e4121	-
docs/discord-compatibility.md	modified	27	0	complete-lines	56c8f378c746c7c2	-
docs/performance.md	modified	72	0	complete-lines	82212e6d1e42d7ef	-
docs/pr-evidence/channel-preferences/README.md	added	82	0	complete-lines	45ee595ea898013e	-
docs/pr-evidence/channel-preferences/after.png	added	0	0	missing	-	-
docs/pr-evidence/channel-preferences/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	15	0	complete-lines	41c505f616f94e0b	-
fuzz/fuzz_targets/decode.rs	modified	4	1	complete-lines	1eb92ca74a9786c0	-
fuzz/fuzz_targets/state_transitions.rs	modified	43	15	complete-lines	fbbeab3bfa3ce34c	-
```

### PR 28 page 1

rows=47; complete-lines=45; partial-lines=0; missing=2

```tsv
apps/desktop/examples/profile_preview.rs	modified	4	1	complete-lines	60db52229b4bfda0	-
apps/desktop/src/connection.rs	modified	94	0	complete-lines	eccc87aa7539c312	-
apps/desktop/src/connection/session.rs	modified	9	1	complete-lines	2fef092b045d9285	-
apps/desktop/src/desktop_events.rs	modified	3	0	complete-lines	1265cac6ceb28d5b	-
apps/desktop/src/desktop_frame.rs	modified	6	0	complete-lines	9f1f05f34f0acc25	-
apps/desktop/src/sign_in.rs	modified	4	0	complete-lines	953a512c0c9db99d	-
crates/client-core/src/screen.rs	modified	27	1	complete-lines	698a7cc5f3fe5822	-
crates/discord-gateway/Cargo.toml	modified	3	0	complete-lines	bfcfc9fc59ea26a1	-
crates/discord-gateway/src/connection_diagnostics.rs	added	182	0	complete-lines	28cf70ec8a3110b0	-
crates/discord-gateway/src/lib.rs	modified	399	68	complete-lines	3c61be2dfc5e55a0	-
crates/discord-gateway/src/member_search.rs	modified	244	24	complete-lines	6423994f0320b399	-
crates/discord-gateway/src/outgoing.rs	added	885	0	complete-lines	a860360d1720ae38	-
crates/discord-gateway/src/recovery_tests.rs	modified	380	0	complete-lines	c87911164c60cc7a	-
crates/discord-voice/build.rs	added	7	0	complete-lines	05ddab8ad5846db6	-
crates/discord-voice/examples/linux_screen.rs	modified	4	4	complete-lines	c43523187b9832a5	-
crates/discord-voice/src/screen.rs	modified	58	0	complete-lines	cf9b442b5a43e315	-
crates/discord-voice/src/screen/audio_linux.rs	modified	52	6	complete-lines	18b9cbfdaf561ce7	-
crates/discord-voice/src/screen/audio_windows.rs	modified	186	32	complete-lines	28c33ae8244618af	-
crates/discord-voice/src/screen/capture.rs	modified	1	0	complete-lines	f2f561def549ee92	-
crates/discord-voice/src/screen/capture_macos.rs	modified	272	31	complete-lines	ea6fcb64ad4ea6c9	-
crates/discord-voice/src/screen/capture_windows.rs	modified	39	4	complete-lines	10ae4cc4f981e5a8	-
crates/discord-voice/src/screen/linux.rs	modified	51	8	complete-lines	fc37f4a7f881c2af	-
crates/discord-voice/src/screen/portal_linux.rs	modified	34	0	complete-lines	7b3c4a64c84699c2	-
crates/discord-voice/src/test_stream.rs	modified	3	1	complete-lines	738d64005585b7e4	-
crates/discord-voice/src/transport.rs	modified	96	20	complete-lines	3ec9efab60aa83bc	-
crates/ui/locales/cs/main.ftl	modified	6	0	complete-lines	69549f6dee7b1e13	-
crates/ui/locales/de/main.ftl	modified	6	0	complete-lines	71e2482c73d1de6c	-
crates/ui/locales/en-US/main.ftl	modified	6	0	complete-lines	a56da66ba5286e56	-
crates/ui/locales/es/main.ftl	modified	6	0	complete-lines	2518c97d3925c6f8	-
crates/ui/locales/fr/main.ftl	modified	6	0	complete-lines	b1885ab49887bc13	-
crates/ui/locales/it/main.ftl	modified	6	0	complete-lines	dad08c6fbb3d3125	-
crates/ui/locales/ja/main.ftl	modified	6	0	complete-lines	3ac008d43b8df23b	-
crates/ui/locales/pl/main.ftl	modified	6	0	complete-lines	0b89e6ab0cf31449	-
crates/ui/locales/pt-BR/main.ftl	modified	6	0	complete-lines	072dca635806d11c	-
crates/ui/locales/ru/main.ftl	modified	6	0	complete-lines	04d65d8fc4c6bfdb	-
crates/ui/locales/tr/main.ftl	modified	6	0	complete-lines	ed2f419704db3a9c	-
crates/ui/locales/zh-CN/main.ftl	modified	6	0	complete-lines	8ce2cdd033107988	-
crates/ui/locales/zh-TW/main.ftl	modified	6	0	complete-lines	3b0ce83f2bf26eef	-
crates/ui/src/lib.rs	modified	13	0	complete-lines	a350fa886725db64	-
crates/ui/src/screen.rs	modified	37	11	complete-lines	e7d4d2d4027e006d	-
crates/ui/src/updates.rs	modified	14	3	complete-lines	a52e07d86ba42b63	-
docs/discord-compatibility.md	modified	38	0	complete-lines	c7b0204accac1539	-
docs/performance.md	modified	17	0	complete-lines	4ce804991990619c	-
docs/pr-evidence/gateway-audio/README.md	added	90	0	complete-lines	ee78f8e5f01de28f	-
docs/pr-evidence/gateway-audio/after.png	added	0	0	missing	-	-
docs/pr-evidence/gateway-audio/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	17	0	complete-lines	30ed54459b077b74	-
```

### PR 29 page 1

rows=47; complete-lines=41; partial-lines=0; missing=6

```tsv
apps/desktop/src/screen.rs	modified	55	7	complete-lines	f0d734f88a8ced70	-
crates/model/src/application_commands.rs	modified	109	15	complete-lines	b3c9ba7327922076	-
crates/ui/locales/cs/main.ftl	modified	405	0	complete-lines	f383672af54ff088	-
crates/ui/locales/de/main.ftl	modified	411	0	complete-lines	2dd6c0f80ad625c4	-
crates/ui/locales/en-US/main.ftl	modified	383	0	complete-lines	83aae895f4a7326e	-
crates/ui/locales/es/main.ftl	modified	411	0	complete-lines	bc32bf051de731ea	-
crates/ui/locales/fr/main.ftl	modified	411	0	complete-lines	e1046f7920131204	-
crates/ui/locales/it/main.ftl	modified	411	0	complete-lines	c2e0fb3d30862814	-
crates/ui/locales/ja/main.ftl	modified	411	0	complete-lines	5c19409d010fca06	-
crates/ui/locales/pl/main.ftl	modified	411	0	complete-lines	01738c13d00a6c6c	-
crates/ui/locales/pt-BR/main.ftl	modified	411	0	complete-lines	ddcb4f5f5b9b97e0	-
crates/ui/locales/ru/main.ftl	modified	411	0	complete-lines	9d2c61c9b8ec1592	-
crates/ui/locales/tr/main.ftl	modified	411	0	complete-lines	ec1c171e161a5500	-
crates/ui/locales/zh-CN/main.ftl	modified	407	0	complete-lines	e2f3c9cea2dd59d5	-
crates/ui/locales/zh-TW/main.ftl	modified	407	0	complete-lines	42e6b1b8613528bd	-
crates/ui/src/attachments.rs	modified	258	28	complete-lines	537b0a677a8bac67	-
crates/ui/src/browse_channels.rs	modified	755	141	complete-lines	34f17871a94e77c4	-
crates/ui/src/channel_menu.rs	modified	71	1	complete-lines	ddbac9b19342a358	-
crates/ui/src/community.rs	modified	241	202	complete-lines	43ff87facb5cee56	-
crates/ui/src/composer.rs	modified	221	27	complete-lines	6f62f7ad22f98019	-
crates/ui/src/design.rs	modified	5	0	complete-lines	aa8ba114bf87144a	-
crates/ui/src/dialog.rs	modified	63	4	complete-lines	b3f9eb0e5d8dd2d5	-
crates/ui/src/mfa.rs	modified	387	43	complete-lines	78570daf443d50f3	-
crates/ui/src/mod_view.rs	modified	168	4	complete-lines	e3b32d892d7f8b0e	-
crates/ui/src/onboarding.rs	modified	171	2	complete-lines	90ed043538b3856e	-
crates/ui/src/post_menu.rs	modified	23	3	complete-lines	a30dea706826f377	-
crates/ui/src/privacy_settings.rs	modified	509	118	complete-lines	f826eb9431132c69	-
crates/ui/src/profiles.rs	modified	74	16	complete-lines	eeab25a9407fd0ac	-
crates/ui/src/screen.rs	modified	167	16	complete-lines	15fba3b9e831b43c	-
crates/ui/src/server_settings.rs	modified	249	8	complete-lines	318203a0743c8b4b	-
crates/ui/src/settings.rs	modified	1042	74	complete-lines	3f7f4ea891358d9c	-
crates/ui/src/slash_builtin.rs	modified	177	22	complete-lines	3a9facaec06a8f3d	-
crates/ui/src/slash_commands.rs	modified	203	23	complete-lines	1f5a249eeffaa00f	-
crates/ui/src/timeline.rs	modified	141	5	complete-lines	00e020821d239c0b	-
crates/ui/src/timeline/row.rs	modified	9	7	complete-lines	82cc89dc22cd7728	-
crates/ui/src/user_direct.rs	modified	74	4	complete-lines	7d6f72cbdd06904a	-
crates/ui/src/video.rs	modified	113	7	complete-lines	55334281e92ebca2	-
crates/ui/src/view.rs	modified	17	6	complete-lines	4f589e17038f2a78	-
crates/ui/src/voice.rs	modified	660	170	complete-lines	3aafa8c91006bda9	-
docs/performance.md	modified	23	0	complete-lines	2e0478f9abc4519a	-
docs/pr-evidence/desktop-ui-polish/README.md	added	44	0	complete-lines	ae48177a8b2be5a8	-
docs/pr-evidence/desktop-ui-polish/compact-after.png	added	0	0	missing	-	-
docs/pr-evidence/desktop-ui-polish/compact-before.png	added	0	0	missing	-	-
docs/pr-evidence/desktop-ui-polish/search-after.png	added	0	0	missing	-	-
docs/pr-evidence/desktop-ui-polish/search-before.png	added	0	0	missing	-	-
docs/pr-evidence/desktop-ui-polish/stage-after.png	added	0	0	missing	-	-
docs/pr-evidence/desktop-ui-polish/stage-before.png	added	0	0	missing	-	-
```

### PR 30 page 1

rows=39; complete-lines=37; partial-lines=0; missing=2

```tsv
.github/release/check.mjs	modified	2	2	complete-lines	7f6a6b669eb27b01	-
.github/release/notes.mjs	modified	2	2	complete-lines	5898202ddc45eff5	-
.github/workflows/ci.yml	modified	2	2	complete-lines	0657d3f43402d9e1	-
.github/workflows/release.yml	modified	1	1	complete-lines	a778057d87c9ddd6	-
.github/workflows/windows-installers.yml	modified	2	1	complete-lines	bd2c562dc562c3d1	-
THIRD_PARTY_NOTICES.md	modified	1	1	complete-lines	5afe0bbe92a374ba	-
apps/desktop/src/updater.rs	modified	7	3	complete-lines	3133f274334a85b2	-
apps/desktop/src/updater_install.rs	modified	9	0	complete-lines	8a9ea6a9f7a0e6f8	-
apps/desktop/src/voice.rs	modified	11	0	complete-lines	09be1db30781bd74	-
assets/licenses/voice/PROVENANCE.md	modified	3	3	complete-lines	8994d465ff258e1c	-
crates/discord-voice/src/camera.rs	modified	434	7	complete-lines	9432ff763aecb1fd	-
crates/discord-voice/src/video_encode.rs	modified	6	0	complete-lines	c1f89e7b4fc4436e	-
crates/discord-voice/tests/native/test_video_queries.py	modified	1	1	complete-lines	32fa18da546cad6e	-
crates/local-store/src/lib.rs	modified	44	0	complete-lines	ea2bb89b12b81f81	-
crates/model/src/voice_settings.rs	modified	24	0	complete-lines	748861f4e6a2ae16	-
crates/platform/build.rs	modified	9	1	complete-lines	71df72f57f4d6eb1	-
crates/platform/src/video/denoise.rs	added	133	0	complete-lines	82a43bbf9c7564d1	-
crates/platform/src/video/mod.rs	modified	2	0	complete-lines	cd9b7c2b36fcad6b	-
crates/platform/src/video/video_denoise.c	added	95	0	complete-lines	54976bb28dd7af9d	-
crates/ui/locales/en-US/main.ftl	modified	11	0	complete-lines	d9cc5e7e083afcbf	-
crates/ui/src/lib.rs	modified	3	0	complete-lines	2ce309130bd2dec6	-
crates/ui/src/voice.rs	modified	181	1	complete-lines	b705f113a064b050	-
docs/pr-evidence/webcam-denoising/README.md	added	70	0	complete-lines	18388d8e36b4d03e	-
docs/pr-evidence/webcam-denoising/after.png	added	0	0	missing	-	-
docs/pr-evidence/webcam-denoising/before.png	added	0	0	missing	-	-
docs/voice.md	modified	10	0	complete-lines	8d8ddb10c1125d0f	-
packaging/ffmpeg/README.md	modified	8	3	complete-lines	f99db356c0feb222	-
packaging/ffmpeg/bundle.py	modified	3	3	complete-lines	9372d1a193b559fd	-
packaging/ffmpeg/test_bundle.py	modified	14	3	complete-lines	90347569282d60ff	-
packaging/flatpak/README.md	modified	1	1	complete-lines	2509c47934fa01b2	-
packaging/linux/package.py	modified	4	4	complete-lines	fc6880be534b5d8f	-
packaging/linux/test_package.py	modified	4	4	complete-lines	4cf9fd64b20221f8	-
packaging/windows/README.md	modified	7	7	complete-lines	33a2b742a7f8725d	-
packaging/windows/check_update_archive.py	modified	6	6	complete-lines	de206c35e08426a3	-
packaging/windows/installer.nsi	modified	1	0	complete-lines	1b7be428028d735e	-
packaging/windows/test_installer.py	modified	2	2	complete-lines	9d5cc59adcbb5fc1	-
packaging/windows/test_update_archive.py	modified	7	7	complete-lines	940047c2a51a3095	-
scripts/build-ffmpeg.py	modified	14	4	complete-lines	d7aa7ce853217988	-
tools/xtask/src/main.rs	modified	1	0	complete-lines	f03cafc4809532d0	-
```

### PR 31 page 1

rows=51; complete-lines=51; partial-lines=0; missing=0

```tsv
apps/desktop/src/connection.rs	modified	185	32	complete-lines	9f7d94d3e15724d3	-
apps/desktop/src/connection/events.rs	modified	173	23	complete-lines	d21454ec4d6d3778	-
apps/desktop/src/connection/session.rs	modified	83	20	complete-lines	060b57ec2b3d6336	-
apps/desktop/src/desktop_events.rs	modified	35	5	complete-lines	d3509e6096f6c607	-
apps/desktop/src/desktop_frame.rs	modified	1	0	complete-lines	82af85ab97c56c64	-
apps/desktop/src/extension_app.rs	modified	1	0	complete-lines	82af85ab97c56c64	-
crates/client-core/src/auth.rs	modified	6	0	complete-lines	a8803478db1a4dbc	-
crates/client-core/src/events.rs	modified	8	0	complete-lines	3764d6da47a62853	-
crates/client-core/src/lib.rs	modified	3	0	complete-lines	31011c2d69ce1c77	-
crates/client-core/src/member_identity.rs	added	341	0	complete-lines	5aa6f79c1cd08712	-
crates/client-core/src/member_list.rs	modified	1	0	complete-lines	bbed54c99baf307f	-
crates/client-core/src/member_search.rs	modified	22	1	complete-lines	dc13a1462d2c9807	-
crates/client-core/src/navigation.rs	modified	8	0	complete-lines	bb942fb8a235541b	-
crates/client-core/src/permissions.rs	modified	10	23	complete-lines	f8874920feb03513	-
crates/client-core/src/permissions_tests.rs	modified	217	2	complete-lines	ab95002c920e241f	-
crates/client-core/src/reducer.rs	modified	17	2	complete-lines	f022fec74286edcb	-
crates/client-core/src/resident.rs	modified	1	0	complete-lines	5b7c4d6c65e963a9	-
crates/client-core/src/typing.rs	modified	11	2	complete-lines	3d8ddb032763abf3	-
crates/client-core/src/user_actions.rs	modified	3	5	complete-lines	dad5db290fd419dd	-
crates/discord-api/src/command_permissions.rs	modified	2	2	complete-lines	4de3255c7199ba83	-
crates/discord-api/src/community_admin.rs	modified	1	3	complete-lines	7fa9a01d747f767a	-
crates/discord-api/src/history.rs	modified	13	5	complete-lines	e029e69afd78e626	-
crates/discord-api/src/http.rs	modified	111	45	complete-lines	c01ccba865ca9bcf	-
crates/discord-api/src/interactions.rs	modified	1	1	complete-lines	4eff0020c8d50faa	-
crates/discord-api/src/lib.rs	modified	216	15	complete-lines	210be45a14978a8c	-
crates/discord-api/src/proxy_tests.rs	modified	1	1	complete-lines	a3a9d1e6555d2bf6	-
crates/discord-api/src/rate_limits.rs	added	214	0	complete-lines	514315b9b577ad76	-
crates/discord-gateway/src/channel_events.rs	modified	1	1	complete-lines	085197adb914ed51	-
crates/discord-gateway/src/connection_diagnostics.rs	modified	4	0	complete-lines	f0b15fa7912bf466	-
crates/discord-gateway/src/lib.rs	modified	397	90	complete-lines	029366d5262a275f	-
crates/discord-gateway/src/member_search.rs	modified	134	0	complete-lines	b94ab1471c03362d	-
crates/discord-gateway/src/outgoing.rs	modified	136	46	complete-lines	cb60e5abbb69d46e	-
crates/discord-gateway/src/recovery_tests.rs	modified	284	3	complete-lines	606b363d4aa6d4ff	-
crates/discord-protocol/src/lib.rs	modified	26	9	complete-lines	6d26d09a56a3df04	-
crates/discord-protocol/src/member_identity.rs	added	129	0	complete-lines	16e1c433d55622ea	-
crates/discord-protocol/src/permissions.rs	modified	20	0	complete-lines	b406055e35592b99	-
crates/discord-protocol/src/ready.rs	modified	22	0	complete-lines	096c3407ad88abc8	-
crates/discord-protocol/src/typing.rs	modified	52	3	complete-lines	e073f747e37ab4b1	-
crates/model/src/lib.rs	modified	1	1	complete-lines	591ecca28ab84399	-
crates/model/src/members.rs	modified	68	1	complete-lines	d1fa04ab85b9d29c	-
crates/session-cache/src/lib.rs	modified	42	0	complete-lines	958d9131ecf449b6	-
crates/ui/locales/en-US/main.ftl	modified	2	0	complete-lines	5b9b1fb09593f0c5	-
crates/ui/src/member_search.rs	modified	14	1	complete-lines	3f95b6bf825acf4b	-
crates/ui/src/mentions.rs	modified	189	4	complete-lines	9a9f39cce290d272	-
crates/ui/src/privacy_settings.rs	modified	2	0	complete-lines	eadf3691ceecc35c	-
crates/ui/src/typing.rs	modified	95	25	complete-lines	f8c1ad1bc22df8aa	-
docs/discord-compatibility.md	modified	59	0	complete-lines	e0e9454bd0d014cf	-
docs/performance.md	modified	141	0	complete-lines	8a3953dd0353f009	-
docs/pr-evidence/connection-reliability/README.md	added	173	0	complete-lines	4222ca135494cd07	-
fuzz/fuzz_targets/decode.rs	modified	12	0	complete-lines	51413c5d956a8fac	-
fuzz/fuzz_targets/state_transitions.rs	modified	52	3	complete-lines	db87a1b57c49ada2	-
```

### PR 32 page 1

rows=49; complete-lines=49; partial-lines=0; missing=0

```tsv
.github/workflows/ci.yml	modified	1	0	complete-lines	71bd5203eafe71ff	-
apps/desktop/src/cache.rs	modified	1967	21	complete-lines	288827f243fd091b	-
apps/desktop/src/connection.rs	modified	27	0	complete-lines	1b5e22b541b1637b	-
apps/desktop/src/connection/session.rs	modified	4	1	complete-lines	927e2603fa79fdc8	-
apps/desktop/src/desktop_events.rs	modified	381	11	complete-lines	5469b2e4d5745f12	-
apps/desktop/src/desktop_frame.rs	modified	6	4	complete-lines	a323de404f8a172e	-
apps/desktop/src/desktop_history.rs	modified	263	5	complete-lines	39a8e65f32915c19	-
apps/desktop/src/desktop_startup.rs	modified	10	1	complete-lines	24266780e2193e36	-
apps/desktop/src/main.rs	modified	87	2	complete-lines	24b679453bd3ac79	-
crates/client-core/src/events.rs	modified	40	0	complete-lines	8f73ae4efbae107a	-
crates/client-core/src/expressions.rs	added	286	0	complete-lines	b1317f82498d862c	-
crates/client-core/src/gifs.rs	modified	82	7	complete-lines	e621ad4af9a3bcb5	-
crates/client-core/src/history.rs	modified	3	1	complete-lines	ee98cf17104b3c69	-
crates/client-core/src/lib.rs	modified	21	0	complete-lines	42adfe19890b7f0e	-
crates/client-core/src/member_identity.rs	modified	439	25	complete-lines	30891a60ed1395bc	-
crates/client-core/src/member_list.rs	modified	48	2	complete-lines	dc0910cbceac25a6	-
crates/client-core/src/member_search.rs	modified	54	1	complete-lines	8366f6b8842ee786	-
crates/client-core/src/navigation.rs	modified	14	14	complete-lines	e3d223223d3c527f	-
crates/client-core/src/permissions_tests.rs	modified	711	0	complete-lines	10ea95411fb8d97d	-
crates/client-core/src/reducer.rs	modified	16	1	complete-lines	6ea70bf3b45612cd	-
crates/client-core/src/resident.rs	modified	375	23	complete-lines	81a8646ad7c266d3	-
crates/client-core/src/server_display.rs	added	450	0	complete-lines	72b1f5655b888fb6	-
crates/client-core/src/view_revisions.rs	modified	8	0	complete-lines	67565047f578379b	-
crates/discord-gateway/src/lib.rs	modified	145	13	complete-lines	204f623412e14cf3	-
crates/discord-gateway/src/member_search.rs	modified	196	19	complete-lines	404f462abd3ba999	-
crates/discord-protocol/src/lib.rs	modified	94	14	complete-lines	32e76a4d4b4b199e	-
crates/discord-protocol/src/ready.rs	modified	4	4	complete-lines	a5c06eefa9fe557d	-
crates/local-store/src/accounts.rs	modified	4	0	complete-lines	5cd41cf8147a96fb	-
crates/local-store/src/expression_catalog.rs	added	824	0	complete-lines	2a64ddac295651a6	-
crates/local-store/src/history.rs	modified	253	1	complete-lines	88e503626464c73f	-
crates/local-store/src/lib.rs	modified	6	2	complete-lines	561e2dcd4470f07c	-
crates/local-store/src/member_displays.rs	added	436	0	complete-lines	24f431ca9e07f6b8	-
crates/local-store/src/schema.rs	modified	32	0	complete-lines	6ec8087956c8c17a	-
crates/local-store/src/server_displays.rs	added	423	0	complete-lines	6a6a814d5c85317f	-
crates/model/src/lib.rs	modified	2	2	complete-lines	4d4a88afff3b60a0	-
crates/model/src/members.rs	modified	30	0	complete-lines	88d554bec9af742a	-
crates/model/src/navigation.rs	modified	29	0	complete-lines	a785b6fe9df8de79	-
crates/model/src/reactions.rs	modified	1	1	complete-lines	51b017313618cc2d	-
crates/model/src/stickers.rs	modified	31	1	complete-lines	4a4f3c813c496dd5	-
crates/ui/locales/en-US/main.ftl	modified	3	0	complete-lines	ec6d5ce218e28e49	-
crates/ui/src/command_permissions.rs	modified	8	1	complete-lines	55f8bfb3b779b0d3	-
crates/ui/src/emoji_picker.rs	modified	86	26	complete-lines	28a5bcde223aa115	-
crates/ui/src/mentions.rs	modified	100	6	complete-lines	2131252210b76a0b	-
crates/ui/src/stickers.rs	modified	46	7	complete-lines	dc60db12b7c7406e	-
docs/performance.md	modified	96	0	complete-lines	84ce0cd9dac47080	-
docs/pr-evidence/chat-member-loading/README.md	added	70	0	complete-lines	95d9438676e353d1	-
docs/storage-policy.md	modified	64	0	complete-lines	aa4d91d6fe7d5ffb	-
fuzz/fuzz_targets/state_transitions.rs	modified	38	4	complete-lines	dae2d557ccaf6bae	-
tools/replay-bench/src/main.rs	modified	220	0	complete-lines	dac4ea9ac9a9dd14	-
```

### PR 33 page 1

rows=100; complete-lines=100; partial-lines=0; missing=0

```tsv
Cargo.lock	modified	1	0	complete-lines	e4e4fe30c9586715	-
apps/desktop/examples/profile_preview.rs	modified	21	2	complete-lines	ae589afa30ee4662	-
apps/desktop/src/avatars.rs	modified	161	4	complete-lines	bbd3db6f3cb632f5	-
apps/desktop/src/cache.rs	modified	2415	235	complete-lines	71c1de695b1d128b	-
apps/desktop/src/connection.rs	modified	5	0	complete-lines	e899f14b610dc9a7	-
apps/desktop/src/connection/session.rs	modified	8	1	complete-lines	6741cff7b8ed90f4	-
apps/desktop/src/desktop_commands.rs	modified	5	6	complete-lines	3458fdc700fea6ef	-
apps/desktop/src/desktop_events.rs	modified	34	1	complete-lines	2069da7d1cfe73f5	-
apps/desktop/src/desktop_frame.rs	modified	2	0	complete-lines	18b4706ca0cf2529	-
apps/desktop/src/desktop_history.rs	modified	84	13	complete-lines	30865c5480206431	-
apps/desktop/src/desktop_startup.rs	modified	2	0	complete-lines	dd8d6e64943b81fc	-
apps/desktop/src/extension_app.rs	modified	5	0	complete-lines	fecba5ef14471118	-
apps/desktop/src/extension_bridge.rs	modified	1	0	complete-lines	5db525aeec455dec	-
apps/desktop/src/extension_member_details.rs	modified	2	0	complete-lines	d15ef8967ebf4563	-
apps/desktop/src/force_sync.rs	added	2974	0	complete-lines	2915d8d974c76e2c	-
apps/desktop/src/game_activity.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
apps/desktop/src/main.rs	modified	5	0	complete-lines	1c31c1b7d49a1210	-
apps/desktop/src/member_cache_search.rs	added	95	0	complete-lines	eef88ce157fa4a46	-
apps/desktop/src/post_menu_demo.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
apps/desktop/src/server_settings_demo.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
apps/desktop/src/sign_in.rs	modified	5	0	complete-lines	58d33aab5eaf550c	-
crates/client-core/src/account_settings.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/application_commands.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/archives.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/client-core/src/cached_history.rs	added	71	0	complete-lines	5e99daabe56cb287	-
crates/client-core/src/channel_actions.rs	modified	3	0	complete-lines	dcdc8bf0c53416d8	-
crates/client-core/src/community.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/community_admin.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/events.rs	modified	17	0	complete-lines	f5e9ee76ecab9ddd	-
crates/client-core/src/force_sync_apply.rs	added	1226	0	complete-lines	a6ac19d0073c6498	-
crates/client-core/src/force_sync_read.rs	added	291	0	complete-lines	c0d8d632b4324ca3	-
crates/client-core/src/forum.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/gifs.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/group_actions.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/client-core/src/lib.rs	modified	16	0	complete-lines	59c2d7b28d6cd67c	-
crates/client-core/src/member_identity.rs	modified	684	51	complete-lines	42e3c68b510fc4ad	-
crates/client-core/src/member_list.rs	modified	1	0	complete-lines	5db525aeec455dec	-
crates/client-core/src/member_search.rs	modified	214	23	complete-lines	82d17d2ad64ac6f2	-
crates/client-core/src/mfa.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/navigation.rs	modified	1	0	complete-lines	fb64a6525b6eaac6	-
crates/client-core/src/notifications.rs	modified	3	0	complete-lines	c200746df8c48eb2	-
crates/client-core/src/owned_cosmetics.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/permissions.rs	modified	1	2	complete-lines	47a0476a72b0c3bc	-
crates/client-core/src/permissions_tests.rs	modified	488	0	complete-lines	f6dbd9c9d0abda16	-
crates/client-core/src/personal_channels.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/polls.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/preload.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/presence.rs	modified	4	0	complete-lines	da004fc71ca9e45b	-
crates/client-core/src/profile.rs	modified	3	0	complete-lines	c200746df8c48eb2	-
crates/client-core/src/reactions.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/client-core/src/read_state.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/reducer.rs	modified	159	34	complete-lines	103a25ad3aa38b36	-
crates/client-core/src/replies.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/client-core/src/resident.rs	modified	8	0	complete-lines	8b48d34309e04fc9	-
crates/client-core/src/server_access.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/server_actions.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/client-core/src/server_admin.rs	modified	3	0	complete-lines	c200746df8c48eb2	-
crates/client-core/src/server_audit_log.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/server_display.rs	modified	2	0	complete-lines	9f06d48f8b8e28e3	-
crates/client-core/src/server_integrations.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/server_moderation.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/server_profile.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/server_roles.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/soundboard.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/client-core/src/threads.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/client-core/src/typing.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/client-core/src/user_actions.rs	modified	4	0	complete-lines	8b45ebaf8da90b71	-
crates/client-core/src/voice.rs	modified	8	0	complete-lines	5ae08ac40208b375	-
crates/discord-api/Cargo.toml	modified	3	0	complete-lines	f11a4d887b5412d0	-
crates/discord-api/src/force_sync.rs	added	1112	0	complete-lines	4408cd4eaaae09ee	-
crates/discord-api/src/forum.rs	modified	53	37	complete-lines	b94147f49c6a6c4a	-
crates/discord-api/src/lib.rs	modified	1	0	complete-lines	fcd6bcb33e00c372	-
crates/discord-gateway/src/lib.rs	modified	200	8	complete-lines	df07dca9c1bcede9	-
crates/discord-gateway/src/member_search.rs	modified	187	16	complete-lines	cb119617272967dd	-
crates/discord-gateway/src/outgoing.rs	modified	110	1	complete-lines	1348c1d72a6f089b	-
crates/discord-gateway/src/roster.rs	added	743	0	complete-lines	a3c18aefd5f1507f	-
crates/discord-gateway/src/voice.rs	modified	20	0	complete-lines	9da439e3d9b10200	-
crates/discord-protocol/src/lib.rs	modified	72	0	complete-lines	b652482a5747cf36	-
crates/discord-protocol/src/member_identity.rs	modified	44	0	complete-lines	211fdcd5a2ba9d57	-
crates/discord-protocol/src/relationships.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/discord-protocol/src/thread_members.rs	modified	16	1	complete-lines	38716aa3483da029	-
crates/discord-protocol/src/users.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/local-store/src/accounts.rs	modified	1	24	complete-lines	151affc0756060ce	-
crates/local-store/src/cache_budget.rs	added	828	0	complete-lines	8d163c8e0cb362e1	-
crates/local-store/src/cache_cleanup.rs	added	287	0	complete-lines	635b9fc54cb304c3	-
crates/local-store/src/expression_catalog.rs	modified	1	1	complete-lines	aa1156bc41bf1709	-
crates/local-store/src/history.rs	modified	289	280	complete-lines	b38fadc5154a6dda	-
crates/local-store/src/lib.rs	modified	35	9	complete-lines	bf0961a8e2d1251e	-
crates/local-store/src/member_displays.rs	modified	481	26	complete-lines	5d4cd4685f55a4c3	-
crates/local-store/src/schema.rs	modified	74	2	complete-lines	e295378be28629a9	-
crates/local-store/src/sync_history.rs	added	1587	0	complete-lines	edd70f0a6b20cdea	-
crates/model/src/cache_preferences.rs	modified	33	3	complete-lines	a7a98ff473aa68bc	-
crates/model/src/lib.rs	modified	4	2	complete-lines	9a5b673d4646bdb8	-
crates/model/src/members.rs	modified	59	6	complete-lines	4bb5a70d866aef3e	-
crates/model/src/profile.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/model/src/system_messages.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/model/src/users.rs	modified	76	0	complete-lines	5cc917ad70a8939a	-
crates/session-cache/src/lib.rs	modified	63	0	complete-lines	59395f6b327fe346	-
crates/test-support/src/lib.rs	modified	16	0	complete-lines	f2d00f0be5a944fd	-
crates/ui/examples/member_flicker.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
```

### PR 34 page 1

rows=47; complete-lines=44; partial-lines=0; missing=3

```tsv
.github/workflows/ci.yml	modified	12	2	complete-lines	0e0bf443b91e58cc	-
.github/workflows/release.yml	modified	2	2	complete-lines	ecaaaad8928ae009	-
Cargo.lock	modified	2	0	complete-lines	703a635735e05263	-
THIRD_PARTY_NOTICES.md	modified	9	7	complete-lines	77b886c66c836cdf	-
apps/desktop/src/desktop_startup.rs	modified	6	0	complete-lines	19c324b1e935b891	-
apps/desktop/src/voice.rs	modified	3	0	complete-lines	08b9e756dbdf7c17	-
assets/licenses/voice/PROVENANCE.md	modified	12	7	complete-lines	8b96b42b89e9f872	-
assets/licenses/voice/ffmpeg-COPYING.GPLv2.txt	added	339	0	complete-lines	67583778b1590b69	-
crates/discord-voice/Cargo.toml	modified	1	0	complete-lines	5e6fecab9add02a5	-
crates/discord-voice/examples/echo.rs	modified	5	0	complete-lines	40c814e760f3b400	-
crates/discord-voice/src/audio.rs	modified	2	7	complete-lines	09e3bbdc6cd71ecf	-
crates/discord-voice/src/audio/lavasr.rs	modified	174	44	complete-lines	850f392b13b970cf	-
crates/discord-voice/src/camera.rs	modified	76	0	complete-lines	ec0471a0634e0104	-
crates/model/src/voice_settings.rs	modified	9	0	complete-lines	5b4e5f0a144fea22	-
crates/platform/Cargo.toml	modified	6	1	complete-lines	d02ad10c4a3d59ba	-
crates/platform/build.rs	modified	1	1	complete-lines	f2a71fd0f9ad2764	-
crates/platform/src/speech.rs	modified	3	1	complete-lines	830a18347e5e1aad	-
crates/platform/src/video/denoise.rs	modified	113	83	complete-lines	2fa940bf8ce5f6fd	-
crates/platform/src/video/denoise/camera_filter.wgsl	added	181	0	complete-lines	aac1e3f82daa2f6f	-
crates/platform/src/video/denoise/gpu.rs	added	539	0	complete-lines	5efd6069690e2eb4	-
crates/platform/src/video/video_denoise.c	modified	11	5	complete-lines	f269265d8e1dfb0e	-
crates/ui/locales/en-US/main.ftl	modified	6	5	complete-lines	ea21b1f6d8c89fc6	-
crates/ui/src/lib.rs	modified	2	0	complete-lines	50e6bf02e0088144	-
crates/ui/src/voice.rs	modified	123	51	complete-lines	8c9ba44bc995b9df	-
deny.toml	modified	6	0	complete-lines	b34c85f67ae95e7a	-
docs/performance.md	modified	54	1	complete-lines	62c7c792e0434495	-
docs/platform-support.md	modified	2	2	complete-lines	cd90fa62de8714ca	-
docs/pr-evidence/webcam-filter-toggle/README.md	added	12	0	complete-lines	fa4e31a130dc14c4	-
docs/pr-evidence/webcam-filter-toggle/after.png	added	0	0	missing	-	-
docs/pr-evidence/webcam-filter-toggle/before.png	added	0	0	missing	-	-
docs/pr-evidence/webcam-gpu/README.md	added	11	0	complete-lines	bcbbf2850c169263	-
docs/pr-evidence/webcam-gpu/unavailable.png	added	0	0	missing	-	-
docs/voice.md	modified	20	16	complete-lines	be7885819c726398	-
nix/README.md	modified	4	3	complete-lines	aaebe8364902cf7b	-
nix/package.nix	modified	6	3	complete-lines	cd8a0608b9485098	-
packaging/ffmpeg/README.md	modified	7	6	complete-lines	cbc0c842f073c0bf	-
packaging/ffmpeg/bundle.py	modified	12	4	complete-lines	be776e9743d326d5	-
packaging/ffmpeg/test_bundle.py	modified	50	4	complete-lines	dcf4cd65e962bf10	-
packaging/flatpak/README.md	modified	1	1	complete-lines	035123db2f9c8c4c	-
packaging/flatpak/cz.viceverse.serein.metainfo.xml	modified	1	1	complete-lines	256dc087b082a474	-
packaging/linux/package.py	modified	5	4	complete-lines	9a3a4bc576d8764a	-
packaging/linux/test_package.py	modified	5	1	complete-lines	33ef6e4ab43395dc	-
packaging/windows/check_update_archive.py	modified	4	0	complete-lines	0400350443492ce6	-
packaging/windows/installer.nsi	modified	3	0	complete-lines	17a867e532c41ea4	-
packaging/windows/test_installer.py	modified	6	2	complete-lines	a46aa7a2b26111ce	-
packaging/windows/test_update_archive.py	modified	3	2	complete-lines	3869fa1192554651	-
scripts/build-ffmpeg.py	modified	12	9	complete-lines	2ee12fef11e39ffd	-
```

### PR 35 page 1

rows=27; complete-lines=21; partial-lines=0; missing=6

```tsv
apps/desktop/src/connection/session.rs	modified	37	1	complete-lines	1b93536f3201ef3a	-
apps/desktop/src/desktop_history.rs	modified	5	6	complete-lines	d87ca74437a99774	-
apps/desktop/src/extension_app.rs	modified	2	0	complete-lines	2fe54619741296b5	-
crates/client-core/src/cached_history.rs	modified	4	2	complete-lines	7f3991ce015ff046	-
crates/client-core/src/history.rs	modified	1	1	complete-lines	6005839376168098	-
crates/client-core/src/reducer.rs	modified	21	13	complete-lines	3d33773d89c9906b	-
crates/client-core/src/replies.rs	modified	290	8	complete-lines	0a21a5c766689968	-
crates/client-core/src/resident.rs	modified	10	1	complete-lines	967b7ee95f59233e	-
crates/client-core/src/search.rs	modified	228	12	complete-lines	8025e5391cc9457a	-
crates/local-store/src/history.rs	modified	13	3	complete-lines	ef37f85aff89d6dc	-
crates/local-store/src/sync_history.rs	modified	57	0	complete-lines	52fe227e38ed2901	-
crates/session-cache/src/lib.rs	modified	51	3	complete-lines	dea23e6cd7770ab0	-
crates/test-support/src/lib.rs	modified	7	1	complete-lines	4d4410c8268c05b5	-
crates/ui/locales/en-US/main.ftl	modified	5	1	complete-lines	6b35ec95f0af26f3	-
crates/ui/src/scroll.rs	modified	26	1	complete-lines	a165dc866ff3f1a3	-
crates/ui/src/search.rs	modified	521	314	complete-lines	39797c3f68f0edcd	-
crates/ui/src/search_filters.rs	modified	109	25	complete-lines	739b8ed68945120d	-
crates/ui/src/search_navigation_tests.rs	modified	20	15	complete-lines	7755981765c15738	-
crates/ui/src/switcher.rs	modified	259	39	complete-lines	74c85afd16ff5891	-
crates/ui/src/timeline.rs	modified	89	1	complete-lines	be0c0f9be66dd1ff	-
docs/performance.md	modified	67	0	complete-lines	ae64cbef5cabaa4f	-
docs/pr-evidence/conversation-search/after-filters.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-search/after-home.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-search/after.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-search/before-filters.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-search/before-home.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-search/before.png	added	0	0	missing	-	-
```

### PR 36 page 1

rows=5; complete-lines=5; partial-lines=0; missing=0

```tsv
crates/client-core/src/member_identity.rs	modified	155	29	complete-lines	58dbe65bc3aafcdb	-
crates/client-core/src/permissions_tests.rs	modified	63	0	complete-lines	dd2132e64f25d285	-
crates/model/src/members.rs	modified	54	6	complete-lines	128930a849f4b8c0	-
docs/performance.md	modified	85	0	complete-lines	ce18e29bec0a549a	-
tools/replay-bench/src/main.rs	modified	99	0	complete-lines	30a5eda5adf97b61	-
```

### PR 37 page 1

rows=100; complete-lines=79; partial-lines=0; missing=21

```tsv
README.md	modified	20	8	complete-lines	b8edf824710c5eeb	-
apps/desktop/src/audio.rs	modified	2	2	complete-lines	38f706637e14e015	-
apps/desktop/src/desktop_events.rs	modified	4	4	complete-lines	36f269a6ba530206	-
apps/desktop/src/desktop_frame.rs	modified	1	7	complete-lines	8f465d480c9151be	-
apps/desktop/src/desktop_preferences.rs	modified	1	1	complete-lines	12a727a9229381cc	-
apps/desktop/src/desktop_window.rs	modified	2	2	complete-lines	829e9cf7bbdfd821	-
apps/desktop/src/main.rs	modified	1	1	complete-lines	2eb3b6eec393ca6b	-
apps/desktop/src/onboarding_demo.rs	modified	1	1	complete-lines	2c7fe72777ed78b6	-
apps/desktop/src/screen.rs	modified	7	2	complete-lines	558fde6de510baec	-
apps/desktop/src/server_settings_demo.rs	modified	1	1	complete-lines	e91f4f7877046b1c	-
apps/desktop/src/sign_in.rs	modified	4	22	complete-lines	b8bf049c19a495bd	-
apps/desktop/src/updater.rs	modified	51	17	complete-lines	f539b666986496a2	-
apps/desktop/src/updater_install.rs	modified	12	12	complete-lines	e4b076224cc1348d	-
apps/desktop/src/video.rs	modified	1	1	complete-lines	23e4b5daaac5e460	-
assets/brand/README.md	modified	18	22	complete-lines	c7bed1c1f8335bee	-
assets/brand/serein-1024.png	modified	0	0	missing	-	-
assets/brand/serein-flat.svg	modified	19	59	complete-lines	0485f7988dae1642	-
assets/brand/serein-mark.svg	modified	9	30	complete-lines	9f11f2d7b2f98060	-
assets/brand/serein-tray.png	modified	0	0	missing	-	-
assets/brand/serein.svg	modified	17	120	complete-lines	b401768cfce9de74	-
assets/brand/signal-n-original.png	added	0	0	missing	-	-
assets/icons/README.md	modified	7	6	complete-lines	c6ed390dca7d1d7c	-
assets/icons/atlas.png	modified	0	0	missing	-	-
crates/discord-voice/src/audio/permission_macos.rs	modified	1	1	complete-lines	00b3c2626b615808	-
crates/discord-voice/src/camera.rs	modified	1	1	complete-lines	40c80494934ff19a	-
crates/discord-voice/src/screen/audio_linux.rs	modified	3	2	complete-lines	48f2502680003960	-
crates/model/src/graphics.rs	modified	3	3	complete-lines	4f838cb15d47f818	-
crates/model/src/lib.rs	modified	3	0	complete-lines	e5f5bf1f45e636e4	-
crates/platform/src/captcha_linux.rs	modified	1	1	complete-lines	3988beeead1189b2	-
crates/platform/src/embed_player_linux.rs	modified	1	1	complete-lines	1b54f14cbdff7d1e	-
crates/platform/src/hotkeys.rs	modified	9	9	complete-lines	0b2bbfc3e40579ba	-
crates/platform/src/lib.rs	modified	1	1	complete-lines	71b0134ab3476fff	-
crates/platform/src/login_linux.rs	modified	1	1	complete-lines	7d4c459821e780aa	-
crates/platform/src/notifications.rs	modified	9	8	complete-lines	f125194afba9d30a	-
crates/platform/src/save.rs	modified	4	4	complete-lines	addfe20dfaa21c4b	-
crates/platform/src/startup.rs	modified	2	3	complete-lines	fbd649a50d72b166	-
crates/platform/src/startup/macos.rs	modified	1	1	complete-lines	acec3071830b3820	-
crates/platform/src/tray.rs	modified	6	6	complete-lines	f9fffda3a912c227	-
crates/platform/src/tray/linux.rs	modified	3	3	complete-lines	f265879aefe73bc2	-
crates/platform/src/tray/macos.rs	modified	5	5	complete-lines	5866b3edc3c9c6dc	-
crates/ui/locales/cs/main.ftl	modified	40	40	complete-lines	fccd9f9a49c973c9	-
crates/ui/locales/de/main.ftl	modified	39	39	complete-lines	bf08232f750b7192	-
crates/ui/locales/en-US/main.ftl	modified	43	43	complete-lines	26dae50ef18dcc60	-
crates/ui/locales/es/main.ftl	modified	37	37	complete-lines	ed54eaef42137958	-
crates/ui/locales/fr/main.ftl	modified	39	39	complete-lines	81cb7a7c8844fe38	-
crates/ui/locales/it/main.ftl	modified	37	37	complete-lines	615ddaabe29cd3a0	-
crates/ui/locales/ja/main.ftl	modified	39	39	complete-lines	a86f4339a706723c	-
crates/ui/locales/pl/main.ftl	modified	37	37	complete-lines	be7d7c9bab57950a	-
crates/ui/locales/pt-BR/main.ftl	modified	39	39	complete-lines	2c8288c7d0bd24fe	-
crates/ui/locales/ru/main.ftl	modified	39	39	complete-lines	df0765d0d381aa10	-
crates/ui/locales/tr/main.ftl	modified	37	37	complete-lines	41af664666f4d636	-
crates/ui/locales/zh-CN/main.ftl	modified	41	41	complete-lines	52e829aca270abbe	-
crates/ui/locales/zh-TW/main.ftl	modified	41	41	complete-lines	1c27075cbed28e78	-
crates/ui/src/design.rs	modified	3	3	complete-lines	a3cb119dd8fcc543	-
crates/ui/src/extensions_ui.rs	modified	1	1	complete-lines	76edcbc72831803c	-
crates/ui/src/i18n.rs	modified	8	0	complete-lines	5097c127020ce10c	-
crates/ui/src/icons.rs	modified	57	2	complete-lines	b764c7b727a07281	-
crates/ui/src/keybinds.rs	modified	1	1	complete-lines	79f0f0f1038069d0	-
crates/ui/src/lib.rs	modified	1	1	complete-lines	e3438e8f3ad5da34	-
crates/ui/src/proxy_auth.rs	modified	1	1	complete-lines	0f48d73c0e8529e4	-
crates/ui/src/settings.rs	modified	1	1	complete-lines	e9cefead8dbf5da3	-
crates/ui/src/updates.rs	modified	9	12	complete-lines	5ab79e67bfcc6faf	-
crates/ui/src/voice.rs	modified	1	1	complete-lines	8d1094296f429932	-
crates/ui/src/voice_connection.rs	modified	1	1	complete-lines	6faf6fca47f000e0	-
docs/design.md	modified	4	4	complete-lines	f35fb687afde6ff0	-
docs/pr-evidence/nuserein/README.md	added	20	0	complete-lines	d44912dc02725e85	-
docs/pr-evidence/nuserein/after.png	added	0	0	missing	-	-
docs/pr-evidence/nuserein/before.png	added	0	0	missing	-	-
docs/pr-evidence/nuserein/signal-n-after.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	2	0	complete-lines	322041574b862c95	-
packaging/appimage/build.py	modified	2	2	complete-lines	f0f3f3f895d1393d	-
packaging/appimage/test_build.py	added	28	0	complete-lines	9cdb6f97848dcf33	-
packaging/flatpak/README.md	modified	5	0	complete-lines	fc2a6e40857154f6	-
packaging/flatpak/build.py	modified	6	3	complete-lines	335c19180d00bfeb	-
packaging/flatpak/cz.viceverse.serein.metainfo.xml	modified	3	3	complete-lines	f8f1adb3000a19d0	-
packaging/flatpak/test_build.py	modified	5	0	complete-lines	43bc68ead26a791c	-
packaging/linux/hicolor/1024x1024/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/128x128/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/16x16/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/22x22/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/24x24/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/256x256/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/32x32/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/48x48/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/512x512/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/64x64/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/96x96/apps/serein.png	modified	0	0	missing	-	-
packaging/linux/hicolor/scalable/apps/serein-symbolic.svg	modified	9	31	complete-lines	6b02c538b45baf93	-
packaging/linux/hicolor/scalable/apps/serein.svg	modified	17	122	complete-lines	1581d4bc0fb11b02	-
packaging/linux/serein.desktop	modified	1	1	complete-lines	7589d90dd123fab4	-
packaging/linux/test_package.py	modified	51	0	complete-lines	b6585131af9e93e4	-
packaging/macos/Info.plist	modified	5	5	complete-lines	5b193a90dc75f73e	-
packaging/macos/Serein.icns	modified	0	0	missing	-	-
packaging/macos/Serein.icon/Assets/01-bubble-body.svg	removed	0	21	complete-lines	68ad1c1bca26916f	-
packaging/macos/Serein.icon/Assets/02-upper-wave.svg	removed	0	16	complete-lines	01d4302f24ec2bed	-
packaging/macos/Serein.icon/Assets/03-lower-wave.svg	removed	0	22	complete-lines	fb28abfa9c82bee1	-
packaging/macos/Serein.icon/Assets/signal-n.png	added	0	0	missing	-	-
packaging/macos/Serein.icon/icon.json	modified	9	49	complete-lines	cedb45d2f89584fe	-
packaging/windows/README.md	modified	3	3	complete-lines	8e2e826a4abf8f77	-
packaging/windows/Serein.ico	modified	0	0	missing	-	-
```

### PR 38 page 1

rows=55; complete-lines=50; partial-lines=0; missing=5

```tsv
apps/desktop/src/cache.rs	modified	3	0	complete-lines	0d8a07881e2cee2a	-
apps/desktop/src/force_sync.rs	modified	162	38	complete-lines	922eef72e598921b	-
apps/desktop/src/offline_checks.rs	modified	6	1	complete-lines	59c8898305cf20cf	-
crates/client-core/src/force_sync_apply.rs	modified	175	18	complete-lines	d600b1b24c3b61c5	-
crates/client-core/src/force_sync_read.rs	modified	29	1	complete-lines	134387433755fdec	-
crates/client-core/src/member_identity.rs	modified	151	33	complete-lines	ec6a2cd6cff35337	-
crates/client-core/src/member_search.rs	modified	73	17	complete-lines	ef35e8481a2b3eb7	-
crates/client-core/src/permissions_tests.rs	modified	531	0	complete-lines	3a67c97e3c3ccdd6	-
crates/client-core/src/reducer.rs	modified	62	5	complete-lines	bb6660996e335b80	-
crates/client-core/src/replies.rs	modified	24	0	complete-lines	64dc125a8f84c5fe	-
crates/discord-api/src/force_sync.rs	modified	56	5	complete-lines	0e1d3f59ae35506d	-
crates/discord-gateway/src/lib.rs	modified	493	41	complete-lines	2c167d4cc3e27406	-
crates/discord-gateway/src/member_search.rs	modified	130	6	complete-lines	185987e6c6cbde3e	-
crates/discord-gateway/src/outgoing.rs	modified	42	19	complete-lines	8c01f945937af869	-
crates/discord-gateway/src/presence.rs	modified	200	24	complete-lines	727fd7842529a943	-
crates/discord-gateway/src/roster.rs	modified	43	2	complete-lines	636179c48689437b	-
crates/discord-gateway/src/voice.rs	modified	1	1	complete-lines	fc97c9a2706a60b1	-
crates/discord-protocol/src/attachments.rs	modified	44	4	complete-lines	a33ba6790bf7dcd8	-
crates/discord-protocol/src/lib.rs	modified	4	1	complete-lines	95a96c8a5a938f1c	-
crates/discord-protocol/src/member_identity.rs	modified	43	3	complete-lines	00b84b59ee696a70	-
crates/discord-protocol/src/profile.rs	modified	4	6	complete-lines	000ffd5df542c79e	-
crates/discord-protocol/src/relationships.rs	modified	1	4	complete-lines	9739dfb9fb02a07e	-
crates/discord-protocol/src/server_audit_log.rs	modified	1	4	complete-lines	23f450f55284a053	-
crates/discord-protocol/src/thread_members.rs	modified	30	1	complete-lines	570097d05add7433	-
crates/discord-protocol/src/users.rs	modified	8	7	complete-lines	4d6cd4a09c2df392	-
crates/discord-voice/src/jitter.rs	modified	105	7	complete-lines	b90e6a31920f6015	-
crates/discord-voice/src/mixer.rs	modified	53	0	complete-lines	b336dc956744bd4f	-
crates/local-store/src/history.rs	modified	123	79	complete-lines	f90b58d27b7cc6c1	-
crates/local-store/src/sync_history.rs	modified	66	1	complete-lines	249642dd055a1a67	-
crates/model/src/attachments.rs	modified	22	0	complete-lines	2f7d8d3b33b04f6f	-
crates/model/src/lib.rs	modified	2	1	complete-lines	f338e3196b0b9593	-
crates/model/src/members.rs	modified	40	6	complete-lines	e5e117222f4f3fef	-
crates/model/src/reply_preview.rs	modified	5	1	complete-lines	2caba78e0c5419e5	-
crates/session-cache/src/lib.rs	modified	352	28	complete-lines	5efbeb0ab070658c	-
crates/ui/src/account_menu.rs	modified	45	23	complete-lines	2a202ee9860cf7d4	-
crates/ui/src/attachments.rs	modified	8	1	complete-lines	857fe36ef704039c	-
crates/ui/src/embeds.rs	modified	52	1	complete-lines	95c945638d223e0c	-
crates/ui/src/forum.rs	modified	15	9	complete-lines	1654cbabad0caa7a	-
crates/ui/src/local_time.rs	modified	1	0	complete-lines	dc3d5af517958425	-
crates/ui/src/local_time/zone.rs	modified	17	0	complete-lines	e4d2816f82dc87a7	-
crates/ui/src/mentions.rs	modified	1	0	complete-lines	e75adc7f4136c66c	-
crates/ui/src/scroll.rs	modified	58	7	complete-lines	c1de40c3108f62dc	-
crates/ui/src/settings.rs	modified	3	1	complete-lines	94f2968344ecad2f	-
crates/ui/src/typing.rs	modified	31	10	complete-lines	e5f62ae09e8fb836	-
crates/ui/tests/registered_games.rs	modified	1	1	complete-lines	614b6f079766a4b8	-
crates/ui/tests/startup.rs	modified	51	1	complete-lines	49c3e94cb8457c0e	-
docs/performance.md	modified	74	0	complete-lines	5b49e4570f8d2fac	-
docs/pr-evidence/bug-audit/README.md	added	228	0	complete-lines	cf0866bed4e888a1	-
docs/pr-evidence/bug-audit/forum-after.png	added	0	0	missing	-	-
docs/pr-evidence/bug-audit/forum-before.png	added	0	0	missing	-	-
docs/pr-evidence/bug-audit/forum-dark-narrow.png	added	0	0	missing	-	-
docs/pr-evidence/bug-audit/startup-after.png	added	0	0	missing	-	-
docs/pr-evidence/bug-audit/startup-before.png	added	0	0	missing	-	-
fuzz/fuzz_targets/state_transitions.rs	modified	17	1	complete-lines	2e04496bdf6b72e9	-
tools/replay-bench/src/main.rs	modified	2	0	complete-lines	b4b22c736339c220	-
```

### PR 39 page 1

rows=14; complete-lines=14; partial-lines=0; missing=0

```tsv
Cargo.lock	modified	1	0	complete-lines	e4e4fe30c9586715	-
apps/desktop/src/cache.rs	modified	58	5	complete-lines	13400d0c30e35ed3	-
apps/desktop/src/desktop_events.rs	modified	11	1	complete-lines	f5f328a16672264b	-
apps/desktop/src/member_cache_search.rs	modified	193	2	complete-lines	f81979c38a7783d2	-
crates/client-core/src/member_identity.rs	modified	336	28	complete-lines	d55925f46f4b2569	-
crates/client-core/src/permissions.rs	modified	31	0	complete-lines	98607f241879c760	-
crates/client-core/src/permissions_tests.rs	modified	96	0	complete-lines	013ed675eb2885fd	-
crates/local-store/src/member_displays.rs	modified	49	0	complete-lines	01638df497209735	-
crates/local-store/src/schema.rs	modified	2	1	complete-lines	f31175e1d8ab19bb	-
crates/ui/Cargo.toml	modified	1	0	complete-lines	6987da99a375e86d	-
crates/ui/src/composer_text.rs	modified	47	0	complete-lines	a6c9a06856bce69c	-
crates/ui/src/mentions.rs	modified	250	3	complete-lines	f7be4a5b05087e95	-
crates/ui/src/panels.rs	modified	8	8	complete-lines	b86ba8f4c4099a5e	-
docs/performance.md	modified	34	0	complete-lines	2d164330964eb6b9	-
```

### PR 40 page 1

rows=8; complete-lines=8; partial-lines=0; missing=0

```tsv
.github/workflows/ci.yml	modified	24	0	complete-lines	8a54160610ecc817	-
.github/workflows/windows-installers.yml	modified	6	3	complete-lines	cbea6f9d74e7b591	-
apps/desktop/src/desktop_startup.rs	modified	4	2	complete-lines	0eea5a440bd9f614	-
apps/desktop/src/main.rs	modified	68	6	complete-lines	05eafe378b1927e2	-
packaging/windows/README.md	modified	1	1	complete-lines	6fa8593d088042c5	-
packaging/windows/check-brand-icon.ps1	added	31	0	complete-lines	bb6c1db3fe2a0ab2	-
packaging/windows/installer.nsi	modified	3	0	complete-lines	4662254c37e3da03	-
packaging/windows/test_installer.py	modified	15	1	complete-lines	f9df37b3a18c48da	-
```

### PR 41 page 1

rows=4; complete-lines=4; partial-lines=0; missing=0

```tsv
.github/workflows/nix.yml	modified	13	0	complete-lines	3048b65a4d47cb0d	-
README.md	modified	4	4	complete-lines	d516782ae49fc634	-
nix/README.md	modified	6	9	complete-lines	454e7728913c7062	-
nix/package.nix	modified	13	3	complete-lines	94f0307a300fd20b	-
```

### PR 42 page 1

rows=1; complete-lines=1; partial-lines=0; missing=0

```tsv
crates/platform/src/video/capture.rs	modified	22	0	complete-lines	62cdb5a40474cb38	-
```

### PR 43 page 1

rows=23; complete-lines=23; partial-lines=0; missing=0

```tsv
.github/workflows/ci.yml	modified	1	1	complete-lines	175677679fe9ca74	-
.github/workflows/nix.yml	modified	44	0	complete-lines	65617d4c74408974	-
apps/desktop/src/video_capabilities.rs	modified	102	12	complete-lines	b6c87f57c6744f00	-
crates/discord-voice/src/video_capabilities.rs	modified	54	21	complete-lines	ab09e58856bc214f	-
crates/discord-voice/tests/native/test_video_queries.py	modified	31	5	complete-lines	084a9da6539158d0	-
crates/discord-voice/tests/native/video_gpu_binding_test.c	modified	50	1	complete-lines	8c2c45e8580b72a0	-
crates/discord-voice/tests/native/video_query_amf_mock.c	modified	25	1	complete-lines	8250adbdb69dba24	-
crates/discord-voice/tests/native/video_query_amf_test.cpp	modified	18	2	complete-lines	86ea5cb05d48f456	-
crates/discord-voice/tests/native/video_vulkan_selection_test.c	added	238	0	complete-lines	1f430632bbfe6560	-
crates/model/src/voice_settings.rs	modified	2	1	complete-lines	c47054c0884df49f	-
crates/platform/src/video/video_encode_ffmpeg.h	modified	4	1	complete-lines	adbd87f31f8cba8d	-
crates/platform/src/video/video_gpu.c	modified	27	6	complete-lines	34ed33a46855a5bc	-
crates/platform/src/video/video_query_amf.cpp	modified	141	25	complete-lines	17bae498ef3cbbb6	-
crates/ui/locales/en-US/main.ftl	modified	2	1	complete-lines	bc93d35d86cda1ad	-
crates/ui/src/voice.rs	modified	28	0	complete-lines	79aadd2c0ffa6985	-
docs/performance.md	modified	29	0	complete-lines	6ff1896d818f58f4	-
flake.lock	modified	23	1	complete-lines	c72db4cfa94c6aaa	-
flake.nix	modified	16	2	complete-lines	0b94a91d587359d3	-
nix/README.md	modified	16	0	complete-lines	237ff931ee98090b	-
nix/package.nix	modified	2	1	complete-lines	8fcd1a7e03f1fd1b	-
packaging/ffmpeg/README.md	modified	9	3	complete-lines	2c3a3858791fd981	-
packaging/ffmpeg/test_bundle.py	modified	18	2	complete-lines	60b9de35cd81d80d	-
scripts/build-ffmpeg.py	modified	158	8	complete-lines	53315a97617a6b82	-
```

### PR 44 page 1

rows=37; complete-lines=37; partial-lines=0; missing=0

```tsv
.gitattributes	modified	2	0	complete-lines	6986f996f80ab1c6	-
.github/workflows/extension-catalog.yml	modified	5	1	complete-lines	79580cd36878a207	-
.github/workflows/package-repositories.yml	modified	23	6	complete-lines	91c614df414c0a6c	-
.github/workflows/release.yml	modified	0	1	complete-lines	d4c4eb51d2cb5298	-
README.md	modified	5	13	complete-lines	057c9fbaec4d4b95	-
apps/desktop/src/force_sync.rs	modified	450	36	complete-lines	a56eea78fff1fd4c	-
apps/desktop/src/voice.rs	modified	1	2	complete-lines	5ee0c56d9caf44a3	-
assets/licenses/voice/PROVENANCE.md	modified	4	1	complete-lines	80f9985b8c5cc1f1	-
crates/client-core/src/events.rs	modified	1	0	complete-lines	514414a2da414ba9	-
crates/client-core/src/gifs.rs	modified	260	0	complete-lines	616d7bb91b0d757f	-
crates/client-core/src/permissions_tests.rs	modified	117	0	complete-lines	53bc88d7e445ffae	-
crates/client-core/src/reducer.rs	modified	15	0	complete-lines	2f7a6a5347321ea7	-
crates/discord-gateway/src/lib.rs	modified	117	8	complete-lines	bac30396ae656881	-
crates/discord-gateway/src/outgoing.rs	modified	261	9	complete-lines	87b28a32af511725	-
crates/discord-protocol/src/settings_update.rs	modified	83	9	complete-lines	840b642f67bda3f4	-
crates/discord-voice/src/camera.rs	modified	412	88	complete-lines	4ff6b9499517a0f7	-
crates/platform/Cargo.toml	modified	1	0	complete-lines	30945dc2052a6a1e	-
crates/ui/src/composer.rs	modified	2	2	complete-lines	ed3c7aa6edec171d	-
crates/ui/src/emoji_picker.rs	modified	49	22	complete-lines	30ae8610a514a39a	-
crates/ui/src/mentions.rs	modified	238	12	complete-lines	e314518dd51eaa36	-
crates/ui/src/search_filters.rs	modified	168	8	complete-lines	0598b05d89166f65	-
crates/ui/src/server_menu.rs	modified	52	4	complete-lines	1dbc838ec37c7feb	-
crates/ui/src/server_notification_tests.rs	modified	183	0	complete-lines	46ed4ff4126f1fd9	-
docs/discord-compatibility.md	modified	27	0	complete-lines	1828fa58a3ba4bd3	-
docs/performance.md	modified	73	0	complete-lines	20996bcc7f376646	-
extensions/test_catalog.py	modified	51	0	complete-lines	28794cf5b453bf01	-
packaging/ffmpeg/README.md	modified	5	1	complete-lines	840566b5d3d22f5b	-
packaging/ffmpeg/bundle.py	modified	4	1	complete-lines	21dd35fdae35d2c2	-
packaging/ffmpeg/fixtures/dav1d-1.5.1-stdatomic.h	added	82	0	complete-lines	f70f9a45f3c76c4a	-
packaging/ffmpeg/test_bundle.py	modified	110	3	complete-lines	1c9cef3ec7831261	-
packaging/linux/package.py	modified	1	1	complete-lines	328b32ea1c62c320	-
packaging/linux/test_package.py	modified	2	1	complete-lines	05e3e51aee1e3e26	-
packaging/repositories/test_build.py	modified	68	0	complete-lines	e6b79ea1125ccedd	-
packaging/windows/README.md	modified	2	2	complete-lines	6c9fcb40b82dc2aa	-
packaging/windows/check_update_archive.py	modified	1	0	complete-lines	37aed3ddeda3a87d	-
packaging/windows/test_update_archive.py	modified	2	0	complete-lines	443caa85422de88d	-
scripts/build-ffmpeg.py	modified	26	1	complete-lines	ef2462aa18ed64e6	-
```

### PR 45 page 1

rows=41; complete-lines=39; partial-lines=0; missing=2

```tsv
Cargo.lock	modified	16	16	complete-lines	8c2ecaf7a6abdafd	-
Cargo.toml	modified	1	1	complete-lines	c18f46d7239ec2e8	-
apps/desktop/src/cache.rs	modified	562	14	complete-lines	95923c4ed47a7b0c	-
apps/desktop/src/clipboard.rs	modified	79	40	complete-lines	378a6df2f8e51764	-
apps/desktop/src/desktop_commands.rs	modified	5	0	complete-lines	39a59421ef954fbd	-
apps/desktop/src/desktop_events.rs	modified	12	9	complete-lines	bfdfe040dff94eb0	-
apps/desktop/src/desktop_frame.rs	modified	43	24	complete-lines	113989f5fcd4f13f	-
apps/desktop/src/desktop_history.rs	modified	12	1	complete-lines	a08e77080ad55e04	-
apps/desktop/src/member_cache_search.rs	modified	160	33	complete-lines	7b44d8202afc1480	-
crates/client-core/src/commands.rs	modified	2	0	complete-lines	4dabcdc1d63f4327	-
crates/client-core/src/member_identity.rs	modified	323	5	complete-lines	ddf8f8947eb4263a	-
crates/client-core/src/member_search.rs	modified	38	0	complete-lines	e7d27353f822d257	-
crates/discord-api/src/commands.rs	modified	4	3	complete-lines	54bf0158493105c8	-
crates/ui/locales/cs/main.ftl	modified	1	1	complete-lines	dfc984da955e5faf	-
crates/ui/locales/de/main.ftl	modified	1	1	complete-lines	77120bf72493f0a6	-
crates/ui/locales/en-US/main.ftl	modified	1	1	complete-lines	6f2c685c16935a1f	-
crates/ui/locales/es/main.ftl	modified	1	1	complete-lines	9e2964385c8dd828	-
crates/ui/locales/fr/main.ftl	modified	1	1	complete-lines	8a4bc0857ef2cd51	-
crates/ui/locales/it/main.ftl	modified	1	1	complete-lines	6658de28a60bba1c	-
crates/ui/locales/ja/main.ftl	modified	1	1	complete-lines	4a3a639b9450a8c7	-
crates/ui/locales/pl/main.ftl	modified	1	1	complete-lines	431e8ce89ab3c591	-
crates/ui/locales/pt-BR/main.ftl	modified	1	1	complete-lines	786777556efa6765	-
crates/ui/locales/ru/main.ftl	modified	1	1	complete-lines	c9a8d508c7047b95	-
crates/ui/locales/tr/main.ftl	modified	1	1	complete-lines	9703cd8533e9a9a5	-
crates/ui/locales/zh-CN/main.ftl	modified	1	1	complete-lines	954088f4d41ddb7b	-
crates/ui/locales/zh-TW/main.ftl	modified	1	1	complete-lines	fcb2c6669605cc97	-
crates/ui/src/composer.rs	modified	697	94	complete-lines	3d3f7b659a87592a	-
crates/ui/src/composer_text.rs	modified	98	6	complete-lines	8555745a4cdbad92	-
crates/ui/src/forum.rs	modified	285	3	complete-lines	f5deb5283ef766dc	-
crates/ui/src/lib.rs	modified	666	65	complete-lines	89acfcbb1107928a	-
crates/ui/src/member_search.rs	modified	179	3	complete-lines	57c358f5b01d11ef	-
crates/ui/src/mentions.rs	modified	164	38	complete-lines	e5a23281da375d00	-
crates/ui/src/text_menu.rs	modified	200	3	complete-lines	4a9c14fa6d3d5e00	-
crates/ui/src/view.rs	modified	3	1	complete-lines	789ec40fe3c7469f	-
deny.toml	modified	1	1	complete-lines	1de9a32c9c3600da	-
docs/performance.md	modified	138	0	complete-lines	b6e5e53b1992f935	-
docs/pr-evidence/composer-and-member-ux/after.png	added	0	0	missing	-	-
docs/pr-evidence/composer-and-member-ux/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	18	4	complete-lines	567a536077951ad0	-
fuzz/Cargo.lock	modified	4	4	complete-lines	28fa042e177a1a11	-
packaging/macos/Info.plist	modified	1	1	complete-lines	e80b8ba7eac48c06	-
```

### PR 46 page 1

rows=44; complete-lines=44; partial-lines=0; missing=0

```tsv
.github/release/check.mjs	modified	2	0	complete-lines	7da7097485884505	-
.github/release/notes.mjs	modified	4	3	complete-lines	a2637136e190a68c	-
.github/workflows/ci.yml	modified	4	2	complete-lines	35511e4c03584bdf	-
.github/workflows/release.yml	modified	2	1	complete-lines	aba1648b9eac7660	-
Cargo.lock	modified	16	16	complete-lines	90c6dbdc2bd376cd	-
Cargo.toml	modified	1	1	complete-lines	7239787efec69265	-
apps/desktop/examples/profile_preview.rs	modified	51	1	complete-lines	de9f59c1e88683b9	-
apps/desktop/src/cache.rs	modified	0	3	complete-lines	5490a71c9d200994	-
apps/desktop/src/updater.rs	modified	11	5	complete-lines	071e57019ca5d2b1	-
apps/desktop/src/updater_install.rs	modified	20	2	complete-lines	babc9e75fed31a59	-
apps/desktop/src/video.rs	modified	84	17	complete-lines	453d593d51fe3ab0	-
crates/client-core/src/permissions.rs	modified	31	25	complete-lines	288b6df621bc3c0b	-
crates/client-core/src/permissions_tests.rs	modified	62	0	complete-lines	4b095b5523cbc17b	-
crates/discord-api/src/http.rs	modified	18	6	complete-lines	d287398921aea51b	-
crates/discord-api/src/lib.rs	modified	41	4	complete-lines	18f7db6d4e0c54d2	-
crates/discord-gateway/src/member_search.rs	modified	34	9	complete-lines	530b242260ac6f61	-
crates/discord-protocol/src/embeds.rs	modified	29	6	complete-lines	920a9214b8f8ba3e	-
crates/discord-voice/src/video_receive.rs	modified	55	3	complete-lines	557f1adc30cdc669	-
crates/local-store/src/member_displays.rs	modified	38	0	complete-lines	ce35703ef120eda5	-
crates/platform/src/speech.rs	modified	40	0	complete-lines	569ce5189175bfdc	-
crates/ui/src/composer.rs	modified	70	9	complete-lines	c73d850a48cdf1c9	-
crates/ui/src/embeds.rs	modified	197	54	complete-lines	3594d2689033ab9a	-
crates/ui/src/markdown.rs	modified	5	1	complete-lines	ff3de6d756dc4bec	-
crates/ui/src/mentions.rs	modified	99	66	complete-lines	b25a5a4a6ae2b526	-
crates/ui/src/scroll.rs	modified	40	1	complete-lines	b180d58091dde3ac	-
crates/ui/src/video.rs	modified	22	20	complete-lines	3c411d77fa64cfba	-
deny.toml	modified	1	1	complete-lines	9ca93ad91a172767	-
docs/performance.md	modified	24	0	complete-lines	53a2aaf28a6175a3	-
docs/platform-support.md	modified	3	0	complete-lines	943708d655811649	-
docs/pr-evidence/full-codebase-audit/README.md	added	24	0	complete-lines	c4618b5f8ac4658d	-
docs/storage-policy.md	modified	2	1	complete-lines	23dde7f26c8cb603	-
extensions/catalog.py	modified	6	1	complete-lines	f68ee9f61fad130b	-
extensions/test_catalog.py	modified	2	0	complete-lines	63b76c13af107afb	-
fuzz/Cargo.lock	modified	4	4	complete-lines	bca7c0f3db63e58d	-
nix/package.nix	modified	6	17	complete-lines	1cb5a6567df2661f	-
packaging/flatpak/cz.viceverse.serein.json	modified	4	16	complete-lines	c7995a0a4543a5a2	-
packaging/flatpak/test_build.py	modified	5	1	complete-lines	a7762b4bd0190cbd	-
packaging/lavasr/bundle.py	modified	31	40	complete-lines	f5b1e106842ef921	-
packaging/lavasr/test_bundle.py	modified	22	24	complete-lines	8a784713b30483e1	-
packaging/windows/README.md	modified	9	16	complete-lines	6e7792540e8a3876	-
packaging/windows/check_update_archive.py	modified	13	6	complete-lines	b66699f636023275	-
packaging/windows/installer.nsi	modified	5	0	complete-lines	f2b59bf0c3fc432f	-
packaging/windows/test_installer.py	modified	9	1	complete-lines	8aef44224c04b6e4	-
packaging/windows/test_update_archive.py	modified	10	3	complete-lines	0eacf0d84049dc3c	-
```

### PR 47 page 1

rows=12; complete-lines=12; partial-lines=0; missing=0

```tsv
README.md	modified	3	3	complete-lines	a8b2a17d53ef55a3	-
crates/client-core/src/outgoing.rs	modified	16	8	complete-lines	586d817001677be1	-
crates/client-core/src/permissions.rs	modified	26	0	complete-lines	91925eaa88a3434f	-
crates/client-core/src/permissions_tests.rs	modified	11	0	complete-lines	6a9bb138f6ae30bf	-
crates/client-core/src/replies.rs	modified	79	0	complete-lines	7fbd0b928134cee0	-
crates/discord-gateway/src/lib.rs	modified	7	2	complete-lines	bbd0c5581a49ef93	-
crates/discord-gateway/src/recovery_tests.rs	modified	49	1	complete-lines	bec24402517eb5ac	-
crates/ui/src/timeline.rs	modified	20	12	complete-lines	68388129b03c6bff	-
crates/ui/src/timeline/row.rs	modified	6	7	complete-lines	02ce3b5a9088500f	-
docs/discord-compatibility.md	modified	14	8	complete-lines	f8db0aa2d3fb40b3	-
docs/performance.md	modified	16	0	complete-lines	c95c1ee39c0c35a3	-
packaging/windows/README.md	modified	38	1	complete-lines	313429f8d2e78543	-
```

### PR 48 page 1

rows=90; complete-lines=81; partial-lines=0; missing=9

```tsv
.github/workflows/ci.yml	modified	14	3	complete-lines	814977a5965402c5	-
Cargo.lock	modified	681	654	missing	-	-
Cargo.toml	modified	3	3	complete-lines	7981c50ae42d4604	-
THIRD_PARTY_NOTICES.md	modified	22	22	complete-lines	ae5a6ee57afd3f53	-
apps/desktop/Cargo.toml	modified	11	10	complete-lines	ed85a126effd1022	-
apps/desktop/src/app_settings.rs	modified	3	1	complete-lines	ea35b412812de373	-
apps/desktop/src/avatars.rs	modified	8	2	complete-lines	8405da2af481d5a7	-
apps/desktop/src/desktop_frame.rs	modified	1	0	complete-lines	0c6c3d968ed5ad3e	-
apps/desktop/src/desktop_startup.rs	modified	1	0	complete-lines	eb8c982ff0b92797	-
apps/desktop/src/desktop_window.rs	modified	12	1	complete-lines	afc1eee75a904959	-
apps/desktop/src/extension_app.rs	modified	2	2	complete-lines	26e91719003073c9	-
apps/desktop/src/extensions.rs	modified	9	1	complete-lines	b5884441ae112f01	-
apps/desktop/src/screen.rs	modified	13	7	complete-lines	5cf30df88934c57b	-
apps/desktop/src/sign_in.rs	modified	26	29	complete-lines	145a13d31692deda	-
assets/licenses/dependencies/PROVENANCE.md	modified	5	3	complete-lines	7ec226cb775dd429	-
assets/licenses/dependencies/overrides.json	modified	6	10	complete-lines	38110d18e994b679	-
assets/licenses/dependencies/realfft-3.5.1-LICENSE	added	21	0	complete-lines	e1422c57e3e86e23	-
assets/licenses/files/md4-0.11.0-LICENSE-MIT	added	26	0	complete-lines	6ea8a6b5d020ca06	-
assets/licenses/files/timezone-PROVENANCE.md	modified	6	6	complete-lines	7e4bbced5dae981e	-
assets/licenses/voice/PROVENANCE.md	modified	3	3	complete-lines	c6102f62183f9228	-
crates/client-core/src/soundboard.rs	modified	1	0	complete-lines	d2f5ed044bd78d97	-
crates/client-core/src/voice.rs	modified	3	0	complete-lines	3be5bd6255babf1c	-
crates/discord-gateway/src/lib.rs	modified	2	0	complete-lines	e9dc340a9866ad5d	-
crates/discord-voice/Cargo.toml	modified	5	5	complete-lines	d50b5968052c5752	-
crates/extensions/Cargo.toml	modified	2	2	complete-lines	ba3d99acb2aaa0aa	-
crates/local-store/src/lib.rs	modified	1	0	complete-lines	a9b6fe34060ac575	-
crates/local-store/src/preferences.rs	modified	3	0	complete-lines	e8cc7837f600f1b0	-
crates/platform/Cargo.toml	modified	11	10	complete-lines	2fc4d4f8285ae681	-
crates/platform/src/speech.rs	modified	1	1	complete-lines	e38836f3d4a0722e	-
crates/platform/src/tray.rs	modified	26	0	complete-lines	81b6f02647b958f1	-
crates/test-support/src/community.rs	modified	1	0	complete-lines	d2f5ed044bd78d97	-
crates/test-support/src/lib.rs	modified	2	0	complete-lines	7fcd06517b757401	-
crates/ui/Cargo.toml	modified	2	2	complete-lines	fb4d621064524608	-
crates/ui/locales/cs/main.ftl	modified	27	0	complete-lines	a9918b03e97be07b	-
crates/ui/locales/de/main.ftl	modified	27	0	complete-lines	21cb5b878f73654a	-
crates/ui/locales/en-US/main.ftl	modified	24	0	complete-lines	866b6fb126160b3f	-
crates/ui/locales/es/main.ftl	modified	27	0	complete-lines	6db4621e4fc090f5	-
crates/ui/locales/fr/main.ftl	modified	27	0	complete-lines	ec2ab7977e42a749	-
crates/ui/locales/it/main.ftl	modified	27	0	complete-lines	531240a1c96410a4	-
crates/ui/locales/ja/main.ftl	modified	27	0	complete-lines	d967abb4fc458c76	-
crates/ui/locales/pl/main.ftl	modified	27	0	complete-lines	0edb4c2160f7c99a	-
crates/ui/locales/pt-BR/main.ftl	modified	27	0	complete-lines	355f932ff2bf0675	-
crates/ui/locales/ru/main.ftl	modified	27	0	complete-lines	181884b01165ba22	-
crates/ui/locales/tr/main.ftl	modified	27	0	complete-lines	3ce8af1d82572ef5	-
crates/ui/locales/zh-CN/main.ftl	modified	27	0	complete-lines	317b047804af0cbb	-
crates/ui/locales/zh-TW/main.ftl	modified	27	0	complete-lines	d428548dab3f3e98	-
crates/ui/src/archives.rs	modified	133	84	complete-lines	61794d7a97917d83	-
crates/ui/src/attachments.rs	modified	5	1	complete-lines	bf30f426b2b04d2e	-
crates/ui/src/categories.rs	modified	4	2	complete-lines	df68abc3aa3d2d23	-
crates/ui/src/channel_marks.rs	modified	1	1	complete-lines	a0ad200f4bddd6e0	-
crates/ui/src/channel_menu.rs	modified	35	32	complete-lines	8e75ebe4cb603cf4	-
crates/ui/src/design.rs	modified	233	23	complete-lines	21f7e6f3735c9096	-
crates/ui/src/dialog.rs	modified	62	82	complete-lines	bfdddaa8602c5ff8	-
crates/ui/src/embeds.rs	modified	5	3	complete-lines	519798fc6ff6bc82	-
crates/ui/src/extension_account_actions.rs	modified	2	2	complete-lines	f9b35607dda29d97	-
crates/ui/src/friends.rs	modified	15	7	complete-lines	5801b451b81128ed	-
crates/ui/src/i18n.rs	modified	53	15	complete-lines	0a08071abf542c72	-
crates/ui/src/icons.rs	modified	2	0	complete-lines	bf17216d998b0f85	-
crates/ui/src/lib.rs	modified	17	2	complete-lines	2cdb8941a5a2118c	-
crates/ui/src/local_time/zone.rs	modified	2	2	complete-lines	ec41030350db3a87	-
crates/ui/src/notifications.rs	modified	10	2	complete-lines	bbe6d67bd9a9372b	-
crates/ui/src/panels.rs	modified	20	11	complete-lines	9a9beb2b933898f6	-
crates/ui/src/privacy_settings.rs	modified	10	0	complete-lines	8ab94d322ae1bb26	-
crates/ui/src/profiles.rs	modified	1	1	complete-lines	32c7d8912fe077e7	-
crates/ui/src/screen.rs	modified	179	88	complete-lines	fd557255b70817dd	-
crates/ui/src/search.rs	modified	2	2	complete-lines	a920cc4e65c594b6	-
crates/ui/src/server_menu.rs	modified	21	25	complete-lines	f671ea0d69a1aa4b	-
crates/ui/src/server_settings.rs	modified	3	1	complete-lines	aded6ad79fd27255	-
crates/ui/src/settings.rs	modified	39	86	complete-lines	769e6076d8c62cac	-
crates/ui/src/slash_commands.rs	modified	10	2	complete-lines	922a1abbd78e050d	-
crates/ui/src/updates.rs	modified	1	1	complete-lines	452da7f0d5a205d6	-
crates/ui/src/user_menu.rs	modified	1	0	complete-lines	d2f5ed044bd78d97	-
crates/ui/src/view.rs	modified	2	0	complete-lines	57a63adcc7ad824e	-
crates/ui/src/voice.rs	modified	396	220	complete-lines	aa9eff481fbfbbd6	-
docs/design.md	modified	34	2	complete-lines	3c70257562c959b8	-
docs/pr-evidence/signal-desk/appearance-after.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk/appearance-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk/conversation-after.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk/conversation-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk/conversation-light-narrow-after.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk/conversation-light-narrow-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk/stage-after.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk/stage-before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	6	0	complete-lines	85c28c19bfbcc955	-
docs/threat-model.md	modified	8	0	complete-lines	4f13fe692c954eff	-
examples/extensions/Cargo.lock	modified	49	40	complete-lines	79ebbdb7437cdd59	-
extensions/Cargo.lock	modified	49	40	complete-lines	79ebbdb7437cdd59	-
extensions/test_catalog.py	modified	9	18	complete-lines	24278a06ab49f6d9	-
fuzz/Cargo.lock	modified	67	58	complete-lines	f12427581d0e53eb	-
tools/tray-debug/Cargo.toml	modified	1	1	complete-lines	3db7b1a5fea86778	-
```

### PR 49 page 1

rows=100; complete-lines=98; partial-lines=0; missing=2

```tsv
.github/workflows/ci.yml	modified	26	3	complete-lines	1ddd17a096afd563	-
.github/workflows/nix.yml	modified	1	1	complete-lines	1d3a840b526a923c	-
Cargo.lock	modified	313	117	complete-lines	5213c8bde839e2cc	-
Cargo.toml	modified	4	2	complete-lines	3bd9cec9a9578ffa	-
THIRD_PARTY_NOTICES.md	modified	4	4	complete-lines	f1306fdec8b68005	-
apps/desktop/Cargo.toml	modified	1	0	complete-lines	8ab97686034e7dea	-
apps/desktop/examples/profile_preview.rs	modified	115	69	complete-lines	073bd2be95212149	-
apps/desktop/src/main.rs	modified	1	112	complete-lines	755f2edaaf7cb075	-
apps/desktop/src/sign_in.rs	modified	9	3	complete-lines	c81d35c3f7333cb2	-
apps/desktop/src/video.rs	modified	8	1	complete-lines	d20f2de6f39be9dc	-
apps/desktop/src/video/source.rs	modified	170	65	complete-lines	cd138974d054abf5	-
apps/desktop/src/video/source/social.rs	added	268	0	complete-lines	5dc940a61fb155b0	-
apps/desktop/src/voice.rs	modified	28	17	complete-lines	553dd07a4d6c4a35	-
assets/licenses/dependencies/PROVENANCE.md	modified	7	0	complete-lines	408106d3e8a2f475	-
assets/licenses/dependencies/hpke-rs-crypto-0.8.0.crate	added	0	0	missing	-	-
assets/licenses/dependencies/hpke-rs-rust-crypto-0.8.0.crate	added	0	0	missing	-	-
assets/licenses/dependencies/overrides.json	modified	4	4	complete-lines	7327bd5fcf5f5a9b	-
crates/client-core/src/commands.rs	modified	1	0	complete-lines	489742f92f86cecf	-
crates/client-core/src/history.rs	modified	14	1	complete-lines	f9208e242614f7f1	-
crates/client-core/src/lib.rs	modified	33	0	complete-lines	02dd4c9d72cfd8f8	-
crates/client-core/src/permissions.rs	modified	11	1	complete-lines	73e0743e3db4b84c	-
crates/client-core/src/permissions_tests.rs	modified	47	1	complete-lines	dc3acdd379907812	-
crates/client-core/src/reducer.rs	modified	5	0	complete-lines	65700bea646d0c27	-
crates/discord-api/src/history.rs	modified	88	13	complete-lines	0edf2d15e0e053f4	-
crates/discord-gateway/src/voice.rs	modified	19	0	complete-lines	0f48f9393eba267e	-
crates/discord-protocol/src/attachments.rs	modified	107	13	complete-lines	6cadaaca66c3e473	-
crates/discord-protocol/src/embeds.rs	modified	48	26	complete-lines	84390dba4536ede3	-
crates/discord-protocol/src/history.rs	added	389	0	complete-lines	04120f9ca2d7f87b	-
crates/discord-protocol/src/history/media.rs	added	74	0	complete-lines	d16318ded81cdb95	-
crates/discord-protocol/src/lib.rs	modified	36	20	complete-lines	d881fa788e7b861a	-
crates/discord-voice/Cargo.toml	modified	1	1	complete-lines	a3bcca08b5e36183	-
crates/discord-voice/README.md	modified	2	2	complete-lines	7ce5fdb58ce322be	-
crates/discord-voice/src/lib.rs	modified	1	3	complete-lines	7bb000a31995d157	-
crates/discord-voice/src/test_hpke.rs	added	56	0	complete-lines	7c0ebe0438b43e7f	-
crates/discord-voice/src/test_stream.rs	modified	29	6	complete-lines	3347fc9b7cfa98d9	-
crates/discord-voice/src/transport.rs	modified	91	32	complete-lines	a30c9bdb4dd17fba	-
crates/extensions/Cargo.toml	modified	1	1	complete-lines	717867e28ed3b9dc	-
crates/test-support/src/lib.rs	modified	113	0	complete-lines	caa483f07f3ad9f5	-
crates/ui/locales/cs/main.ftl	modified	3	1	complete-lines	f5e76d406f40e81a	-
crates/ui/locales/de/main.ftl	modified	3	1	complete-lines	49da5eb45112161e	-
crates/ui/locales/en-US/main.ftl	modified	26	2	complete-lines	882e31bda1913484	-
crates/ui/locales/es/main.ftl	modified	3	1	complete-lines	d8e197d70ce15387	-
crates/ui/locales/fr/main.ftl	modified	3	1	complete-lines	84eb8d2f9a5494b3	-
crates/ui/locales/it/main.ftl	modified	3	1	complete-lines	3d7d5814b31774d8	-
crates/ui/locales/ja/main.ftl	modified	3	1	complete-lines	316c41b7b9b50062	-
crates/ui/locales/pl/main.ftl	modified	3	1	complete-lines	85a9df1b1b5881ef	-
crates/ui/locales/pt-BR/main.ftl	modified	3	1	complete-lines	36d1a52c86211107	-
crates/ui/locales/ru/main.ftl	modified	3	1	complete-lines	0e933a65a58c0c02	-
crates/ui/locales/tr/main.ftl	modified	3	1	complete-lines	8b5a7c6212080769	-
crates/ui/locales/zh-CN/main.ftl	modified	3	1	complete-lines	f2c39dbafb68da0f	-
crates/ui/locales/zh-TW/main.ftl	modified	3	1	complete-lines	7807b2901b53721f	-
crates/ui/src/account_settings.rs	modified	2	2	complete-lines	3cda9260079a5475	-
crates/ui/src/archives.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/attachments.rs	modified	9	1	complete-lines	52592d4002d6da2e	-
crates/ui/src/attachments/context_tests.rs	modified	41	0	complete-lines	11a9709e9907afcf	-
crates/ui/src/browse_channels.rs	modified	1	1	complete-lines	bf758caf045c9b9c	-
crates/ui/src/categories.rs	modified	3	1	complete-lines	f583ec0fd72b0bdc	-
crates/ui/src/channel_menu.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/channel_permissions.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/command_permissions.rs	modified	2	2	complete-lines	1944fd1a51a19bfb	-
crates/ui/src/community.rs	modified	20	10	complete-lines	fb1420b46ae8049e	-
crates/ui/src/community_admin.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/contact_editor.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/design.rs	modified	110	55	complete-lines	1bccb3d8c90ddc4a	-
crates/ui/src/design/busy.rs	added	89	0	complete-lines	9be08c80269b823d	-
crates/ui/src/dialog.rs	modified	1	1	complete-lines	3e969d1d32986429	-
crates/ui/src/embeds.rs	modified	19	1	complete-lines	7d3e089fee0c9afa	-
crates/ui/src/emoji_picker.rs	modified	2	2	complete-lines	2b7874126e86fa79	-
crates/ui/src/extensions_ui.rs	modified	1	1	complete-lines	a4861ddfd7171e84	-
crates/ui/src/fonts.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/friends.rs	modified	5	1	complete-lines	346b31e3d832b30c	-
crates/ui/src/group_members.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/icons.rs	modified	14	5	complete-lines	e1d889e29b8e230d	-
crates/ui/src/inbox.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/lib.rs	modified	2	0	complete-lines	13eeb6523db679ff	-
crates/ui/src/member_guide.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/message_menu.rs	modified	2	1	complete-lines	a261deb2b4b5fd64	-
crates/ui/src/mfa.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/mod_view.rs	modified	5	5	complete-lines	7945bd941f6275d3	-
crates/ui/src/onboarding.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/owned_cosmetics.rs	modified	1	1	complete-lines	101f8684585de096	-
crates/ui/src/panels.rs	modified	98	55	complete-lines	43191b92a98d9c84	-
crates/ui/src/privacy_settings.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/profile_edit.rs	modified	3	3	complete-lines	621c9f8bfcd0c83c	-
crates/ui/src/profiles.rs	modified	3	3	complete-lines	a359284d65d9acc6	-
crates/ui/src/reactions.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/reading.rs	modified	58	0	complete-lines	7dca782151a4d5cd	-
crates/ui/src/recovery_demo.rs	modified	44	17	complete-lines	3788634ef5593d9b	-
crates/ui/src/registered_games.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_access.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_admin.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_audit_log.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_automod.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_integrations.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/server_invites.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_menu.rs	modified	3	2	complete-lines	89a299279b639877	-
crates/ui/src/server_moderation.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_profile.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/server_roles.rs	modified	3	3	complete-lines	9f341e3a152fb0c6	-
crates/ui/src/server_settings.rs	modified	24	10	complete-lines	74f75851fb216534	-
```

### PR 50 page 1

rows=53; complete-lines=51; partial-lines=0; missing=2

```tsv
.github/workflows/nix.yml	modified	1	1	complete-lines	1d3a840b526a923c	-
Cargo.lock	modified	304	109	complete-lines	d95578ff7a7f62ad	-
Cargo.toml	modified	4	2	complete-lines	3bd9cec9a9578ffa	-
THIRD_PARTY_NOTICES.md	modified	2	2	complete-lines	b5475db2924f7f16	-
assets/licenses/dependencies/PROVENANCE.md	modified	7	0	complete-lines	408106d3e8a2f475	-
assets/licenses/dependencies/hpke-rs-crypto-0.8.0.crate	added	0	0	missing	-	-
assets/licenses/dependencies/hpke-rs-rust-crypto-0.8.0.crate	added	0	0	missing	-	-
assets/licenses/dependencies/overrides.json	modified	4	4	complete-lines	7327bd5fcf5f5a9b	-
crates/discord-voice/Cargo.toml	modified	1	1	complete-lines	a3bcca08b5e36183	-
crates/discord-voice/README.md	modified	2	2	complete-lines	7ce5fdb58ce322be	-
crates/discord-voice/src/lib.rs	modified	1	3	complete-lines	7bb000a31995d157	-
crates/discord-voice/src/test_hpke.rs	added	56	0	complete-lines	7c0ebe0438b43e7f	-
deny.toml	modified	3	3	complete-lines	882a153a96da83b9	-
docs/threat-model.md	modified	5	7	complete-lines	b431e36237d4c2a9	-
nix/package.nix	modified	1	1	complete-lines	7a97172f54591e5e	-
packaging/linux/package.py	modified	1	0	complete-lines	6bde31b6d180e98c	-
packaging/linux/test_package.py	modified	2	2	complete-lines	09bd64ac3de969ed	-
tests/license-policy.cjs	modified	1	1	complete-lines	d3077435fe525f5b	-
tests/xtask-package.cjs	modified	6	0	complete-lines	5048fab137b4207f	-
tools/xtask/src/main.rs	modified	4	0	complete-lines	1ed82d02199c4271	-
vendor/davey/Cargo.toml	modified	2	2	complete-lines	e235fa18c7e71fde	-
vendor/davey/SEREIN-PATCH.md	modified	2	0	complete-lines	46c3469a610d7fe0	-
vendor/davey/src/signing_key_pair.rs	modified	3	4	complete-lines	1d5c0d4c75ceaaa6	-
vendor/hpke-rs-0.8/.cargo_vcs_info.json	added	6	0	complete-lines	fc7f2e2b0bba1ff2	-
vendor/hpke-rs-0.8/Cargo.toml	added	87	0	complete-lines	1cd27d5d340b8463	-
vendor/hpke-rs-0.8/Cargo.toml.orig	added	91	0	complete-lines	c2b2f2a9bb74e865	-
vendor/hpke-rs-0.8/LICENSE-MPL-2.0.txt	added	373	0	complete-lines	d80682b7fe67b9c9	-
vendor/hpke-rs-0.8/Readme.md	added	68	0	complete-lines	3f3d21e350f71ab9	-
vendor/hpke-rs-0.8/SEREIN-PATCH.md	added	3	0	complete-lines	33c7cdc274a0b0c9	-
vendor/hpke-rs-0.8/src/dh_kem.rs	added	201	0	complete-lines	b1420d023239362b	-
vendor/hpke-rs-0.8/src/kdf.rs	added	77	0	complete-lines	3c9bbce1767fe05b	-
vendor/hpke-rs-0.8/src/kem.rs	added	240	0	complete-lines	6710563e795a00b0	-
vendor/hpke-rs-0.8/src/lib.rs	added	1290	0	complete-lines	75ee23c195eb3d5c	-
vendor/hpke-rs-0.8/src/prelude.rs	added	5	0	complete-lines	b1e27d0675871837	-
vendor/hpke-rs-0.8/src/test_aead.rs	added	128	0	complete-lines	3c38d98e4fdec80d	-
vendor/hpke-rs-0.8/src/test_kdf.rs	added	26	0	complete-lines	65d9bd921467760b	-
vendor/hpke-rs-0.8/src/util.rs	added	49	0	complete-lines	6e882b1f47843f02	-
vendor/openmls_basic_credential/.cargo_vcs_info.json	added	6	0	complete-lines	8eb58cd2ad3f9975	-
vendor/openmls_basic_credential/Cargo.toml	added	63	0	complete-lines	f66f5d5dffe1a5d9	-
vendor/openmls_basic_credential/Cargo.toml.orig	added	24	0	complete-lines	5dc1e21750a12f8c	-
vendor/openmls_basic_credential/LICENSE	added	19	0	complete-lines	9262230d71e379bf	-
vendor/openmls_basic_credential/README.md	added	6	0	complete-lines	be15f3815834aba9	-
vendor/openmls_basic_credential/SEREIN-PATCH.md	added	7	0	complete-lines	f8b93d7fb9a5e5ac	-
vendor/openmls_basic_credential/src/lib.rs	added	197	0	complete-lines	8c2183ff3a5b42d6	-
vendor/openmls_rust_crypto/.cargo_vcs_info.json	added	6	0	complete-lines	be906ecc8ab550d9	-
vendor/openmls_rust_crypto/Cargo.toml	added	99	0	complete-lines	04cdc8c326700e12	-
vendor/openmls_rust_crypto/Cargo.toml.orig	added	37	0	complete-lines	729fa0e10876cc8f	-
vendor/openmls_rust_crypto/LICENSE	added	19	0	complete-lines	9262230d71e379bf	-
vendor/openmls_rust_crypto/README.md	added	13	0	complete-lines	71dc4a91866c42e2	-
vendor/openmls_rust_crypto/SEREIN-PATCH.md	added	7	0	complete-lines	70822e88a53e1182	-
vendor/openmls_rust_crypto/src/hmac.rs	added	31	0	complete-lines	dbac317666637118	-
vendor/openmls_rust_crypto/src/lib.rs	added	37	0	complete-lines	356340ab76bcd4b6	-
vendor/openmls_rust_crypto/src/provider.rs	added	457	0	complete-lines	8b6607d8cb162ed6	-
```

### PR 51 page 1

rows=91; complete-lines=88; partial-lines=0; missing=3

```tsv
.github/workflows/ci.yml	modified	26	3	complete-lines	1ddd17a096afd563	-
Cargo.lock	modified	8	8	complete-lines	b3550f2ceb092003	-
THIRD_PARTY_NOTICES.md	modified	2	2	complete-lines	f37578f576f8690a	-
apps/desktop/examples/profile_preview.rs	modified	115	69	complete-lines	073bd2be95212149	-
apps/desktop/src/main.rs	modified	1	112	complete-lines	755f2edaaf7cb075	-
apps/desktop/src/sign_in.rs	modified	9	3	complete-lines	c81d35c3f7333cb2	-
apps/desktop/src/voice.rs	modified	28	17	complete-lines	553dd07a4d6c4a35	-
crates/discord-gateway/src/voice.rs	modified	19	0	complete-lines	0f48f9393eba267e	-
crates/discord-voice/src/test_stream.rs	modified	29	6	complete-lines	3347fc9b7cfa98d9	-
crates/discord-voice/src/transport.rs	modified	91	32	complete-lines	a30c9bdb4dd17fba	-
crates/extensions/Cargo.toml	modified	1	1	complete-lines	717867e28ed3b9dc	-
crates/test-support/src/lib.rs	modified	113	0	complete-lines	caa483f07f3ad9f5	-
crates/ui/locales/cs/main.ftl	modified	3	1	complete-lines	f5e76d406f40e81a	-
crates/ui/locales/de/main.ftl	modified	3	1	complete-lines	49da5eb45112161e	-
crates/ui/locales/en-US/main.ftl	modified	4	2	complete-lines	5371d1b7d85060f4	-
crates/ui/locales/es/main.ftl	modified	3	1	complete-lines	d8e197d70ce15387	-
crates/ui/locales/fr/main.ftl	modified	3	1	complete-lines	84eb8d2f9a5494b3	-
crates/ui/locales/it/main.ftl	modified	3	1	complete-lines	3d7d5814b31774d8	-
crates/ui/locales/ja/main.ftl	modified	3	1	complete-lines	316c41b7b9b50062	-
crates/ui/locales/pl/main.ftl	modified	3	1	complete-lines	85a9df1b1b5881ef	-
crates/ui/locales/pt-BR/main.ftl	modified	3	1	complete-lines	36d1a52c86211107	-
crates/ui/locales/ru/main.ftl	modified	3	1	complete-lines	0e933a65a58c0c02	-
crates/ui/locales/tr/main.ftl	modified	3	1	complete-lines	8b5a7c6212080769	-
crates/ui/locales/zh-CN/main.ftl	modified	3	1	complete-lines	f2c39dbafb68da0f	-
crates/ui/locales/zh-TW/main.ftl	modified	3	1	complete-lines	7807b2901b53721f	-
crates/ui/src/account_settings.rs	modified	2	2	complete-lines	3cda9260079a5475	-
crates/ui/src/archives.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/attachments.rs	modified	1	1	complete-lines	54050ffbb833f39a	-
crates/ui/src/browse_channels.rs	modified	1	1	complete-lines	bf758caf045c9b9c	-
crates/ui/src/categories.rs	modified	3	1	complete-lines	f583ec0fd72b0bdc	-
crates/ui/src/channel_menu.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/channel_permissions.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/command_permissions.rs	modified	2	2	complete-lines	1944fd1a51a19bfb	-
crates/ui/src/community.rs	modified	20	10	complete-lines	fb1420b46ae8049e	-
crates/ui/src/community_admin.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/contact_editor.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/design.rs	modified	110	55	complete-lines	1bccb3d8c90ddc4a	-
crates/ui/src/design/busy.rs	added	89	0	complete-lines	9be08c80269b823d	-
crates/ui/src/dialog.rs	modified	1	1	complete-lines	3e969d1d32986429	-
crates/ui/src/emoji_picker.rs	modified	2	2	complete-lines	2b7874126e86fa79	-
crates/ui/src/extensions_ui.rs	modified	1	1	complete-lines	a4861ddfd7171e84	-
crates/ui/src/fonts.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/friends.rs	modified	5	1	complete-lines	346b31e3d832b30c	-
crates/ui/src/group_members.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/icons.rs	modified	14	5	complete-lines	e1d889e29b8e230d	-
crates/ui/src/inbox.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/lib.rs	modified	1	0	complete-lines	2de52ac4775ce781	-
crates/ui/src/member_guide.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/message_menu.rs	modified	2	1	complete-lines	a261deb2b4b5fd64	-
crates/ui/src/mfa.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/mod_view.rs	modified	5	5	complete-lines	7945bd941f6275d3	-
crates/ui/src/onboarding.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/owned_cosmetics.rs	modified	1	1	complete-lines	101f8684585de096	-
crates/ui/src/panels.rs	modified	70	37	complete-lines	dc90e7b43b362075	-
crates/ui/src/privacy_settings.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/profile_edit.rs	modified	3	3	complete-lines	621c9f8bfcd0c83c	-
crates/ui/src/profiles.rs	modified	3	3	complete-lines	a359284d65d9acc6	-
crates/ui/src/reactions.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/reading.rs	modified	58	0	complete-lines	7dca782151a4d5cd	-
crates/ui/src/registered_games.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_access.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_admin.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_audit_log.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_automod.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_integrations.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/server_invites.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_menu.rs	modified	3	2	complete-lines	89a299279b639877	-
crates/ui/src/server_moderation.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_profile.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/server_roles.rs	modified	3	3	complete-lines	9f341e3a152fb0c6	-
crates/ui/src/server_settings.rs	modified	24	10	complete-lines	74f75851fb216534	-
crates/ui/src/server_sounds.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/server_stickers.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/slash_commands.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/switcher.rs	modified	2	2	complete-lines	ea95de2b6a2975cd	-
crates/ui/src/theme_editor.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/thread_members.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/toasts.rs	modified	36	4	complete-lines	8e1283e2148826d2	-
crates/ui/src/updates.rs	modified	1	1	complete-lines	cb7fa497afc9b8e4	-
crates/ui/src/user_menu.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/video.rs	modified	1	1	complete-lines	5bb5e679feca33de	-
crates/ui/src/view.rs	modified	151	92	complete-lines	b6580b8fd7cd6218	-
crates/ui/src/voice.rs	modified	147	19	complete-lines	c5fda22f86be21e7	-
crates/ui/src/voice_messages.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
docs/design.md	modified	16	0	complete-lines	32795564633172db	-
docs/discord-compatibility.md	modified	14	0	complete-lines	7aa8ad4149fb403c	-
docs/pr-evidence/signal-desk-full-pass/README.md	added	521	0	complete-lines	966b17861fad21a4	-
docs/pr-evidence/signal-desk-full-pass/conversation-narrow-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk-full-pass/forum-narrow-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk-full-pass/stage-narrow-before.png	added	0	0	missing	-	-
scripts/capture-design-gallery.py	added	54	0	complete-lines	bdc27d2fb14313dc	-
```

### PR 52 page 1

rows=85; complete-lines=82; partial-lines=0; missing=3

```tsv
.github/workflows/ci.yml	modified	26	3	complete-lines	1ddd17a096afd563	-
Cargo.lock	modified	8	8	complete-lines	b3550f2ceb092003	-
THIRD_PARTY_NOTICES.md	modified	2	2	complete-lines	f37578f576f8690a	-
apps/desktop/examples/profile_preview.rs	modified	115	69	complete-lines	073bd2be95212149	-
apps/desktop/src/main.rs	modified	1	112	complete-lines	755f2edaaf7cb075	-
apps/desktop/src/sign_in.rs	modified	9	3	complete-lines	c81d35c3f7333cb2	-
crates/extensions/Cargo.toml	modified	1	1	complete-lines	717867e28ed3b9dc	-
crates/test-support/src/lib.rs	modified	113	0	complete-lines	caa483f07f3ad9f5	-
crates/ui/locales/cs/main.ftl	modified	1	0	complete-lines	40579621486dcb83	-
crates/ui/locales/de/main.ftl	modified	1	0	complete-lines	d3e632dacaa27cd1	-
crates/ui/locales/en-US/main.ftl	modified	1	0	complete-lines	d3e632dacaa27cd1	-
crates/ui/locales/es/main.ftl	modified	1	0	complete-lines	1a5859ed16da543a	-
crates/ui/locales/fr/main.ftl	modified	1	0	complete-lines	d3e632dacaa27cd1	-
crates/ui/locales/it/main.ftl	modified	1	0	complete-lines	5253721370d9929a	-
crates/ui/locales/ja/main.ftl	modified	1	0	complete-lines	742944a166a7f9b9	-
crates/ui/locales/pl/main.ftl	modified	1	0	complete-lines	56bf45fe406756c2	-
crates/ui/locales/pt-BR/main.ftl	modified	1	0	complete-lines	0fcfc8502d8e4dde	-
crates/ui/locales/ru/main.ftl	modified	1	0	complete-lines	ecafd60f7247bb3e	-
crates/ui/locales/tr/main.ftl	modified	1	0	complete-lines	998ab6db6770d862	-
crates/ui/locales/zh-CN/main.ftl	modified	1	0	complete-lines	6ec517cb77c76af9	-
crates/ui/locales/zh-TW/main.ftl	modified	1	0	complete-lines	5c6faccb691205aa	-
crates/ui/src/account_settings.rs	modified	2	2	complete-lines	3cda9260079a5475	-
crates/ui/src/archives.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/attachments.rs	modified	1	1	complete-lines	54050ffbb833f39a	-
crates/ui/src/browse_channels.rs	modified	1	1	complete-lines	bf758caf045c9b9c	-
crates/ui/src/channel_menu.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/channel_permissions.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/command_permissions.rs	modified	2	2	complete-lines	1944fd1a51a19bfb	-
crates/ui/src/community.rs	modified	20	10	complete-lines	fb1420b46ae8049e	-
crates/ui/src/community_admin.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/contact_editor.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/design.rs	modified	110	55	complete-lines	1bccb3d8c90ddc4a	-
crates/ui/src/design/busy.rs	added	89	0	complete-lines	9be08c80269b823d	-
crates/ui/src/dialog.rs	modified	1	1	complete-lines	3e969d1d32986429	-
crates/ui/src/emoji_picker.rs	modified	2	2	complete-lines	2b7874126e86fa79	-
crates/ui/src/extensions_ui.rs	modified	1	1	complete-lines	a4861ddfd7171e84	-
crates/ui/src/fonts.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/friends.rs	modified	5	1	complete-lines	346b31e3d832b30c	-
crates/ui/src/group_members.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/icons.rs	modified	5	4	complete-lines	59908c5320d2b0fc	-
crates/ui/src/inbox.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/lib.rs	modified	1	0	complete-lines	2de52ac4775ce781	-
crates/ui/src/member_guide.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/message_menu.rs	modified	2	1	complete-lines	a261deb2b4b5fd64	-
crates/ui/src/mfa.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/mod_view.rs	modified	5	5	complete-lines	7945bd941f6275d3	-
crates/ui/src/onboarding.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/owned_cosmetics.rs	modified	1	1	complete-lines	101f8684585de096	-
crates/ui/src/panels.rs	modified	70	37	complete-lines	dc90e7b43b362075	-
crates/ui/src/privacy_settings.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/profile_edit.rs	modified	3	3	complete-lines	621c9f8bfcd0c83c	-
crates/ui/src/profiles.rs	modified	3	3	complete-lines	a359284d65d9acc6	-
crates/ui/src/reactions.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/reading.rs	modified	58	0	complete-lines	7dca782151a4d5cd	-
crates/ui/src/registered_games.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_access.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_admin.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_audit_log.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_automod.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_integrations.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/server_invites.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_menu.rs	modified	3	2	complete-lines	89a299279b639877	-
crates/ui/src/server_moderation.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/server_profile.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/server_roles.rs	modified	3	3	complete-lines	9f341e3a152fb0c6	-
crates/ui/src/server_settings.rs	modified	24	10	complete-lines	74f75851fb216534	-
crates/ui/src/server_sounds.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/server_stickers.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/slash_commands.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/switcher.rs	modified	2	2	complete-lines	ea95de2b6a2975cd	-
crates/ui/src/theme_editor.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/thread_members.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/toasts.rs	modified	36	4	complete-lines	8e1283e2148826d2	-
crates/ui/src/updates.rs	modified	1	1	complete-lines	cb7fa497afc9b8e4	-
crates/ui/src/user_menu.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/video.rs	modified	1	1	complete-lines	5bb5e679feca33de	-
crates/ui/src/view.rs	modified	151	92	complete-lines	b6580b8fd7cd6218	-
crates/ui/src/voice.rs	modified	6	4	complete-lines	a7457443c8f72ca0	-
crates/ui/src/voice_messages.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
docs/design.md	modified	16	0	complete-lines	32795564633172db	-
docs/pr-evidence/signal-desk-full-pass/README.md	added	521	0	complete-lines	966b17861fad21a4	-
docs/pr-evidence/signal-desk-full-pass/conversation-narrow-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk-full-pass/forum-narrow-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk-full-pass/stage-narrow-before.png	added	0	0	missing	-	-
scripts/capture-design-gallery.py	added	54	0	complete-lines	bdc27d2fb14313dc	-
```

### PR 53 page 1

rows=100; complete-lines=99; partial-lines=0; missing=1

```tsv
apps/desktop/examples/profile_preview.rs	modified	67	2	complete-lines	7a40003d9fd21135	-
apps/desktop/src/avatars.rs	modified	2	0	complete-lines	c5966f8025860bdd	-
apps/desktop/src/cache.rs	modified	37	0	complete-lines	1ba432f18a132b8a	-
apps/desktop/src/connection/session.rs	modified	22	5	complete-lines	b8c9c27709096be4	-
apps/desktop/src/desktop_events.rs	modified	34	0	complete-lines	019cf21ed64aa357	-
apps/desktop/src/desktop_frame.rs	modified	39	2	complete-lines	aba9d79beb602662	-
apps/desktop/src/desktop_history.rs	modified	35	0	complete-lines	0065854727c28d47	-
apps/desktop/src/desktop_presence.rs	modified	18	1	complete-lines	97bcdbce48ef6713	-
apps/desktop/src/desktop_startup.rs	modified	1	0	complete-lines	de3837857128378f	-
apps/desktop/src/desktop_window.rs	modified	2	0	complete-lines	6b2743ad6db6928b	-
apps/desktop/src/downloads.rs	modified	272	11	complete-lines	e3c8a560aa53a60b	-
apps/desktop/src/extension_app.rs	modified	1	0	complete-lines	d941902cbbb9bf2c	-
apps/desktop/src/extension_bridge.rs	modified	1	0	complete-lines	d941902cbbb9bf2c	-
apps/desktop/src/extension_member_details.rs	modified	1	0	complete-lines	d941902cbbb9bf2c	-
apps/desktop/src/main.rs	modified	11	1	complete-lines	ffa582047cd7123f	-
apps/desktop/src/sign_in.rs	modified	25	11	complete-lines	a68f9e3af572d009	-
apps/desktop/src/uploads.rs	modified	196	26	complete-lines	f14cbfe21f46e17b	-
apps/desktop/src/video.rs	modified	101	55	complete-lines	7037c56584f96586	-
apps/desktop/src/voice.rs	modified	7	4	complete-lines	7e6f55372121ef4d	-
apps/desktop/src/watch.rs	modified	33	8	complete-lines	ecea808f49ee4532	-
apps/desktop/tests/fixtures/video.webm	added	0	0	missing	-	-
crates/client-core/src/channel_actions.rs	modified	2	0	complete-lines	a7d45659f5b56abb	-
crates/client-core/src/commands.rs	modified	13	2	complete-lines	e8c98ac72c44f149	-
crates/client-core/src/community.rs	modified	20	6	complete-lines	03d2b8a436546348	-
crates/client-core/src/events.rs	modified	2	3	complete-lines	515ae144ba37bdc8	-
crates/client-core/src/force_sync_apply.rs	modified	13	1	complete-lines	33ae65710107e458	-
crates/client-core/src/history.rs	modified	18	0	complete-lines	bc1dfb27b18807fd	-
crates/client-core/src/lib.rs	modified	41	0	complete-lines	83122a02197fb2d0	-
crates/client-core/src/member_list.rs	modified	143	0	complete-lines	f13aaf7c68d71585	-
crates/client-core/src/notifications.rs	modified	25	2	complete-lines	060ea986cb7017a2	-
crates/client-core/src/onboarding.rs	modified	7	0	complete-lines	b8722892dff22a8a	-
crates/client-core/src/permissions.rs	modified	3	0	complete-lines	022d2863527cf0b2	-
crates/client-core/src/permissions_tests.rs	modified	67	0	complete-lines	5d991f147cd96a22	-
crates/client-core/src/presence.rs	modified	1	0	complete-lines	d941902cbbb9bf2c	-
crates/client-core/src/read_state.rs	modified	66	5	complete-lines	8b314c7ce8410d8a	-
crates/client-core/src/reducer.rs	modified	1	0	complete-lines	7026333ebfc52399	-
crates/client-core/src/replies.rs	modified	87	0	complete-lines	3f0f625438c47f95	-
crates/client-core/src/server_admin.rs	modified	118	1	complete-lines	1fff7a3fe94d7590	-
crates/client-core/src/server_display.rs	modified	269	1	complete-lines	7ffa6577e0ab428d	-
crates/client-core/src/soundboard.rs	modified	471	15	complete-lines	7261c844bf5779c1	-
crates/client-core/src/soundboard_settings.rs	added	400	0	complete-lines	9c7526a2e9937a76	-
crates/client-core/src/user_actions.rs	modified	339	16	complete-lines	6408c35caa3b466b	-
crates/client-core/src/voice.rs	modified	1	0	complete-lines	fde689883c892c14	-
crates/discord-api/src/commands.rs	modified	8	29	complete-lines	7a505aae7bc593eb	-
crates/discord-api/src/lib.rs	modified	1	0	complete-lines	2e85933c3e151576	-
crates/discord-api/src/soundboard_settings.rs	added	161	0	complete-lines	103bfc4099e52709	-
crates/discord-api/src/upload.rs	modified	38	6	complete-lines	acacb23429fdc842	-
crates/discord-api/src/upload/voice.rs	modified	1	0	complete-lines	fee070df834e4694	-
crates/discord-api/src/user_actions.rs	modified	28	4	complete-lines	e1e68cfcc719b5e0	-
crates/discord-gateway/src/channel_events.rs	modified	98	46	complete-lines	df1bd5c1bbf7b777	-
crates/discord-gateway/src/lib.rs	modified	99	15	complete-lines	2ff9797383e158a7	-
crates/discord-gateway/src/recovery_tests.rs	modified	4	9	complete-lines	6af36286934294b3	-
crates/discord-protocol/src/boost_goal.rs	added	403	0	complete-lines	c798ffa01289d4da	-
crates/discord-protocol/src/lib.rs	modified	193	6	complete-lines	5488d0b5fca935d5	-
crates/discord-protocol/src/ready.rs	modified	32	1	complete-lines	ded34b825c1e0435	-
crates/discord-protocol/src/soundboard_settings.rs	added	400	0	complete-lines	5595088928b9f191	-
crates/discord-protocol/src/thread_members.rs	modified	1	0	complete-lines	d941902cbbb9bf2c	-
crates/local-store/src/accounts.rs	modified	41	1	complete-lines	0dae49a75d5baf1e	-
crates/local-store/src/cache_cleanup.rs	modified	1	0	complete-lines	42492d24c653db6d	-
crates/local-store/src/lib.rs	modified	31	0	complete-lines	d0d2ecc7475aff03	-
crates/local-store/src/schema.rs	modified	3	0	complete-lines	8ecd130f35495e7d	-
crates/model/src/lib.rs	modified	1	1	complete-lines	e998408f8162bbb2	-
crates/model/src/members.rs	modified	9	0	complete-lines	9fdcdc8d01f1840a	-
crates/model/src/navigation.rs	modified	6	0	complete-lines	31ea3435e6fc2e14	-
crates/model/src/permissions.rs	modified	2	1	complete-lines	a59bce8ce5279cfb	-
crates/model/src/soundboard.rs	modified	13	0	complete-lines	dc0efeee3b8839e9	-
crates/platform/src/tray.rs	modified	70	5	complete-lines	92113e9529b0a2cb	-
crates/platform/src/video/gst.rs	modified	27	6	complete-lines	8d2a92bb65d87249	-
crates/test-support/src/lib.rs	modified	27	1	complete-lines	bb7a4e0a3ace4ea0	-
crates/ui/locales/cs/main.ftl	modified	3	0	complete-lines	0901780c6fa26bc6	-
crates/ui/locales/de/main.ftl	modified	3	0	complete-lines	58a584fed8df1417	-
crates/ui/locales/en-US/main.ftl	modified	323	6	complete-lines	87bdc5968807b841	-
crates/ui/locales/es/main.ftl	modified	3	0	complete-lines	94030d2557cf3870	-
crates/ui/locales/fr/main.ftl	modified	3	0	complete-lines	43afd345ef4137f4	-
crates/ui/locales/it/main.ftl	modified	3	0	complete-lines	c3a535c4364cfab6	-
crates/ui/locales/ja/main.ftl	modified	3	0	complete-lines	fa0d834fcc6bec46	-
crates/ui/locales/pl/main.ftl	modified	3	0	complete-lines	3cadf5252241d18d	-
crates/ui/locales/pt-BR/main.ftl	modified	3	0	complete-lines	a838a34c1839d9f7	-
crates/ui/locales/ru/main.ftl	modified	3	0	complete-lines	517ae06a04a97e69	-
crates/ui/locales/tr/main.ftl	modified	3	0	complete-lines	a7a16bddd2f6e811	-
crates/ui/locales/zh-CN/main.ftl	modified	3	0	complete-lines	ede9f7cd7399b6f6	-
crates/ui/locales/zh-TW/main.ftl	modified	3	0	complete-lines	ef1827efc2f5b226	-
crates/ui/src/account_settings.rs	modified	30	7	complete-lines	ab8d73ecee3c182a	-
crates/ui/src/attachments.rs	modified	107	24	complete-lines	22c8d65a7914589d	-
crates/ui/src/attachments/context_tests.rs	modified	63	2	complete-lines	c31b4aee32cb4fe2	-
crates/ui/src/avatars.rs	modified	18	0	complete-lines	3a1f74de625004e1	-
crates/ui/src/avatars/media.rs	modified	30	0	complete-lines	d4c4d7beca5426b6	-
crates/ui/src/categories.rs	modified	54	20	complete-lines	e1d160bdcf4b0237	-
crates/ui/src/channel_menu.rs	modified	159	0	complete-lines	38b36ed35c72084b	-
crates/ui/src/channel_permissions.rs	modified	299	144	complete-lines	ecc2637514a904cd	-
crates/ui/src/community.rs	modified	1216	301	complete-lines	6479c73924a22ea7	-
crates/ui/src/composer.rs	modified	334	43	complete-lines	d759b1ef8c421612	-
crates/ui/src/design.rs	modified	31	7	complete-lines	d4a7b5b7d2dbd6df	-
crates/ui/src/embeds.rs	modified	2	2	complete-lines	eb1d20adb1c79b8b	-
crates/ui/src/emoji_picker.rs	modified	25	0	complete-lines	6ca6a3fc724fba23	-
crates/ui/src/extensions_ui.rs	modified	33	3	complete-lines	456ceec4dab760aa	-
crates/ui/src/forum.rs	modified	366	54	complete-lines	b01f2e17edb7ccf5	-
crates/ui/src/friends.rs	modified	670	135	complete-lines	0f30a1bdc2a449a3	-
crates/ui/src/inbox.rs	modified	199	78	complete-lines	38b364e6b1cea545	-
crates/ui/src/join_server.rs	modified	3	1	complete-lines	4a4c88e789577530	-
```

### PR 1 page 2

rows=37; complete-lines=34; partial-lines=0; missing=3

```tsv
docs/pr-evidence/video-backend-settings/after-stable.png	added	0	0	missing	-	-
docs/pr-evidence/video-backend-settings/after.png	added	0	0	missing	-	-
docs/pr-evidence/video-backend-settings/before.png	added	0	0	missing	-	-
docs/pr-evidence/video-backend-settings/measure.py	added	119	0	complete-lines	6f49d0736cb27720	-
docs/pr-evidence/video-backend-settings/measurements.json	added	855	0	complete-lines	8425f3e9d52ffb3d	-
docs/storage-policy.md	modified	47	1	complete-lines	83d8dde07d2e7218	-
docs/voice.md	modified	82	47	complete-lines	d26a8e834ba0451b	-
examples/extensions/README.md	modified	7	1	complete-lines	510a32ac1ab764a8	-
extensions/sdk/src/manifest.rs	modified	1	0	complete-lines	1194f5cc33c50ad2	-
extensions/sdk/tests/authoring.rs	modified	29	0	complete-lines	360030319a17f980	-
flake.nix	modified	1	0	complete-lines	05f69ee92fb20aa1	-
nix/README.md	modified	19	0	complete-lines	3cb83d9fd072338c	-
nix/package.nix	modified	67	1	complete-lines	c3e55d6b224875f9	-
packaging/appimage/README.md	modified	11	1	complete-lines	df662385a7193f1b	-
packaging/ffmpeg/README.md	added	124	0	complete-lines	9ba23a3fcee2a5d5	-
packaging/ffmpeg/bundle.py	added	73	0	complete-lines	d637c5adbf388b01	-
packaging/ffmpeg/test_bundle.py	added	438	0	complete-lines	1c2cfeac0c1e9f79	-
packaging/flatpak/README.md	modified	19	0	complete-lines	fff13019e8b5451f	-
packaging/flatpak/build.py	modified	12	3	complete-lines	81d7d121d24d4926	-
packaging/flatpak/cz.viceverse.serein.json	modified	73	2	complete-lines	89b692161c6f9681	-
packaging/flatpak/test_build.py	modified	35	7	complete-lines	3cb7751147f12f0f	-
packaging/linux/README.md	modified	20	3	complete-lines	351ac7c3988b24e1	-
packaging/linux/install-build-deps.sh	modified	8	8	complete-lines	c9c41325ca00cc4b	-
packaging/linux/package.py	modified	33	6	complete-lines	12d4570e6d98daf4	-
packaging/linux/test_package.py	modified	45	0	complete-lines	8cf57895d13fb316	-
packaging/macos/sign-release.sh	modified	6	0	complete-lines	86bffcf09702d8fa	-
packaging/macos/test_sign_release.sh	modified	13	0	complete-lines	39879bc471cdc437	-
packaging/repositories/README.md	modified	10	1	complete-lines	7762e39e2cb13192	-
packaging/repositories/setup.sh	modified	65	18	complete-lines	4244f8d000f07ff9	-
packaging/repositories/test_setup.py	modified	108	3	complete-lines	5ee1f064237ec1d9	-
packaging/windows/README.md	modified	34	0	complete-lines	89cf0cfcc1f59ab3	-
packaging/windows/check_update_archive.py	added	76	0	complete-lines	0f8372e7f3864439	-
packaging/windows/test_installer.py	modified	15	1	complete-lines	9ce4e71285a5a0af	-
packaging/windows/test_update_archive.py	added	85	0	complete-lines	b8b7e913f77a7978	-
scripts/build-ffmpeg.py	added	480	0	complete-lines	8d27be5ce681116f	-
tests/xtask-package.cjs	added	96	0	complete-lines	eaa78092be2d14cf	-
tools/xtask/src/main.rs	modified	119	18	complete-lines	422f598c710a0704	-
```

### PR 6 page 2

rows=61; complete-lines=47; partial-lines=0; missing=14

```tsv
crates/ui/src/lib.rs	modified	457	33	complete-lines	de0f53b99e09f8e0	-
crates/ui/src/profiles.rs	modified	44	2	complete-lines	a166eb2de7629169	-
crates/ui/src/screen.rs	modified	28	10	complete-lines	6e5959985bbcaa95	-
crates/ui/src/scroll.rs	modified	4	3	complete-lines	0f332a5ac8491034	-
crates/ui/src/search.rs	modified	4	3	complete-lines	3bf0320f78f305d4	-
crates/ui/src/server_notification_tests.rs	modified	1	0	complete-lines	fc92da62732085c0	-
crates/ui/src/settings.rs	modified	10	1	complete-lines	93539e494e5f37f8	-
crates/ui/src/timeline.rs	modified	44	10	complete-lines	6aadb1405ea0345d	-
crates/ui/src/updates.rs	modified	16	15	complete-lines	5c51c2b117dff310	-
crates/ui/src/voice.rs	modified	496	81	complete-lines	4a35ff437a0f535e	-
docs/design.md	modified	8	1	complete-lines	94ab2110ffcfd408	-
docs/discord-compatibility.md	modified	27	6	complete-lines	443cd1ce19889d27	-
docs/performance.md	modified	162	0	complete-lines	972b6a4012eaaba2	-
docs/pr-evidence/emoticon-review/README.md	added	57	0	complete-lines	442c71f4e96d1720	-
docs/pr-evidence/emoticon-review/after.png	added	0	0	missing	-	-
docs/pr-evidence/emoticon-review/before.png	added	0	0	missing	-	-
docs/pr-evidence/emoticon-review/benchmark.json	added	170	0	complete-lines	2ce1723c068e8974	-
docs/pr-evidence/emoticon-review/benchmark.py	added	40	0	complete-lines	03c3d7fbd9c70699	-
docs/pr-evidence/emoticon-review/capture-hooks.py	added	66	0	complete-lines	b07a316177c9ee50	-
docs/pr-evidence/emoticon-review/measurements.json	added	40	0	complete-lines	899be076a2f30347	-
docs/pr-evidence/video-8k-resolution/README.md	added	142	0	complete-lines	d19bd89fb34c7e50	-
docs/pr-evidence/video-8k-resolution/camera-after.png	added	0	0	missing	-	-
docs/pr-evidence/video-8k-resolution/camera-before.png	added	0	0	missing	-	-
docs/pr-evidence/video-8k-resolution/camera-narrow-light-after.png	added	0	0	missing	-	-
docs/pr-evidence/video-8k-resolution/measurements.json	added	212	0	complete-lines	11c20a06cdaf94a1	-
docs/pr-evidence/video-8k-resolution/native-build-metadata.json	added	66	0	complete-lines	0047d0d25783d7bf	-
docs/pr-evidence/video-8k-resolution/prepare-preview.py	added	31	0	complete-lines	1465564d9d57afc8	-
docs/pr-evidence/video-8k-resolution/screen-after.png	added	0	0	missing	-	-
docs/pr-evidence/video-8k-resolution/screen-before.png	added	0	0	missing	-	-
docs/pr-evidence/video-8k-resolution/screen-narrow-light-after.png	added	0	0	missing	-	-
docs/pr-evidence/video-8k-resolution/verification.json	added	39	0	complete-lines	83311b3b26ecd9f3	-
docs/pr-evidence/video-driver-detection/README.md	added	95	0	complete-lines	5cddb6eadb64f7e4	-
docs/pr-evidence/video-driver-detection/after.png	added	0	0	missing	-	-
docs/pr-evidence/video-driver-detection/before-fixture.rs	added	18	0	complete-lines	5af373240eece6df	-
docs/pr-evidence/video-driver-detection/before.png	added	0	0	missing	-	-
docs/pr-evidence/video-driver-detection/build-identities.json	added	594	0	complete-lines	f31efda9e24842dc	-
docs/pr-evidence/video-driver-detection/driver-fixture.rs	added	43	0	complete-lines	892663726f58521d	-
docs/pr-evidence/video-driver-detection/encoder-test-after.png	added	0	0	missing	-	-
docs/pr-evidence/video-driver-detection/measure-scans.py	added	88	0	complete-lines	780cdbec8c676673	-
docs/pr-evidence/video-driver-detection/measurements.json	added	511	0	complete-lines	2bf820063678d17f	-
docs/pr-evidence/video-driver-detection/narrow-light-after.png	added	0	0	missing	-	-
docs/pr-evidence/video-driver-detection/narrow-light-before.png	added	0	0	missing	-	-
docs/pr-evidence/video-driver-detection/prepare-preview.py	added	21	0	complete-lines	e4c168835ac8d698	-
docs/pr-evidence/video-driver-detection/sample-native.py	added	78	0	complete-lines	66534126b260a64c	-
docs/pr-evidence/video-driver-detection/scan-build-identities.json	added	379	0	complete-lines	fd88341a46ce4c26	-
docs/pr-evidence/video-driver-detection/unknown-after.png	added	0	0	missing	-	-
docs/pr-evidence/video-gpu-routing/README.md	added	136	0	complete-lines	00166d920f88a440	-
docs/pr-evidence/video-gpu-routing/encoder-bench.c	added	53	0	complete-lines	bbd9ad84f3647312	-
docs/pr-evidence/video-gpu-routing/measure-encoder.py	added	80	0	complete-lines	428dac4612478651	-
docs/pr-evidence/video-gpu-routing/measurements.json	added	196	0	complete-lines	0cb08bce7a31d9d5	-
docs/pr-evidence/video-gpu-routing/native-library-sizes.json	added	18	0	complete-lines	16f8849a8099ced8	-
docs/pr-evidence/video-gpu-routing/verification.json	added	571	0	complete-lines	ed6d9d6b15fc2b5d	-
docs/pr-evidence/video-hardware-capabilities/prepare-preview.py	modified	5	0	complete-lines	70a4d7efde4f7599	-
docs/storage-policy.md	modified	6	0	complete-lines	2133dc0fc4a40501	-
docs/voice.md	modified	127	60	complete-lines	8387397b5b34cd43	-
nix/package.nix	modified	7	1	complete-lines	7710a2334c96aae5	-
packaging/ffmpeg/README.md	modified	36	14	complete-lines	d00acd7a964edd4f	-
packaging/ffmpeg/test_bundle.py	modified	46	4	complete-lines	41c9a794b03c8ed6	-
packaging/flatpak/cz.viceverse.serein.json	modified	6	0	complete-lines	bd70246e9fdae19e	-
packaging/flatpak/test_build.py	modified	4	1	complete-lines	fbf8ad1996b37f85	-
scripts/build-ffmpeg.py	modified	166	5	complete-lines	874d6b5ada026844	-
```

### PR 12 page 2

rows=43; complete-lines=40; partial-lines=0; missing=3

```tsv
crates/ui/src/server_sounds.rs	added	1256	0	complete-lines	7eec2c6866a30fee	-
crates/ui/src/timeline.rs	modified	29	12	complete-lines	f7139e3bb7b78365	-
crates/ui/src/video.rs	modified	75	69	complete-lines	fbb6f0578d9e2fcd	-
crates/ui/src/voice.rs	modified	488	23	complete-lines	219d9e585cc3c306	-
crates/ui/src/voice_messages.rs	added	343	0	complete-lines	13f5cce76324c540	-
docs/architecture.md	modified	19	2	complete-lines	f96ec957331f9bf7	-
docs/design.md	modified	2	0	complete-lines	ed6387ad64c55229	-
docs/discord-compatibility.md	modified	135	8	complete-lines	171d083cff70a4d0	-
docs/extension-sdk-actions.md	modified	105	1	complete-lines	2bf76d8f09bb9cbf	-
docs/extension-sdk-overview.md	modified	6	0	complete-lines	0b63266174462265	-
docs/extension-sdk-reference.md	modified	28	1	complete-lines	db26f753fcc876c2	-
docs/extension-sdk-troubleshooting.md	modified	23	5	complete-lines	1bcbb4868d6645a1	-
docs/extensions.md	modified	38	4	complete-lines	6eba25bbaf89a78a	-
docs/performance.md	modified	195	0	complete-lines	2ce389aaacc3e349	-
docs/platform-support.md	modified	13	1	complete-lines	531735aeeb3e5ae1	-
docs/pr-evidence/desktop-media-parity/README.md	added	112	0	complete-lines	b4321a42451c5c2e	-
docs/pr-evidence/desktop-media/README.md	added	11	0	complete-lines	12d041684a063764	-
docs/pr-evidence/desktop-media/after.png	added	0	0	missing	-	-
docs/pr-evidence/desktop-media/before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	76	3	complete-lines	69163d6e2fac106d	-
docs/voice.md	modified	228	3	complete-lines	9cfb915a381571a5	-
examples/extensions/README.md	modified	34	1	complete-lines	dce403ebe33b801a	-
extensions/Cargo.lock	modified	7	0	complete-lines	85b76fe128287472	-
extensions/Cargo.toml	modified	1	0	complete-lines	4741fe96b5466116	-
extensions/README.md	modified	5	0	complete-lines	f2a34be98eae132a	-
extensions/catalog.py	modified	1	1	complete-lines	29f3698454c14f66	-
extensions/plugins/README.md	modified	12	0	complete-lines	6ac3d8b7a8ba81c5	-
extensions/plugins/packages/voice-messages.serein-extension	added	1	0	missing	-	-
extensions/plugins/voice-messages/Cargo.toml	added	12	0	complete-lines	45101385af6f5205	-
extensions/plugins/voice-messages/README.md	added	36	0	complete-lines	9b796c1cb074d240	-
extensions/plugins/voice-messages/manifest.json	added	16	0	complete-lines	9e943c9e58b6baa7	-
extensions/plugins/voice-messages/src/lib.rs	added	201	0	complete-lines	13881c1b9a66bd31	-
extensions/sdk/src/lib.rs	modified	2	0	complete-lines	48e9977280abf187	-
extensions/sdk/src/manifest.rs	modified	1	0	complete-lines	37457bfc1d44466c	-
extensions/sdk/src/voice_messages.rs	added	51	0	complete-lines	0891bb12745c85ac	-
extensions/test_catalog.py	modified	2	0	complete-lines	6a75a3d54eeea912	-
fuzz/README.md	modified	3	0	complete-lines	1f0d622e6e1c261b	-
fuzz/fuzz_targets/decode.rs	modified	17	0	complete-lines	d72b044e463d9353	-
fuzz/seeds/decode/soundboard-defaults.json	added	1	0	complete-lines	d0444bdc678bb830	-
fuzz/seeds/decode/soundboard-effect.json	added	1	0	complete-lines	a6f1d994abaa8372	-
fuzz/seeds/decode/soundboard-guild.json	added	1	0	complete-lines	b615b8163330e22a	-
packaging/ffmpeg/README.md	modified	4	0	complete-lines	141027898b5e6191	-
scripts/compare-replay.py	added	139	0	complete-lines	668d657f74832988	-
```

### PR 20 page 2

rows=65; complete-lines=54; partial-lines=0; missing=11

```tsv
crates/ui/locales/zh-CN/main.ftl	modified	50	0	complete-lines	4368065546da4eaf	-
crates/ui/locales/zh-TW/main.ftl	modified	50	0	complete-lines	af09bfe1c3942062	-
crates/ui/src/account_badge.rs	modified	2	0	complete-lines	9c052aa7f2877a81	-
crates/ui/src/archives.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/ui/src/attachments.rs	modified	143	62	complete-lines	2e945b01898d596c	-
crates/ui/src/attachments/context_tests.rs	modified	67	19	complete-lines	fdedb87f41760470	-
crates/ui/src/avatars.rs	modified	29	13	complete-lines	0c8f2d4ad26febdb	-
crates/ui/src/categories.rs	modified	191	20	complete-lines	fcadd082167df399	-
crates/ui/src/composer_text.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/ui/src/embeds.rs	modified	13	5	complete-lines	af9a681d87ab8bfc	-
crates/ui/src/emoji.rs	modified	11	3	complete-lines	1558869a57b7670d	-
crates/ui/src/emoji_picker.rs	modified	37	4	complete-lines	7a834d6d58908b95	-
crates/ui/src/forum.rs	modified	81	9	complete-lines	d11498eee014db93	-
crates/ui/src/gif_favorite_tests.rs	modified	6	1	complete-lines	50e4e631125b3610	-
crates/ui/src/icons.rs	modified	35	0	complete-lines	95fa5e4242df34d1	-
crates/ui/src/inbox.rs	modified	5	1	complete-lines	0f2d3e2da4be647a	-
crates/ui/src/lib.rs	modified	144	37	complete-lines	5165ed1d8dda853d	-
crates/ui/src/local_time.rs	modified	110	19	complete-lines	47f159fbe032e00b	-
crates/ui/src/local_time/zone.rs	added	510	0	complete-lines	e1d4f0ed65472c37	-
crates/ui/src/markdown.rs	modified	49	0	complete-lines	a1244064a563b063	-
crates/ui/src/mentions.rs	modified	504	42	complete-lines	6da01028ad1df6c6	-
crates/ui/src/message_menu.rs	added	1150	0	complete-lines	215415bebae40afe	-
crates/ui/src/notifications.rs	modified	18	12	complete-lines	2b2120b0abecee82	-
crates/ui/src/profile_edit.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/ui/src/profiles.rs	modified	5	0	complete-lines	a1eb2e2e02c2b935	-
crates/ui/src/reactions.rs	modified	57	14	complete-lines	951b6beed78f30a8	-
crates/ui/src/scroll.rs	modified	1125	21	complete-lines	60aad8b97b2156a8	-
crates/ui/src/search.rs	modified	3	0	complete-lines	5566266f7effc489	-
crates/ui/src/search_navigation_tests.rs	modified	2	2	complete-lines	68a3eeb6d90057a8	-
crates/ui/src/server_admin.rs	modified	2	7	complete-lines	b767d8683d91289a	-
crates/ui/src/server_integrations.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/ui/src/server_settings.rs	modified	1	0	complete-lines	ab7f47120ad955a5	-
crates/ui/src/settings.rs	modified	204	4	complete-lines	350a35c57416ef42	-
crates/ui/src/switcher.rs	modified	1	0	complete-lines	40e4641f575c7e76	-
crates/ui/src/timeline.rs	modified	1015	220	complete-lines	0037d8ef107e2d5b	-
crates/ui/src/typing.rs	modified	4	0	complete-lines	49865034b10d90e5	-
crates/ui/src/user_menu.rs	modified	49	44	complete-lines	120429c6ac78ec32	-
crates/ui/src/voice.rs	modified	9	1	complete-lines	70fcdf04eb08ef80	-
docs/design.md	modified	28	0	complete-lines	4aec778486c7eeaa	-
docs/discord-compatibility.md	modified	44	0	complete-lines	67a480791f20983d	-
docs/extensions.md	modified	1	1	complete-lines	2f12ce9341fa2c15	-
docs/performance.md	modified	414	0	complete-lines	6654bead0e4f8efa	-
docs/platform-support.md	modified	14	0	complete-lines	1c26b4b33d768e3b	-
docs/pr-evidence/conversation-qol/README.md	added	279	0	complete-lines	86174cb286c0a37e	-
docs/pr-evidence/conversation-qol/after-conversation.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-qol/after-image.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-qol/after-language.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-qol/after-link.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-qol/before-conversation.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-qol/before-image.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-qol/before-language.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-qol/before-link.png	added	0	0	missing	-	-
docs/pr-evidence/conversation-qol/measurements.json	added	6700	0	missing	-	-
docs/storage-policy.md	modified	40	3	complete-lines	be512d471066b46c	-
fuzz/README.md	modified	3	0	complete-lines	ddf359ecf545decb	-
fuzz/fuzz_targets/decode.rs	modified	12	0	complete-lines	719fbcdad3e7a14a	-
fuzz/fuzz_targets/state_transitions.rs	modified	77	4	complete-lines	4ae2879f6f035f36	-
fuzz/seeds/decode/message-reply-preview	added	0	0	missing	-	-
fuzz/seeds/decode/reaction-frecency	added	1	0	complete-lines	5f43f11fede8dae9	-
fuzz/seeds/decode/report-menu	added	1	0	complete-lines	c15d1da2c03a2c11	-
fuzz/seeds/state_transitions/reply-navigation	added	0	0	missing	-	-
scripts/compare-replay.py	modified	15	5	complete-lines	a4d98ad3438c0b45	-
scripts/profile-native-ui.py	added	237	0	complete-lines	b4fcd87a42bad2a6	-
vendor/egui-wgpu/SEREIN-PATCH.md	modified	5	0	complete-lines	d13062ed39c5cbeb	-
vendor/egui-wgpu/src/renderer.rs	modified	201	9	complete-lines	6c12c23173c9c617	-
```

### PR 21 page 2

rows=6; complete-lines=5; partial-lines=0; missing=1

```tsv
fuzz/fuzz_targets/decode.rs	modified	26	0	complete-lines	7f2040fc6ade2107	-
fuzz/fuzz_targets/state_transitions.rs	modified	61	3	complete-lines	ac3857ab30964b11	-
fuzz/seeds/decode/channel-preferences	added	1	0	complete-lines	0717fd49f8035b47	-
fuzz/seeds/decode/server-incident	added	1	0	complete-lines	2621b569718a5e9c	-
fuzz/seeds/state_transitions/channel-preferences	added	0	0	missing	-	-
scripts/profile-native-ui.py	modified	24	3	complete-lines	9c2bfe0053857659	-
```

### PR 33 page 2

rows=49; complete-lines=44; partial-lines=0; missing=5

```tsv
crates/ui/locales/cs/main.ftl	modified	55	1	complete-lines	c843b344503d2819	-
crates/ui/locales/de/main.ftl	modified	55	1	complete-lines	39e40cd1f0888076	-
crates/ui/locales/en-US/main.ftl	modified	56	2	complete-lines	ced3701ed7c1f73c	-
crates/ui/locales/es/main.ftl	modified	55	1	complete-lines	dd6636879696b638	-
crates/ui/locales/fr/main.ftl	modified	55	1	complete-lines	8e2595b168fc59e0	-
crates/ui/locales/it/main.ftl	modified	55	1	complete-lines	598853166f9f20e7	-
crates/ui/locales/ja/main.ftl	modified	55	1	complete-lines	ea09d457265ca429	-
crates/ui/locales/pl/main.ftl	modified	55	1	complete-lines	1abacd08a582b677	-
crates/ui/locales/pt-BR/main.ftl	modified	55	1	complete-lines	c0390d6536a38208	-
crates/ui/locales/ru/main.ftl	modified	55	1	complete-lines	b09da965a5061e8f	-
crates/ui/locales/tr/main.ftl	modified	55	1	complete-lines	003431964acad3e7	-
crates/ui/locales/zh-CN/main.ftl	modified	55	1	complete-lines	84850efd76653abc	-
crates/ui/locales/zh-TW/main.ftl	modified	55	1	complete-lines	58974ea9a2fc6f8d	-
crates/ui/src/account_badge.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/ui/src/archives.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/ui/src/attachments.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/ui/src/avatars.rs	modified	3	0	complete-lines	384d3211ad7c11d9	-
crates/ui/src/categories.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/ui/src/command_permissions.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/ui/src/composer_text.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/ui/src/force_sync.rs	added	587	0	complete-lines	8659705a14235929	-
crates/ui/src/guild_folders.rs	modified	1	0	complete-lines	93ae48a2d05ad09c	-
crates/ui/src/lib.rs	modified	14	0	complete-lines	992768016cd120c8	-
crates/ui/src/markdown.rs	modified	3	0	complete-lines	c200746df8c48eb2	-
crates/ui/src/member_guide.rs	modified	1	0	complete-lines	5db525aeec455dec	-
crates/ui/src/mentions.rs	modified	51	0	complete-lines	0f6842d1202427b0	-
crates/ui/src/profile_edit.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/ui/src/profiles.rs	modified	5	0	complete-lines	9b26246568591fca	-
crates/ui/src/search.rs	modified	2	0	complete-lines	87c2b8387c3b06c7	-
crates/ui/src/server_integrations.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/ui/src/server_menu.rs	modified	26	0	complete-lines	716d1621d12bb9eb	-
crates/ui/src/settings.rs	modified	22	4	complete-lines	53e6fb9652834a74	-
crates/ui/src/switcher.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/ui/src/timeline.rs	modified	7	0	complete-lines	3d1183b137fbb74e	-
crates/ui/src/typing.rs	modified	6	0	complete-lines	51c534aa6ced97f9	-
crates/ui/src/view.rs	modified	1	0	complete-lines	f188911081afcddf	-
crates/ui/src/voice.rs	modified	1	0	complete-lines	ca6daf8f571f4648	-
crates/ui/tests/own_activity.rs	modified	1	0	complete-lines	5db525aeec455dec	-
docs/discord-compatibility.md	modified	70	0	complete-lines	28bfb2160a761a7c	-
docs/performance.md	modified	112	0	complete-lines	1e6290b0418d8819	-
docs/pr-evidence/force-sync/after-light-narrow.png	added	0	0	missing	-	-
docs/pr-evidence/force-sync/after.png	added	0	0	missing	-	-
docs/pr-evidence/force-sync/before-light-narrow.png	added	0	0	missing	-	-
docs/pr-evidence/force-sync/before.png	added	0	0	missing	-	-
docs/pr-evidence/force-sync/progress.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	70	0	complete-lines	abf73cb996ab6ffb	-
fuzz/fuzz_targets/decode.rs	modified	38	0	complete-lines	af889c7f2543b127	-
fuzz/fuzz_targets/state_transitions.rs	modified	41	3	complete-lines	a614e5a41c3a8e92	-
tools/replay-bench/src/main.rs	modified	1	0	complete-lines	5db525aeec455dec	-
```

### PR 37 page 2

rows=7; complete-lines=6; partial-lines=0; missing=1

```tsv
packaging/windows/install-notifications.ps1	modified	6	6	complete-lines	60d97788f71a9f2d	-
packaging/windows/installer.nsi	modified	21	19	complete-lines	9ac6515483f48e2b	-
packaging/windows/serein.png	modified	0	0	missing	-	-
packaging/windows/setup.ps1	modified	13	11	complete-lines	53ef7981b3143cf1	-
packaging/windows/test_installer.py	modified	30	4	complete-lines	33889e796126a40a	-
tools/generate-brand-assets.py	added	94	0	complete-lines	e869197dd5ef7329	-
tools/generate-icons.py	modified	1	1	complete-lines	093bb88764e2a34f	-
```

### PR 49 page 2

rows=64; complete-lines=61; partial-lines=0; missing=3

```tsv
crates/ui/src/server_sounds.rs	modified	2	2	complete-lines	70f76cb3530761f5	-
crates/ui/src/server_stickers.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/slash_commands.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/switcher.rs	modified	2	2	complete-lines	ea95de2b6a2975cd	-
crates/ui/src/theme_editor.rs	modified	1	1	complete-lines	4c8980d66333d4e4	-
crates/ui/src/thread_members.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/timeline.rs	modified	82	1	complete-lines	1ea7f55530c9e254	-
crates/ui/src/toasts.rs	modified	36	4	complete-lines	8e1283e2148826d2	-
crates/ui/src/updates.rs	modified	1	1	complete-lines	cb7fa497afc9b8e4	-
crates/ui/src/user_menu.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
crates/ui/src/video.rs	modified	56	1	complete-lines	9805df83e42d9fb8	-
crates/ui/src/view.rs	modified	158	94	complete-lines	f1286b6c08ad532f	-
crates/ui/src/voice.rs	modified	147	19	complete-lines	c5fda22f86be21e7	-
crates/ui/src/voice_messages.rs	modified	1	1	complete-lines	e64961b0e0fc7b84	-
deny.toml	modified	3	3	complete-lines	882a153a96da83b9	-
docs/design.md	modified	16	0	complete-lines	32795564633172db	-
docs/discord-compatibility.md	modified	62	1	complete-lines	1f4ade47beadb846	-
docs/platform-support.md	modified	3	2	complete-lines	4715d1bbfb318fba	-
docs/pr-evidence/signal-desk-full-pass/README.md	added	521	0	complete-lines	966b17861fad21a4	-
docs/pr-evidence/signal-desk-full-pass/conversation-narrow-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk-full-pass/forum-narrow-before.png	added	0	0	missing	-	-
docs/pr-evidence/signal-desk-full-pass/stage-narrow-before.png	added	0	0	missing	-	-
docs/storage-policy.md	modified	3	2	complete-lines	98993b674a3d7890	-
docs/threat-model.md	modified	5	7	complete-lines	b431e36237d4c2a9	-
nix/package.nix	modified	1	1	complete-lines	7a97172f54591e5e	-
packaging/linux/package.py	modified	1	0	complete-lines	6bde31b6d180e98c	-
packaging/linux/test_package.py	modified	2	2	complete-lines	09bd64ac3de969ed	-
scripts/capture-design-gallery.py	added	54	0	complete-lines	bdc27d2fb14313dc	-
tests/license-policy.cjs	modified	1	1	complete-lines	d3077435fe525f5b	-
tests/xtask-package.cjs	modified	6	0	complete-lines	5048fab137b4207f	-
tools/xtask/src/main.rs	modified	4	0	complete-lines	1ed82d02199c4271	-
vendor/davey/Cargo.toml	modified	2	2	complete-lines	e235fa18c7e71fde	-
vendor/davey/SEREIN-PATCH.md	modified	2	0	complete-lines	46c3469a610d7fe0	-
vendor/davey/src/signing_key_pair.rs	modified	3	4	complete-lines	1d5c0d4c75ceaaa6	-
vendor/hpke-rs-0.8/.cargo_vcs_info.json	added	6	0	complete-lines	fc7f2e2b0bba1ff2	-
vendor/hpke-rs-0.8/Cargo.toml	added	87	0	complete-lines	1cd27d5d340b8463	-
vendor/hpke-rs-0.8/Cargo.toml.orig	added	91	0	complete-lines	c2b2f2a9bb74e865	-
vendor/hpke-rs-0.8/LICENSE-MPL-2.0.txt	added	373	0	complete-lines	d80682b7fe67b9c9	-
vendor/hpke-rs-0.8/Readme.md	added	68	0	complete-lines	3f3d21e350f71ab9	-
vendor/hpke-rs-0.8/SEREIN-PATCH.md	added	3	0	complete-lines	33c7cdc274a0b0c9	-
vendor/hpke-rs-0.8/src/dh_kem.rs	added	201	0	complete-lines	b1420d023239362b	-
vendor/hpke-rs-0.8/src/kdf.rs	added	77	0	complete-lines	3c9bbce1767fe05b	-
vendor/hpke-rs-0.8/src/kem.rs	added	240	0	complete-lines	6710563e795a00b0	-
vendor/hpke-rs-0.8/src/lib.rs	added	1290	0	complete-lines	75ee23c195eb3d5c	-
vendor/hpke-rs-0.8/src/prelude.rs	added	5	0	complete-lines	b1e27d0675871837	-
vendor/hpke-rs-0.8/src/test_aead.rs	added	128	0	complete-lines	3c38d98e4fdec80d	-
vendor/hpke-rs-0.8/src/test_kdf.rs	added	26	0	complete-lines	65d9bd921467760b	-
vendor/hpke-rs-0.8/src/util.rs	added	49	0	complete-lines	6e882b1f47843f02	-
vendor/openmls_basic_credential/.cargo_vcs_info.json	added	6	0	complete-lines	8eb58cd2ad3f9975	-
vendor/openmls_basic_credential/Cargo.toml	added	63	0	complete-lines	f66f5d5dffe1a5d9	-
vendor/openmls_basic_credential/Cargo.toml.orig	added	24	0	complete-lines	5dc1e21750a12f8c	-
vendor/openmls_basic_credential/LICENSE	added	19	0	complete-lines	9262230d71e379bf	-
vendor/openmls_basic_credential/README.md	added	6	0	complete-lines	be15f3815834aba9	-
vendor/openmls_basic_credential/SEREIN-PATCH.md	added	7	0	complete-lines	f8b93d7fb9a5e5ac	-
vendor/openmls_basic_credential/src/lib.rs	added	197	0	complete-lines	8c2183ff3a5b42d6	-
vendor/openmls_rust_crypto/.cargo_vcs_info.json	added	6	0	complete-lines	be906ecc8ab550d9	-
vendor/openmls_rust_crypto/Cargo.toml	added	99	0	complete-lines	04cdc8c326700e12	-
vendor/openmls_rust_crypto/Cargo.toml.orig	added	37	0	complete-lines	729fa0e10876cc8f	-
vendor/openmls_rust_crypto/LICENSE	added	19	0	complete-lines	9262230d71e379bf	-
vendor/openmls_rust_crypto/README.md	added	13	0	complete-lines	71dc4a91866c42e2	-
vendor/openmls_rust_crypto/SEREIN-PATCH.md	added	7	0	complete-lines	70822e88a53e1182	-
vendor/openmls_rust_crypto/src/hmac.rs	added	31	0	complete-lines	dbac317666637118	-
vendor/openmls_rust_crypto/src/lib.rs	added	37	0	complete-lines	356340ab76bcd4b6	-
vendor/openmls_rust_crypto/src/provider.rs	added	457	0	complete-lines	8b6607d8cb162ed6	-
```

### PR 53 page 2

rows=47; complete-lines=46; partial-lines=0; missing=1

```tsv
crates/ui/src/keybinds.rs	modified	55	28	complete-lines	47ce9bf38719225d	-
crates/ui/src/lib.rs	modified	302	5	complete-lines	b05e767437996935	-
crates/ui/src/local_time.rs	modified	11	0	complete-lines	61ee6828b047d05b	-
crates/ui/src/local_time/zone.rs	modified	1	1	complete-lines	bbf4e624d7eb58af	-
crates/ui/src/member_guide.rs	modified	1	0	complete-lines	d941902cbbb9bf2c	-
crates/ui/src/mentions.rs	modified	7	0	complete-lines	57aca45a5277ec99	-
crates/ui/src/message_menu.rs	modified	50	1	complete-lines	9292b3216557af1e	-
crates/ui/src/mod_view.rs	modified	294	65	complete-lines	e7978e6f8941d2bd	-
crates/ui/src/moderation_bulk.rs	modified	10	5	complete-lines	759541bb04618dd6	-
crates/ui/src/notifications.rs	modified	103	39	complete-lines	bed0ef188b2d0cdf	-
crates/ui/src/owned_cosmetics.rs	modified	151	55	complete-lines	bd54142ae493ee8c	-
crates/ui/src/panels.rs	modified	313	22	complete-lines	7a429b8ffdf3ea81	-
crates/ui/src/pending.rs	modified	10	3	complete-lines	c7ef4a480ded51f3	-
crates/ui/src/profile_edit.rs	modified	17	9	complete-lines	3848086c5deb434b	-
crates/ui/src/profiles.rs	modified	5	2	complete-lines	6d418828c0fd9424	-
crates/ui/src/recovery_demo.rs	modified	13	34	complete-lines	452ac76579ddd240	-
crates/ui/src/registered_games.rs	modified	18	8	complete-lines	a61694a39bfe6019	-
crates/ui/src/screen.rs	modified	241	57	complete-lines	85c7fc83b1263542	-
crates/ui/src/search.rs	modified	397	138	complete-lines	3a2a6397ba817a8f	-
crates/ui/src/search_date_picker.rs	added	489	0	complete-lines	76366072967a0175	-
crates/ui/src/search_filters.rs	modified	122	90	complete-lines	a599b2767cd83b7c	-
crates/ui/src/server_access.rs	modified	241	48	complete-lines	32a4bcda60505b82	-
crates/ui/src/server_admin.rs	modified	61	28	complete-lines	3f8171f33dd14d0f	-
crates/ui/src/server_automod.rs	modified	53	25	complete-lines	499fb0bef8fbef43	-
crates/ui/src/server_integrations.rs	modified	105	0	complete-lines	bacb84817d1c7fab	-
crates/ui/src/server_menu.rs	modified	17	13	complete-lines	bc4c02bc069e5edc	-
crates/ui/src/server_moderation.rs	modified	259	38	complete-lines	d0f0f7bc41e530eb	-
crates/ui/src/server_notification_tests.rs	modified	10	2	complete-lines	cacaa65aa4b4d2e0	-
crates/ui/src/server_notifications.rs	modified	5	2	complete-lines	e885652968a1d825	-
crates/ui/src/server_settings.rs	modified	738	226	complete-lines	6a5c03f3cf7871a0	-
crates/ui/src/settings.rs	modified	11	6	complete-lines	06565022236ca5a4	-
crates/ui/src/timeline.rs	modified	59	11	complete-lines	f05ab8fe59b26f0c	-
crates/ui/src/timeline/row.rs	modified	3	1	complete-lines	8627de2358e0261f	-
crates/ui/src/title_bar_tests.rs	modified	15	23	complete-lines	fb4013a789b72b77	-
crates/ui/src/video.rs	modified	16	7	complete-lines	7d2eb6dade81a063	-
crates/ui/src/view.rs	modified	320	80	complete-lines	ef9313021a2da9e2	-
crates/ui/src/voice.rs	modified	2392	288	missing	-	-
crates/ui/tests/own_activity.rs	modified	1	0	complete-lines	d941902cbbb9bf2c	-
docs/design.md	modified	17	2	complete-lines	9bc9f8a2aa52a2f9	-
docs/desktop-parity.md	added	197	0	complete-lines	40e30f1447e5c476	-
docs/discord-compatibility.md	modified	85	1	complete-lines	13ac39933c2414a3	-
docs/platform-support.md	modified	3	2	complete-lines	9c48c8206c003b45	-
docs/storage-policy.md	modified	13	0	complete-lines	51d73909454e50ac	-
docs/voice.md	modified	24	11	complete-lines	c43652bfe90bb30d	-
scripts/capture-design-gallery.py	modified	1	1	complete-lines	7e52d1db468917b5	-
tools/replay-bench/src/main.rs	modified	1	0	complete-lines	d941902cbbb9bf2c	-
tools/tray-debug/src/main.rs	modified	1	0	complete-lines	2e1bfddec046ea36	-
```

## Follow-up aggregation (PR file coverage)

{"blocks":62,"prs":53,"rows":3065,"merged":2918,"open":147,"complete":2826,"partial":0,"missing":239,"mergedMissingText":4,"dupGroups":177,"dupExtra":254,"uncovered":58,"validationFailures":[]}

All PR page chains terminate with <100 records and no repeated filename within a PR. File records are PR-relative, not unique files or commit-level patches. PR list re-read: 53 records; #53 open head a9e551e4498f56c03e7017b66204707ea20b833f. #53 is excluded from merged-only coverage and fingerprint grouping. GitHub's 3,000-file PR cap is not reached by any observed PR. Exact changed_files metadata cross-check remains separate.

| PR | file records | complete-lines | omitted | partial |
|---|---:|---:|---:|---:|
| [#1](https://github.com/MCShotty/NuSerein/pull/1/files) | 137 | 133 | 4 | 0 |
| [#2](https://github.com/MCShotty/NuSerein/pull/2/files) | 1 | 1 | 0 | 0 |
| [#3](https://github.com/MCShotty/NuSerein/pull/3/files) | 43 | 34 | 9 | 0 |
| [#4](https://github.com/MCShotty/NuSerein/pull/4/files) | 39 | 35 | 4 | 0 |
| [#5](https://github.com/MCShotty/NuSerein/pull/5/files) | 41 | 38 | 3 | 0 |
| [#6](https://github.com/MCShotty/NuSerein/pull/6/files) | 161 | 147 | 14 | 0 |
| [#7](https://github.com/MCShotty/NuSerein/pull/7/files) | 14 | 13 | 1 | 0 |
| [#8](https://github.com/MCShotty/NuSerein/pull/8/files) | 45 | 43 | 2 | 0 |
| [#9](https://github.com/MCShotty/NuSerein/pull/9/files) | 70 | 68 | 2 | 0 |
| [#10](https://github.com/MCShotty/NuSerein/pull/10/files) | 51 | 49 | 2 | 0 |
| [#11](https://github.com/MCShotty/NuSerein/pull/11/files) | 49 | 47 | 2 | 0 |
| [#12](https://github.com/MCShotty/NuSerein/pull/12/files) | 143 | 139 | 4 | 0 |
| [#13](https://github.com/MCShotty/NuSerein/pull/13/files) | 51 | 49 | 2 | 0 |
| [#14](https://github.com/MCShotty/NuSerein/pull/14/files) | 75 | 71 | 4 | 0 |
| [#15](https://github.com/MCShotty/NuSerein/pull/15/files) | 46 | 44 | 2 | 0 |
| [#16](https://github.com/MCShotty/NuSerein/pull/16/files) | 80 | 74 | 6 | 0 |
| [#17](https://github.com/MCShotty/NuSerein/pull/17/files) | 13 | 9 | 4 | 0 |
| [#18](https://github.com/MCShotty/NuSerein/pull/18/files) | 31 | 26 | 5 | 0 |
| [#19](https://github.com/MCShotty/NuSerein/pull/19/files) | 32 | 29 | 3 | 0 |
| [#20](https://github.com/MCShotty/NuSerein/pull/20/files) | 165 | 154 | 11 | 0 |
| [#21](https://github.com/MCShotty/NuSerein/pull/21/files) | 106 | 75 | 31 | 0 |
| [#22](https://github.com/MCShotty/NuSerein/pull/22/files) | 28 | 28 | 0 | 0 |
| [#23](https://github.com/MCShotty/NuSerein/pull/23/files) | 76 | 35 | 41 | 0 |
| [#24](https://github.com/MCShotty/NuSerein/pull/24/files) | 62 | 58 | 4 | 0 |
| [#25](https://github.com/MCShotty/NuSerein/pull/25/files) | 2 | 2 | 0 | 0 |
| [#26](https://github.com/MCShotty/NuSerein/pull/26/files) | 25 | 25 | 0 | 0 |
| [#27](https://github.com/MCShotty/NuSerein/pull/27/files) | 42 | 40 | 2 | 0 |
| [#28](https://github.com/MCShotty/NuSerein/pull/28/files) | 47 | 45 | 2 | 0 |
| [#29](https://github.com/MCShotty/NuSerein/pull/29/files) | 47 | 41 | 6 | 0 |
| [#30](https://github.com/MCShotty/NuSerein/pull/30/files) | 39 | 37 | 2 | 0 |
| [#31](https://github.com/MCShotty/NuSerein/pull/31/files) | 51 | 51 | 0 | 0 |
| [#32](https://github.com/MCShotty/NuSerein/pull/32/files) | 49 | 49 | 0 | 0 |
| [#33](https://github.com/MCShotty/NuSerein/pull/33/files) | 149 | 144 | 5 | 0 |
| [#34](https://github.com/MCShotty/NuSerein/pull/34/files) | 47 | 44 | 3 | 0 |
| [#35](https://github.com/MCShotty/NuSerein/pull/35/files) | 27 | 21 | 6 | 0 |
| [#36](https://github.com/MCShotty/NuSerein/pull/36/files) | 5 | 5 | 0 | 0 |
| [#37](https://github.com/MCShotty/NuSerein/pull/37/files) | 107 | 85 | 22 | 0 |
| [#38](https://github.com/MCShotty/NuSerein/pull/38/files) | 55 | 50 | 5 | 0 |
| [#39](https://github.com/MCShotty/NuSerein/pull/39/files) | 14 | 14 | 0 | 0 |
| [#40](https://github.com/MCShotty/NuSerein/pull/40/files) | 8 | 8 | 0 | 0 |
| [#41](https://github.com/MCShotty/NuSerein/pull/41/files) | 4 | 4 | 0 | 0 |
| [#42](https://github.com/MCShotty/NuSerein/pull/42/files) | 1 | 1 | 0 | 0 |
| [#43](https://github.com/MCShotty/NuSerein/pull/43/files) | 23 | 23 | 0 | 0 |
| [#44](https://github.com/MCShotty/NuSerein/pull/44/files) | 37 | 37 | 0 | 0 |
| [#45](https://github.com/MCShotty/NuSerein/pull/45/files) | 41 | 39 | 2 | 0 |
| [#46](https://github.com/MCShotty/NuSerein/pull/46/files) | 44 | 44 | 0 | 0 |
| [#47](https://github.com/MCShotty/NuSerein/pull/47/files) | 12 | 12 | 0 | 0 |
| [#48](https://github.com/MCShotty/NuSerein/pull/48/files) | 90 | 81 | 9 | 0 |
| [#49](https://github.com/MCShotty/NuSerein/pull/49/files) | 164 | 159 | 5 | 0 |
| [#50](https://github.com/MCShotty/NuSerein/pull/50/files) | 53 | 51 | 2 | 0 |
| [#51](https://github.com/MCShotty/NuSerein/pull/51/files) | 91 | 88 | 3 | 0 |
| [#52](https://github.com/MCShotty/NuSerein/pull/52/files) | 85 | 82 | 3 | 0 |
| [#53](https://github.com/MCShotty/NuSerein/pull/53/files) | 147 | 145 | 2 | 0 |

### Repeated complete-line fingerprint candidates (177)

Same path, status, additions/deletions and whitespace-stripped changed-line FNV64. May be stacked PR, duplicated branch work, common change, or hash collision; no automatic semantic deduplication. Excludes open #53. 

```tsv
apps/desktop/examples/video_formats.rs	modified	48	11	8efdf7a62405a0c4	7,12
apps/desktop/src/video/fallback.rs	modified	7	4	8e4454f88385ebeb	7,12
apps/desktop/tests/fixtures/README.md	modified	9	1	f27a8ad2a5b481b8	7,12
crates/discord-gateway/src/recovery_tests.rs	modified	44	12	796fb6f62f978197	7,8,9,10,12,13,14,15
crates/platform/src/video/ffmpeg.rs	modified	364	2	2b0f720c7dee950c	7,12
crates/platform/src/video/video_decode_ffmpeg.c	modified	109	0	deacda6fe460f799	7,12
crates/platform/src/video/video_encode_ffmpeg.h	modified	8	0	31d20cb394957cbf	7,12
docs/platform-support.md	modified	13	1	531735aeeb3e5ae1	7,12
packaging/ffmpeg/README.md	modified	4	0	141027898b5e6191	7,12
.github/workflows/ci.yml	modified	32	0	b3a00441b4f6012f	9,10,11,12,13,14,15
apps/desktop/src/avatars.rs	modified	0	129	ea98baa0934b7f9e	9,10,11
scripts/compare-replay.py	added	139	0	668d657f74832988	9,10,11,13,14,15,12
README.md	modified	1	1	2ccae071945222cd	11,14
crates/client-core/src/server_moderation.rs	added	554	0	f291e9c5e0237448	11,14
crates/discord-api/src/server_moderation.rs	added	417	0	ed86b3bfa09433d7	11,14
crates/discord-protocol/src/automod.rs	added	135	0	5415a2a21b90ea55	11,14
crates/discord-protocol/src/moderation.rs	added	33	0	29a8f0c61638e1a2	11,14
crates/model/src/automod.rs	added	436	0	923070ae9cc13155	11,14
crates/model/src/moderation.rs	added	128	0	15597895824864fa	11,14
crates/model/src/permissions.rs	modified	1	0	1e8db73a6a4c3ed4	11,14
crates/ui/locales/cs/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/de/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/es/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/fr/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/it/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/ja/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/pl/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/pt-BR/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/ru/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/tr/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/zh-CN/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/locales/zh-TW/main.ftl	modified	71	0	32cf941cea6eea6e	11,14
crates/ui/src/server_automod.rs	added	687	0	1e6d636337b641b7	11,14
crates/ui/src/server_moderation.rs	added	427	0	b4f95efaed8f10c0	11,14
crates/ui/src/server_roles.rs	modified	1	0	136fc359e3c70994	11,14
docs/design.md	modified	8	0	f74bf4f340e3ac79	11,14
docs/performance.md	modified	107	0	3ce889c7f807f2a5	11,14
fuzz/README.md	modified	1	1	b47f5059f0d741be	11,14
fuzz/fuzz_targets/decode.rs	modified	12	0	86cd632db60c8041	11,14
fuzz/seeds/decode/automod-synthetic.json	added	1	0	95297f80ab96a9b2	11,14
fuzz/seeds/decode/bans-synthetic.json	added	2	0	722b11bf84511d30	11,14
Cargo.lock	modified	1	0	e4e4fe30c9586715	33,39
.github/workflows/ci.yml	modified	26	3	1ddd17a096afd563	49,51,52
.github/workflows/nix.yml	modified	1	1	1d3a840b526a923c	49,50
Cargo.toml	modified	4	2	3bd9cec9a9578ffa	49,50
apps/desktop/examples/profile_preview.rs	modified	115	69	073bd2be95212149	49,51,52
apps/desktop/src/main.rs	modified	1	112	755f2edaaf7cb075	49,51,52
apps/desktop/src/sign_in.rs	modified	9	3	c81d35c3f7333cb2	49,51,52
apps/desktop/src/voice.rs	modified	28	17	553dd07a4d6c4a35	49,51
assets/licenses/dependencies/PROVENANCE.md	modified	7	0	408106d3e8a2f475	49,50
assets/licenses/dependencies/overrides.json	modified	4	4	7327bd5fcf5f5a9b	49,50
crates/discord-gateway/src/voice.rs	modified	19	0	0f48f9393eba267e	49,51
crates/discord-voice/Cargo.toml	modified	1	1	a3bcca08b5e36183	49,50
crates/discord-voice/README.md	modified	2	2	7ce5fdb58ce322be	49,50
crates/discord-voice/src/lib.rs	modified	1	3	7bb000a31995d157	49,50
crates/discord-voice/src/test_hpke.rs	added	56	0	7c0ebe0438b43e7f	49,50
crates/discord-voice/src/test_stream.rs	modified	29	6	3347fc9b7cfa98d9	49,51
crates/discord-voice/src/transport.rs	modified	91	32	a30c9bdb4dd17fba	49,51
crates/extensions/Cargo.toml	modified	1	1	717867e28ed3b9dc	49,51,52
crates/test-support/src/lib.rs	modified	113	0	caa483f07f3ad9f5	49,51,52
crates/ui/locales/cs/main.ftl	modified	3	1	f5e76d406f40e81a	49,51
crates/ui/locales/de/main.ftl	modified	3	1	49da5eb45112161e	49,51
crates/ui/locales/es/main.ftl	modified	3	1	d8e197d70ce15387	49,51
crates/ui/locales/fr/main.ftl	modified	3	1	84eb8d2f9a5494b3	49,51
crates/ui/locales/it/main.ftl	modified	3	1	3d7d5814b31774d8	49,51
crates/ui/locales/ja/main.ftl	modified	3	1	316c41b7b9b50062	49,51
crates/ui/locales/pl/main.ftl	modified	3	1	85a9df1b1b5881ef	49,51
crates/ui/locales/pt-BR/main.ftl	modified	3	1	36d1a52c86211107	49,51
crates/ui/locales/ru/main.ftl	modified	3	1	0e933a65a58c0c02	49,51
crates/ui/locales/tr/main.ftl	modified	3	1	8b5a7c6212080769	49,51
crates/ui/locales/zh-CN/main.ftl	modified	3	1	f2c39dbafb68da0f	49,51
crates/ui/locales/zh-TW/main.ftl	modified	3	1	7807b2901b53721f	49,51
crates/ui/src/account_settings.rs	modified	2	2	3cda9260079a5475	49,51,52
crates/ui/src/archives.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/browse_channels.rs	modified	1	1	bf758caf045c9b9c	49,51,52
crates/ui/src/categories.rs	modified	3	1	f583ec0fd72b0bdc	49,51
crates/ui/src/channel_menu.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/channel_permissions.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/command_permissions.rs	modified	2	2	1944fd1a51a19bfb	49,51,52
crates/ui/src/community.rs	modified	20	10	fb1420b46ae8049e	49,51,52
crates/ui/src/community_admin.rs	modified	2	2	70f76cb3530761f5	49,51,52
crates/ui/src/contact_editor.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/design.rs	modified	110	55	1bccb3d8c90ddc4a	49,51,52
crates/ui/src/design/busy.rs	added	89	0	9be08c80269b823d	49,51,52
crates/ui/src/dialog.rs	modified	1	1	3e969d1d32986429	49,51,52
crates/ui/src/emoji_picker.rs	modified	2	2	2b7874126e86fa79	49,51,52
crates/ui/src/extensions_ui.rs	modified	1	1	a4861ddfd7171e84	49,51,52
crates/ui/src/fonts.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/friends.rs	modified	5	1	346b31e3d832b30c	49,51,52
crates/ui/src/group_members.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/icons.rs	modified	14	5	e1d889e29b8e230d	49,51
crates/ui/src/inbox.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/member_guide.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/message_menu.rs	modified	2	1	a261deb2b4b5fd64	49,51,52
crates/ui/src/mfa.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/mod_view.rs	modified	5	5	7945bd941f6275d3	49,51,52
crates/ui/src/onboarding.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/owned_cosmetics.rs	modified	1	1	101f8684585de096	49,51,52
crates/ui/src/privacy_settings.rs	modified	1	1	4c8980d66333d4e4	49,51,52
crates/ui/src/profile_edit.rs	modified	3	3	621c9f8bfcd0c83c	49,51,52
crates/ui/src/profiles.rs	modified	3	3	a359284d65d9acc6	49,51,52
crates/ui/src/reactions.rs	modified	2	2	70f76cb3530761f5	49,51,52
crates/ui/src/reading.rs	modified	58	0	7dca782151a4d5cd	49,51,52
crates/ui/src/registered_games.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/server_access.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/server_admin.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/server_audit_log.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/server_automod.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/server_integrations.rs	modified	2	2	70f76cb3530761f5	49,51,52
crates/ui/src/server_invites.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/server_menu.rs	modified	3	2	89a299279b639877	49,51,52
crates/ui/src/server_moderation.rs	modified	1	1	e64961b0e0fc7b84	49,51,52
crates/ui/src/server_profile.rs	modified	1	1	4c8980d66333d4e4	49,51,52
crates/ui/src/server_roles.rs	modified	3	3	9f341e3a152fb0c6	49,51,52
crates/ui/src/server_settings.rs	modified	24	10	74f75851fb216534	49,51,52
deny.toml	modified	3	3	882a153a96da83b9	50,49
docs/threat-model.md	modified	5	7	b431e36237d4c2a9	50,49
nix/package.nix	modified	1	1	7a97172f54591e5e	50,49
packaging/linux/package.py	modified	1	0	6bde31b6d180e98c	50,49
packaging/linux/test_package.py	modified	2	2	09bd64ac3de969ed	50,49
tests/license-policy.cjs	modified	1	1	d3077435fe525f5b	50,49
tests/xtask-package.cjs	modified	6	0	5048fab137b4207f	50,49
tools/xtask/src/main.rs	modified	4	0	1ed82d02199c4271	50,49
vendor/davey/Cargo.toml	modified	2	2	e235fa18c7e71fde	50,49
vendor/davey/SEREIN-PATCH.md	modified	2	0	46c3469a610d7fe0	50,49
vendor/davey/src/signing_key_pair.rs	modified	3	4	1d5c0d4c75ceaaa6	50,49
vendor/hpke-rs-0.8/.cargo_vcs_info.json	added	6	0	fc7f2e2b0bba1ff2	50,49
vendor/hpke-rs-0.8/Cargo.toml	added	87	0	1cd27d5d340b8463	50,49
vendor/hpke-rs-0.8/Cargo.toml.orig	added	91	0	c2b2f2a9bb74e865	50,49
vendor/hpke-rs-0.8/LICENSE-MPL-2.0.txt	added	373	0	d80682b7fe67b9c9	50,49
vendor/hpke-rs-0.8/Readme.md	added	68	0	3f3d21e350f71ab9	50,49
vendor/hpke-rs-0.8/SEREIN-PATCH.md	added	3	0	33c7cdc274a0b0c9	50,49
vendor/hpke-rs-0.8/src/dh_kem.rs	added	201	0	b1420d023239362b	50,49
vendor/hpke-rs-0.8/src/kdf.rs	added	77	0	3c9bbce1767fe05b	50,49
vendor/hpke-rs-0.8/src/kem.rs	added	240	0	6710563e795a00b0	50,49
vendor/hpke-rs-0.8/src/lib.rs	added	1290	0	75ee23c195eb3d5c	50,49
vendor/hpke-rs-0.8/src/prelude.rs	added	5	0	b1e27d0675871837	50,49
vendor/hpke-rs-0.8/src/test_aead.rs	added	128	0	3c38d98e4fdec80d	50,49
vendor/hpke-rs-0.8/src/test_kdf.rs	added	26	0	65d9bd921467760b	50,49
vendor/hpke-rs-0.8/src/util.rs	added	49	0	6e882b1f47843f02	50,49
vendor/openmls_basic_credential/.cargo_vcs_info.json	added	6	0	8eb58cd2ad3f9975	50,49
vendor/openmls_basic_credential/Cargo.toml	added	63	0	f66f5d5dffe1a5d9	50,49
vendor/openmls_basic_credential/Cargo.toml.orig	added	24	0	5dc1e21750a12f8c	50,49
vendor/openmls_basic_credential/LICENSE	added	19	0	9262230d71e379bf	50,49
vendor/openmls_basic_credential/README.md	added	6	0	be15f3815834aba9	50,49
vendor/openmls_basic_credential/SEREIN-PATCH.md	added	7	0	f8b93d7fb9a5e5ac	50,49
vendor/openmls_basic_credential/src/lib.rs	added	197	0	8c2183ff3a5b42d6	50,49
vendor/openmls_rust_crypto/.cargo_vcs_info.json	added	6	0	be906ecc8ab550d9	50,49
vendor/openmls_rust_crypto/Cargo.toml	added	99	0	04cdc8c326700e12	50,49
vendor/openmls_rust_crypto/Cargo.toml.orig	added	37	0	729fa0e10876cc8f	50,49
vendor/openmls_rust_crypto/LICENSE	added	19	0	9262230d71e379bf	50,49
vendor/openmls_rust_crypto/README.md	added	13	0	71dc4a91866c42e2	50,49
vendor/openmls_rust_crypto/SEREIN-PATCH.md	added	7	0	70822e88a53e1182	50,49
vendor/openmls_rust_crypto/src/hmac.rs	added	31	0	dbac317666637118	50,49
vendor/openmls_rust_crypto/src/lib.rs	added	37	0	356340ab76bcd4b6	50,49
vendor/openmls_rust_crypto/src/provider.rs	added	457	0	8b6607d8cb162ed6	50,49
Cargo.lock	modified	8	8	b3550f2ceb092003	51,52
THIRD_PARTY_NOTICES.md	modified	2	2	f37578f576f8690a	51,52
crates/ui/src/attachments.rs	modified	1	1	54050ffbb833f39a	51,52
crates/ui/src/lib.rs	modified	1	0	2de52ac4775ce781	51,52
crates/ui/src/panels.rs	modified	70	37	dc90e7b43b362075	51,52
crates/ui/src/server_sounds.rs	modified	2	2	70f76cb3530761f5	51,52,49
crates/ui/src/server_stickers.rs	modified	1	1	e64961b0e0fc7b84	51,52,49
crates/ui/src/slash_commands.rs	modified	1	1	e64961b0e0fc7b84	51,52,49
crates/ui/src/switcher.rs	modified	2	2	ea95de2b6a2975cd	51,52,49
crates/ui/src/theme_editor.rs	modified	1	1	4c8980d66333d4e4	51,52,49
crates/ui/src/thread_members.rs	modified	1	1	e64961b0e0fc7b84	51,52,49
crates/ui/src/toasts.rs	modified	36	4	8e1283e2148826d2	51,52,49
crates/ui/src/updates.rs	modified	1	1	cb7fa497afc9b8e4	51,52,49
crates/ui/src/user_menu.rs	modified	1	1	e64961b0e0fc7b84	51,52,49
crates/ui/src/video.rs	modified	1	1	5bb5e679feca33de	51,52
crates/ui/src/view.rs	modified	151	92	b6580b8fd7cd6218	51,52
crates/ui/src/voice.rs	modified	147	19	c5fda22f86be21e7	51,49
crates/ui/src/voice_messages.rs	modified	1	1	e64961b0e0fc7b84	51,52,49
docs/design.md	modified	16	0	32795564633172db	51,52,49
docs/pr-evidence/signal-desk-full-pass/README.md	added	521	0	966b17861fad21a4	51,52,49
scripts/capture-design-gallery.py	added	54	0	bdc27d2fb14313dc	51,52,49
```

### Final changed paths not represented by merged PR path/rename inventory (58)

These need standalone commit review; absence in PR inventory is not proof of an unmerged change. 

```text
apps/desktop/src/video/media.wgsl
assets/licenses/voice/dav1d-LICENSE.txt
assets/licenses/voice/tokio-tungstenite-LICENSE
crates/discord-voice/examples/voice_diagnostics.rs
crates/discord-voice/tests/native/video_amf_split_test.c
crates/model/src/registered_games.rs
crates/platform/src/system_theme.rs
docs/pr-evidence/pr567-conflict-resolution/measurements.json
docs/pr-evidence/responsive-ui/README.md
docs/pr-evidence/responsive-ui/friends-after.png
docs/pr-evidence/responsive-ui/friends-before.png
docs/pr-evidence/responsive-ui/measurements.json
docs/pr-evidence/responsive-ui/prepare-preview.py
docs/pr-evidence/responsive-ui/reply-after.png
docs/pr-evidence/responsive-ui/reply-before.png
docs/pr-evidence/responsive-ui/sample-native.py
docs/pr-evidence/responsive-ui/settings-after.png
docs/pr-evidence/responsive-ui/settings-before.png
docs/pr-evidence/runtime-bug-hunt/measurements.json
docs/pr-evidence/theme-command-timeout/README.md
docs/pr-evidence/theme-command-timeout/measurements.json
docs/pr-evidence/updater-resource-hunt/README.md
docs/pr-evidence/updater-resource-hunt/checks.log
docs/pr-evidence/updater-resource-hunt/measurements.json
docs/pr-evidence/updater-resource-hunt/updater-scope.py
docs/pr-evidence/video-encoding/README.md
extensions/catalog.json
tools/replay-bench/src/soak.rs
vendor/egui-wgpu/Cargo.toml
vendor/egui-wgpu/LICENSE-APACHE
vendor/egui-wgpu/LICENSE-MIT
vendor/egui-wgpu/src/capture.rs
vendor/egui-wgpu/src/egui.wgsl
vendor/egui-wgpu/src/lib.rs
vendor/egui-wgpu/src/setup.rs
vendor/egui-wgpu/src/texture_copy.wgsl
vendor/egui-wgpu/src/winit.rs
vendor/tokio-tungstenite/CHANGELOG.md
vendor/tokio-tungstenite/Cargo.toml
vendor/tokio-tungstenite/Cargo.toml.orig
vendor/tokio-tungstenite/LICENSE
vendor/tokio-tungstenite/README.md
vendor/tokio-tungstenite/SEREIN-PATCH.md
vendor/tokio-tungstenite/examples/README.md
vendor/tokio-tungstenite/examples/autobahn-client.rs
vendor/tokio-tungstenite/examples/autobahn-server.rs
vendor/tokio-tungstenite/examples/client.rs
vendor/tokio-tungstenite/examples/echo-server.rs
vendor/tokio-tungstenite/examples/interval-server.rs
vendor/tokio-tungstenite/examples/server-custom-accept.rs
vendor/tokio-tungstenite/examples/server-headers.rs
vendor/tokio-tungstenite/examples/server.rs
vendor/tokio-tungstenite/src/compat.rs
vendor/tokio-tungstenite/src/connect.rs
vendor/tokio-tungstenite/src/handshake.rs
vendor/tokio-tungstenite/src/lib.rs
vendor/tokio-tungstenite/src/stream.rs
vendor/tokio-tungstenite/src/tls.rs
```

### Omitted text-like changed patch records (4)

Inspect parent/child blobs or local Git for these. Binary/rename-only records not assumed inspected.

```tsv
23	apps/desktop/src/main.rs	modified	84	6117	missing
23	crates/client-core/src/lib.rs	modified	13	4824	missing
48	Cargo.lock	modified	681	654	missing
20	docs/pr-evidence/conversation-qol/measurements.json	added	6700	0	missing
```


## 上流コミット差分照合台帳（機械スクリーニング）

固定された上流288コミット。ハッシュはGit patch-idではなく、差分行の空白除去・ファイル名・statusを含むFNV64候補値。非マージ・全差分提供・非空のみ照合可能。空欄は未検証。

<!-- upstream-patch-ledger:start -->
```tsv
sha	parents	subject	status	files	complete	missing	partial	fingerprint
e60412215a2dcae837e8b41b2365cee80208ec5c	1	docs(issues): explain voice and frame diagnostic collection	scanned	2	2	0	0	6457a73a4589e766
54ddffc8092bc55b45b7d8918040e23c3a95c37b	1	fix(voice): play the leave cue when hanging up a joined call (#699)	scanned	2	2	0	0	99ec84a60eea5eca
e12117ed2df57e4e1ac742a6c61f9f9d2e71dc94	1	feat(voice): tap voice channel name label to switch to the channel (#707)	scanned	1	1	0	0	e9c64c5a6f2c376f
04f348092910a77cc317516b25577ad006cb708b	1	fix: repoint stale repo links & mentions (#708)	scanned	9	9	0	0	84dc1df42ba19437
10e4ed46788e3a9117d733df6f856cb49f2b772e	1	chore(extensions): pin catalog to 04f348092910	scanned	1	1	0	0	c76280822432c8dc
4e57079a047e398dc90e27a946a5206164f2c259	1	fix(ui): count yourself in the group DM member subtitle	scanned	1	1	0	0	822be8cd546f121d
1d688495ec1eda6e387044e88b94fd8e3853036b	1	feat(voice): play stream cues for remote Go Live and new viewers	scanned	13	12	1	0	
acafb4b957708d4db2e256f22c8a574920b9a182	1	fix(presence): show non-friend DM recipients' status from shared guilds (#700)	scanned	7	7	0	0	53e82d525bd1640a
c0033baa0738dd985129bd01a2c48be93bdf30e8	1	fix(audio): play M4A/AAC/FLAC attachments and stop buffering stalls (#703)	scanned	18	12	6	0	
aa5a691fdbc60e7404e0bfaec2cd403a2bffec89	1	feat(ui): let an opened avatar zoom down to its chip size (#678)	scanned	8	8	0	0	2ed2057809525e15
c75717c918004da741dce6de36c678aa1c60cbfb	1	build(flatpak): bump GNOME runtime to 51 and gtk4 to 0.11.5	scanned	6	6	0	0	f7b6ccd5a05a187e
044c1b34d1a68d9e9090f9f39e8d2f0c5c2cece4	1	fix(nix): keep bundled libopus symbols local to the executable (#712)	scanned	1	1	0	0	fe5d01fd96db731d
0164e129b174a9b464a82eff908f516508eca4c8	1	fix(voice): keep the camera preview alive and turn call errors into toasts	scanned	8	8	0	0	ade2eede8753082a
e2788f2cc588277f8b5437b2d7e96d304550d252	1	fix(tray): exit on system close while hidden and quit on Ctrl+Q	scanned	3	3	0	0	e3d56685b7df992a
825e8cfd9ab8b3b03b374c9e6fede8dd575f859c	1	fix(ui): redraw toasts as compact neutral cards	scanned	7	4	3	0	
2465d9d397b68d46a8cb725d09f02b2f45558347	1	test: prune low-signal tests and document test policy	scanned	85	85	0	0	eef9bde577122860
3d56e5fb696503f477ac1f2976046611890a8900	1	fix(badges): space detail cards and fill gaming badge progress	scanned	3	3	0	0	23a796be10d74d35
c2842aa762ca633e0ed4ba986c460a59ce6435fe	1	ci(release): build nightly releases every day	scanned	2	2	0	0	bcf583293c7c83af
18e557ef710840e22f8ddf5d38f1d6065a9de5a5	1	fix(locale): ru (#737)	scanned	1	1	0	0	cd755ef3c5645af3
27d13efbc090db23e83e69387f8c3e66ea0a4a92	1	fix(ui): soften themed borders at fractional scale (#738)	scanned	9	3	6	0	
38e46b8f5ec694002ef515fbc2d8dc69297e4f5f	1	fix(ui): fill count badges and LIVE pills with Discord's badge red (#704)	scanned	5	5	0	0	00b4c30115e27501
4af4624820858a66580626a6d4b2a95664e52634	1	ci(release): skip scheduled nightlies when HEAD is already released	scanned	1	1	0	0	455bcfc11b3c100b
ecc28458b9fbb1f062ae59efed1e84ebf03342c3	1	Fix/member list return visit (#762)	scanned	3	3	0	0	db101b12adeda99a
ecea65618d787a69393adf6e63e4fb0c8ac13267	1	fix(voice): wait for encoder teardown before exit and release the instance socket (#758)	scanned	9	9	0	0	a11bd3b3dcb687c3
b7e59b7d17c0f5f01afdf875708dfe58f8b6e0c6	1	feat(chat): shift-click a member to mention them (#756)	scanned	1	1	0	0	3fbab41179c016c1
c4949e847722a9d55e65e4b5342aec8e820f00c6	1	fix(desktop): accept CDN content length differing from attachment metadata (#744)	scanned	1	1	0	0	053d113f6d2be598
1b4733e639a0bb54af315284be22c3a10fe610a4	1	fix(channel-permissions): allow search interaction and channel-level overwrite editing (#748)	scanned	3	3	0	0	bbe9b7d99aa409c1
f46e820aeafb1d27683c797c13353267181284b0	1	fix(tray): close the window when a hide is not confirmed (#717)	scanned	3	3	0	0	40986ac36db9f397
6efa230aaa1e326184f58596865dce3dfbdb9ee0	1	fix(ui): persist collapsed message requests across restarts (#752)	scanned	4	4	0	0	6f265b5c8760e39a
b95db5cd34a21fcb55d2c18f8044438a4d82794b	1	fix(ui): render message attachments above link previews and embeds (#746)	scanned	2	2	0	0	6cd77c4a822d5d3c
905e9ba916f1f5d556a7b560b4f1fb52fe2bad0e	1	fix(audio): share compatible output selection for notification sounds (#745)	scanned	10	10	0	0	f8c35e63134288b1
41c1fbc60c0dafca067bb2e88e7240cadb45fa71	1	fix(client-core): reconcile read state on outbound send confirmation (#747)	scanned	3	3	0	0	8ccbf163a82644a2
54489bf99612278ade737e4b8d7d99d38a1c695a	1	feat(members): assign roles from the member context menu	scanned	40	40	0	0	be46aa37c3300f2e
caaf9baa3a5c0bd39f2b988541f78315cd8f8325	1	fix(members): keep the row highlighted while hovering its avatar	scanned	1	1	0	0	8a817aaa1f6689c7
4a450c1d6a22191cd8672a90dbdfe56b139b9e65	1	fix(profiles): wrap mutuals row so translations don't widen the card past its banner	scanned	1	1	0	0	26d5f2c1883d8cc8
d93a8415406f7f36de5dc8b14e12ad0fc7134bb4	1	fix(forums): match Discord's forum unread and sidebar thread rules (#765)	scanned	19	19	0	0	19d413e6d60c4624
2d0165bf4d30ab159244f1da3e07dcb210320b78	1	test: fix release CI failures in forum sidebar and gateway probe tests	scanned	2	2	0	0	09205ffd77f186a9
889b68f434cb574bdac4a72da8569db969888878	1	build(nix): move the Nix package under packaging/	scanned	5	4	1	0	
b32067e587c222602fb42667e50146a58e21967a	1	feat(profile-sidepanel): dock the profile beside one-to-one DMs (#766)	scanned	17	17	0	0	8f4f07c5c8626b34
140edd2cb3cf35cbb1b46ee5318d687029a3bbda	1	feat(messages): add a New Message picker to the DM list (#811)	scanned	25	24	1	0	
1b2f8942910436f9a488a0cf0f806776f02a074f	1	fix(accounts): keep the handle apart from the display name in the switcher (#809)	scanned	3	3	0	0	6c6987241bdc9f80
eba815ee978c2fa9f79bc727c0554dd692b8a70f	1	lang(fr): fix some verb in french (#861)	scanned	1	1	0	0	0c8a59ffdea4d0a1
d56fac165791546af650069a3d067725b180b62a	1	fix(tray): preserve maximization when showing hidden Windows windows (#860)	scanned	2	2	0	0	f521e7118ecfd70f
413670e5f445065a51e4576e710fd5eba75f75e4	1	fix(threads): recover existing thread on error 160004 (#843)	scanned	6	6	0	0	98cb4bef4da20324
5caf787a94a6f6a5d75cf94369b0f4ddf3872715	1	feat(presence): go idle after system inactivity (#859)	scanned	20	18	2	0	
8d7d186e2608918c94705f057a4abfbf028e5649	1	fix(voice): keep a live call through audio device loss and rejoin properly (#858)	scanned	5	5	0	0	7895bf52a77dc738
943fb35cf40f25a6a27dddf498549acf400e92c4	1	fix(voice): preserve the camera during Gateway resume (#844)	scanned	11	9	2	0	
7324812659771cd74a6bf36407e61be47cbf832a	1	fix(protocol): propagate live avatar updates from presence events (#842)	scanned	7	7	0	0	b184bcef3182f851
7b1a6fcb0a2f2db01123506001f0446abc5a4c07	1	feat(ui): open direct messages from the profile preview (#857)	scanned	20	17	3	0	
c369a2c380140b41527cbcdf5f805678020bcd03	1	feat(notifications): play push-to-talk activate and deactivate cues (#852)	scanned	25	21	4	0	
8d8d7a934c7c015204e68bc72e665db31f43f401	1	feat(keybinds): add user-defined custom bindings (#851)	scanned	30	28	2	0	
54512d29858864aa4e578b2e2cf4f1964689be0d	1	feat(diagnostics): add an opt-in bounded local log (#846)	scanned	41	39	2	0	
5aa2e4861435de656a93571679348a66151f9c1e	1	fix(ui): support symbol keys in shortcuts settings (#834)	scanned	2	2	0	0	cc7a2dfa1150894a
1beafe8444eccdfa1a2b6a60a4c2872ae632d745	1	fix(ci): resolve hotkeys clippy warnings and macos mkfifoat import (#863)	scanned	2	2	0	0	c597c80b64552079
805b0155426c6778879d2d7fdac82bd72ce74106	1	fix(ui): truncate long reply preview at word boundary with ellipsis (#836)	scanned	1	1	0	0	8bb533e7f64f29b2
8e0c4b8cb9a25ac4b78bd5826e60a8e68f585103	1	fix(protocol): support decoding and joining Group DM invite links (#839)	scanned	10	10	0	0	6b149dc1ee9f7f61
a81d0596ba9e554421f85ebd0c210eb45df7c723	1	fix(ui): do not highlight self-mentions as mentioning the viewer (#833)	scanned	2	2	0	0	a7882282634a1aa7
073ea4fa181c83dc531bee7da45d855be68f0ec3	1	fix(ui): add missing German translations and fall back to English (#837)	scanned	2	2	0	0	d88c67aac1341f74
039f81117a2e6dca83d9e7615f9a5afe314e682f	1	fix(ui): prevent button overlap and localize stats in server invite cards (#838)	scanned	2	2	0	0	852342c2f743b938
4df7f7a6808119ec2bc53e20ba4dfb766761f896	1	fix(ui): keep channel and DM rows highlighted while hovering their avatars (#769)	scanned	4	4	0	0	4f4d4f316f47afef
65d678e355983db788ee14e3e7a35e04b38ab9fb	1	fix(friends): accept requests Discord treats as strangers (#771)	scanned	2	2	0	0	c2a54e758bb2030c
7cd14efe2cd22b59ea8569fb858c6324b5c09a38	1	fix(typing): show the local friend nickname in the typing indicator (#808)	scanned	2	2	0	0	e58e773b152e448a
b0362558c715903511d0cc2ff80a8facd1aa5d40	1	fix(ui): support animated WebP in embeds and omit zero-byte labels (#841)	scanned	5	5	0	0	4edecf47cfce03d2
c7dc4f270ebfb4279911c18220336acc5767a552	1	fix(ui): dynamic width for voice live badge across locales (#832)	scanned	1	1	0	0	04128060a91148e2
ee9a746d365f267889a62f4eb1910b5a72aa701b	1	feat(typing): send typing indicators and show typing pills like Discord (#705)	scanned	19	13	6	0	
e8cd172f01f7cb0ad69f05e1d5ef4e931ae1e14d	1	fix(threads): open an unlisted thread from its chat link (#767)	scanned	8	8	0	0	3aa137b0479ca513
86b76630fa9ca69f054d966b72e99393dfb73402	1	fix(markdown): keep a run's row indent when it ends with a blank line (#830)	scanned	1	1	0	0	2044ff5fa1c64f77
b7eeb985caeca4170c3c172c9cc60e4020f019a2	1	fix(embeds): show the clip on video link cards without a picture (#831)	scanned	5	5	0	0	1405fb8e84cd21c8
f2d9509f8ecd893e71b6ff4a2c9e07632881e9e4	1	fix(ui): preserve full resolution for profile effect textures (#840)	scanned	3	3	0	0	4ec1490248d0c9e6
917548aea303af8f9e28366df4d5d69a688cfac5	1	fix(ui): format custom emoji tokens as names in reply preview (#835)	scanned	1	1	0	0	83cbad34c60a34ce
4089261a703e2a5340637ac1c9f4873f206ef6a5	1	fix(activity): match detectable games by executable basename (#754)	scanned	1	1	0	0	a10411c550ce2a7b
687ebee5f53e1faf93bc04d9de7a439c02fa712f	1	fix(presence): preserve encoded external artwork references (#867)	scanned	9	5	4	0	
23010ac7d4fa50afbed654d05b20a3d65617329a	1	feat(voice): stereo Opus mic at 510 kb/s CBR (#663)	scanned	2	2	0	0	99fe3d857e1bb9ed
6a0562b75a26926c95923269b522c18abe184457	1	perf(gpu): prefer a real GPU over a software rasterizer (#824)	scanned	3	3	0	0	f7f2afe0fce37950
9a13160e7cb07733650f9a14b84450dd4e237d84	1	feat(voice): add full Discord stream playback support, including Nitro (#743)	scanned	40	40	0	0	3a721c4b2000f20d
f0e4996cb464fecf2026a7e84651623a7596f494	1	fix(guild-folders): hide voice badge on collapsed folder when not in call (#768)	scanned	2	2	0	0	06b96aff8052d639
1bbc79ef5d8a550951b6aea5c38ac0acd7fcda08	1	feat(ui): dock the recipient's profile beside one-to-one DMs (#649)	scanned	19	17	2	0	
cbf5f544fb6ede833a668fe177abf6a2caaa2e76	1	docs(agents): require fresh review after PR updates (#870)	scanned	1	1	0	0	e238171d0c3c9ca0
7e71af5a21365f82550f8229e87cd803c72a4721	1	fix(ui): double-click the title bar to maximize on macOS and Linux	scanned	2	2	0	0	80cb40c61b07efd8
91ba644931553e0e6376a8a5414d9d19ffbbc896	1	fix(ui): show the last reply and connector in thread cards (#880)	scanned	10	8	2	0	
d57433c723b78fe92819aa885f3db1ff9183769b	1	fix(voice): play screen-share cues in private calls and on stop (#883)	scanned	15	14	1	0	
2b593b15576a47390b3d76cf23ce41e75426f1eb	1	fix(desktop): stop per-move repaints during Windows window drags (#893)	scanned	19	18	1	0	
37dd2a9716863b83061ffd5a616e421fb9d9e536	1	feat(voice): add 1440p and 2160p screen-share presets (#898)	scanned	5	5	0	0	169202d9c7bff1d1
6bc5ad82a94ae2b29ed6f980fc72e21f2702364e	1	fix(desktop): add a steady refresh rate setting for VRR displays (#891)	scanned	23	21	2	0	
8d5db0c189234a94eb93a5574389bd4e19abded4	1	fix(ui): filter small icons before the GPU samples them (#679)	scanned	4	4	0	0	d1244f510d5074c1
a0e72cccb0727142b0bbb40bdd6eaa897476c4ca	1	feat(screen): offer display quality and a sharp local preview (#687)	scanned	24	24	0	0	0ff5d64e035980a2
0c0a0587616717811abc0c09f955397e5269c3f5	1	feat(linux): add a GTK 4 style custom title bar	scanned	20	20	0	0	e621f225eec90a46
f94703bedc221692c5a99c1b36364e56756e78f3	1	feat(linux): round the corners of the custom title bar window	scanned	2	2	0	0	cdfd49313bd421e8
291fe1acc5a4dff6e44a8764ca0209aca48b9ae4	1	fix(linux): keep Wayland blur inside the rounded window	scanned	3	3	0	0	45fdb6ede8a554fb
7ecb7619db5281e0dd07b829374c60d48cca3047	1	feat(linux): show a monochrome tray icon	scanned	1	1	0	0	45ac48422c93cc94
b752e997d0f01d481762ac31047fe60319088f05	1	fix(ui): tighten reply and group spacing to match Discord	scanned	1	1	0	0	79665eea0bc4db77
4d753bf94038aed56f6a14cae6f63c804d4d6a69	1	fix(ui): widen message group gap so the hover toolbar clears the previous message	scanned	1	1	0	0	5274dcdf3cb29800
781c480c5658ee7a1959042847ee076c0a0866c1	1	fix(games): resolve manually added games to Discord applications	scanned	4	4	0	0	29f71cdcdfe695f2
a8e0c0001a74b7993c448f0ac0378b1188e076fa	1	fix(ui): send on Enter passed on by Korean IME after commit	scanned	1	1	0	0	418a93baca4f8aac
5c6a9b72b67043f513fc20955ff4c6eb7a9b996b	1	fix(ui): keep text field focus after context menu Paste and Select All	scanned	7	6	1	0	
3773f364b1faeb1fa9bb693832945ad54d9fcb7c	1	fix(clipboard): paste images on native Wayland without data-control	scanned	15	15	0	0	25fa5a49f83a1735
90fd2020af1802e8c6948b5846dfbebadf554071	1	fix(notifications): request macOS badge permission	scanned	3	3	0	0	8e2f1eebce0cef1c
9f7ce4b2fd4acd9f038e9097942c78737f932345	1	fix(timeline): align compact authors under a fixed-width time column	scanned	2	2	0	0	c884c69a6f2cbd97
4e11e93d36cb07ffc93ad2bb7bf859bfb648acfa	1	feat(ui): quieter sign-in and a first-run setup for common settings	scanned	22	22	0	0	cda7f165466a0fff
a53648156a5b4b4e75ad9dc59ca2f4b71a2992eb	1	test: update stale IME edit and setup preference expectations	scanned	2	2	0	0	346f840505c708cc
38e4d74dfed8a7d5b527d7c1aede053ba5a1d0a1	1	feat(emoji): frequently used emoji in the composer picker	scanned	2	2	0	0	0b9f7de25284df48
b9d2d68e2b6c3407066ec9dbcef4131f3af24f77	1	docs(readme): refresh the preview screenshot	scanned	1	0	1	0	
3b606451a8f1da203e26540a25c1297fbd643709	1	fix(voice): keep sign-in alive when the voice roster is over its bound	scanned	4	4	0	0	1ec7cc8749e34e23
e3553e5f03b02ac54f5604986da3c3126782d4c4	1	fix(session): skip the leave warning for drafts that survive a switch	scanned	1	1	0	0	96c5d21e6cc16154
8b3cd52d0f10baf02b6b05eb9d0b677c594a24e0	1	fix(composer): stop stacked actions clipping the draft's first line	scanned	1	1	0	0	cd827ab7face24ae
5aba94eaae628df8d4696152a17b820805ef18ad	1	feat(protocol): read and save the account's emoji frecency rankings	scanned	4	4	0	0	cc89cd6dae7c57ab
974f23e9d574bd930e5345a6714b71aaeafaacd6	1	feat(emoji): sync frequently used emoji and reactions with the account	scanned	11	11	0	0	b18cf56c9139e62f
8a857879e4542fc0ed1be4001f7c56fb6768912b	1	feat(voice): join a guild voice channel by double-clicking its row (#907)	scanned	3	3	0	0	e07a001bf77496f3
c4a5cd6443aa1ddebdcf2b4322c72273a5da3649	1	feat(ui): Discord-style select boxes everywhere	scanned	23	23	0	0	e2a01ee3ffc0bcb8
fd55d43b9260b3b3e547926c85a173dc9c4ba143	1	fix(voice): quieter device popups and settings	scanned	18	18	0	0	9a94253a39987192
12924d3b827a633c359d276c84d415cdc534b359	1	fix(composer): match the read-only bar to the composer's height	scanned	1	1	0	0	8cc163c5e0514a0c
e98189c9536170091d16ebe23e88b9e360d6f9d4	1	feat(setup): primary colour and a desktop step	scanned	3	3	0	0	f1c7907fc79bc5a9
1a5aca4b401c3a5c3b2eb43365eeeb9caddbd208	1	feat(cosmetics): a switch to hide server tags	scanned	6	6	0	0	10a7a2d24ab6ff29
058cdd9dbeb78201ad389b232ad7acb0416fbb41	1	fix(profiles): steady badge details and a bounded full profile	scanned	2	2	0	0	d862eaccbb4cf7e6
6204e24df763e0402458eaa977cfb1cd18cd64f5	1	feat(video): Discord-style player controls and 4K inline playback	scanned	7	7	0	0	b4d5c6a546e775c7
9ac52aaea564a54a9200a6e655b213884705cca0	1	feat(invites): Discord-style server and voice channel invite cards	scanned	11	11	0	0	6a2920a2b41f667e
77bdddaef6098dc05608e78281421bf1224f5070	1	fix(desktop): request the placement save wake from logic (#895)	scanned	4	4	0	0	0027b9cf0f313be6
6bf07ae87fb75dffe4a12c695bfd7c1b0ffd7729	1	test(video): expect 4K inline samples in the GStreamer bounds test	scanned	1	1	0	0	6d4934bdc9629467
354d033b31e89079e50c16684852fd2b039c225a	1	fix(video): scale high-resolution attachment sources for playback (#909)	scanned	12	11	1	0	
62df2c92f839c4329cc9e7d05052afa599a61bb5	1	fix(read-state): preserve pending reads across stale Gateway ACKs (#908)	scanned	7	7	0	0	d42d5a60484144cf
a3ae6385e84d1ad58c5ac04c58bfd026fd2d4352	1	fix(hotkeys): register host app ID before Wayland GlobalShortcuts session (#906)	scanned	2	2	0	0	ca6f574b18d9a0be
1d192c184b8d55d62fd8e31678fe31adaed4ad42	1	feat(composer): add silent and timestamp shortcuts (#911)	scanned	13	13	0	0	4e6c0fea148c120f
21872e4a3b9008c6cdcd591f50d66c2b56fec563	1	fix(emoji): keep picker search focus and return to the draft after a pick	scanned	2	2	0	0	037289fd8671ba2b
1a7a0979835a0166fafe4c80c838abb81b121c55	1	fix(voice): keep Linux screen shares flowing on Hyprland (#881)	scanned	2	2	0	0	799eac6ccbd12ea6
0e5bdd1d36a045b28f2bf3fca05b3f6d5b19c794	1	fix(viewer): Discord-style image viewer toolbar and immersive zoom	scanned	4	4	0	0	fdf59f0b6eb03ea3
ce612330748d8d44573ac3001addb71e7ec40330	1	feat(settings): add a graphics API picker (#910)	scanned	20	15	5	0	
d02aef70839cb167927dabeca1127763d48c166d	1	fix(memory): return freed glibc arena memory periodically on Linux	scanned	1	1	0	0	31bdcde2c3485c2d
93dd4dfe75dbdde20788ee496743dd2b2526a24d	1	feat(api): enable HTTP/2 and browser-shaped REST transport	scanned	5	5	0	0	9e7e7219565d255a
20ba31d883bb1f1ee99318cfe1b6816096f7387f	1	feat(extensions): give message actions the selected message's IDs (#926)	scanned	9	9	0	0	4edf985d02b89a44
21f8870b3849f24f9b0fb0bb17b9e3e272e2b93a	1	fix(ui): state unavailable startup data in a toast instead of a banner	scanned	1	1	0	0	2e312c1d23839aba
a9afd0900651bd56757704531d4f690792d1da16	1	fix(voice): share system audio on Windows builds before 20348	scanned	24	24	0	0	ba1b281f5be0533c
a3eaa79b746840ab33d4dc01edfcf5cc03731a1b	1	fix(voice): send reception reports and transport feedback for call video (#941)	scanned	2	2	0	0	e6b5e516eb5e95ac
ad88b4c20e62d4fb34aded3d903cb9bc4edd99a5	1	feat(search): add a context menu to search and pinned results (#929)	scanned	8	6	2	0	
2e932df4f79d439e93bdff9bba026c43cc0899ad	1	fix(ui): regrow font picker list after a search without matches (#925)	scanned	1	1	0	0	c90ea62b5d1bf171
b654f9d1f6e92dc79818ae911c195a0e9bf7183c	1	feat(extensions): add user, channel, server and role context-menu actions (#928)	scanned	40	38	2	0	
b1a5c95135ac5ed0354c5c0edc5917a380aaeeb1	1	fix(windows): Restore window drag under custom blurred caption (#611)	scanned	1	1	0	0	dc992a197eed6a8e
c028eee6cac2ff8c8ca5ab7e48d80ea6b69f1914	1	revert(voice): drop the whole-output Windows audio fallback	scanned	24	24	0	0	47d890d690e92229
1143a8e502dde9ac12913da5c0112171611131fc	1	fix(windows): support screen-share audio on Windows 10 builds before 20348 (#901)	scanned	23	23	0	0	6af778e6af80d7af
975f45adcab5c01de180d6ad2400832f3a8472d2	1	fix(voice): show participants in hidden voice channels (#947)	scanned	5	5	0	0	97aba5a934cbfe0f
90e35849ba9b1bd33d23d7dc5a74922de954b0cd	1	fix(ci): clear Windows Clippy lints and bump rusqlite for RUSTSEC-2026-0459	scanned	3	3	0	0	d9eed859b0c3e3c0
3abae434ebd9545fdbed044613653f917a27c19f	1	feat(ui): match Discord message actions and add safe extension tools (#937)	scanned	80	69	11	0	
830d15ffc627d80919fbaa8fa6bd996e645c9ef6	1	chore(extensions): pin catalog to 3abae434ebd9	scanned	1	1	0	0	b18c0ce7e21e9117
805b78b964542cd2e4bdd18f3a499d684c1822e5	1	build(toolchain): upgrade Rust to 1.99.1 and nixpkgs to Rust 1.99.1	scanned	19	19	0	0	f18dcb827483ecab
197f6caf9014a504b3624393ffe717fdbc9ed44c	1	build(deps): move egui to 0.37 main through a patched vendored fork	scanned	330	225	83	22	
9b92cc12d1bae386fe3d5d75d2afd7274d1694ae	1	fix(ui): lay out Arabic and Hebrew messages in logical order	scanned	22	22	0	0	f57226bf8a0a43e2
873c637c6e55e037de9f771c9d1ccc861c9ddc5e	1	fix(ui): render emoji from a color font when text fonts also have them	scanned	31	29	2	0	
440b62fc2e8c5975a28f57c89d2a4b432aba6c47	1	fix(deps): give right-to-left runs one glyph per char in the egui fork	scanned	4	4	0	0	31cc1841f204a847
225101801c7644a0b0cf06425fa348f425f24fd1	1	fix(ui): lay out Arabic and Hebrew drafts in the composer in reading order	scanned	4	4	0	0	9750a5c3cdf154a2
7ac78fef0235c09d27b4d8cb8c327cf670dd9911	1	fix(ui): colour Twemoji symbols in channel names like messages	scanned	2	2	0	0	245657b821c239fe
a236afc93d5ff2c87313a37c09ee4133118c4995	1	fix(deps): keep a label's wrap indentation across paragraphs in the egui fork	scanned	3	3	0	0	888dfefe8e7b30b3
df21b0ecb78c614f4176aad7816f766005042b64	1	fix(ui): stop message text after a channel chip overlapping a heading	scanned	1	1	0	0	39694e2bdb1a0e6f
3d2961c7e8e2e655c02222ffd0d4038746c7f477	1	fix(voice): elide long voice channel names (#949)	scanned	4	2	2	0	
74a18218e9cd1431b8cdfd87bb4b7d6c73def9fc	1	fix(ui): clip profile effects to the card's rounded corners	scanned	2	2	0	0	b62b6c366dca0557
8babeff999d61b8986379867e54511d320bf9e15	1	refactor(voice): keep remote decoder state in one record per participant	scanned	1	1	0	0	77562a9d2f71c39d
a7d57c6846c3eef41ecd8825b08bb413464b3309	1	 fix(ui): hide the hour in voice call time under an hour (#951)	scanned	3	1	2	0	
00f37de6c0306ad429f118d53498d30a79358151	1	feat(camera): add selectable 15/30 fps modes (#936)	scanned	20	18	2	0	
e1131feb28783314d55f31875b4084a465c4d1b0	1	fix(ci): build bundled AWS-LC under Nix and allow egui 0.37 fonts (#954)	scanned	2	2	0	0	a8f39269764bfc61
bd9a23365ec70d8a9ee1fcf81904c0973b43ac4e	1	feat(screen): offer every share quality like Discord, sized after the Linux picker (#945)	scanned	5	5	0	0	bdaa396d2f13eac5
1523357c2fce14b61903c5925796063dda9d6fb1	1	feat(extensions): let plugins switch on host-defined interface tweaks (#930)	scanned	41	39	2	0	
d06f8714706d833f99dc888fba19e563d5d97f04	1	fix(ui): pad voice rows and highlight the account card identity (#952)	scanned	8	3	5	0	
15365e1085cbac2f893b95c5dd88fd4d35dff924	1	fix(notifications): hide badges for muted DMs and group chats	scanned	2	2	0	0	6669aebbe38e95ff
6e6f18b0b292ee8b1583069e4b2665c386786b90	1	feat(voice): send 720p30 camera video with predicted frames (#939)	scanned	14	14	0	0	369ab7208ef53c7d
22efc317b33d71054a7d24cc658d6f1df500dd81	1	fix(transport): present one browser identity on every Discord connection (#904)	scanned	71	71	0	0	53783ea172db7076
322b64236e52eadcfaec72798493d9d78b54304d	1	perf(connection): overlap startup requests and identify with the remembered status	scanned	1	1	0	0	7d1c6d5861f262c0
d56bdf5dc2fe0c597760219bca9011ddbb4a7737	1	fix: spoiler, typing, shortcode and window-width issues	scanned	7	7	0	0	5f5167f2fea281a2
c9e8e5dfddb2af9adfa5bb5b7227528d34343986	1	ci: keep pull request runs to checks and tests (#964)	scanned	3	3	0	0	79fdc088291acf44
cf6a097eec9a83ebef6fc169bc982b08615d6614	1	fix(typing): keep merged DM typists within the eight-typist cap	scanned	1	1	0	0	a71376bc88d06eae
6ca305eca593fc17458684ba56703739aee4c3f7	1	fix(packaging): accept Fedora-based distributions in repository setup	scanned	2	2	0	0	ddecc71222aa4e5a
09bee5a069f15f3ec7cb617ef8dd8694ed10be31	1	fix(tray): let a session close of a hidden window exit in the logic pass	scanned	2	2	0	0	78ff0ff69732fb0b
dd528f1827c635e15f4f22ebb85f69f520983e22	1	docs(compat): describe the shared client identity instead of denying it (#977)	scanned	1	1	0	0	1914f5e41dad4547
5a11f95be9588e5b45cefdc2e019a1f8e4edde18	1	fix(tray): Advertise the host symbolic icon on Linux (#975)	scanned	1	1	0	0	ff2415e5a518cc3e
e727f2ffe7d1ca66caf4c039cb0e9a4e70ad7960	1	fix(timeline): keep the hover toolbar off right-aligned RTL text	scanned	1	1	0	0	6f9eb97ccbea2dad
0715e4b623e5bad84b303ea419fd8e8b99f9a54c	1	fix(desktop): keep attachment audio playing while the window is minimized (#974)	scanned	3	3	0	0	3be2e38c48cf7c34
36c3db1fc4535a63dcba0cce677b034f8f13f24d	1	feat(i18n): add Korean interface translations (#980)	scanned	3	2	1	0	
dad25e0848a8a4703b6b52ded12e36d67ecde49f	1	fix(network): correct attachment verification and stop blocked traffic retries (#978)	scanned	26	26	0	0	b5e50f98e9338929
b72c73f2480441b478942091141ef37c710d2573	1	feat(voice): show connection ping and RTT history (#982)	scanned	15	13	2	0	
8f6645d2142dfdb3c8126860e0c8db0cde4e1d4a	1	feat(desktop): offer the steady refresh rate when G-SYNC is detected (#970)	scanned	27	24	3	0	
418ca96e085f480fed030c2f86a6799ca4cb6abe	1	feat(ui): join a friend's voice channel from their profile (#971)	scanned	20	18	2	0	
acccd59e0d39d8d94133836cd8e6dab73c017ad4	1	feat(livestream): add ability to join livestream via preview, add current stream section and fix ui icons (#968)	scanned	18	12	6	0	
9f2fd70ea9f6376415b2f9e0901f6b2d02f9002f	1	fix(packaging): stop Linux packages pulling in a desktop environment	scanned	5	5	0	0	b92b15cace49a472
4dcf34bf73f6c2ec61b7d5cbed119833cc31377a	1	fix(auth): save logins to a private file only when no OS keyring exists	scanned	18	18	0	0	8ab1ce6930649e9b
171f116e8914083a225da81c853dda8fe29f8aa0	1	fix(profile): stop board games falling back to "Game <id>"	scanned	2	2	0	0	2a91635ae8c24d9d
5a1bb3d5070c6615d75a2ce0e7cfa439c2cfb75e	1	fix(windows): keep window corners square when visual styles are off	scanned	3	3	0	0	3cc68b1babadd036
905eb45737d941a2920bfbfd095c0d4fed685e8f	1	test(presence): poll the sync future without the futures macro	scanned	1	1	0	0	f83e8f895d807044
c3d09b7f00a4f3fd6c2be50118866cd390aace77	1	fix(auth): keep tokens out of plain files when a keyring exists	scanned	2	2	0	0	b942a835a36a6cda
5ab79d4b241387d91ce0295e11340bdc731aabc0	1	fix(auth): require confirmed keyring absence for the plaintext fallback	scanned	3	3	0	0	2c6b8cf9c83e1f6d
d81262eb1f7448e077d7da41873b0504e4f09165	1	fix(auth): decide keyring absence in one check, including KWallet	scanned	2	2	0	0	ab5b952d2f02e3b8
abef23ff3ecdb9fa8e40ebadf6773663829d1c5a	1	fix(network): refresh host identity and serialize rate-limit admission (#988)	scanned	7	7	0	0	62703f5f2362b875
536766bd10798b011b7ba35203d1c0ca2dd80a19	1	fix(auth): report which response ended an expired session	scanned	4	4	0	0	771993dd39896943
38b2fb63a53d21adb5419e2323c364c8ee59a38a	1	fix(auth): keep invite codes out of expiry route labels	scanned	1	1	0	0	eefc00a68d262a83
29a390ce212342fe5c566ae7bf10ce9067c55cfa	1	fix(captcha): solve challenges on the discord.com host	scanned	12	12	0	0	712c6ce9bbe2316d
134a4b02edf1905c3d7d31f74fa05cfecd749fe0	1	fix(ci): complete Korean catalog and bump rustix past RUSTSEC-2026-0486	scanned	3	3	0	0	275cd9677cfa7c5f
92c7712b8a52980785deaa72cbd465c34aa69bfc	1	feat(network): keep Discord's device state and warn before in-app captchas	scanned	27	27	0	0	804c67943a74b644
9f074dca20c4224fd6b954c0c9a1354caa7b7e40	1	fix(xtask): skip absent source folders in the cookie policy check	scanned	1	1	0	0	38ca58fd49fa65d4
0eaf77c57e238d71d36006a07e7ac2eefb57fb16	1	fix(voice): show channel user limits and stop failed joins blocking later calls	scanned	56	56	0	0	a82209339ea10e9e
500a232c568aa5560fc913cb8d9665bc32f80deb	1	feat(ui): timeout, kick and ban members from the user menu (#998)	scanned	31	27	4	0	
ccc0a8b0e153532667ff152b5284b33212bc0e28	1	fix(ui): order profile roles by server hierarchy (#1001)	scanned	7	5	2	0	
97779e0be04568c8160e01f6b436499808d2bc5c	1	fix(voice): start COSMIC screen shares with a CPU-scaled encoder (#1004)	scanned	3	3	0	0	17bf97a1832665c4
a81d41716d1eb9a8b44cea56015901aa3db2afc7	1	fix(composer): paste clipboard images up to 16 million pixels	scanned	2	2	0	0	46ba376c6c85db05
bedb57c0c8def62e736e8a4f03e0a5d248b22126	1	fix(storage): open the local store once per launch and reopen it after a failed open	scanned	2	2	0	0	24fcccba82f06e7d
f139b6da6def11c9d57910ba63a1b73df7949655	1	fix(fuzz): give the synthetic channel its user limit (#1018)	scanned	1	1	0	0	3f0502dcec6091f1
774c8bfd9b49286be770949e0d2b79657321bccf	1	fix(activity): match Windows games by full path, not bare image name (#1016)	scanned	4	4	0	0	b6d035d9755331a3
bf0c11fdd59d4f5659d7f5cee9147ace3bd4c396	1	feat(chat): add local blocked and ignored message filter (#994)	scanned	14	11	3	0	
facfabf3640a2e1ff9752443fcad1368f536d3d3	1	feat(extensions): add plugin details and native settings page (#1010)	scanned	6	4	2	0	
b5de505b3f7ebf49e7b4a79e424ca0958b1edaa4	1	feat(ui): add Browse Channels and Remove from Channel List (#1008)	scanned	34	30	4	0	
a0364204d24535b9e928a23b3da564869a6aef69	1	feat(ui): show loading skeletons instead of spinners and blank panels (#1007)	scanned	53	49	4	0	
05d4b33fc2e77e2e47d644ef031d21dc8bda2553	1	build(deps): update egui fork to upstream c61b45f6	scanned	126	126	0	0	fcf5d0e6fa03833d
b3cf08adf8079a54723ed8795cb9ac24618d3739	1	feat(model): carry channel slowmode and server banners	scanned	65	65	0	0	b3b5fb474b8ab913
8eae6247bd43a3ebebd816e44eda4221bdfdb734	1	feat(chat): show slowmode countdown above the composer	scanned	17	17	0	0	b3c64da5c10aaef4
a8a8640af1d871b571bcb4b95753f1a388f3b66f	1	feat(ui): show server banners behind the channel list header	scanned	5	5	0	0	b7abf6aa23a1690d
cb63c8a4a113d929fec73565cb464395cae5fdd9	1	feat(reactions): open a reactor's full profile from who-reacted	scanned	2	2	0	0	d0ac82d8e21db703
7ac4544c999f8d132118d26030264db307d296d0	1	feat(media): step through image gallery with A and D	scanned	1	1	0	0	62dc0547c705be79
668fb2f8847caa4e7b663e0a7f74ef3f7656080f	1	fix(voice): follow a channel move instead of dropping the call	scanned	3	3	0	0	3aab3dbef587145f
7f4d358f8e739df3240ae217bec6508e96ff5f68	1	feat(tray): add account, call, mute, deafen and disconnect to the tray	scanned	5	5	0	0	71a084ef4b4312b5
95c36327530ccd1d205df038074a0413e20e6fd4	1	fix(packaging): install Serein on Arch without a partial upgrade	scanned	1	1	0	0	a1db838733e21d3
b7d1c43907b9a6f530df603be3430abd78d567af	1	fix(ui): keep chat name colors on the role hue (#1032)	scanned	7	5	2	0	
8f7a84234e45605ac2677856fd6bf4044f86de52	1	fix(tray): let Plasma recolor the Linux tray icon	scanned	2	2	0	0	fa3d098b3fe2c211
789d83008789b22c736d48a8275a834406188d1a	1	feat(composer): ask to delete a message when its edit is saved empty	scanned	1	1	0	0	bc7def3d6892dc96
97d5a193d6bcda6180b8c39f23157bc1670b0f97	1	fix(ci): restore fuzz, Linux Clippy and Arch setup checks	scanned	3	3	0	0	8c59d5495f76e19
ef618b8379ab24adcd39e1446ceaac958409e661	1	fix(auth): let the Gateway judge a token the pre-READY status read rejects	scanned	3	3	0	0	e4fd2f30799c3813
a2c7dff2328f9d2d698150415a423160e9aab980	1	fix(gateway): recover unreadable traffic after READY instead of ending the session	scanned	7	7	0	0	d716e37fb98b088d
c8aab45fd0853f67697a4a361213c2dea7fb9a61	1	fix(voice): replace the speaker with a lock when joining is denied (#1049)	scanned	3	3	0	0	7247b83e58d916d3
a89da93a8d77577f3b22249c7aebe0e13b5c9c09	1	fix(screen): keep a larger share's aspect ratio instead of letterboxing it into 16:9	scanned	4	4	0	0	ca674ddf5c5c07c4
e4bff682d3a52fe95b8edd66bc90557177519716	1	fix(pt-BR): use the correct word (#1055)	scanned	1	1	0	0	3d8a58c16de4d9c1
054286cade72e39838c20a5236b51e4838613dc3	1	feat(chat): copy hyperlink destinations from the context menu (#1058)	scanned	1	1	0	0	69f5ae444259cb7
09eca3ccc7becce94440790ed23945c3e9712047	1	style: apply pinned rustfmt to screen sharing files	scanned	2	2	0	0	2384fc4fbe5f9a2d
ba448f57701cf646b7c750f35b217b4a20c79200	1	feat(chat): search users in slash command arguments (#1059)	scanned	4	4	0	0	6642ef934605e64
529e7aaa36b61bbb619cb7797dbbc9c0f969e056	1	feat(chat): suggest members after @ in slash command text arguments	scanned	2	2	0	0	2bac1413ce915241
d201258bf0efb1f082bede9e59fcb43ccfbbcd22	1	perf(ui): bound the glyph atlas and add a memory report	scanned	9	8	0	1	
dba98fba5b03089e3dc7ef6be8e1a540da4d40fa	1	feat(auth): sign in natively with the desktop client's identity	scanned	25	25	0	0	bac94b33229de40d
6eb509196c9885905c1401107b4e0739bdd58c04	1	feat(transport): present Electron 44.10.2's Chromium 152 handshake	scanned	7	7	0	0	cb7c3d082155d3d0
3397127b6d1415cb4b686183b68dbc462a867b9d	1	fix(fuzz): record client-core's getrandom dependency in the fuzz lockfile	scanned	1	1	0	0	5dc4b98cdd2ec113
00da4185ccfe787302b568bc5aa678761cfe56f8	1	feat(auth): settings button, plain sign-in copy and no stale status	scanned	22	22	0	0	ef4e5e7824bfc36e
6608c0f80df08d603e7bf505bcc84d247971a8fa	1	feat(i18n): add Vietnamese interface translations (#1061)	scanned	2	1	1	0	
bad4e64549b64f65da63ecf7ac04e3824edd298b	1	style: apply rustfmt to i18n test and slash command browse guard	scanned	2	2	0	0	ce5d3230d852b5cf
39c7c49bbcb1d6b642ff4ce066445d8bc56ff46d	1	fix(i18n): add Vietnamese strings for the native sign-in form	scanned	1	1	0	0	4cdd757bbcb260bc
d3222e0ccb493d05ac42100df0990a4aa11afe83	1	fix(tray): exit on logout through the portal session monitor	scanned	6	6	0	0	d956a6b0f23de82a
f72925e507db5aaf706f4db040cdbc8d627a0ab6	1	feat(gateway): identify and heartbeat as the desktop client does	scanned	16	16	0	0	3aa41cda28cfcab4
c01b98864650d86ec8aeb632ff09fd67690de462	1	feat(extensions): SDK for plugin layouts and start screens (interface_ui, start_screen) (#1042)	scanned	51	51	0	0	ab53c6c1752a333c
7aad1fad13d11e3e6ad5575b85f8a5657bc7834e	1	feat(keybinds): global single-key voice binds, navigation shortcuts and push-to-talk release delay	scanned	12	12	0	0	744cb32c956735fe
f8b49a5681510ccf05f575d2d303bba636c74292	1	fix(ui): keep chat text selected while scrolling and scroll a selection drag	scanned	11	10	0	1	
9840ff456af7b712f0661e13059c09336e805900	1	feat(composer): open a staged image full size from its thumbnail (#1081)	scanned	24	24	0	0	af55906a87d3124
ee0c4b7ead8af73ab0b43fdac0ed6198244b5226	1	feat(voice): add native DeepFilterNet suppression with automatic selection	scanned	32	30	2	0	
e1d0cc5904844389c55cb1d01fdaf92700edf391	1	fix(forwards): show forwarded text in search and link each forward to its source	scanned	31	31	0	0	ebc64b5144e341b9
10e128a850605e9edd96ccc906805dbe40496985	1	fix(camera): skip unsupported input-priority preset on macOS (#1080)	scanned	1	1	0	0	70d90b5dc2431801
80dfd1e13828bcf0c610e4810574406439215ca5	1	readme: grammar and repeated words (#1075)	scanned	1	1	0	0	cdb95b79bc1e2970
058e3357b251bf22f53fda4a387c22fd956790f9	1	fix(ci): add forward fields to demo search hits and the fuzz message fixture	scanned	2	2	0	0	5cfb6ad62bb4e14a
471f37e6f2131fc50f9c525b921eb650969fa723	1	fix(downloads): retry a reset download connection (#1109)	scanned	1	1	0	0	5f4633c9efcbba06
ebdbf4ac50001bf6f6e509a41e4846faae2b8304	1	fix(attachments): star an animated webp attachment as a GIF (#1105)	scanned	3	3	0	0	21fd4ec29cfab602
e2523b176844c736d05b36b5591d087654a4e66c	1	fix(video): accept WebM attachments on Linux (#1074)	scanned	3	2	1	0	
276fd9eb3e839bf562466555547048d3115053f6	1	docs: state the pins result slot's 256 KiB budget (#1102)	scanned	1	1	0	0	22a7fdfab4a66d8d
4faf0af0c89f85e307dff66d64ab192982c3fc6d	1	fix(voice): keep the active AirPods output format on macOS (#1104)	scanned	2	2	0	0	4eae3268219d0e69
ab3d9c270f55e7371e08386917b83ba2454d0713	1	fix(packaging): avoid build-host version floors in Arch dependencies (#1106)	scanned	3	3	0	0	9420c60dffa9c6ef
475315fc21d73c8b09d273f850f63dacabcedd7d	1	fix(composer): preserve draft undo checkpoints (#1108)	scanned	6	5	0	1	
3f7da1d481b8973c48f1b5b231072c96d33b2f7d	1	feat(ui): add friends to existing group DMs (#1100)	scanned	27	25	2	0	
62b5ea145f25123263bb5d4a5fc37beba5907608	1	feat(timeline): show server tags beside message authors (#1073)	scanned	14	9	5	0	
d98f16fa01bb277b59b57afb627de7899056f522	1	feat(ui): toggle spoilers on staged attachments (#1096)	scanned	25	23	2	0	
8b2c993b9b6a504926c0048a7d2ddc74869489de	1	fix(extensions): list the active call first in the plugin voice roster	scanned	2	2	0	0	68fec866267892ba
16b235feb309d6cf6071d19dfd939ea9af18b73f	1	perf(video): present attachment, stream and camera frames without a ui pass (#1113)	scanned	25	24	0	1	
1b104a7d111150591e2eb3504cb8060384903d56	1	feat(search): add calendar date filters (#1125)	scanned	10	8	2	0	
9449ce405dbd5f743b542b1e82e39735b3085a81	1	fix(voice): stop AMD's Windows encoder from padding and IDR-bursting screen shares (#1116)	scanned	2	2	0	0	a5866fa1ca3415e4
a2f4344aafbee2af07c32289122dfbfe096ef17b	1	fix(clipboard): paste delivered text instead of a stale arboard image (#1120)	scanned	3	3	0	0	36358488b62f81ee
4ab001dde92df18dbe064c2779e28b45b45b3070	1	fix(gateway,extensions): decode GUILD_CREATE with gateway limit and raise theme cap to 120 (#1118)	scanned	4	4	0	0	323a941748a428c8
cd87f150295e42f157071f3fb6c11c03dd7e01b6	1	fix(downloads): let copied images use the paste pixel budget (#1107)	scanned	2	2	0	0	6fc992af98cdecc2
fd92226e971051d8f43dc2b48b1fc641e90075ba	1	fix(composer): attach a screenshot whose file path is copied beside it (#1090)	scanned	4	3	0	1	
dcd1f2185081d1b76a06890ddcbe4e7cb1b76f0b	1	feat(profiles): add roles from the profile card and keep the role menu open (#1144)	scanned	20	18	2	0	
e5fe9f0b58a53237a338aca36351d6325420199e	1	feat(search): match message authors by username (#1128)	scanned	59	57	2	0	
278680229771c081b203d09d6cec8852c65e86e1	1	fix(ui): level the Friends button with Find conversation (#1176)	scanned	8	4	4	0	
a8a3fed77fed3e35d754a864cfea52c454d91a34	1	fix(ui): ramp text coverage by the contrast of text on its fill (#1177)	scanned	29	22	6	1	
c7b6ff2127900c52c8a902d149a6899d8a484fc5	1	fix(ui): rank slash command suggestions by relevance (#1170)	scanned	3	1	2	0	
6f24b471987201e5bfcdbcf0368ef0c3b08e91f7	1	perf(linux): reduce Vulkan memory, paint-only animations, and video/font overhead (#1175)	scanned	18	18	0	0	6099edca8fff6613
80930055f043c5e938a05898ad7df3c9b7342c12	1	fix(cache): keep cached history across gateway resyncs (#1167)	scanned	2	2	0	0	649ab02449ea8554
4fbe4f35f24fde12f6d656a3afe2777685ac6a28	1	fix(voice): avoid double pacing Windows screen shares (#1168)	scanned	4	4	0	0	51dedd19e3e8ad26
ff1de3b8dfa4ad99746bccf3c694c69886021fc0	1	feat(voice): add a setting to skip the call switch confirmation (#1162)	scanned	24	22	2	0	
55e10045330e4aa8f971d1cb61e05ef00ba62392	1	fix(macos): avoid strong imports of Sonoma camera types (#1153)	scanned	5	5	0	0	c12e9493be750ce5
4ffd198af0ae67afbe74538ca55de523c8516814	1	build(linux): move copy bundled symbols to build.rs instead (#1135)	scanned	2	2	0	0	7e9108f0ff30a961
674e2d42771c8621d3d5c31af4b8ea1fa8c8949e	1	fix(mentions): use the server nickname outside the loaded member window (#1133)	scanned	1	1	0	0	23f432b76d90cb6f
28154240857f5e12e599b0453701be5b9f3bc783	1	feat(sidebar): show unread channels in collapsed categories (#1129)	scanned	3	3	0	0	94d0c06ee9181953
5879d6ca36153a3938efd69eda767395b8bef5d6	1	feat(sidebar): reorder pinned direct messages (#1127)	scanned	3	3	0	0	17cf4076f6afdcc0
279a1b9c8d481b4d67bf4b6ab0a95860f8080ff0	1	fix(windows): use native title bar on Intel OpenGL (#1138)	scanned	15	13	2	0	
0c1c281c59f73ee58bb7c58f4d91578a8bdb7889	1	fix(linux): let Close exit where Wayland minimize is ignored (niri, Sway) (#1112)	scanned	6	6	0	0	d4af13c4ffcd56b
d3e6b8884af739f5ad825903b4fb58d467a3e2f3	1	fix(screen): keep sharing through gateway reconnects and resend undelivered stops (#1093)	scanned	3	3	0	0	735ebe29eff0ce33
83e02e74ffc722c7f5340fc0058ebcffbcf2b76e	1	fix(presence): ignore executable names several games claim (#1146)	scanned	1	1	0	0	eafa9c5aaf454cc
380d133a9f0cec53ef0e5b450a0aedec45db8860	1	feat(voice): color voice participant names by their highest role (#1154)	scanned	4	2	2	0	
0859ea8813db2e887f8d4dfb1cd643a9457101f2	1	feat(keybinds): lone side-modifier voice keybinds (#1173)	scanned	11	9	2	0	
f8ecd3a8f513390cbf9cefd1362d60556b4a99a6	1	feat(ui): filter favorite GIFs locally in the GIF picker (#1166)	scanned	9	6	3	0	
c37716c7f5876cf6dfcf2d1fafcf71c6def2c9d7	1	fix(ui): keep the profile card open behind its image viewer (#1163)	scanned	7	3	4	0	
6d1fa13f776545492a0250ca3973c54890d8a286	1	fix(ui): draw emoji in display names with Twemoji, as in chat (#1161)	scanned	6	3	3	0	
```
<!-- upstream-patch-ledger:end -->

## Follow-up: merge result path screening against every parent

For each merge commit, compare the result against each parent. Candidate paths changed relative to **all** parents are upper bounds on possible merge resolution work, not proof of manual resolution: automatic merges of edits in different hunks of the same file also qualify. Renames expand to both old/new paths. GitHub compare file limit 300: a 300-file result is NOT terminal; use full recursive trees for that case. This does not replace local git show --remerge-diff or combined diff. No remote branch writes.

<!-- merge-parent-ledger:start -->
```tsv
sha	parents	subject	status	parent1_paths	parent2_paths	all_parent_different	candidate_paths
f87aa5db9df9acb3eedbe288e2b2ef1c2a5d8740	6313e271e9c34b39069eb20787afb1476741b21c;cd92b3f86e9390f5bc1c0d0e81c2cc3f570a0990	Merge pull request #1: FFmpeg video backends and regression fixes	screened	137	0	0	
325314faf85c51bf9b8276f265b762bfc622fb71	f87aa5db9df9acb3eedbe288e2b2ef1c2a5d8740;ca5cef52ba3f32f08953e925d65130197d0f23f1	Merge latest ViceVerse-cz/Serein main into fork	screened	6	137	2	docs/discord-compatibility.md;docs/platform-support.md
9a33510d3c316a1c6536f2c867eb71a93252bb0e	7768a99c2c9f86d960c5c2ac1213720010a70fc3;325314faf85c51bf9b8276f265b762bfc622fb71	Merge synced fork main into video encoder PR	screened	6	30	0	
a08d5a7b6fef26959166708b690378bfd1e3da6c	325314faf85c51bf9b8276f265b762bfc622fb71;36d2b853d5f32e849f2f263959b5030dc951fc0d	Merge pull request #3 from MCShotty/fix/video-encoder-tuning	screened	43	0	0	
134ee4b23e2f548e418257128d48c6cc7bce4f8c	a08d5a7b6fef26959166708b690378bfd1e3da6c;8a369cc3c71c18d97065dde8197c16d90970ed0a	Merge hardware video codec capability detection (#4)	screened	39	0	0	
b72f3ca9d588d3f8df226ca394213e5d7f3dc332	134ee4b23e2f548e418257128d48c6cc7bce4f8c;03664d88acf83556599a3eb67ccc9be7bc72a859	Merge codebase bug hunt fixes (#5)	screened	41	0	0	
5a8bb2e6118b1de697775c15abd3f9bd6dc29173	3f81b354134ad73e8243a6dca1b3edcd2b195c58;efa6416621c126fc9becd75ea22744db4708573a	chore(repo): merge upstream main and resolve PR conflicts	screened	19	264	8	apps/desktop/Cargo.toml;crates/discord-voice/src/screen/capture_windows.rs;crates/ui/src/avatars.rs;crates/ui/src/lib.rs;crates/ui/src/voice.rs;docs/discord-compatibility.md;docs/storage-policy.md;docs/voice.md
79e336066beff5ea6c414268308f1f817c50c2f4	73547f666b5a4c377031d4e07877056aa68dec18;efa6416621c126fc9becd75ea22744db4708573a	chore(repo): merge upstream main and resolve PR conflicts	screened	19	264	8	apps/desktop/Cargo.toml;crates/discord-voice/src/screen/capture_windows.rs;crates/ui/src/avatars.rs;crates/ui/src/lib.rs;crates/ui/src/voice.rs;docs/discord-compatibility.md;docs/storage-policy.md;docs/voice.md
f42c2a2166c9bca345fe7320b24a5fb8f23ffab2	a8acb6fcc3304a55b686473e441ca46b50b2e637;ec75f729b11d5f3acca36b3563ee8db492b220aa	chore(repo): merge upstream UI update and repair CI targets	screened	30	285	15	Cargo.lock;THIRD_PARTY_NOTICES.md;apps/desktop/Cargo.toml;apps/desktop/examples/profile_preview.rs;apps/desktop/src/gpu.rs;apps/desktop/src/main.rs;crates/discord-voice/examples/linux_screen.rs;crates/discord-voice/src/screen.rs;crates/discord-voice/src/screen/linux.rs;crates/ui/src/design.rs;crates/ui/src/friends.rs;crates/ui/src/lib.rs;crates/ui/src/timeline.rs;docs/design.md;packaging/ffmpeg/test_bundle.py
4fb7110aabb5b5dbdf4c32102f5c5af927801919	4add822b419b96bb5700699679389f4eac8a3870;ec75f729b11d5f3acca36b3563ee8db492b220aa	chore(repo): merge upstream UI update and repair CI targets	screened	30	285	15	Cargo.lock;THIRD_PARTY_NOTICES.md;apps/desktop/Cargo.toml;apps/desktop/examples/profile_preview.rs;apps/desktop/src/gpu.rs;apps/desktop/src/main.rs;crates/discord-voice/examples/linux_screen.rs;crates/discord-voice/src/screen.rs;crates/discord-voice/src/screen/linux.rs;crates/ui/src/design.rs;crates/ui/src/friends.rs;crates/ui/src/lib.rs;crates/ui/src/timeline.rs;docs/design.md;packaging/ffmpeg/test_bundle.py
27e8d6a4dfcf5ab2d039bad2fa0cf531602994cb	f42c2a2166c9bca345fe7320b24a5fb8f23ffab2;099c5f257c639fbbcc39a23c0b5b42450f9c03dd	chore(repo): merge upstream emoticon settings and align UI checks	screened	17	285	8	apps/desktop/src/app_settings.rs;crates/local-store/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;crates/ui/src/settings.rs;crates/ui/src/timeline.rs;docs/performance.md;docs/storage-policy.md
2f1744d80467135971c1ec31a1783564272f7776	4fb7110aabb5b5dbdf4c32102f5c5af927801919;099c5f257c639fbbcc39a23c0b5b42450f9c03dd	chore(repo): merge upstream emoticon settings and align UI checks	screened	17	285	8	apps/desktop/src/app_settings.rs;crates/local-store/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;crates/ui/src/settings.rs;crates/ui/src/timeline.rs;docs/performance.md;docs/storage-policy.md
737756718e5a675413bc0b33cf97087c429cc927	2816cffebdf513b9dfc0be7c49e164d8c07be07d;38d919d74054b885b992ce607f0bfa93ab449696	chore(repo): sync PR 567 with main	screened	81	287	23	THIRD_PARTY_NOTICES.md;apps/desktop/examples/profile_preview.rs;apps/desktop/src/cache.rs;apps/desktop/src/extensions.rs;apps/desktop/src/main.rs;apps/desktop/src/uploads.rs;crates/client-core/src/forum.rs;crates/client-core/src/lib.rs;crates/discord-voice/src/audio.rs;crates/local-store/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/fonts.rs;crates/ui/src/lib.rs;crates/ui/src/mentions.rs;crates/ui/src/timeline.rs;docs/discord-compatibility.md;docs/extension-sdk-actions.md;docs/performance.md;docs/storage-policy.md;docs/voice.md;examples/extensions/README.md;extensions/sdk/tests/authoring.rs
8003ae068679fecb67cd02c4bc5e6fbedf37ffee	92c15e47ef9c723546ad406732618f24620a0eea;1fecb68523fb186c60416517a78e584f4448d1b7	chore(repo): sync encoder fix with current main	screened	23	289	9	THIRD_PARTY_NOTICES.md;apps/desktop/examples/profile_preview.rs;crates/ui/src/fonts.rs;crates/ui/src/lib.rs;crates/ui/src/voice.rs;docs/performance.md;packaging/linux/package.py;packaging/linux/test_package.py;tools/xtask/src/main.rs
efbf811bc7da6cc336384f84ac8bfb3585d8fff0	11abe5a3700cfe0ec734808931d3791922d98b12;20230cb91b0117fe4c888d70867fa600704dcad4	chore(merge): resolve PR 567 conflicts with upstream main	screened	168	291	35	Cargo.lock;THIRD_PARTY_NOTICES.md;apps/desktop/Cargo.toml;apps/desktop/src/app_settings.rs;apps/desktop/src/avatars.rs;apps/desktop/src/cache.rs;apps/desktop/src/connection.rs;apps/desktop/src/main.rs;apps/desktop/src/uploads.rs;apps/desktop/src/voice.rs;crates/client-core/src/forum.rs;crates/client-core/src/lib.rs;crates/client-core/src/search.rs;crates/client-core/src/server_actions.rs;crates/discord-api/src/lib.rs;crates/discord-gateway/src/lib.rs;crates/discord-voice/src/audio.rs;crates/discord-voice/src/video_receive.rs;crates/local-store/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/components.rs;crates/ui/src/extensions_ui.rs;crates/ui/src/fonts.rs;crates/ui/src/friends.rs;crates/ui/src/lib.rs;crates/ui/src/rich_presence.rs;crates/ui/src/settings.rs;crates/ui/src/timeline.rs;crates/ui/src/voice.rs;docs/discord-compatibility.md;docs/performance.md;docs/pr-evidence/pr567-conflict-resolution/measurements.json;docs/storage-policy.md;docs/voice.md
00e39d6d6ed90b313a1c98a7daadb2cdd2f9d49e	efbf811bc7da6cc336384f84ac8bfb3585d8fff0;a76e030d749ef558e687bbff6dc592a7dddec244	chore(merge): incorporate upstream documentation cleanup	screened	269	291	2	docs/performance.md;docs/pr-evidence/pr567-conflict-resolution/measurements.json
eefa0fe5671331e564ac51bb09583df070c11fb7	6451d97c49ddc6d69203fe20e3d1a28708b4da6e;1b3e4a7b08b5357c2a98f26815f503886ad0f624	chore(video): integrate current main into FFmpeg branch	screened-full-tree	33	300	9	apps/desktop/src/main.rs;apps/desktop/src/uploads.rs;apps/desktop/src/voice.rs;crates/client-core/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/avatars/media.rs;crates/ui/src/lib.rs;docs/performance.md
82bbbd0b790673711001d35cc12eb9cc95a3b06d	06db678e8dd40de71a900f47e1d1adce3da998f3;2164f52eeab3383078cef50730d1cb1e25dba94d	chore(ci): reconcile FFmpeg checks with current main	screened-full-tree	2	300	1	.github/workflows/ci.yml
d5d6bd5b8fa4c30f6744ac8a238cc86b877c6fab	631ed6bebc0e306909d550e0c69fe2afdd8f34f9;12bd1d839de8783494267188842d2e3959aae907	chore(sync): resolve upstream performance evidence conflict	screened-full-tree	43	308	19	Cargo.lock;apps/desktop/src/app_settings.rs;apps/desktop/src/avatars.rs;apps/desktop/src/main.rs;crates/discord-voice/src/crypto.rs;crates/discord-voice/src/screen.rs;crates/discord-voice/src/transport.rs;crates/model/src/lib.rs;crates/platform/Cargo.toml;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/components.rs;crates/ui/src/design.rs;crates/ui/src/lib.rs;crates/ui/src/timeline.rs;docs/performance.md;docs/platform-support.md;docs/voice.md;packaging/flatpak/cz.viceverse.serein.json
b6d608bbc9ed94baf435b41ad9daba9063535237	d5d6bd5b8fa4c30f6744ac8a238cc86b877c6fab;481a0c41cb0c79eef8deca636a77f6cb913f3e23	chore(sync): reconcile upstream preview and verification fixes	screened-full-tree	69	308	17	Cargo.lock;apps/desktop/examples/profile_preview.rs;apps/desktop/src/main.rs;crates/client-core/src/lib.rs;crates/discord-gateway/src/lib.rs;crates/discord-voice/examples/linux_screen.rs;crates/discord-voice/src/crypto.rs;crates/discord-voice/src/transport.rs;crates/platform/src/captcha_linux.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;crates/ui/src/timeline.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md;docs/voice.md
f473059596093d03c1f7008ff6dd09ff74e8d12c	b6d608bbc9ed94baf435b41ad9daba9063535237;0d9c677229d525b22d56af4cdbd765da5708d8e0	fix(uploads): preserve picker capacity and next-message removal	screened-full-tree	6	308	6	apps/desktop/src/uploads.rs;crates/ui/src/avatars.rs;crates/ui/src/avatars/media.rs;crates/ui/src/lib.rs;docs/performance.md;docs/storage-policy.md
817acdfda398b96850d4ff70a794dfbb8dc1227b	f473059596093d03c1f7008ff6dd09ff74e8d12c;c1f7eb259e0b7a9af6a1f2eb76fdbb3fc8158b09	refactor(pr567): retain video scope and extract independent fixes	screened	104	236	29	.github/workflows/ci.yml;Cargo.lock;apps/desktop/Cargo.toml;apps/desktop/src/main.rs;apps/desktop/src/updater.rs;apps/desktop/src/updater_install.rs;apps/desktop/src/voice.rs;crates/discord-voice/README.md;crates/discord-voice/src/lib.rs;crates/discord-voice/src/transport.rs;crates/local-store/src/lib.rs;crates/model/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/platform-support.md;docs/pr-evidence/amd-quality-ui/README.md;docs/pr-evidence/amd-quality-ui/measurements.json;docs/pr-evidence/runtime-resource-hunt/README.md;docs/pr-evidence/runtime-resource-hunt/checks.log;docs/pr-evidence/runtime-resource-hunt/measurements.json;docs/pr-evidence/video-safety-bug-hunt/README.md;docs/storage-policy.md;docs/voice.md;packaging/flatpak/build.py;packaging/flatpak/test_build.py;tools/xtask/src/main.rs
faa9660761a2099cf2e6f5b748cf48bfa6871b63	817acdfda398b96850d4ff70a794dfbb8dc1227b;cc0987e2d4505bdfb780045327bb14c3b0c0928e	merge: synchronize retained video work with latest parent main	screened	9	236	4	.github/workflows/ci.yml;Cargo.lock;THIRD_PARTY_NOTICES.md;crates/ui/src/lib.rs
4e01c7c9526d17da292485e108abf18621dd5ae2	b8524df88c5e69bc9d00d90419d21f6d8452d89e;cc0987e2d4505bdfb780045327bb14c3b0c0928e	merge: synchronize independent fixes with latest parent main	screened	10	101	4	.github/workflows/ci.yml;Cargo.lock;crates/ui/src/lib.rs;docs/pr-evidence/updater-resource-hunt/updater-scope.py
c9aceac74c6b353c4e3c4148bc66a4edd189dd3f	e5e15fbc218f9992442552e2d749479c83c9fae0;178bde35620a0eb6594aa22ce33aa4a8ca47ae0f	fix(video): integrate upstream posters and HE-AAC playback	screened	11	150	6	Cargo.lock;README.md;apps/desktop/src/main.rs;apps/desktop/src/video.rs;crates/platform/src/video/mp4.rs;crates/ui/src/video.rs
422e7ade65b00b10d8e118c78c333d8d2d55e643	c8ef075a896042db5520ee3f5ad2055e41bb183b;ee93c1d0fa3b1e640366d67a52cc799ac48d2be1	merge: sync bug-fix PR with upstream main	screened	125	101	22	Cargo.lock;apps/desktop/src/avatars.rs;apps/desktop/src/connection.rs;apps/desktop/src/main.rs;apps/desktop/src/voice.rs;crates/client-core/src/forum.rs;crates/client-core/src/lib.rs;crates/client-core/src/presence.rs;crates/client-core/src/server_actions.rs;crates/discord-api/src/lib.rs;crates/local-store/src/lib.rs;crates/model/src/lib.rs;crates/platform/Cargo.toml;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/lib.rs;crates/ui/src/settings.rs;crates/ui/src/timeline.rs;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md;docs/voice.md
c47036c32a8a4da5a883ee4c52b2ed514cbcd071	aa8a09a0aefe126349ddcd484ba5c7f39c0a9858;61337f331c88a9610aee8d39e87ab8b8a8ef7929	fix(video): integrate upstream native video rendering	screened	133	150	33	Cargo.lock;Cargo.toml;THIRD_PARTY_NOTICES.md;apps/desktop/examples/profile_preview.rs;apps/desktop/src/app_settings.rs;apps/desktop/src/main.rs;apps/desktop/src/video.rs;apps/desktop/src/voice.rs;apps/desktop/src/watch.rs;crates/discord-voice/src/lib.rs;crates/discord-voice/src/test_stream.rs;crates/discord-voice/src/video_receive.rs;crates/local-store/src/lib.rs;crates/model/src/lib.rs;crates/platform/Cargo.toml;crates/platform/src/video/ffmpeg.rs;crates/platform/src/video/gst.rs;crates/platform/src/video/live_gst.rs;crates/platform/src/video/live_windows.rs;crates/platform/src/video/mod.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;crates/ui/src/timeline.rs;crates/ui/src/video.rs;crates/ui/src/voice.rs;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md;docs/voice.md;packaging/linux/package.py;packaging/linux/test_package.py;vendor/egui-wgpu/Cargo.toml;vendor/egui-wgpu/SEREIN-PATCH.md
d5313b42eb65304e4fbf7f333cf3520a4ca57081	463abd7c147b9b4c1db3bbcc62fdab45ecc38bfc;9433275fa339a5a609ec8d0ed59c22e0494ec2d4	fix(qol): preserve current recovery and media fixtures in backlog integration	screened	71	101	18	Cargo.lock;apps/desktop/src/avatars.rs;apps/desktop/src/main.rs;apps/desktop/src/voice.rs;crates/discord-voice/src/lib.rs;crates/discord-voice/src/transport.rs;crates/local-store/src/lib.rs;crates/platform/Cargo.toml;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/avatars/media.rs;crates/ui/src/design.rs;crates/ui/src/lib.rs;crates/ui/src/settings.rs;crates/ui/src/timeline.rs;docs/design.md;docs/discord-compatibility.md;docs/storage-policy.md
1ce7b201fa4362a951ede2efbe3544b40a297dc7	39724057c88ad45c014d67c2b8dcfba550049dbb;b6f96c7a99be969bec3f292f2a113b9129bdcb0a	fix(video): resolve upstream merge conflicts	screened	81	149	20	Cargo.lock;THIRD_PARTY_NOTICES.md;apps/desktop/examples/profile_preview.rs;apps/desktop/src/app_settings.rs;apps/desktop/src/main.rs;apps/desktop/src/screen.rs;apps/desktop/src/voice.rs;crates/discord-voice/README.md;crates/discord-voice/src/lib.rs;crates/discord-voice/src/transport.rs;crates/local-store/src/lib.rs;crates/model/src/lib.rs;crates/platform/src/video/gst.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;crates/ui/src/voice.rs;docs/design.md;docs/discord-compatibility.md;docs/platform-support.md;docs/storage-policy.md
4102589fd95f994e20784988fdd0c05393ea4986	1ce7b201fa4362a951ede2efbe3544b40a297dc7;c84b5998d8f148db6604c2b74c036271e6a2886c	fix(video): resolve latest upstream preview and evidence conflicts	screened	58	149	8	apps/desktop/examples/profile_preview.rs;apps/desktop/src/main.rs;crates/model/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md
e51b4eea58b4b3647617b164a6882f16ceec0f77	311636bf9aa188c9c1a28bee62b0cb0edeb21982;5f83077e33e10971159ec7dd56b5c7f21a9902b8	fix: reconcile reliability fixes with upstream sign-in refactor	screened	105	102	17	apps/desktop/src/avatars.rs;apps/desktop/src/connection.rs;apps/desktop/src/main.rs;apps/desktop/src/sign_in.rs;crates/client-core/src/lib.rs;crates/discord-api/src/lib.rs;crates/local-store/src/lib.rs;crates/model/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/lib.rs;crates/ui/src/settings.rs;crates/ui/src/timeline.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md
1473d40802fa11dd7d1292774c8c6beb1dd5c4bd	31f79c0de53f164d355b55f334f4f4b1c982000b;1dfeaf3646c85f7eebd9eabfb2eb6354f759d183	chore(video): resolve upstream integration conflicts	screened	155	149	23	.github/workflows/release.yml;Cargo.lock;Cargo.toml;README.md;THIRD_PARTY_NOTICES.md;apps/desktop/Cargo.toml;apps/desktop/examples/profile_preview.rs;apps/desktop/src/app_settings.rs;apps/desktop/src/main.rs;apps/desktop/src/voice.rs;crates/local-store/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/platform-support.md;docs/storage-policy.md;packaging/linux/package.py;packaging/linux/test_package.py;tools/xtask/src/main.rs;vendor/egui-wgpu/Cargo.toml;vendor/egui-wgpu/SEREIN-PATCH.md
99f41fa274287a4b2c5e632f6a6bfb84945a0b7e	31491731f7f3c11030bec3f54d7e60dc48abf897;1473d40802fa11dd7d1292774c8c6beb1dd5c4bd	merge(video): integrate PR #567 with latest parent main	screened	149	35	5	apps/desktop/src/main.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;docs/discord-compatibility.md;docs/storage-policy.md
767adc86a82b0321802ad448c4c3b1974d229166	99f41fa274287a4b2c5e632f6a6bfb84945a0b7e;4806c9bb4a0f2646bf3e43e048e08796843705b8	merge(reliability): integrate PR #620 and preserve upstream fixes	screened	102	271	39	.github/workflows/ci.yml;Cargo.lock;apps/desktop/Cargo.toml;apps/desktop/src/avatars.rs;apps/desktop/src/cache.rs;apps/desktop/src/connection.rs;apps/desktop/src/main.rs;apps/desktop/src/sign_in.rs;apps/desktop/src/updater.rs;apps/desktop/src/updater_install.rs;apps/desktop/src/uploads.rs;apps/desktop/src/voice.rs;crates/client-core/src/lib.rs;crates/client-core/src/presence.rs;crates/client-core/src/search.rs;crates/discord-api/src/lib.rs;crates/discord-api/src/upload.rs;crates/discord-gateway/src/lib.rs;crates/discord-voice/src/lib.rs;crates/discord-voice/src/transport.rs;crates/local-store/src/lib.rs;crates/model/src/lib.rs;crates/platform/Cargo.toml;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/design.rs;crates/ui/src/fonts.rs;crates/ui/src/friends.rs;crates/ui/src/lib.rs;crates/ui/src/settings.rs;crates/ui/src/timeline.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md;docs/voice.md;packaging/flatpak/build.py;packaging/flatpak/test_build.py;tools/xtask/src/main.rs
c0885d4539d40384fe96d91d81201fc5b3b524fb	767adc86a82b0321802ad448c4c3b1974d229166;b72f3ca9d588d3f8df226ca394213e5d7f3dc332	merge(history): retain fork history with current PR implementations	screened-full-tree	0	851	0	
b1748a3bbdb1ed4d037e2790b9296a494e6be488	f9e39f792b2fe0af02f2c1e791e1516147084824;9895a36573be2cc91a333d54089b434d8369cc59	chore(integration): include application command parity	screened	50	0	0	
7e3a2b2cd19a0cdc31021fdafe5d9613b299df4f	b1748a3bbdb1ed4d037e2790b9296a494e6be488;dc633980cae127e067039c2b03fcc661a4d0792d	chore(integration): include FFmpeg playback decoding	screened	13	49	2	apps/desktop/src/avatars.rs;docs/performance.md
c0c9c5d288ef776a24261d5af04d0ea079150984	7e3a2b2cd19a0cdc31021fdafe5d9613b299df4f;78ad8e50a7be6aa22194a88e507c226ba904f0fc	chore(integration): include personal notification controls	screened	44	60	20	apps/desktop/src/main.rs;crates/ui/locales/cs/main.ftl;crates/ui/locales/de/main.ftl;crates/ui/locales/en-US/main.ftl;crates/ui/locales/es/main.ftl;crates/ui/locales/fr/main.ftl;crates/ui/locales/it/main.ftl;crates/ui/locales/ja/main.ftl;crates/ui/locales/pl/main.ftl;crates/ui/locales/pt-BR/main.ftl;crates/ui/locales/ru/main.ftl;crates/ui/locales/tr/main.ftl;crates/ui/locales/zh-CN/main.ftl;crates/ui/locales/zh-TW/main.ftl;crates/ui/src/lib.rs;crates/ui/src/user_menu.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md
977e7aa8bcce58c57b4a9b5749e400aae4b81cb3	c0c9c5d288ef776a24261d5af04d0ea079150984;d33105e548740d87ba9231bd479c532a81045fe0	chore(integration): include voice and media parity	screened	129	70	33	README.md;apps/desktop/examples/profile_preview.rs;apps/desktop/src/connection.rs;apps/desktop/src/interaction_uploads.rs;apps/desktop/src/main.rs;apps/desktop/src/uploads.rs;crates/client-core/src/lib.rs;crates/client-core/src/permissions.rs;crates/discord-api/src/lib.rs;crates/discord-api/src/upload.rs;crates/discord-gateway/src/lib.rs;crates/local-store/src/lib.rs;crates/ui/locales/cs/main.ftl;crates/ui/locales/de/main.ftl;crates/ui/locales/en-US/main.ftl;crates/ui/locales/es/main.ftl;crates/ui/locales/fr/main.ftl;crates/ui/locales/it/main.ftl;crates/ui/locales/ja/main.ftl;crates/ui/locales/pl/main.ftl;crates/ui/locales/pt-BR/main.ftl;crates/ui/locales/ru/main.ftl;crates/ui/locales/tr/main.ftl;crates/ui/locales/zh-CN/main.ftl;crates/ui/locales/zh-TW/main.ftl;crates/ui/src/lib.rs;crates/ui/src/timeline.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md;fuzz/README.md;fuzz/fuzz_targets/decode.rs
33ab205f8eba8b3277ee2ae01a0158f43230230e	977e7aa8bcce58c57b4a9b5749e400aae4b81cb3;631699adaa33dc5357349f8e78db0699cab71bb2	Merge branch 'feat/desktop-media-parity' into integration/desktop-parity-20261017	screened	5	70	1	docs/discord-compatibility.md
463537ba9fa137cc3e82f5ca6f559ab869c61321	33ab205f8eba8b3277ee2ae01a0158f43230230e;ae60697d31b59cb4795ef3d4aed88cccd6ba92f0	Merge branch 'feat/application-command-parity' into integration/desktop-parity-20261017	screened	1	162	1	apps/desktop/src/interaction_uploads.rs
f6870a21dbef131784e42eaa2fdf34831d296b86	463537ba9fa137cc3e82f5ca6f559ab869c61321;f347f406062ee4c1832b0ea7868bc82319dbad56	chore(integration): include native profiles and account settings	screened	44	178	11	apps/desktop/examples/profile_preview.rs;apps/desktop/src/connection.rs;apps/desktop/src/main.rs;crates/client-core/src/lib.rs;crates/discord-api/src/lib.rs;crates/discord-protocol/src/lib.rs;crates/model/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;docs/discord-compatibility.md;docs/storage-policy.md
53cd505fbba4f6b03da9507bdbbfaf88f0f3d568	f6870a21dbef131784e42eaa2fdf34831d296b86;c5c3cc3f930f1854b3b83b63d42781fd833028b2	chore(integration): include native community setup and moderation	screened	68	209	39	README.md;apps/desktop/examples/profile_preview.rs;apps/desktop/src/avatars.rs;apps/desktop/src/connection.rs;apps/desktop/src/group_icon.rs;apps/desktop/src/main.rs;apps/desktop/src/server_settings_demo.rs;crates/client-core/src/channel_actions.rs;crates/client-core/src/lib.rs;crates/client-core/src/server_admin.rs;crates/discord-api/src/lib.rs;crates/discord-api/src/server_admin.rs;crates/discord-protocol/src/lib.rs;crates/model/src/lib.rs;crates/model/src/permissions.rs;crates/model/src/server_admin.rs;crates/ui/locales/cs/main.ftl;crates/ui/locales/de/main.ftl;crates/ui/locales/en-US/main.ftl;crates/ui/locales/es/main.ftl;crates/ui/locales/fr/main.ftl;crates/ui/locales/it/main.ftl;crates/ui/locales/ja/main.ftl;crates/ui/locales/pl/main.ftl;crates/ui/locales/pt-BR/main.ftl;crates/ui/locales/ru/main.ftl;crates/ui/locales/tr/main.ftl;crates/ui/locales/zh-CN/main.ftl;crates/ui/locales/zh-TW/main.ftl;crates/ui/src/channel_menu.rs;crates/ui/src/lib.rs;crates/ui/src/server_menu.rs;crates/ui/src/server_settings.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md;fuzz/README.md;fuzz/fuzz_targets/decode.rs
e4747d0d283e02fff087c2fd86167fcd28cdec62	53cd505fbba4f6b03da9507bdbbfaf88f0f3d568;59f1ca1d010ffb3fed55f0e413daaca173ecc38e	Merge branch 'feat/application-command-parity' into integration/desktop-parity-20261017	screened	2	224	1	apps/desktop/src/interaction_uploads.rs
3bd61feacd7c3ae746326a878535279f37c80028	e4747d0d283e02fff087c2fd86167fcd28cdec62;f7ac9e47e10c53fb5b28848dc811eb8a86d08901	chore(integration): include scheduled events and Stage channels	screened	39	240	27	apps/desktop/examples/profile_preview.rs;apps/desktop/src/connection.rs;apps/desktop/src/main.rs;apps/desktop/src/screen.rs;apps/desktop/src/voice.rs;apps/desktop/src/watch.rs;crates/client-core/src/lib.rs;crates/client-core/src/permissions.rs;crates/client-core/src/server_admin.rs;crates/discord-api/src/lib.rs;crates/discord-gateway/src/lib.rs;crates/discord-protocol/src/lib.rs;crates/discord-voice/README.md;crates/discord-voice/src/audio.rs;crates/discord-voice/src/lib.rs;crates/discord-voice/src/transport.rs;crates/model/src/lib.rs;crates/model/src/permissions.rs;crates/test-support/src/lib.rs;crates/ui/src/categories.rs;crates/ui/src/lib.rs;crates/ui/src/server_menu.rs;crates/ui/src/user_menu.rs;crates/ui/src/voice.rs;docs/discord-compatibility.md;docs/storage-policy.md;docs/voice.md
d9ff40074fd45f4cb1310ffdb974bc55188068fa	3bd61feacd7c3ae746326a878535279f37c80028;62c835ca1c10dedef6ade6e1202d658a01494c1e	Merge branch 'feat/desktop-profiles-settings-parity' into integration/desktop-parity-20261017	screened	3	220	0	
8876c0375df5e7d2f15107bd5787387d12ffeb37	d9ff40074fd45f4cb1310ffdb974bc55188068fa;ea9e115fa54972d6f11a5cd7786f108bf2ce7143	chore(integration): include messaging and conversation management	screened	65	250	40	README.md;apps/desktop/examples/profile_preview.rs;apps/desktop/src/channel_demo.rs;apps/desktop/src/connection.rs;apps/desktop/src/main.rs;crates/client-core/src/channel_actions.rs;crates/client-core/src/lib.rs;crates/client-core/src/notifications.rs;crates/client-core/src/read_state.rs;crates/client-core/src/user_actions.rs;crates/discord-api/src/channel_actions.rs;crates/discord-api/src/lib.rs;crates/discord-gateway/src/lib.rs;crates/discord-protocol/src/group_actions.rs;crates/discord-protocol/src/lib.rs;crates/model/src/lib.rs;crates/test-support/src/lib.rs;crates/ui/locales/cs/main.ftl;crates/ui/locales/de/main.ftl;crates/ui/locales/en-US/main.ftl;crates/ui/locales/es/main.ftl;crates/ui/locales/fr/main.ftl;crates/ui/locales/it/main.ftl;crates/ui/locales/ja/main.ftl;crates/ui/locales/pl/main.ftl;crates/ui/locales/pt-BR/main.ftl;crates/ui/locales/ru/main.ftl;crates/ui/locales/tr/main.ftl;crates/ui/locales/zh-CN/main.ftl;crates/ui/locales/zh-TW/main.ftl;crates/ui/src/group_menu.rs;crates/ui/src/lib.rs;crates/ui/src/search.rs;crates/ui/src/timeline.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md;fuzz/README.md;fuzz/fuzz_targets/decode.rs
a4dab721e8a3824968837cb0d20cc664566c7022	8876c0375df5e7d2f15107bd5787387d12ffeb37;9a5e55b2fbd7407a471c825079e7816c496d10be	Merge branch 'feat/desktop-community-parity' into integration/desktop-parity-20261017	screened	1	265	0	
aa391a22158a78988853f1b49463dae229796ff8	4da17372ede1d80ebd7baddb0c5b1c3ba6298248;f20be8129e8e09193000916b1ecfbfa4ff11c753	Merge branch 'feat/desktop-parity-messaging' into integration/desktop-parity-20261017	screened	1	250	0	
02ef7c2efede357173421753db1554c1be0ec0d9	aa391a22158a78988853f1b49463dae229796ff8;c45aaaf391bb6ca651767d47f5e6fe1da05ea625	Merge branch 'feat/desktop-community-parity' into integration/desktop-parity-20261017	screened	2	265	1	crates/client-core/src/lib.rs
79ea95cedeec78eb1288f866c499cbfab4556b7f	02ef7c2efede357173421753db1554c1be0ec0d9;223b27cfe1da6bdd49618955d7003554f8a0b145	Merge branch 'feat/desktop-profiles-settings-parity' into integration/desktop-parity-20261017	screened	3	243	0	
1883851625d058e85c23a5faa94cb887d541f0fc	79ea95cedeec78eb1288f866c499cbfab4556b7f;baf646d260f751a43eb5329a3ab54e8e1679914e	chore(integration): finish Guide and voice channel controls	screened	9	249	7	apps/desktop/src/extension_app.rs;crates/client-core/src/channel_actions.rs;crates/discord-api/src/channel_actions.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/channel_menu.rs;docs/discord-compatibility.md;docs/storage-policy.md
ec0e52a17fec709048d2fc8ffafb337af349df16	1883851625d058e85c23a5faa94cb887d541f0fc;1beec75053b6e0c54d8803e88c0ebfe6ebd7c509	Merge branch 'feat/desktop-community-parity' into integration/desktop-parity-20261017	screened	6	265	2	crates/ui/src/categories.rs;docs/storage-policy.md
9cce6cf910320ae44f70874c9159587cb6190866	ec0e52a17fec709048d2fc8ffafb337af349df16;782bb08445f288ab493235bde437c6e4a63a7ccb	Merge branch 'feat/desktop-media-parity' into integration/desktop-parity-20261017	screened	1	189	1	apps/desktop/src/watch.rs
4c6ebb45e0695d5481f26be3d0b472f1efffa007	9cce6cf910320ae44f70874c9159587cb6190866;61ad3e88b0017dc114268bb4674f77097e072614	chore(integration): validate demo-only community wiring	screened	2	263	2	apps/desktop/src/connection.rs;apps/desktop/src/main.rs
4329ed3d2a7a1dca80b324666bc3e4616b168f4b	4c6ebb45e0695d5481f26be3d0b472f1efffa007;50c87ab14c96ac7a8dfe93ec4ea0cec2d7285c8e	Merge branch 'feat/desktop-media-parity' into integration/desktop-parity-20261017	screened	1	189	1	apps/desktop/src/watch.rs
bb299969719c8a1394c008be32961e8ba7068004	1f89d032012c09642bec99cc48fcf68493153863;b73d1b01a6a67290bbddfeacb6239b43b7ae9cf0	chore(integration): refresh delivered parity inventory	screened	2	250	1	docs/discord-compatibility.md
89069e6e659187397592d01760e87f3b2f4a87e3	cce570e01f74f5b8da184fb36fe94ebe4eb85be5;1f87c10c75dc32970d318889b3b7a5f6ffe356db	chore(integration): include final commands review evidence	screened	3	264	0	
f859e5c2055fcdade82cfb197bfa8c4237729c61	89069e6e659187397592d01760e87f3b2f4a87e3;df0bc2312cb7f1dfe2d27f4f03768b557caab5c2	chore(integration): include final media review evidence	screened	4	194	0	
fec2ba954d77054acee5eff180eacc4ae4249704	f859e5c2055fcdade82cfb197bfa8c4237729c61;2d7ad3ff7a7432c77ab9b1938a30b51a4092b310	chore(integration): include final messaging review evidence	screened	4	255	0	
028518d00904b512ad10a74a5dd899d7035553a3	fec2ba954d77054acee5eff180eacc4ae4249704;44ba2d58b1edec4e1c020843e397f88a404f1d30	chore(integration): include final profiles review evidence	screened	3	249	0	
e3f1056716e8612f2e245601108fef8da9867970	028518d00904b512ad10a74a5dd899d7035553a3;17dd6ea6fc9e0e71adef4f1df6a298755ca52754	chore(integration): include final onboarding review evidence	screened	3	258	0	
343e4f87d71ebac0ae15b9fe15eec8659bc9a47d	e3f1056716e8612f2e245601108fef8da9867970;98148aace31d9d3318de7a32cd2272112c7421ab	chore(integration): include final community review evidence	screened	3	274	0	
3d1acc7968e228c64fbe683b0e13aa9cd0804502	4806c9bb4a0f2646bf3e43e048e08796843705b8;d9d87471f0ea2190da3f90db815e115045461703	merge(reliability): resolve conflicts with current upstream main	screened	163	103	34	.github/workflows/ci.yml;Cargo.lock;apps/desktop/Cargo.toml;apps/desktop/src/avatars.rs;apps/desktop/src/cache.rs;apps/desktop/src/connection.rs;apps/desktop/src/credentials.rs;apps/desktop/src/main.rs;apps/desktop/src/sign_in.rs;apps/desktop/src/updater_install.rs;apps/desktop/src/uploads.rs;apps/desktop/src/voice.rs;crates/client-core/src/lib.rs;crates/client-core/src/presence.rs;crates/client-core/src/search.rs;crates/discord-api/src/lib.rs;crates/discord-api/src/upload.rs;crates/discord-gateway/src/lib.rs;crates/local-store/src/lib.rs;crates/platform/Cargo.toml;crates/ui/locales/en-US/main.ftl;crates/ui/src/avatars.rs;crates/ui/src/design.rs;crates/ui/src/fonts.rs;crates/ui/src/friends.rs;crates/ui/src/gif_favorite_tests.rs;crates/ui/src/lib.rs;crates/ui/src/settings.rs;crates/ui/src/timeline.rs;docs/discord-compatibility.md;docs/performance.md;docs/storage-policy.md;tests/xtask-package.cjs;tools/xtask/src/main.rs
38e77125a3b00564c4d6fd30a1edb9742bab1d28	f9e39f792b2fe0af02f2c1e791e1516147084824;75f9878c2481ff2f9dc455ddfa7da4633ac734f7	merge(sync): retain fork features with latest parent main	screened	38	150	18	.github/workflows/ci.yml;Cargo.lock;README.md;apps/desktop/Cargo.toml;apps/desktop/src/app_settings.rs;apps/desktop/src/main.rs;apps/desktop/src/updater_install.rs;crates/discord-api/src/lib.rs;crates/local-store/src/lib.rs;crates/platform/Cargo.toml;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;crates/ui/src/voice.rs;docs/performance.md;docs/storage-policy.md;packaging/linux/README.md;packaging/linux/install-build-deps.sh;tests/xtask-package.cjs
5af6adb381c6192ca11e55b5a400da2a8465789e	38e77125a3b00564c4d6fd30a1edb9742bab1d28;ae8908edf4fa17ae058cda6a3ade9fd1799445c1	merge(parity): integrate fork feature pull requests 7 through 15	screened	292	38	20	.github/workflows/ci.yml;Cargo.lock;README.md;apps/desktop/src/app_settings.rs;apps/desktop/src/main.rs;apps/desktop/src/sign_in.rs;crates/client-core/src/read_state.rs;crates/discord-api/src/lib.rs;crates/local-store/src/lib.rs;crates/ui/locales/cs/main.ftl;crates/ui/locales/en-US/main.ftl;crates/ui/src/categories.rs;crates/ui/src/guild_folders.rs;crates/ui/src/lib.rs;crates/ui/src/notifications.rs;crates/ui/src/server_menu.rs;crates/ui/src/settings.rs;crates/ui/src/voice.rs;docs/performance.md;docs/storage-policy.md
d31af6a6a15ad146fc630d369ece7eeeffe8d603	5af6adb381c6192ca11e55b5a400da2a8465789e;b9a28702fa20300fb0769e9ecac6a130a457029c	merge(packaging): integrate verified installer workflow from PR 2	screened-full-tree	1	994	1	.github/workflows/windows-installers.yml
35f31bdd32328fb3f3d5deb1c1daa215d60e3027	b515ed93dab7afa5fac5441dc45bab6e972842fc;8e49770ca6d512b65cab3b67c51c7e9ed23f5bad	merge(video): retain the superseding implementation for PR 6	screened-full-tree	0	1061	0	
4b222963d857e1b5d83982b249d448710de08b7e	da97a14f9edee868e0773c01e110eaab0eb07649;2902d7bc7a1e91d0f3f962a5c7d5c51853540683	merge(voice): integrate call diagnostics, statuses and LavaSRv2 from PR 16	screened	80	0	0	
3e92017215b98ccfac70b9288352a5a7671c6ff3	4b222963d857e1b5d83982b249d448710de08b7e;0f86c389af00e0cc61805561c2313cdbd9acd4d8	merge(chat): integrate GIF ordering and server emoji fixes from PR 17	screened	13	80	3	apps/desktop/examples/profile_preview.rs;crates/ui/src/lib.rs;docs/performance.md
c0846c91b15658ce0a6b051511d893b11df6117d	3e92017215b98ccfac70b9288352a5a7671c6ff3;f89a7fccb6a932a0f124c77a63ddc7004bb6205e	merge(ui): integrate chat typography and embedded media fixes from PR 18	screened	31	90	11	apps/desktop/examples/profile_preview.rs;apps/desktop/src/main.rs;crates/platform/src/lib.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;crates/ui/src/mentions.rs;docs/design.md;docs/discord-compatibility.md;docs/performance.md;docs/platform-support.md;docs/storage-policy.md
bc35a629eeed1d80708baf66152bbb0a91005989	5775101829dde47d3319228ed711f3c5ff485d5d;62a21c313bf3b7c4a6496a9c2650b1817b6e2d9c	Merge pull request #19 from MCShotty/fix/inline-embed-playback	screened	32	0	0	
55f48f57389f3792d7a064368b79749fb83160b4	bc35a629eeed1d80708baf66152bbb0a91005989;c7968095aadebe16078f698e8211a470b66caafd	Merge pull request #20 from MCShotty/feat/conversation-qol	screened	165	0	0	
90cb0cbe69f4b3624d438344f8727cab376b13a2	55f48f57389f3792d7a064368b79749fb83160b4;30d3437ffe6a3b5d06ecd2ae67c7d2f1c76cd28b	Merge pull request #21 from MCShotty/feat/server-controls-and-moderation	screened	106	0	0	
6d71c738d6e4d48bb91599658e0f1048b74656be	90cb0cbe69f4b3624d438344f8727cab376b13a2;be2f6eca4136bee3a88207c17c8bf76bdb99f599	Merge pull request #22 from MCShotty/fix/windows-capture-overhead	screened	28	0	0	
149644aa3b755ab7282783c11a394aec12b059ef	6d71c738d6e4d48bb91599658e0f1048b74656be;6a4b84a7a5c5c53ed154c5fee2035c3f81870b63	Merge pull request #23 from MCShotty/refactor/codebase-simplification	screened	76	0	0	
2f8ddba0c378d04c4189490d3491050b8712ee96	149644aa3b755ab7282783c11a394aec12b059ef;dd69b7bc6211cc2a287206914fd7b34ad952a9b2	Merge pull request #24 from MCShotty/fix/streaming-regression	screened	62	0	0	
70ef19d2b9364b8c448ca9368ba2ca3c3d319ad3	2f8ddba0c378d04c4189490d3491050b8712ee96;c0075c9687d248cb4eadef810fb68670482a26e8	Merge pull request #25 from MCShotty/fix/ffmpeg-source-download	screened	2	0	0	
1c2de8d4f09c6ffd3623c372c0bf1edc2fbfb248	70ef19d2b9364b8c448ca9368ba2ca3c3d319ad3;d11d2aee92225474731809320e958218fac28df2	Merge pull request #26 from MCShotty/fix/stream-buffering-shutdown	screened	25	0	0	
1c906127b5cac8efd79215f26b0638cfd1f7f131	1c2de8d4f09c6ffd3623c372c0bf1edc2fbfb248;e73bb7b0af3b2c902c96f66f50ea7e0cb3007dc9	Merge pull request #27 from MCShotty/fix/channel-preferences-and-browser	screened	42	0	0	
2eada56b2ab5a221bbdc314c0365be6161134753	1c906127b5cac8efd79215f26b0638cfd1f7f131;3e4b854b54694d4a080770785dcf18557a0fa202	Merge pull request #28 from MCShotty/fix/gateway-recovery-and-application-audio	screened	47	0	0	
d1fb20e3a9beccbf8cdff4d3abe6572ae62efde4	2eada56b2ab5a221bbdc314c0365be6161134753;c991521bbf34b2ecd83887db9198d983b4fe3687	Merge pull request #29 from MCShotty/feat/desktop-ui-polish	screened	47	0	0	
c5adaa9be56b4b471fb248bdcdf06b614a420a90	d1fb20e3a9beccbf8cdff4d3abe6572ae62efde4;dff256ff43c3f4321e42e1ee6e3d9809980fefba	Merge pull request #30 from MCShotty/feat/webcam-denoising	screened	39	0	0	
c65193f7ae57d66809bf3f205efe18c68ef4811f	c5adaa9be56b4b471fb248bdcdf06b614a420a90;af8653089d0324741a2f4027f4a0d447ef0f2016	Merge pull request #31 from MCShotty/fix/discord-connection-reliability	screened	51	0	0	
39060d31760b0889a44ca53163a8815de8b52455	c65193f7ae57d66809bf3f205efe18c68ef4811f;4e7c2aa7ca81c71319c5e3f437f5f8d7b5d89be8	Merge pull request #32 from MCShotty/fix/chat-member-loading	screened	49	0	0	
64760a3fa2078fc2f60d1b0c96725a7657dfc5b5	39060d31760b0889a44ca53163a8815de8b52455;0d3d57dfd3ba675ebf819b489dffa030832bbdc0	Merge pull request #33 from MCShotty/feat/force-sync-cache	screened	149	0	0	
4a4d299375517d80c526e03c7b267fd17d7295cb	bb743489c27b126a8a3fca078ccd5035240237b1;64760a3fa2078fc2f60d1b0c96725a7657dfc5b5	Merge fork main into webcam filter branch	screened	149	47	6	Cargo.lock;apps/desktop/src/desktop_startup.rs;crates/ui/locales/en-US/main.ftl;crates/ui/src/lib.rs;crates/ui/src/voice.rs;docs/performance.md
52a9b3aeee7e1546df47f998ccfcbf64c329a15f	64760a3fa2078fc2f60d1b0c96725a7657dfc5b5;4a4d299375517d80c526e03c7b267fd17d7295cb	Merge pull request #34 from MCShotty/fix/webcam-filter-toggle	screened	47	0	0	
9fd017f7ba6264fe013dbb02eb6460e4566499c5	52a9b3aeee7e1546df47f998ccfcbf64c329a15f;cc5dc66f2f9a819921d46b9cc6a6af536996bb83	Merge pull request #35 from MCShotty/fix/app-reliability-20261031	screened	27	0	0	
7677ecbc1ebf0a8967b12f1a773be697d2913a14	9fd017f7ba6264fe013dbb02eb6460e4566499c5;a029f30e803eb212eb39777c79c61dcf2aa765f2	Merge pull request #36 from MCShotty/refactor/measured-performance-20261031	screened	5	0	0	
1e8123c0f9028e90500993b01314a97c7a91dc5c	7677ecbc1ebf0a8967b12f1a773be697d2913a14;0b2bcace296bab48669da8451487f734ec7b4726	Merge pull request #37 from MCShotty/feat/nuserein-brand-20261031	screened	107	5	0	
287182f3a4d1c258b2ab7eb2c51b3d0b616bf14c	1e8123c0f9028e90500993b01314a97c7a91dc5c;ebe068eaa3a41cc2e7d39e4814b0a518df052bc2	Merge pull request #38 from MCShotty/fix/systematic-bug-audit-20261101	screened	55	0	0	
2f09b9d7f6b13b325cfae61ff39f41ccbcfe36cf	287182f3a4d1c258b2ab7eb2c51b3d0b616bf14c;94696f7cb328c91c6e6b8e26f8f6712531bf8943	Merge pull request #39 from MCShotty/fix/mention-identity-20261102	screened	14	0	0	
a692f2bae12ac134f5d7584c5f19a5b5cfd6df37	2f09b9d7f6b13b325cfae61ff39f41ccbcfe36cf;ee03deee965b0208db27c0dd94de0def459cf8b9	Merge pull request #40 from MCShotty/fix/nuserein-app-icons-20261102	screened	8	14	0	
b07f9b314db01ca745ad2dafe3855bd7abdacd37	a692f2bae12ac134f5d7584c5f19a5b5cfd6df37;7c21d2706f7762d05c0164ac0c6fcffbe0b7d140	Merge pull request #41 from MCShotty/fix/nix-package-builds-20261108	screened	4	0	0	
76d038ad5a56a760ca24c8fcf28038420bb6a2c0	b07f9b314db01ca745ad2dafe3855bd7abdacd37;7c8cfa64ae22332d9fef7cc2dfe3dfe458c4a0cf	Merge pull request #42 from MCShotty/fix/windows-warp-test-isolation-20261108	screened	1	4	0	
26c12a4bedaf84ee8ca5ac2990e223b72c965fb6	76d038ad5a56a760ca24c8fcf28038420bb6a2c0;cafb61dfd96b6203459c0b1b0d3d3e7068b37bad	Merge pull request #43 from MCShotty/fix/nix-amf-runtime-discovery-20261109	screened	23	0	0	
b490844ebfd4650a7082d497f1cee759803d62f8	146bd4c430176447acb8cb00435fa4735050be6e;26c12a4bedaf84ee8ca5ac2990e223b72c965fb6	Merge fork main into bug-hunt branch	screened	23	37	4	docs/performance.md;packaging/ffmpeg/README.md;packaging/ffmpeg/test_bundle.py;scripts/build-ffmpeg.py
42ad076871757225fe50a4d8e4b3ab8bc5cfef30	26c12a4bedaf84ee8ca5ac2990e223b72c965fb6;b490844ebfd4650a7082d497f1cee759803d62f8	Merge pull request #44 from MCShotty/fix/app-bug-hunt-20261116	screened	37	0	0	
5e21524c0cbfc256edc7772bf58175fc57960829	42ad076871757225fe50a4d8e4b3ab8bc5cfef30;15bce037e3e007a63aa70264815406fc0f5b145c	Merge pull request #45: composer editing and cached nickname lookup	screened	41	0	0	
17dad1263da827da89a2fc896c0796ca7c2c43af	5e21524c0cbfc256edc7772bf58175fc57960829;c85e506f957b852907c83fd61d1add6d1cade790	Fix mentions, embeds, and desktop reliability (#46)	screened	44	0	0	
dde41b5f617105fc6b7a6ce34e6ffaf019313d9e	c64eca25d853f0ef166dab7e6d08aae22daaa97c;7f627a6e09c2541100dd92efdb9044d13d277ed8	Merge pull request #47: Fix chat interactions and Gateway reconnect recovery	screened	12	0	0	
c491383cae3432193215afe9c23f355243a9908b	dde41b5f617105fc6b7a6ce34e6ffaf019313d9e;552e5d8d3273ef430e5d965f837b2c8cd583d8cc	Merge pull request #48 from MCShotty/design/signal-desk	screened	90	0	0	
1bec145128888d0e529a22531546bf534c87899d	0d833362b5c678cfeda7ba1d56b45e2e140c0cc2;0a0685c41e3d248a4a125e0bf6ad4cd6709d5636	Merge branch 'fix/history-colors-media' into fix/voice-crypto-provider	screened	17	53	0	
75366ae9a78797e89a2a662cf6164acd65a53079	1bec145128888d0e529a22531546bf534c87899d;db455399b0627db8b1991073d1c1dba3f0c43569	Merge branch 'fix/history-colors-media' into fix/voice-crypto-provider	screened	8	53	0	
8383d62c64677196c5b14a99f1dbe0f218fd3229	75366ae9a78797e89a2a662cf6164acd65a53079;4e9a9a5d90334e8539140832d9d550f4c4ba3beb	Merge branch 'fix/history-colors-media' into fix/voice-crypto-provider	screened	1	53	0	
2f88109a5642e42e67b3435eda920427039dae41	8383d62c64677196c5b14a99f1dbe0f218fd3229;90413ce1a057f31d01aef5a15f6521569e21ee0c	Merge branch 'fix/history-colors-media' into fix/voice-crypto-provider	screened	1	53	0	
fbfe28e9721379d91e1bf1d816405e17cb2c6bb2	2f88109a5642e42e67b3435eda920427039dae41;f83e90146418004c6ec3a10a4f61947395cb1afd	Merge branch 'fix/history-colors-media' into fix/voice-crypto-provider	screened	7	53	0	
1b34841b1ea011d0c72e742f9e682c1cf3754b58	fbfe28e9721379d91e1bf1d816405e17cb2c6bb2;5f003380a181b24a16552ac15c5506faed821c40	Merge branch 'fix/history-colors-media' into fix/voice-crypto-provider	screened	2	53	0	
c06f8015063e37c67702ec00ea011deb9ebf6cad	5f003380a181b24a16552ac15c5506faed821c40;1b34841b1ea011d0c72e742f9e682c1cf3754b58	Merge pull request #50 from MCShotty/fix/voice-crypto-provider	screened	53	0	0	
c4c0e2b69c8c92e0d22a5632a94bb0c1c884a0df	adb9fc69f1943960bfde3c8644bd4ba57b2965e1;d177e80ee618aebbcda3ddb39f7b23d9f3bda9b9	chore(voice): include the history probe in the Windows test build	screened	7	21	2	crates/ui/locales/en-US/main.ftl;docs/discord-compatibility.md
85c4199220d5817c776bdb41d2b82aa8944aee37	c4c0e2b69c8c92e0d22a5632a94bb0c1c884a0df;c562507e732b7055ec7d6d700289a14d9bb188c4	Merge pull request #52 from MCShotty/design/signal-desk-full-pass	screened	85	0	0	
d6f2aecbadeec2aed561ee8b6ec9c3a790915e85	e158d709e00891d13a7421ddc7122e61d3b989cf;85c4199220d5817c776bdb41d2b82aa8944aee37	Merge pull request #51 from MCShotty/fix/voice-join-watch-icons	screened	91	8	2	crates/ui/locales/en-US/main.ftl;docs/discord-compatibility.md
d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3	c491383cae3432193215afe9c23f355243a9908b;d6f2aecbadeec2aed561ee8b6ec9c3a790915e85	Merge pull request #49 from MCShotty/fix/history-colors-media	screened	164	0	0	
```
<!-- merge-parent-ledger:end -->

## Follow-up: direct recheck of normalized duplicate candidates

Exact content comparison across each candidate group: per-file path/status, previous_filename, additions/deletions, all patch lines. Compare raw changed lines exactly (including whitespace), then full patch with hunk header offsets removed but context retained. This is direct equality, not hash equality. Still not git patch-id, and same patch does not establish equivalent post-application behavior or reachability. Merge commits excluded.

<!-- duplicate-recheck:start -->
```tsv
fingerprint	shas	status	exact_changed_lines_groups	context_equal_groups
866e033c7294969f	d53f46a0a3a403abfaef82b9ab165a2939afed7d;623ef63514c1b68c516bc4b047503cead6b23511	checked	d53f46a0a3a403abfaef82b9ab165a2939afed7d,623ef63514c1b68c516bc4b047503cead6b23511	d53f46a0a3a403abfaef82b9ab165a2939afed7d,623ef63514c1b68c516bc4b047503cead6b23511
d147804407976be	13b43e801d5e8b3e5fd9e83d5dfa72ff0385bdd4;7751f92c7bfb9d586f0702e6bac817b6310dd3ae	checked	13b43e801d5e8b3e5fd9e83d5dfa72ff0385bdd4,7751f92c7bfb9d586f0702e6bac817b6310dd3ae	13b43e801d5e8b3e5fd9e83d5dfa72ff0385bdd4,7751f92c7bfb9d586f0702e6bac817b6310dd3ae
d16f12bebf9d3743	3f81b354134ad73e8243a6dca1b3edcd2b195c58;73547f666b5a4c377031d4e07877056aa68dec18	checked	3f81b354134ad73e8243a6dca1b3edcd2b195c58,73547f666b5a4c377031d4e07877056aa68dec18	3f81b354134ad73e8243a6dca1b3edcd2b195c58,73547f666b5a4c377031d4e07877056aa68dec18
76d34831a804bd69	b5e63da6d9309ee282a05bd1fe8a7974b3f1d718;b1e936586e9761e96b859434b2ed26ccaa529997	checked	b5e63da6d9309ee282a05bd1fe8a7974b3f1d718,b1e936586e9761e96b859434b2ed26ccaa529997	b5e63da6d9309ee282a05bd1fe8a7974b3f1d718,b1e936586e9761e96b859434b2ed26ccaa529997
9aa6fb6b26bae295	a8acb6fcc3304a55b686473e441ca46b50b2e637;4add822b419b96bb5700699679389f4eac8a3870	checked	a8acb6fcc3304a55b686473e441ca46b50b2e637,4add822b419b96bb5700699679389f4eac8a3870	a8acb6fcc3304a55b686473e441ca46b50b2e637,4add822b419b96bb5700699679389f4eac8a3870
1ae4ee27b863f2a8	1ea17f708f7ea9558211bedb11a2c0a7265ba4db;782add7a629017a6bef6d9c6597bb5eef76bd017	checked	1ea17f708f7ea9558211bedb11a2c0a7265ba4db,782add7a629017a6bef6d9c6597bb5eef76bd017	1ea17f708f7ea9558211bedb11a2c0a7265ba4db,782add7a629017a6bef6d9c6597bb5eef76bd017
b416459eeeca2209	5b54b63fe3684309dc15d7a7ec7d53c96d70d504;8e49770ca6d512b65cab3b67c51c7e9ed23f5bad	checked	5b54b63fe3684309dc15d7a7ec7d53c96d70d504,8e49770ca6d512b65cab3b67c51c7e9ed23f5bad	5b54b63fe3684309dc15d7a7ec7d53c96d70d504,8e49770ca6d512b65cab3b67c51c7e9ed23f5bad
2b93e86518781471	57671163244944ca4a200ce2659d9eccc9c8d686;dc633980cae127e067039c2b03fcc661a4d0792d;9895a36573be2cc91a333d54089b434d8369cc59;2ca4e6fb6c2631f4c7834da255ddb6ce7f5c2fa4;d33105e548740d87ba9231bd479c532a81045fe0;c5c3cc3f930f1854b3b83b63d42781fd833028b2;f347f406062ee4c1832b0ea7868bc82319dbad56;f7ac9e47e10c53fb5b28848dc811eb8a86d08901	checked	57671163244944ca4a200ce2659d9eccc9c8d686,dc633980cae127e067039c2b03fcc661a4d0792d,9895a36573be2cc91a333d54089b434d8369cc59,2ca4e6fb6c2631f4c7834da255ddb6ce7f5c2fa4,d33105e548740d87ba9231bd479c532a81045fe0,c5c3cc3f930f1854b3b83b63d42781fd833028b2,f347f406062ee4c1832b0ea7868bc82319dbad56,f7ac9e47e10c53fb5b28848dc811eb8a86d08901	57671163244944ca4a200ce2659d9eccc9c8d686,dc633980cae127e067039c2b03fcc661a4d0792d,9895a36573be2cc91a333d54089b434d8369cc59,2ca4e6fb6c2631f4c7834da255ddb6ce7f5c2fa4,d33105e548740d87ba9231bd479c532a81045fe0,c5c3cc3f930f1854b3b83b63d42781fd833028b2,f347f406062ee4c1832b0ea7868bc82319dbad56,f7ac9e47e10c53fb5b28848dc811eb8a86d08901
92c22b071f8dc295	4da17372ede1d80ebd7baddb0c5b1c3ba6298248;c23f7fd5d8f4e1774e91bbc42d73e026b94e6383	checked	4da17372ede1d80ebd7baddb0c5b1c3ba6298248,c23f7fd5d8f4e1774e91bbc42d73e026b94e6383	4da17372ede1d80ebd7baddb0c5b1c3ba6298248,c23f7fd5d8f4e1774e91bbc42d73e026b94e6383
4ee78d7fdf6e4a85	223b27cfe1da6bdd49618955d7003554f8a0b145;be3f6d721a3830199b1d98194515f2c4bcbda2a1	checked	223b27cfe1da6bdd49618955d7003554f8a0b145,be3f6d721a3830199b1d98194515f2c4bcbda2a1	223b27cfe1da6bdd49618955d7003554f8a0b145,be3f6d721a3830199b1d98194515f2c4bcbda2a1
43ebbc0258c2cf96	1f89d032012c09642bec99cc48fcf68493153863;cba7f78ddad49ac2effeb85ec6c1ff807d2c7cfb	checked	1f89d032012c09642bec99cc48fcf68493153863,cba7f78ddad49ac2effeb85ec6c1ff807d2c7cfb	1f89d032012c09642bec99cc48fcf68493153863;cba7f78ddad49ac2effeb85ec6c1ff807d2c7cfb
fe91cd2481372a2e	ce3b44c923a3ad93321eb0d1bb078670fe8e4e0b;94b6e7baf9a100865e26cc397ac4e1d095bb4e59;c3b9044858a165878bffa8ccbf7e1d72c15bf7d3	checked	ce3b44c923a3ad93321eb0d1bb078670fe8e4e0b,94b6e7baf9a100865e26cc397ac4e1d095bb4e59,c3b9044858a165878bffa8ccbf7e1d72c15bf7d3	ce3b44c923a3ad93321eb0d1bb078670fe8e4e0b,94b6e7baf9a100865e26cc397ac4e1d095bb4e59;c3b9044858a165878bffa8ccbf7e1d72c15bf7d3
1b8d1783c865f2d5	46a04da3543e4058d87696dee423b588ffee659c;72170aadce813fe712f6e39339461977f0aebbfb	checked	46a04da3543e4058d87696dee423b588ffee659c,72170aadce813fe712f6e39339461977f0aebbfb	46a04da3543e4058d87696dee423b588ffee659c,72170aadce813fe712f6e39339461977f0aebbfb
39e89ed1951278c0	0e7c26e38d33c94e734a83b4d56175f3eb945439;1d26fd948907413dc9e0b88f82ba58119423898b	checked	0e7c26e38d33c94e734a83b4d56175f3eb945439,1d26fd948907413dc9e0b88f82ba58119423898b	0e7c26e38d33c94e734a83b4d56175f3eb945439,1d26fd948907413dc9e0b88f82ba58119423898b
4e758cc6444a386d	80350d0fa04d87caf6d9c2d359572f12b771e9ae;4d49222e2a1857d7c1a1805bc9bd5931f1ac2463	checked	80350d0fa04d87caf6d9c2d359572f12b771e9ae,4d49222e2a1857d7c1a1805bc9bd5931f1ac2463	80350d0fa04d87caf6d9c2d359572f12b771e9ae,4d49222e2a1857d7c1a1805bc9bd5931f1ac2463
bcd7a28cbeaffa23	92d5c3111de57429ea03a15324b08e49b3c0a3c7;ba6a9b69fe5f670cd796576fd7ebd4736c7a3e70	checked	92d5c3111de57429ea03a15324b08e49b3c0a3c7,ba6a9b69fe5f670cd796576fd7ebd4736c7a3e70	92d5c3111de57429ea03a15324b08e49b3c0a3c7,ba6a9b69fe5f670cd796576fd7ebd4736c7a3e70
b700cc0a0f3835df	77ec606f683ed703f13fcf08bb782a68ab2eb40c;cce570e01f74f5b8da184fb36fe94ebe4eb85be5	checked	77ec606f683ed703f13fcf08bb782a68ab2eb40c,cce570e01f74f5b8da184fb36fe94ebe4eb85be5	77ec606f683ed703f13fcf08bb782a68ab2eb40c,cce570e01f74f5b8da184fb36fe94ebe4eb85be5
```
<!-- duplicate-recheck:end -->
