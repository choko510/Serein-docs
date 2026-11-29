# Security & Privacy Architecture (R11 — ADR-011 / ADR-014)

R09（38所見）・R13（RustSec/Registry監査）・R16（156構成グラフ・strict audit/deny・B01–B24）を統合した必須セキュリティゲート設計。

## 1. 採用前必須セキュリティゲート（P0/P1解決前は関連機能採用不可）
| 領域 | 必須要件・不変条件 | 検証テストID | 現状・ブロッカー |
|---|---|---|---|
| **暗号・DAVE・依存 (`F21.1`)** | `crypto-bigint >=0.7.6` / `hpke-rs 0.8.1` / `davey` 連動更新。`audit.toml` ignoreで脆弱性を隠蔽禁止。独自暗号禁止 | `T01` (DAVE KAT, MLS rekey, nonce上限, Drop zeroize, strict audit/deny) | **P0 BLOCKED (BLK-02 / B02,B03)**: Serein 0.5.5が18/18グラフに残存。Phase 1/3最優先で解消し上流PR還元 |
| **補助lock・Registry衛生** | `examples/extensions`, `extensions`, `fuzz` の `url 2.5.8` (`RUSTSEC-2026-0592`) 解消、yanked 14件の追跡、unmaintained警告の分離管理 | CI `cargo-audit` + `cargo-deny` | Run `46169210928` で全16 lockの失敗原因を特定済み。脆弱性0件を必須ゲート化 |
| **資格情報・セッション (`F21.2`)** | OSセキュアストア優先。不可時は既定 `session-only`（Linux平文/同ファイル鍵fallback B06は**非採用**）。`session_generation` fence・logout時zeroize＋削除journal | `T06` (keyring障害・切替・logout残留否定) | Phase 3で検証 |
| **通信保護・PROTECT (`F11`)** | tri-state起動 (`Off/On/Unknown`)、I/Oエラーを `Off` へ落とさない、route lease＋old socket retire ACK、IPv6/DNS/全egress棚卸、保護障害時fail-closed | `T02–T04` (パケット漏れ・起動障害否定試験) | **P0 BLOCKED (BLK-04 / B04)**: 改善完了まで **DEFER（初期非採用）** |
| **WASMサンドボックス (`F02`)** | import拒否・10M fuel・memory/table/stack上限維持、manifest同意＋発行者署名、side-effect直前grant再検査 | `T07` (脱出・過大資源・取消後実行否定) | 上流基盤を保全＋Phase 4で強化 |
| **IPC・Worker (`F18`)** | 有界schema/length、local ACL/peer検証、秘密を引数/環境変数へ載せない、process group/Job Object終了 (orphan=0) | `T09` (親強制終了・異常フレーム否定) | Phase 7条件付き |
| **診断ログ (`F13`)** | typed fields + 中央redaction（stderr/trace/panic/file/ZIP/filename同一規則）、合成sentinel拒否、export opt-in | `T05` (全sink秘匿漏洩否定) | **P1 BLOCKED (B05)**: Phase 4/6で実装 |
| **キャッシュ分離 (`F04`)** | `account_id + epoch + schema + record_type` をAEAD AAD化、logout/権限剥奪時即時無効化・`cache_cleanup` (F04.2) | `T11` (別アカウント非干渉・logoutパージ) | **P1 BLOCKED (B13)**: Phase 6で実装 |
| **不正メディア・DoS対策** | Gateway圧縮/展開上限維持、画像デコードサイズ/ピクセル上限、fuzz 4ターゲット継続実行 (`46169897302` 4/4 PASS基盤) | Fuzz + oversize unit tests | Phase 3 CIへ常設 |
| **Updater・署名・Supply Chain (`F21.2`)** | minisign等の署名検証（artifact hash/size/OS/arch/version/expiry）を**展開・実行前**に強制。rollback floor維持、symlink/zip-slip防止 | `T10` (改ざん・ダウングレード拒否) | Phase 11リリース必須 |

## 2. 依存脆弱性の3層区別ルール
監査結果を常に以下の3層で区別して記録する：
1. **Lockfile存在 (Lock Occurrence)**: `Cargo.lock` 内に記載があるか（例: dsrp `webpki-root-certs`）。
2. **ターゲット/feature解決済みグラフ (Resolved Graph)**: 実際のビルド対象target/featureでリンクされるか（R16: Serein `crypto-bigint 0.5.5` は18/18 normal/buildで解決済み）。
3. **実行時到達性・緩和条件 (Runtime Reachability)**: 脆弱関数が実行経路に到達するか。到達未証明であっても解決済みグラフにP0/P1脆弱性が残る限り **BLOCKED** を維持する。
