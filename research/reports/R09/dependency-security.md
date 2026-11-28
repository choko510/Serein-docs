# R09 Dependency security
状態: partial static inventory. advisory DB・cargo audit/deny実行・SBOM・vendor差分は not run。

- [Serein root Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/Cargo.lock)
- [NuSerein root Cargo.lock](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/Cargo.lock)
- [Nivra root Cargo.lock](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/Cargo.lock)
- [dsrp root Cargo.lock](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/Cargo.lock)
- [YapFast root Cargo.lock](https://github.com/yapfast/yapfast/blob/cfa11e7cad4849dd4b29307ef862ac4216deb6c7/Cargo.lock)

| crate | Serein | NuSerein | Nivra | dsrp | YapFast |
|---|---|---|---|---|---|
| crypto-bigint | 0.5.5 | 0.7.11 | 0.5.5 | 0.5.5 | 0.5.5 |
| ctutils | 0.4.6 | 0.4.8 | 0.4.4 | 0.4.2 | 0.4.8 |
| davey | 0.1.4 | 0.1.4 | 0.1.4 | 0.1.4 | 0.1.4 |
| hpke-rs | 0.6.1 | 0.8.1 | 0.6.1 | 0.6.1 | 0.6.1 |
| tokio | 1.54.1 | 1.54.1 | 1.53.3 | 1.53.1 | 1.54.1 |
| pulldown-cmark | 0.13.6 | 0.13.6 | 0.13.5 | 0.13.4 | 0.13.6 |
| rustls-webpki | no exact name found | 0.103.17 | 0.103.16 | 0.103.15 | 0.103.17 |
| memmap2 | 0.9.11 | 0.9.12 | 0.5.10 / 0.9.11 | 0.9.11 | 0.9.12 |
| tract-nnef | no exact name found | no exact name found | 0.19.16 | no exact name found | 0.23.10 |
| wasmi | 2.0.0 | 2.0.3 | 2.0.0 | 2.0.0 | no exact name found |

バージョンはroot lockの名前一致行の観測。no exact name foundは機能不在/安全を意味しない。別名・vendor・native binary・target依存は別途監査。

| ID | 設定 | 観測 |
|---|---|---|
| D01 | [Serein audit](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/.cargo/audit.toml#L1-L26) | 11件、yanked=false。0192/0370/0371/0372/0387/0385/0414/0382/0383/0381/0386（全2026）。存在しない依存への過去除外か否か未確認 |
| D02 | [NuSerein audit](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/.cargo/audit.toml#L1-L16) | 4件、0192/0370/0371/0372。コメントは未保守informationalと説明。暗号依存更新と除外縮小の候補だが修正証明なし |
| D03 | [Nivra audit](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.cargo/audit.toml#L1-L46) / [deny](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/deny.toml#L6-L20) | 9件: 2026-0192/0217/0186/0319/0370/0371/0372/0387、2024-0436。denyは0217/0319のみ。tract-nnef非到達説明は独立検証未実施 |
| D04 | [dsrp audit](https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.cargo/audit.toml#L1-L8) | 1件（2026-0192）。旧lockと例外少数は安全性保証ではない |
| D05 | YapFast | root lock取得済み。audit/deny設定の比較未完。署名検証実装はE23 |

## 修正 vs 除外
NuSereinはcrypto-bigint 0.7.11に更新、他4repoは0.5.5。Nivra設定はRUSTSEC-2026-0387のfixed line >=0.7.6と記載するがDB未照合。NuSereinが同advisoryを修正した可能性は高い候補、確定はDB rangeと実際のsource/patchを確認後。Serein/Nivraは同IDを除外。dsrp/YapFastは0.5.5の存在のみ確認で監査合否不明。Nivraのtract-nnef 0.19.16・memmap2 0.5.10は除外コメントとlockで一致、到達性・攻撃可能性未検証。IDごとのCVE、CVSS、修正commit、全vendor hashは未取得。

## 再現手順（すべて未実行）
隔離したread-only checkoutで各SHAを固定。advisory-db commit、cargo/cargo-audit/cargo-deny version、OS/target、feature集合、lock SHA256を記録。untrusted build scriptsの実行前にreview。実サービスへの接続はしない。
```sh
git rev-parse HEAD
git ls-files '*Cargo.lock' '*bun.lock' '*package-lock.json'
cargo metadata --locked --format-version 1
cargo tree --locked --all-features -i crypto-bigint
cargo audit --deny warnings --file Cargo.lock
cargo deny --all-features check advisories
```
audit DBは事前取得して固定し、offlineで実行する具体的CLIは使用versionに合わせて確認。例外設定ありの監査と、一時copyから全例外を除去した独立監査を両方保存。fuzz/extension/SDK、Windows DLL/FFmpeg、git dependencies、build dependencies、vendor、node/bun lockも別途記録。依存ごとにadvisory、affected range、fix version、source checksum、target/feature、reachability、例外owner/expiry、テスト、再評価時点を記録。CI greenを安全の証明にしない。

## release
E18はpublishがsecurity jobに依存しroot/fuzz監査する点を評価。E19のpolicy checkerは監査スキップを拒否するがaudit.tomlの例外正当性は別。release ActionはSHA固定、最小権限、untrusted PRとsecret job分離、artifact provenance、署名済みmanifest、hash、channel/tag binding、downgrade防止、DLL search path、installer rollbackのゲートを提案。E23 YapFast minisignは参考にするが鍵管理・rotation・install全経路未確認。R06とライセンス/配布物SBOMを共有。
