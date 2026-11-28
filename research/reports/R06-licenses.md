# R06 — License and Dependency Compliance Audit

- 状態: IN_PROGRESS / Draft。固定ソースの初回監査。配布承認不可。
- 担当 / 日付: R06 / 2026-11-28
- docs base: c321cce7e4d43b47a4ad2f8b11134ea1d1dadfec (main); AGENTS、README、docs/01–04、research/README、reports/README、templates/research、PR template を読了。開始時 Issue/PR 取得結果は空、R06 branch 検索結果なし。共有台帳不変更。
- 比較 base / merge-base: ライセンススナップショット調査のため N/A。fork の個別コードの祖先/差分は R01–05 と照合が必要。
- 方法: GitHub API branches、git/trees?recursive=1（全8ツリー非 truncated）、contents SHA 固定取得、JS lockfile テキスト抽出。ローカル checkout/build/scan は未実施。ルートライセンス本文とマニフェスト確認済み。全ファイルのヘッダー、全依存の個別原文、全バイナリは未監査。
- 関連: R01–05, R07, R09, R11, R12。

## 要約
A+C を推奨: 本体 MIT OR Apache-2.0 を維持し、互換性の確認された差分を小さく取り込む。GPL 由来の機能は独立実装または適法と確認した拡張を選ぶ。B は GPL 直接移植が不可欠になったときの ADR 候補。最終ライセンスは未決定。
P0 release blockers: Discord 通知音の再配布根拠、NuSerein GPL FFmpeg の結合範囲、dsrp の生成カタログ/個別 port、未確認モデル/ネイティブバイナリ、全 artifact の source/notice coverage。GPL が悪いのではなく、上流への独自パッチ還元と配布契約に影響する。

## 固定 SHA / ルートライセンス
| Repo | Branch | HEAD | 宣言/本文 | 一次資料 |
|---|---|---|---|---|
| Serein | main | [`6d1fa13f776545492a0250ca3973c54890d8a286`](https://github.com/ViceVerse-cz/Serein/tree/6d1fa13f776545492a0250ca3973c54890d8a286) | MIT OR Apache-2.0 | [Serein:LICENSE-MIT](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/LICENSE-MIT) / [Serein:LICENSE-APACHE](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/LICENSE-APACHE) / [Serein:Cargo.toml](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml) / [Serein:THIRD_PARTY_NOTICES.md](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/THIRD_PARTY_NOTICES.md) |
| NuSerein | main | [`d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3`](https://github.com/MCShotty/NuSerein/tree/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3) | MIT OR Apache-2.0 | [NuSerein:LICENSE-MIT](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/LICENSE-MIT) / [NuSerein:LICENSE-APACHE](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/LICENSE-APACHE) / [NuSerein:Cargo.toml](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.toml) / [NuSerein:THIRD_PARTY_NOTICES.md](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/THIRD_PARTY_NOTICES.md) |
| Nivra | main | [`53f89bf4f7e2a64f3d57093ab505716ac163ae37`](https://github.com/vitorhubdev/Nivra/tree/53f89bf4f7e2a64f3d57093ab505716ac163ae37) | MIT OR Apache-2.0 | [Nivra:LICENSE-MIT](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/LICENSE-MIT) / [Nivra:LICENSE-APACHE](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/LICENSE-APACHE) / [Nivra:Cargo.toml](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.toml) / [Nivra:THIRD_PARTY_NOTICES.md](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/THIRD_PARTY_NOTICES.md) |
| dsrp | main | [`f5a8dfec0dfbfd345ad94dac980251783d90ac61`](https://github.com/projecthorizon993/dsrp/tree/f5a8dfec0dfbfd345ad94dac980251783d90ac61) | MIT OR Apache-2.0 | [dsrp:LICENSE-MIT](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/LICENSE-MIT) / [dsrp:LICENSE-APACHE](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/LICENSE-APACHE) / [dsrp:Cargo.toml](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/Cargo.toml) / [dsrp:THIRD_PARTY_NOTICES.md](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/THIRD_PARTY_NOTICES.md) |
| YapFast | main | [`cfa11e7cad4849dd4b29307ef862ac4216deb6c7`](https://github.com/yapfast/yapfast/tree/cfa11e7cad4849dd4b29307ef862ac4216deb6c7) | GPL-3.0-or-later | [YapFast:LICENSE](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/LICENSE) / [YapFast:Cargo.toml](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/Cargo.toml) |
| Vencord | main | [`ff5810de5ac334c912321d7528d6d923d28c2db5`](https://github.com/Vendicated/Vencord/tree/ff5810de5ac334c912321d7528d6d923d28c2db5) | GPL-3.0-or-later | [Vencord:LICENSE](https://github.com/Vendicated/Vencord/blob/ff5810de5ac334c912321d7528d6d923d28c2db5/LICENSE) / [Vencord:package.json](https://github.com/Vendicated/Vencord/blob/ff5810de5ac334c912321d7528d6d923d28c2db5/package.json) |
| Equicord | main | [`8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c`](https://github.com/Equicord/Equicord/tree/8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c) | GPL-3.0-or-later | [Equicord:LICENSE](https://github.com/Equicord/Equicord/blob/8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c/LICENSE) / [Equicord:package.json](https://github.com/Equicord/Equicord/blob/8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c/package.json) |
| BetterDiscord | development | [`033d4cb1f6bb411130fa6f6271cd360d780e9624`](https://github.com/BetterDiscord/BetterDiscord/tree/033d4cb1f6bb411130fa6f6271cd360d780e9624) | Apache-2.0 | [BetterDiscord:LICENSE](https://github.com/BetterDiscord/BetterDiscord/blob/033d4cb1f6bb411130fa6f6271cd360d780e9624/LICENSE) / [BetterDiscord:package.json](https://github.com/BetterDiscord/BetterDiscord/blob/033d4cb1f6bb411130fa6f6271cd360d780e9624/package.json) |

4 Rust fork は同一 Apache license blob 136d90045663ab0acaeff2a3ecf0013c968de8c9。MIT は Serein/NuSerein/dsrp が db954095584150ac9298035fbccb4c422dd5db7e、Nivra は 3956cf8bd7e87c944fa2be74760025c8a87e97cf（Nivra 著作権追加）。GPL 本文は YapFast/Vencord/Equicord で f288702d2fa16d3cdf0035b15a9fcbc552cd88e7。BetterDiscord Apache 本文は f433b1a53f5b830a205fd2df78e2b34974656c7b。dsrp の [dsrp:NOTICE](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/NOTICE) は Apache-2.0 配布選択と Serein 帰属を宣言するが、第三者由来コードに上書き適用しない。

## 証拠台帳
| ID | 固定証拠 | 事実・判断 | 水準 |
|---|---|---|---|
| E01 | [Serein:Cargo.toml#L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.toml#L10)（他3 fork は上表） | workspace dual license | CODE |
| E02 | [Serein:THIRD_PARTY_NOTICES.md#L30-L39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/THIRD_PARTY_NOTICES.md#L30-L39) | パッケージングが notice をコピーするのみ。検査は別 job、配布をブロックしない、artifact inventory なし。他3 fork にも同旨 | DOC |
| E03 | [Serein:THIRD_PARTY_NOTICES.md#L119-L125](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/THIRD_PARTY_NOTICES.md#L119-L125) / [Serein:extensions/plugins/text-commands/Cargo.toml](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/plugins/text-commands/Cargo.toml) / [Serein:extensions/plugins/text-commands/README.md](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/plugins/text-commands/README.md) | Equicord 200dba124066146a8f043fde7fc8b05e3dc5e68e 由来 GPL-3.0-or-later WASM 別配布の記載。text-commands manifest で確認。host の独立性は法務未確認 | CODE/DOC |
| E04 | [dsrp:tools/mod-port/catalog/gen-catalog.mjs#L1-L17](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/catalog/gen-catalog.mjs#L1-L17) / [dsrp:crates/extensions/src/builtin_plugins/catalog.rs#L1-L25](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/extensions/src/builtin_plugins/catalog.rs#L1-L25) / [dsrp:crates/extensions/src/builtin_plugins/mod.rs#L98-L105](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/extensions/src/builtin_plugins/mod.rs#L98-L105) | Vencord の名前・説明を取り込む生成器とネイティブ組込カタログ。生成物に先頭 GPL header が見当たらない。元 SHA/許諾/表現の実質性を確認するまで移植保留 | CODE |
| E05 | [NuSerein:packaging/ffmpeg/README.md](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/packaging/ffmpeg/README.md) / [NuSerein:THIRD_PARTY_NOTICES.md#L211-L243](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/THIRD_PARTY_NOTICES.md#L211-L243) | FFmpeg 7.1.5 GPL-2.0-or-later、動的結合、派生 camera filter あり。source 同梱と本体 MIT/Apache の表明は結合物の法的結論ではない | DOC |
| E06 | [YapFast:Cargo.toml#L7-L12](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/Cargo.toml#L7-L12) / [YapFast:vendor/x264-src/Cargo.toml](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/x264-src/Cargo.toml) / [YapFast:vendor/ffmpeg-src/Cargo.toml](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/ffmpeg-src/Cargo.toml) / [YapFast:vendor/matrix-rtc-livekit/Cargo.toml](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/vendor/matrix-rtc-livekit/Cargo.toml) | GPL-3.0-or-later、x264 GPL-2.0-or-later、FFmpeg LGPL-2.1-or-later AND MIT、Matrix AGPL-3.0-only OR commercial。選択 feature/成果物未確認 | CODE |
| E07 | [Serein:THIRD_PARTY_NOTICES.md#L154](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/THIRD_PARTY_NOTICES.md#L154) / [NuSerein:THIRD_PARTY_NOTICES.md#L141](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/THIRD_PARTY_NOTICES.md#L141) / [dsrp:THIRD_PARTY_NOTICES.md#L128](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/THIRD_PARTY_NOTICES.md#L128) | Discord 音源の許諾未確定と明記。新配布では置換または許諾取得 | DOC |
| E08 | [Vencord:packages/discord-types/LICENSE](https://github.com/Vendicated/Vencord/blob/ff5810de5ac334c912321d7528d6d923d28c2db5/packages/discord-types/LICENSE) / [Vencord:src/api/DataStore/LICENSE](https://github.com/Vendicated/Vencord/blob/ff5810de5ac334c912321d7528d6d923d28c2db5/src/api/DataStore/LICENSE) / [Vencord:src/main/themes/LICENSE](https://github.com/Vendicated/Vencord/blob/ff5810de5ac334c912321d7528d6d923d28c2db5/src/main/themes/LICENSE) と Equicord 同パス | LGPLv3、Apache-2.0 の例外ディレクトリ。実際に選ぶファイルの header/出所を照合 | CODE |
| E09 | [Serein:deny.toml](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/deny.toml) / [Serein:THIRD_PARTY_NOTICES.md#L130-L134](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/THIRD_PARTY_NOTICES.md#L130-L134) | cargo-deny 0.20.2 方針、MPL 等の例外。宣言チェックは配布監査の代替ではない | CODE/DOC |
| E10 | [NuSerein:assets/licenses/voice/lavasr/PROVENANCE.md](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/assets/licenses/voice/lavasr/PROVENANCE.md) | LavaSR モデル、ONNX export、ORT、Eigen、MSVC 再配布を別記。記載ハッシュは実物照合未実施 | DOC |
| E11 | [Nivra:THIRD_PARTY_NOTICES.md#L3-L11](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/THIRD_PARTY_NOTICES.md#L3-L11) | boringtun 0.7.1 BSD-3-Clause / smoltcp 0.14.0 0BSD の宣言 | DOC |

## ライセンス互換性（法的助言ではない）
| 形態 | MIT/Apache | GPL/AGPL | MPL/LGPL |
|---|---|---|---|
| 直接移植・翻訳・改変 | copyright/license/Apache変更通知・NOTICEを保持 | 翻訳でも派生性が消えない。GPLの結合物をMITだけで配布不可。AGPLネットワーク条件も確認 | MPL対象ファイルを元条件で提供。LGPL改変はLGPL条件を保持 |
| 静的リンク | 通常可、第三者条件確認 | 一体の結合物として原則GPL互換配布を検討 | MPLはファイル単位。LGPLは再リンク可能な材料等が必要 |
| 動的リンク | 通常可 | 動的のみで免責されない | LGPLの適切な共有ライブラリ方式/再リンク、改変デバッグ用リバースエンジニアリング制限禁止など |
| IPC/別プロセス | 通常可 | 通信の意味、密結合、専用設計、配布形態を総合判断。単なる集合と区別 | ライブラリ/プログラム単位の条件を確認 |
| WASM | 通常可 | sandboxはセキュリティ境界であって自動的な法的境界でない | 同様に実質を確認 |
| 独立実装 | 仕様・事実から新規コード。元コードの表現を写さない | 独立性を設計記録・テスト仕様・レビューで裏付ける。特許/契約別 | 同左 |
| カタログ・説明文 | 出所/通知確認 | 短い名称・事実と創作的説明・選択配列は別。コピーを避け独自記述、法務判断 | 同左 |
| ソース公開 | 原条件保持 | GPL §4–6 等。公開repoだけで対応するソースの提供を満たすとは限らない | 対象ファイル/ライブラリの条件 |
| バイナリ配布 | notice/変更表示等 | 対応ソース・ビルド/インストール手順、該当時インストール情報、追加制限禁止 | 対応ソース案内、LGPL再リンク条件等 |

MIT/Apache-2.0 は GPLv3 と通常互換（Apache-2.0 と GPLv2-only は非互換）。GPL-2.0-or-later を GPLv3 で扱う余地はあるが全構成要素の確認が必要。MPL §3.2/3.3、Exhibit B を確認。著作権者の許諾なしに既存GPLコードをdual licenseへ変更できない。一次資料: [GPLv3](https://www.gnu.org/licenses/gpl-3.0.html) §§4–6, [LGPLv3](https://www.gnu.org/licenses/lgpl-3.0.html) §4, [FSF FAQ](https://www.gnu.org/licenses/gpl-faq.html) (解釈指針であり裁判所判断ではない), [MPL 2.0](https://www.mozilla.org/en-US/MPL/2.0/) §§3.1–3.3, [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) §§3–4, [FFmpeg legal](https://ffmpeg.org/legal.html)。

## 依存 inventory
| Repo | lock | 行数 | 固有名 | 複数出現名 |
|---|---|---:|---:|---:|
| Serein | [Serein:Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock) | 889 | 803 | 80 |
| NuSerein | [NuSerein:Cargo.lock](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.lock) | 909 | 811 | 93 |
| Nivra | [Nivra:Cargo.lock](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.lock) | 914 | 816 | 76 |
| dsrp | [dsrp:Cargo.lock](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/Cargo.lock) | 881 | 792 | 74 |
| YapFast | [YapFast:Cargo.lock](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/Cargo.lock) | 1021 | 886 | 114 |
| Vencord | [Vencord:pnpm-lock.yaml](https://github.com/Vendicated/Vencord/blob/ff5810de5ac334c912321d7528d6d923d28c2db5/pnpm-lock.yaml) | 345 | 300 | 27 |
| Equicord | [Equicord:pnpm-lock.yaml](https://github.com/Equicord/Equicord/blob/8d63e9694b2ef5195806b3f8b2e03135a4b4ea2c/pnpm-lock.yaml) | 365 | 322 | 22 |
| BetterDiscord | [BetterDiscord:bun.lock](https://github.com/BetterDiscord/BetterDiscord/blob/033d4cb1f6bb411130fa6f6271cd360d780e9624/bun.lock) | 639 | 553 | 47 |
Rust 4,614 package entries、JS 1,349 抽出 entries、計5,963。Rust は [[package]] 全ブロックを name/version/source/checksum 抽出。JS は pnpm 両 YAML document の packages key（snapshots 非対象）と bun tuple を正規表現で抽出した暫定 inventory であり parser による網羅性検証は未実施。複数出現は異なる version とは限らず source/peer/path 差も含む。CSV の license は notice/manifest 宣言レベルの一部のみ、NOASSERTION は未知で許可ではない。依存ごとの exact license 原文・脆弱性・保守・feature/target/成果物 membership は未確認。lock があることは配布・リンクの証明ではない。ローカル/registry/git の区別と checksum を保持。

| 主要 crate | Serein | NuSerein | Nivra | dsrp | YapFast |
|---|---|---|---|---|---|
| egui/eframe | 0.37.0 local | 0.36.2 git 4821fc54 | 0.36.2 local/git 99df44a8 | 0.36.2 git 18ab43ae | iced 0.14.0 |
| wgpu | 30.0.1 | 30.0.2 | 30.0.1 | 30.0.1 | 27.0.1 |
| hpke-rs (MPL) | 0.6.1 local | 0.8.1 local | 0.6.1 local | 0.6.1 local | 0.6.1 registry |
| openh264/sys2 | 0.9.8 | 0.9.10 | 0.9.8 | 0.9.8 | lock 未検出 |
| zip | 9.0.5 | 9.8.1 | 9.0.3 | 4.6.1 | 0.6.6 |
| rusqlite | 0.41.1 | 0.43.0 | 0.40.2 | 0.40.2 | 0.40.2 |
| tokio | 1.54.1 | 1.54.1 | 1.53.3 | 1.53.1 | 1.54.1 |
| nnnoiseless | 0.5.2 | 0.5.2 | 0.5.2 | 0.5.2 | 0.5.2 |
| DeepFilter | local 0.1.0 | - | git 0.5.6 | - | local 0.5.7-pre |
| protect | - | - | boringtun 0.7.1/smoltcp 0.14.0 | - | - |
| LavaSR support | - | ort 2.0.0-rc.14 | - | - | - |

vendor inventory highlights: Serein local eframe/egui/egui-wgpu/egui-winit/epaint/font provider, hpke-rs, davey, gpu-allocator, wry, smithay-clipboard; NuSerein hpke-rs-0.8/openmls providers, egui-wgpu, tokio-tungstenite, wry, gpu-allocator, davey; Nivra egui/hpke-rs/davey/wry; dsrp gpu-allocator/hpke-rs/davey/wry. YapFast cosmic-text, davey, deep_filter, ffmpeg-src, iced renderers, Matrix RTC, tungstenite, webrtc-sys, x264-src. 個別のライセンス・変更履歴・exact source は要追加確認。YapFast では upstream MIT vendor に独自変更があるため、manifest の MIT 表記のみでパッチの再利用を許可しない。上流原版から再実装/差分帰属を追跡。

依存衝突: Serein の lock/patch を基準とし fork の lock を移植しない。egui/wgpu の世代と Windows ABI、hpke-rs/OpenMLS の暗号 API をセットで扱い、互換 adapter、feature flag、workspace dependency の最小差分を優先。重複は cargo tree -d と reverse tree で検証し、互換型境界・ビルド/性能・セキュリティの根拠なく強制 pin しない。依存の更新は独立PR→上流提案→採用後削除。vulnerability/maintenance は未判定（RustSec DB snapshot、OSV/npm audit、native CVE、upstream release/archival status が必要）。

## 機能・変更単位の判定
| 候補 | 上流/依存 | A–D（保守分類） | 提案 |
|---|---|---|---|
| Nivra PROTECT | boringtun/smoltcp、通信権限 R09 | B | 条件付き adopt、個別ライセンスと鍵/経路確認 |
| NuSerein FFmpeg | GPL結合、GPU/codec 特許 | D | defer、非GPL構成/OS backend比較 |
| NuSerein LavaSR | helper/ONNX/モデル/Eigen/MSVC | A/B | 条件付き defer、artifact検証後 |
| YapFast low memory | GPL本体、iced/wgpu世代差 | B–D | reimplement、測定結果で判定 |
| dsrp catalog | Vencord 説明・個別port | A/B | reimplement カタログ、直接コピー defer |
| Serein GPL WASM | SDK/独立配布 | A | 条件付き defer、独立性・対応ソース検証 |
| BetterDiscord workflow | Apache 本体、plugin は別 | A/B | adopt/reimplement 対象ファイル確認後 |
| Discord通知音 | 許諾なしの疑い（未確定） | A | replace/defer 配布ブロック |

機能毎に source/commit/line/license/author/選択条項、入力データ/権限、host hook、off の実効性、rollback、上流寄与、配布対象を ADR に記録。権限や有料機能の回避は charter により対象外。性能はR05/R08の実測まで仮説、feature-off で機密漏えいを起こさない。

## A/B/C の比較
| 方針 | 利用可能機能 | 工数 | 上流還元/第三者 | 配布 |
|---|---|---|---|---|
| A: dual 維持・互換のみ | Serein/派生の permissive 部分。GPL直接移植不可 | 低〜中 | 双方向パッチ、第三者利用自由度高い | notice・MPL等は残る |
| B: GPL-3.0-or-later 統合 | GPLv3互換部分の直接移植可、他条件は別 | 初期中、長期再ライセンス追跡高 | GPL-only 新規差分は本家へそのまま還元できない。自作差分は明示 dual grant 可 | 結合物対応ソース、追加制限禁止、各OSS/素材条件 |
| C: dual core + 独立実装/適切な拡張 | 多数の機能、GPL拡張は境界確認後 | 初期中〜高、同期コスト抑制 | permissive coreへ還元しやすい | 拡張ごとの対応ソース、境界レビュー |

推奨 A+C。Bでも上流取り込み自体は可能だが、上流へ戻せないGPL-only差分が累積し得る。GPLへの変更で素材・特許・AGPL・SDK契約が解決するわけではない。最終判断は ADR と専門家確認。

## 試験/未解決
- 実行: GitHub branches/tree/contents の取得とテキスト解析のみ。対象ツリー非 truncated。Lock blob SHA: Serein 4806023f33a6beeec0e9b7ef2992aad8de6d584a, Nu a9caca7710ebfb0b6695d8099f4973f75f6aa55f, Nivra 7184cbccf2eb2e5f4c7d9f6dcc1915a8c7e738a1, dsrp 1d3fbe09e28dac25e4f836a61f49359d1abf5208, YapFast 8e757e25f603c5e1da2c9fe6d5379e6021c1ec72, Vencord 003eb5363f37851ada6512e33a5ec955b751f82e, Equicord a0ea63c89b5ae2245d16ebb806c2e16fbc854d4e, BD 796761a72ca67f7dd3c232ffdbb74802469177be。
- not run: cargo metadata/tree/deny/audit, npm/pnpm/bun audit, ScanCode, SBOM generation, build, package, source rebuild, binary inspection, license file checksum verification, Git history blame, all-feature target resolution, full third-party SPDX verification. No security/redistribution pass claimed.
- R04: dsrp 各 port の exact upstream SHA とカタログ元を照合。R05: GPL 表現を転写しない。R09: protect/worker/asset remote fetch。R07: lock 更新 gate。R11/R12: A/C選択と例外整理、専門家承認。
- 補助資料: [matrix](R06/license-matrix.csv), [inventory](R06/dependency-inventory.csv), [assets/models](R06/assets-and-models.md), [distribution](R06/distribution-compliance.md)。成果物は調査のみ、採用確定/実装/マージなし。


## 第二次監査追補
[実装・台帳の反証](R06/second-pass-audit.md) を参照。補助lock 15件・2407 entries、ファイル候補1430件、notice override 304件、vendor manifest 38件、CI/audit configの追加確認。初回root inventoryの合計は変更せず、追加台帳は別。release承認は未完了。
