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
