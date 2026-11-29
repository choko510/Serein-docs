# R06 — Distribution and compliance gates

状態: proposed / not run。配布・署名・CI変更なし。上流の [Serein:THIRD_PARTY_NOTICES.md#L30-L39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/THIRD_PARTY_NOTICES.md#L30-L39) は notice コピーとライセンスCIが分離し artifact inventory がないと明記する。[Serein:deny.toml](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/deny.toml) は宣言 policy に限定。既存機構を活かして独立した packaging gate を追加提案する。

## OS別
| OS | 確認項目 | 未確認 |
|---|---|---|
| Windows x64/arm64 | MSI/EXE/portable 各ファイル、MSVC redist リストと配布 grant、WebView2 evergreen/fixed runtime、GPU SDK/FFmpeg DLL、Authenticode timestamp、update signature、アンインストール | Nu installer workflow実行物、署名資格、DLL実リンク |
| macOS | app/DMG/pkg 内 Resources に notices/source案内、Developer ID・notarization・staple、hardened runtime entitlements、framework/sidecar signature、arm64/x64、GPL/LGPL再リンクと署名の整合 | Apple規約と署名方式、dsrp NOTICE記載のmacOS release除外。配布承認なし |
| Linux | AppImage/DEB/RPM/Flatpak/Nix 個別 inventory、system libpulse LGPL と bundled lib、GStreamer plugin license、GPU driver/codec、repo metadata signing、source package/notice | 各distroの動的/静的依存、Flatpak runtime、再ビルド試験 |

署名は安全性・provenanceの仕組みであって著作権許諾ではない。GPLv3 User Product の該当時は Installation Information、LGPLの再リンク/改変デバッグ権を技術・契約で妨げない。商用ストア追加制限/DRMも別途レビュー。

## 実装前の推奨ゲート
1. 上流と候補の immutable SHA、lock checksum、vendor diff/patch/source grant、native build flags、asset/model hashesを固定。upstream baselineとcandidateで差分を比較し、未知をdeny。
2. workspace ごとに `cargo metadata --locked --format-version 1`、`cargo tree --locked -d`、`cargo tree --locked -e features --target <target>`、`cargo tree --locked -i <crate>@<version>`。extensions workspaceは別実行。target/feature matrix はdefault/optional/off/allを区別。cargo metadata --filter-platform も併用。
3. 固定バージョンの cargo-deny（上流宣言0.20.2）、`cargo deny check licenses bans sources advisories` と `cargo audit --file Cargo.lock --json`。RustSec DB commitと実行日時を保存、onlineで更新したDBを固定。license exceptionsは name/version/source/理由/期限/owner に限定、未知を通さない。CVE/maintenance は [RustSec](https://rustsec.org/)、OSV、upstream security、native CVE、npm auditを併用。npm/pnpm/bun は該当managerの frozen lockfile、実 package metadata/lock parser、JS bundle inventory を使用。
4. ScanCode 等の file-level scan（vendor/header/画像/モデル/JS）と package manifestを照合。SPDX 2.3 JSON または CycloneDX SBOM を source + final artifact 別生成。PURL/version/hash/licenseDeclared/licenseConcluded（未確認 NOASSERTION）、relationships、external refs、native DLL/so/dylib、models/assets。依存ツリー出力だけで済ませない。
5. build 時に FFmpeg configure output、enabled codecs、GPL/nonfree/version3、native archive/source hash、リンクマップ/ldd/otool/dumpbin、静的objectを記録。cargo-deny対象外を含め、license matrix と artifact inventory を一致させる。
6. NOTICE生成: MIT/BSD/Apache copyright/permission、Apache §4 NOTICE/変更表示、MPL対象ソース・改変と取得案内、GPL/LGPL対応ソースと build scripts/relink材料、OFL/CC BY等の素材別credit。既存の assets/licenses/ と provenance を再利用し、missing grantを自動生成した本文で補ったとみなさない。
7. 実 artifact unpack、全file hash比較、source archiveでoffline rebuild、GPL/LGPL条件確認、source URL 生存/版対応、source提供継続、artifact署名→SBOM/provenance attestation→release。license audit job を release job の必須 needs に置き fail closed。default offでも同梱物は対象。配布物によって license conclusion が異なれば別表示。
8. 依存/feature/patch変更のたび同じgate。例外は人間のADR、期限・責任者・撤回条件・再審査を設定。上流のセキュリティ修正を取り込むため、問題機能をoff・除外して配布できる構成を維持。

## 完了条件と担当
P0: Discord音源、GPL/AGPL結合境界、dsrp catalog、モデル・素材の再配布権、native configure、全 artifact notices/対応ソース。P1: exact crate licenses、RustSec/OSV/JS/native scan、保守状況、platform-specific SDK terms、署名/更新/reproducibility。R07 CI/同期設計、R09 安全性、R11採用ADR、R12独立レビュー。法務へ GPL WASM/IPC/FFmpeg 結合性、catalog表現、codec特許地域、商用ライセンス、OS署名と再リンクを照会。いずれも試験 not run。一次資料: [FSF FAQ](https://www.gnu.org/licenses/gpl-faq.html), [FFmpeg](https://ffmpeg.org/legal.html), [SPDX](https://spdx.dev/), [RustSec](https://rustsec.org/)。
