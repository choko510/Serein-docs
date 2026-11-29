# R19 — Font strategy (proposal / not measured)

| client | evidence | observation |
|---|---|---|
| Serein | [fonts](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/fonts.rs#L416-L419), [system-first](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/fonts.rs#L837-L895) | Noto Sans CJK TTC compressed; decoded constant 19,484,784 bytes (~18.58 MiB), not RSS. system mmap preference, family/glyph coverage, worker inflate only if needed; synchronous fallback on spawn error. JP/default index0, KR1, SC2, TC3. |
| NuSerein | [fonts](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/ui/src/fonts.rs#L401-L414) | same decoded constant, lazy design; exact scan parity unknown. |
| dsrp | [fonts](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/crates/ui/src/fonts.rs#L386-L491) | compressed TTC, delayed worker, regional selection. |
| Nivra | [fonts](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/fonts.rs#L1-L35), [system](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/fonts/system.rs#L1-L117) | no embedded CJK; OS probing worker, fontconfig, bounded candidate scan, warning. Minimal Linux coverage risk. |
| YapFast | [fonts](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/src/fonts.rs#L103-L150), [fallback](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/crates/yapfast-iced-kit/src/fonts.rs#L211-L354) | cosmic-text/fontdb lazy script fallback, initial en-US, Han locale via environment, DM Sans variable + Twemoji. |
| Serein | [atlas patch](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/vendor/egui/SEREIN-PATCH.md#L68-L84) | 16 MiB reset threshold, generation invalidation; not total RAM cap, pass-dependent. |

## 推奨
既存Inter、system-first、bundled lazy Notoを維持。Windows Yu Gothic UI/Meiryo、macOS Hiragino、Linux Noto CJK JP/fontconfigを候補（存在は保証しない）。日本語UIなら起動直後にCJKが必要な場合あり。locale優先とgrapheme coverage、fullwidth/CJK punctuation、異体字、emoji VS15/16/ZWJ、混在言語、custom fontを検証。フォント欠落時に原文を変換しない。
- A: system-only (Nivra参考) 小さい配布物、OS依存のtofuリスク。
- B: 現行system-first/lazy TTC (推奨)。初回展開/parse/atlasを実測。
- C: JP regional staticまたはUI subset。任意メッセージ/名前に不足するため完全fallbackを残す。
- D: variable font。複数weight共有の可能性、単一staticより軽いとは限らない。
- E: optional mmap content-addressed cache。検証済みassetのみatomic生成、上限/upgrade cleanup、破損fallback、stale locale worker停止。不要な再展開を避ける。
glyph layout世代を共有、CPU/GPUで入力・選択・caret・AccessKit契約を同じにする。別rendererのためにUI全面移行しない。

## 実測設計
R08/R17へ接続。固定release/fixture/font checksum/locale/DPI/renderer。5回以上paired cold/warm。起動前、最初の日本語、完全glyph表示、5分idle、1万種類mixed glyph scroll、locale変更20回、renderer切替、24h soak。Windows private bytesとworking set、Linux PSS/private、macOS footprint。全process tree、anonymous/mapped、compressed section、decoded TTC、font parse/cache、CPU atlas、GPU dedicated/shared別。file size≠RAM。peak/steady、p95初回glyph/input/frame、欠落glyph、atlas reset/stale UV、baseline、回復量。R08の50/100/200 MBは暫定目標、10%警戒値はノイズ/絶対差を併記。正しさ優先。

## License / rollback
[existing CJK license path](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/assets/fonts/NotoSansCJK-LICENSE.txt) はtreeに存在、本文未確認。[Noto CJK](https://github.com/notofonts/noto-cjk)、[OFL](https://openfontlicense.org/)、[fonttools subset](https://fonttools.readthedocs.io/en/latest/subset/)。正確なasset由来・著作権・reserved font names・再配布/派生条件をR06で確認。OS font無断同梱なし、emoji別権利、GPL系YapFastコード直接移植なし。既存providerを優先、汎用修正は上流へ還元候補。system-only/subset offで現行に戻す。すべて未実測。

## 第二次精査 — 物理asset同一性
Serein/NuSerein/dsrp各固定treeのNotoSansCJK-Regular.ttc.zstは同一Git blob cce09b1f79423c810522fdebe6ad9dcac70d438e、12,171,653 bytes（約11.61 MiB）。LICENSE同一blob d952d62c065f3f35fb83a173496e90b21525aef3、4301 bytes。Serein LICENSE L1–35を実読、SIL OFL 1.1。フォント単体販売禁止、ソフト同梱可、派生のreserved names・OFL維持条件。asset本体の展開・内部name table・出所の検証は未実施。圧縮と展開サイズは別、RAMに両方residentするかは計測が必要。JP regional subsetの候補はFontToolsでname/cmap/GSUB/GPOS/variation tables確認後、任意メッセージのcomplete fallbackを維持。未搭載OSでsilent tofu禁止。

## 第三次精査 — 実ファイル展開・face/cmap
[CI](https://github.com/choko510/Serein-docs/actions/runs/46169480119)、artifact 15273406572 ZIP SHA-256 624ab2614009cb55325156dbe324a54bad6bb07ddaa1dea65463aef32fab8250 をローカルで照合。圧縮12,171,653 bytes、展開19,484,784 bytes、展開SHA-256 b76b0433203017ca80401b2ee0dd69350349871c4b19d504c34dbdd80541690a。FontTools 4.55.3でTTC 10 faceを開いた。
| index | family | style | cmap |
|---:|---|---|---:|
| 0 | Noto Sans CJK JP | Regular | 44810 |
| 1 | Noto Sans CJK KR | Regular | 44810 |
| 2 | Noto Sans CJK SC | Regular | 44810 |
| 3 | Noto Sans CJK TC | Regular | 44810 |
| 4 | Noto Sans CJK HK | Regular | 44810 |
| 5 | Noto Sans Mono CJK JP | Regular | 44810 |
| 6 | Noto Sans Mono CJK KR | Regular | 44810 |
| 7 | Noto Sans Mono CJK SC | Regular | 44810 |
| 8 | Noto Sans Mono CJK TC | Regular | 44810 |
| 9 | Noto Sans Mono CJK HK | Regular | 44810 |
全face共通table: BASE, CFF, GDEF, GPOS, GSUB, GlyphOrder, OS/2, VORG, cmap, head, hhea, hmtx, maxp, name, post, vhea, vmtx。fvarなし（可変fontではない）。全faceで U+3042, U+30A2, U+65E5, U+672C, U+8A9E, U+3099, U+FF76, U+FF9E, U+3001, U+FF21, U+20BB7 をcmap確認、U+1F363 🍣はなし。cmap収録≠glyph描画/IVS/結合・地域別正形保証。既存JP faceを優先し、同一cmap数でも地域別glyph shapeを同一とみなさない。monoはコード用途の候補、常時全faceをparseしない。font binaryを成果物に再配布しない。OS glyph fallback・emoji描画・RAM測定・OFL原配布物の厳密provenanceは別ゲート。
Nivraのsystem-only実装はMAX_FONT_BYTES=128 MiB、MAX_SCAN_FILES=128、MAX_SCAN_BYTES=512 MiB（[system.rs](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/crates/ui/src/fonts/system.rs#L102-L109)）。上限があることと実メモリ低下は別。system font未搭載、巨大TTC、scan中断、cache evictionを比較。
