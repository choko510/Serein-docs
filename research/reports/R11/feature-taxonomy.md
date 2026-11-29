# Feature Taxonomy & Normalization Rules (R11)

本プロジェクトでは、R01〜R19で観測された全変更（R15: 2,411 commits / 1,196 fork unique commits / 34 change groups / 76 equivalence items、R18: 31 dsrp claims / 937 external mod rows -> 560 groups、R14: 212 fork network IDs / 756 unique heads、R05: P00–P21）を**ユーザー価値・動作契約単位**へ正規化し、既存台帳 `F01–F23` とサブID（全 48 エントリ）へ統合した。

## 1. 正規化区分（必須区別）
| 区分 | 定義 | 代表例 | R11での扱い |
|---|---|---|---|
| **最新Serein既存 (KEEP_UPSTREAM)** | 固定HEAD `6d1fa13f` に同等実装が存在 | Core/Gateway/REST/DAVE (`F01`), Wasmi SDK (`F02`), DeepFilterNet/RNNoise (`F10`), `#1167` Resync保持 (`F04`), `ExpandedRoles`/`NoTypingAnimation` (`F16.4`), `SereinModded` Tick (`#286`), `niri`画面キャプチャ | 再移植・二重実装を厳禁 |
| **独自機能 (ADOPT / REIMPLEMENT)** | 上流に無くユーザー価値が明確 | Force Sync (`F04.1`), Soundboard (`F09`), PiP (`F12.1`), 一括DL (`F14`), ClearURLs/PinDMs/翻訳 (`F16.1–F16.3`), 日本語252キー補完 (`F20`), Mod検証ハーネス (`F15`) | 原則 A/B 方式で独立再実装 |
| **上流バグ・セキュリティ修正 (UPSTREAM_CONTRIBUTION)** | 汎用修正であり上流還元が最適 | `crypto-bigint >=0.7.6` (`F21.1`), Gateway回帰試験 (`F01.1`), 過大入力原子性 (`F01.2`), DLL保護 (`F13.1`), 日本語FTL補完 (`F20`) | 上流PR先行・採用後パッチ削除 |
| **複数fork重複実装** | 複数forkが独立に類似変更を実装 | Soundboard (Nu vs Nivra), 画像縮小/予算 (myamusashi vs Nu vs gravecord vs Rustcord), マイク復旧 (Sergio vs Nivra) | 単一Feature IDへ統合し最有力案を1つ選定（R15 27 patch-id重複群も排除） |
| **部分的に同等 (PARTIAL)** | 名称は同じだが契約・境界が異なる | `TypingIndicator`, `WhoReacted`, `RevealAllSpoilers`, Soundboard異常volume (Nu clamp vs Nivra reject), `BunsDev` IME Enter | 同等認定せず仕様差を明記して再定義 |
| **後続修正で置換済み (SUPERSEDED)** | 中間コミットが後続で上書き済み | Nivra video join (`Box::leak`除去後のみ参照), dsrp read-all一連の途中コミット | 中間版を採用禁止（R15 `supersession.csv` 追跡） |
| **Revert済み** | 履歴上で取り消し済み | R15逆遷移候補（上流2件）等 | 採用候補から除外 |
| **テストのみ / 開発ツール** | 製品挙動を変えない検証基盤 | NuSerein offline recovery fixture (`F01.1`), R18 Mod検証ハーネス (`F15`), R08/R17計測基盤 (`F23`) | 本体無侵襲(Type A)として高優先採用 |
| **リブランドのみ / 配布改変** | 名称・アイコン・updater無効化のみ | `berliandro/Serein`, `Sereinender`名称置換, `Nivra` rebrand, `dsrp` rebrand | 採用対象外 |
| **非採用 (REJECT)** | 憲章違反・上流追従破綻・ライセンス汚染・性能悪化 | Signal Desk全面置換 (`F03`), iced/GPUI全面移行 (`F17.2`), FakeNitro/ShowHiddenChannels (`F15.2`), dsrp生成カタログ/任意DLL (`F15.1`), 無条件scratch再利用 (`F19.1`), Linux平文fallback | `rejected-features.md` に記録し再提案を防止 |
| **判定不能 / 未確認 (UNVERIFIED)** | アクセス不能または証拠不足 | R14 404リポジトリ2件 (`surf1k/rustcord`, `dajiaohuang/Serein`), R15 238件のRust構文エラーblob, R14未精査633 candidate heads, BetterDiscord未取得176件 | 推測せず `UNVERIFIED` として維持 |

## 2. 採否案サマリー（`feature-adoption-matrix.csv` 全 48 件）
- **ADOPT**: 6件
- **CONDITIONAL**: 5件
- **DEFER**: 7件
- **EXPERIMENT_ONLY**: 1件
- **KEEP_UPSTREAM**: 5件
- **REIMPLEMENT**: 14件
- **REJECT**: 5件
- **UPSTREAM_CONTRIBUTION**: 5件

### 採用方式 (A–D) 内訳
- **方式 A**: 14件
- **方式 B**: 16件
- **方式 C**: 10件
- **方式 D**: 8件

### 実装開始可能性 (Readiness) 内訳
- **HARDWARE_TEST_REQUIRED**: 8件
- **LICENSE_BLOCKED**: 5件
- **OUT_OF_SCOPE**: 4件
- **READY_FOR_PHASE1_PROPOSAL**: 10件
- **REQUIRES_EVIDENCE**: 17件
- **SECURITY_BLOCKED**: 4件
