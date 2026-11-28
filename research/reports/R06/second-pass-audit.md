# R06 — 第二次監査: 実装・台帳の反証

観測日 2026-11-28。初回の固定SHAを維持（異なる時点の資料を混同しない）。Draft PR #9 を追補。他の担当PR #1–8, #10 は存在を確認、未統合なので他担当の報告を最終判断としない。

## 1. ファイル単位の候補台帳
8リポジトリの recursive Git tree から license/notice/provenance、manifest、lock、native/model/font/audio/archive の名前ベース候補を抽出した [file-evidence.csv](file-evidence.csv)。
| repo | blob entries | candidate entries |
|---|---:|---:|
| Serein | 1908 | 341 |
| NuSerein | 1837 | 343 |
| Nivra | 1424 | 354 |
| dsrp | 1224 | 282 |
| YapFast | 6154 | 81 |
| Vencord | 818 | 10 |
| Equicord | 1961 | 13 |
| BetterDiscord | 352 | 6 |
総候補1430件、tree API truncated=false。PATH_ONLY は存在の証拠であり本文・実物の検証ではない。正規表現による抽出は画像一般、埋め込み文字列、ファイル内ライセンス、Git LFS実体、submoduleの内部などを網羅しない。取得ツリーについてNivra extensions/Cargo.lock が一度表示されたが内容API 404、再取得treeでは該当なし。固定SHAでの応答不整合として未確定扱いとし、ファイルの不存在を断定しない。

## 2. 補助 lockfile
[additional-lock-inventory.csv](additional-lock-inventory.csv) に15ファイル2407エントリを追加（root 5963とは別）。
| repo | examples/extensions | extensions | fuzz | release bun |
|---|---:|---:|---:|---:|
| Serein | 46 | 47 | 90 | 464 |
| NuSerein | 47 | 45 | 66 | 464 |
| Nivra | 19 | 404/不整合 | 37 | 464 |
| dsrp | 46 | 43 | 65 | 464 |
YapFast固定treeでは root以外の該当lockを検出せず。Rustはpackage blockの抽出、bunはtupleのテキスト抽出であり厳密parserは未実施。合計8370行はlock entry延べ件数であり固有crate数や配布物数ではない。実際のsource/target/feature graphと突合が必要。

## 3. ライセンス補足台帳の照合
[notice-overrides-audit.csv](notice-overrides-audit.csv): 各76件、総304件について name+version+source をroot Cargo.lockと完全一致比較。参照file/archivesのtree path存在も照合。
| repo | exact root match | not exact | extra evidence fields | missing referenced paths |
|---|---:|---:|---:|---:|
| Serein | 58 | 18 | 21 | 0 |
| NuSerein | 64 | 12 | 20 | 0 |
| Nivra | 64 | 12 | 21 | 0 |
| dsrp | 57 | 19 | 21 | 0 |
243 exact、61 not exact。not exact は古い版・別workspace・source表現違いの可能性があり違反の証拠ではない。追加フィールドは原文JSONを保持、unresolved等を含む（83件に追加field。全件が同一の問題とは限らない）。0 missing pathは存在のみ。完全な権利・hash・成果物coverageではない。
特に block2 0.6.2、dispatch 0.2.0、dispatch2 0.3.1、objc2 0.6.4、objc2-app-kit/audio-toolbox 0.3.2 等に、元grant/copyright本文が不足する旨の記載がある。MIT referenceを同梱しても不足grantを補えない。release gateでは到達可能な対象を個別確認し、上流へのlicense clarification、更新または除外を検討。
一次資料: [Serein](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/assets/licenses/dependencies/overrides.json), [NuSerein](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/assets/licenses/dependencies/overrides.json), [Nivra](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/assets/licenses/dependencies/overrides.json), [dsrp](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/assets/licenses/dependencies/overrides.json)。

## 4. CI実装と脆弱性例外
固定CI/xtask/release/audit.tomlを確認した。4forkとも cargo-deny 0.20.2 のバージョン検査と locked/offline licenses チェック、6ケースのfixture、cargo-audit 0.22.2 --deny warnings が記述されている（実行結果未確認）。fixtureにはGPL-only/欠落grantではなく欠落license宣言、optional path、exact MPL例外が含まれる。license policyはhost依存宣言の検査であってnative assetsや別配布GPL WASMの監査ではない。
| repo | CI | release publish needs | audit config |
|---|---|---|---|
| Serein | [118–144](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/ci.yml#L118-L144) | [prepare/build/linux](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.github/workflows/release.yml#L160) | [11 IDs, yanked disabled](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.cargo/audit.toml) |
| NuSerein | [452–478](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.github/workflows/ci.yml#L452-L478) | [prepare/build/linux](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.github/workflows/release.yml#L200) | [4 informational IDs](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.cargo/audit.toml) |
| Nivra | [127–149](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/ci.yml#L127-L149) | [prepare/build/linux/security](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/release.yml#L162-L189); CI aggregate includes licenses | [9 IDs](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.cargo/audit.toml) |
| dsrp | [125–151](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.github/workflows/ci.yml#L125-L151) | [prepare/build/linux](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.github/workflows/release.yml#L149) | [1 informational ID](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.cargo/audit.toml) |
Nivraにはrelease security gateがあり、初回の「分離される」結論を精密化する。security gateはlicense artifact gateではない。他workflow/branch protection/実行時設定は未確認。
Sereinのaudit設定には crypto-bigint, ctutils, pulldown-cmark, rustls-webpki, webpki-root-certs, webpki-roots, tokio の追加ignoreとyanked disableがある。Nivraには tract-nnef, paste, memmap2, anymap2, crypto-bigint の追加ignoreがある。Nivra CI 250行目ではcrypto-bigint 0.5.5の未修正警告をpre-release notesに追記するコードがある。これらはrepoが主張/設定したIDであり、RustSec原本・適用version range・実際の脆弱性の独立確認ではない。ignoreを新forkに無条件継承しない。個別owner/期限/到達性/修正upstream/代替featureを記録。yanked checkを無条件無効化しない。R09へ引継ぐ。

## 5. Vendor manifest 実読
Serein 11、NuSerein 9、Nivra 4、dsrp 4、YapFast 10、合計38件を読み取った。後3 repoは [vendor-manifests-part2.csv](vendor-manifests-part2.csv)。前2 repoの主要結論：
- Serein vendor/egui の6 crate (eframe, egui, egui-wgpu, egui-winit, egui_system_font_provider, epaint) 0.37.0 はMIT OR Apache-2.0、gpu-allocator 0.28.0同様。davey 0.1.4 / smithay-clipboard 0.7.3 MIT、wry 0.57.0 Apache-2.0 OR MIT、hpke-rs 0.6.1 MPL-2.0。
- NuSerein egui-wgpu 0.36.2、gpu-allocator 0.28.0 dual、davey 0.1.4 / openmls_basic_credential 0.5.0 / openmls_rust_crypto 0.5.1 / tokio-tungstenite 0.30.0 MIT、wry 0.57.0 dual、hpke-rs 0.6.1 と 0.8.1 はMPL-2.0（後者はlibcrux repository宣言）。
- YapFastのvendor webrtc-sys 0.3.35 はApache-2.0宣言だが、取得するWebRTC native archive/Chromium third partiesのlicenseはこの宣言ではない。tungstenite 0.26.2、cosmic-text 0.15.0 dual、iced renderers MIT、Matrix RTC AGPL/commercial。
manifest本文と原版/patchの権利調査を区別。全vendorのpatch差分/帰属・license原文は未確認。root lockのlocal行には別workspaceもありmanifestの存在は実リンク証明ではない。

## 6. リリース判定
R06はIN_PROGRESSのまま。未取得の全依存grant/脆弱性DB・成果物、全file headerと全patch作者のgrant、NivraのAPI応答不整合、厳密lock parser、実際の配布build、SBOM/署名/codec特許/モデル原本・法務確認が残る。新規機能の採用・実装・ライセンス変更・mainマージは行わない。証拠を追加したことと配布可を区別する。

## 7. RustSec 独立照合
RustSec/advisory-db の [main固定SHA 3eebb903ba6c43f60c57dc0e15fa61eef06231d1](https://github.com/RustSec/advisory-db/tree/3eebb903ba6c43f60c57dc0e15fa61eef06231d1) の recursive tree (1566 advisory entries, non-truncated) を取得。5つのroot Cargo.lockをcrate名で照合した [rustsec-candidates.csv](rustsec-candidates.csv)。949 repo/version/advisory ペア（267固有 advisory）。name-only は脆弱性判定ではない。撤回、affected ranges、実際の到達性、target、feature、native/JS は別。
| repo | lock entries with advisory name | candidate pairs |
|---|---:|---:|
| Serein | 95 | 152 |
| NuSerein | 106 | 181 |
| Nivra | 110 | 182 |
| dsrp | 103 | 179 |
| YapFast | 150 | 255 |
ignore config に出現した15固有 advisory の本文とpatched/unaffected範囲を独立取得し、全5repoのroot lockへ照合した [rustsec-targeted-review.csv](rustsec-targeted-review.csv)（79行、未収録crate行も含む）。
| repo | affected version range (到達性未判定) |
|---|---|
| Serein | crypto-bigint 0.5.5 (ignored) |
| NuSerein | 対象15件に限り affected rangeなし。未監査advisoryあり |
| Nivra | crypto-bigint 0.5.5, memmap2 0.5.10, tract-nnef 0.19.16 (全てignored) |
| dsrp | crypto-bigint 0.5.5, ctutils 0.4.2, pulldown-cmark 0.13.4, rustls-webpki 0.103.15, tokio 1.53.1, webpki-root-certs 1.0.9, webpki-roots 1.0.9 |
| YapFast | crypto-bigint 0.5.5 |
12該当行。CVE重複あり、実際の攻撃可能性ではない。pulldown-cmark は wikilinks option の有効性、memmap2/tokio は関数到達性、crypto-bigint は使用する秘密演算・compiler/CPU、tract-nnef はモデル入力の出所を精査。webpki 3 crateは同一CVE-2026-111943であり個別CVE件数として合算しない。
Sereinのctutils 0.4.6、pulldown-cmark 0.13.6、tokio 1.54.1 は対象advisoryの修正範囲内、rustls-webpki/webpki-root-certs/webpki-rootsはroot lockに存在しないがignoreが残る。これらはroot lockに限った古いignore候補で、他workspaceの監査で不要か確認するまで削除確定しない。Nivraのmemmap2 0.9.11は修正済みだが0.5.10が残り同じignoreを機械的に削除できない。ttf-parser、zbus_names、zvariant、zvariant_derive、paste、anymap2 は保守終了のinformationalであり脆弱性と区別。
NuSereinでcrypto-bigint 0.7.11等へ更新されている事実はupstreamに提案可能な候補（依存API・テスト・暗号互換の検証必須）。
15件に限定したversion照合であり cargo-audit の実行や267全本文の確認ではない。残り252 advisoryのversion範囲、各補助workspace、JS/native/モデルは未検証。R09へ引継ぎ。

## 8. Vendor provenance / blob comparison
38 manifest readに加え、34件のvendor patch/provenance文書を実読（Serein 6、Nu 9、Nivra 4、dsrp 4、YapFast 11、Twemoji含む）。[vendor-blob-comparison.csv](vendor-blob-comparison.csv) は共通vendor groupをSerein基準でパスとblob SHA比較した825行。同一blobは同一内容の証拠、異なるblobは改変の候補（改行差も含む）。upstream原版との全差分やgrantの確認とは区別する。
| fork | group | 共通 | 内容差 | Sereinのみ | forkのみ |
|---|---|---:|---:|---:|---:|
| Nu | davey | 23 | 3 | 0 | 0 |
| Nu | gpu-allocator | 26 | 0 | 0 | 0 |
| Nu | hpke-rs 0.6 | 27 | 0 | 0 | 0 |
| Nu | wry | 55 | 0 | 0 | 0 |
| Nivra | davey | 22 | 2 | 1 | 1 |
| Nivra | hpke-rs | 25 | 4 | 2 | 2 |
| Nivra | wry | 54 | 1 | 1 | 1 |
| Nivra | egui | 0 | 0 | 300 | 130 |
| dsrp | davey | 23 | 0 | 0 | 0 |
| dsrp | gpu-allocator | 26 | 1 | 0 | 0 |
| dsrp | hpke-rs | 27 | 0 | 0 | 0 |
| dsrp | wry | 55 | 0 | 0 | 0 |
| YapFast | davey | 21 | 19 | 2 | 1 |
Nu Davey signing_key_pair.rsにソース差がある。Nivra hpke-rs/src/kem.rs、wry/build.rs にも差。YapFast Daveyでは17 Rust filesにblob差、LICENSEも差。改行・元版・作者・暗号仕様の差分を調べるまで wholesale port禁止。Nivra eguiはディレクトリ配置そのものが異なり path compare で意味同等性を判断しない。

固定証拠と移植判断:
- [Serein egui](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/SEREIN-PATCH.md): c61b45f6570465f6445d6fc4251d1395db440223、patch seriesと6 crateの同一rev維持。既存upstream patch stackを優先し、iced rendererの持込みで重複させない。
- [Serein gpu-allocator](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/gpu-allocator/SEREIN-PATCH.md): 元3d4466e3331c43d1f85b937b775427b07d7a32fe、Windows binding範囲修正のみとの記載。dsrp版は説明だけ差（blob比較）。上流が修正したら撤去。
- [Serein hpke-rs](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/hpke-rs/SEREIN-PATCH.md): 元f3463e7530771d7f7116635335c25e7d2d11e861、MPL対応ソース必須。advisory解消の説明は実graph再確認。
- [Nu hpke-rs 0.8](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/vendor/hpke-rs-0.8/SEREIN-PATCH.md): 元24330863b3d1d4179e4bcea8cef6bf6fa313057e、MPL source delivery。OpenMLS credential/provider/Daveyと一括整合テストが必要。0.6 sourceも残るがroot lockは0.8.1。
- [Nu tokio-tungstenite](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/vendor/tokio-tungstenite/SEREIN-PATCH.md): 元4994a078037a18a9347b8cf49291a5031d63d9e0、MIT、rootsの下限を更新。upstreamが修正したら撤去。
- [Nivra egui](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/vendor/egui/NIVRA-PATCH.md): accesskit focus guard、上流masterに同等修正の記載。現在のSereinに既存か比較してから採用。
- [YapFast iced CPU](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/iced_tiny_skia/README.yapfast.md) と [GPU](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/iced_wgpu/README.yapfast.md): 独自描画patchの説明あり、MIT manifestを差分の再許諾と即断しない。原版/独自作者/対象file確認。
- [YapFast WebRTC](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/webrtc-sys/README.yapfast.md): Apache-2.0 wrapperで5変更の説明。native archiveの別license/third-party/ABI/rebuild必要。
- [YapFast Twemoji](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/twemoji/README.yapfast.md): discord/twemoji 187e1b77ee80532eb584bcf62a2266942fa39cf9、graphics CC BY 4.0、JS別。Serein系のjdecked由来と混同しない。
- [YapFast x264](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/x264-src/README.yapfast.md): 元373697b467f7cd0af88f1e9e32d4f10540df4687。GPL-2.0-or-later、vendored sourceとbuild flags、特許。
その他資料はfile-evidence.csvに固定path。patch原文を報告書に丸ごと転載しない。

## 9. Modファイル単位の追加証拠
Serein GPL WASM 3本の実際の source headerを確認: [text-commands](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/plugins/text-commands/src/lib.rs#L1-L18), [view-raw-message](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/plugins/view-raw-message/src/lib.rs#L1-L10), [external-search-tools](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/plugins/external-search-tools/src/lib.rs#L1-L12) はVendicated/port authorsの帰属とGPLv3-or-laterを保持。[SDK](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/Cargo.toml#L5) はdual。SDKとpluginの条件は異なる。
[Vencord CharacterCounter](https://github.com/Vendicated/Vencord/blob/ff5810de5ac334c912321d7528d6d923d28c2db5/src/plugins/characterCounter/index.tsx#L1-L5) と [Equicord同file](https://github.com/Equicord/Equicord/blob/8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c/src/plugins/characterCounter/index.tsx#L1-L5) はGPL-3.0-or-later。対して [Vencord DataStore](https://github.com/Vendicated/Vencord/blob/ff5810de5ac334c912321d7528d6d923d28c2db5/src/api/DataStore/index.ts#L1-L16) はApache-2.0 header。両repoの discord-types/package.json は LGPL-3.0-or-later。全体GPLという理由だけでこれら例外を無視しない。
[Equicord clipUpload](https://github.com/Equicord/Equicord/blob/8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c/src/equicordplugins/clipUpload.desktop/ffmpeg.ts#L1-L23) はGPL source header、CDN @ffmpeg/core 0.12.6を使用する記述とinline worker文字列あり。wrapper lockだけではcoreのcodec/config/source提供を保証できない。採用保留。
R04 Draft [固定report](https://github.com/choko510/Serein-docs/blob/cfae71188cea211970380f4c1df7e99c21b743fd/research/reports/R04-dsrp.md#L13-L39) と [harness](https://github.com/choko510/Serein-docs/blob/cfae71188cea211970380f4c1df7e99c21b743fd/research/reports/R04/mod-port-harness.md) を照合。166 catalog entries・31実装ラベルは静的主張であり、入力のVencord SHA/hash不明、個別portのgrantは未確定。R06として全166件の直接転写を許可しない。ID/独自仕様/独自説明、元コードと分離した実装、必要に応じGPL拡張としての審査。BetterDiscord addon一覧のライセンスは各作者のrepoで確認し、本体Apacheで一括許可しない。

## 10. 実行環境の限界
作業コンテナでgitのネットワーク接続を確認したがGitHub DNS解決失敗。cargo/cargo-auditもPATHに存在しない。clone、crate registry archive取得、cargo-audit実行、対象OS build/配布検査はできていない。connectorの固定GitHubテキスト/metadata取得のみで全依存原文・実物hash・法務審査を完了とはしない。残りは明示したrelease gateでfail closed。
