# Mod Port Harness — 設計提案（未実装）

## 観測した問題

| 優先 | 証拠 | 問題 |
|---|---|---|
| P1 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/verify.mjs | preference/UI 欠落を notes に積むだけで failures にしない。検証は実装経路や永続化を追わない。Nativeの実動作も未保証 |
| P1 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/.github/workflows/mod-port-agent.yml | schedule/manual のみ。PRで破壊しても即時ゲートなし、再生成なし |
| P1 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/catalog/gen-catalog.mjs | D:/project/vencord-plugins.json に依存、抽出・入力SHA・ハッシュの保証なし。固定166件・unsupported上限は更新や正当な除外を阻害 |
| P2 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/scaffold.mjs | C:/Users/Admin... の旧generator参照、文字列アンカー、逐次writeで途中失敗時の原子性なし。force は実効検証未確認 |
| P2 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/lib/evidence.mjs | コメントと識別子の語彙一致を探索。ファイル全走査を候補毎に繰返し、symlink境界/順序の保証なし。関係の証明ではない |
| P2 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/propose.mjs | 検索スコアは実装容易性の仮説。Plannedにsettingがないためsetting加点は通常到達しない。安全/保守/性能を評価しない |
| P2 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/lib/catalog.mjs | regex parser、setting欠落とNoneの区別が弱い。コメントはgenerator drift検出を主張するがverifyに比較なし |
| P2 | https://github.com/projecthorizon993/dsrp/blob/f5a8dfec0dfbfd345ad94dac980251783d90ac61/tools/mod-port/selftest.mjs | 語彙と現物のparser試験中心。故意に壊した設定/挙動・入力更新の否定試験が不足 |

run.mjs は status/verify/propose/scaffold/regenerate を仲介。AGENT_PLAN.md は複数Modの計画、テスト要求を記すがゲートは人間/AIの自己申告に依存。上流プロジェクトの実行やCI再実行はしていない。

## 改善案

1. ingest: read-only 固定SHA、tree complete判定、TS ASTで定義抽出（実行しない）、BDのAPI一覧は内容ハッシュ・日時・出典・個別source URL/commitで固定。失敗/削除/rename/新規を別状態。入力schemaと件数でなくID集合差を比較、二回生成がbyte-identical。
2. normalize: source IDとcanonical機能IDを分離。別実装・同義・部分同義・依存・非採用を明示。名前マッチはreview queueのみ。ライセンス不明はhold、権限回避はreject、未確認はunknown。
3. evidence: target HEAD、symbol、path、blob hash、settings UI→domain→persist→reload→behavior、off時の基準一致、negative test、fixture hash、test resultを機械可読receiptに。DOC/CODE/TEST/MEASUREDを混同しない。上流同等は upstream evidence必須。
4. propose: 安全性・上流同等・ライセンスを先にゲート。価値、変更ファイル、hotspot overlap、SDK適合性、CPU/メモリ予算、通信とデータ、撤回コストで順位付け。数値は仮説として保存。
5. scaffold: plan/dry-run、明示root、相対パス、allowlist、base blob一致、AST/schema生成、tmp staging→全検証→原子的適用。挙動stubで実装状態昇格しない。上流private型を広く公開しない。
6. verify: 両方向の設定と実際の挙動、旧データ移行、off、再起動、異常値、権限拒否、失敗時rollback、fixture、manifest provenance。設定を削除・hook no-op・無条件on・カタログ手編集したmutationで必ず失敗。unknownを成功に変換しない。
7. CI: PR required job（変更パス対象）、scheduleでは新規source inventory差分だけreport、pinned action/deps、read-only token、ネットなしfixture、Windows/Linux、feature-off baseline、同期候補で再検証。個別Mod失敗を全機能の不可用にしない。自動マージなし。

成果物は lock.json, inventory.jsonl, capabilities.json, evidence receipts, decision manifest, deterministic catalog。実装コードのライセンスは別審査。実行未検証。R07で2回のreplay比較、R09で権限・sandbox試験、R06でprovenanceを確認。

## 監査結果から追加する受入基準

- 550 source paths / 491 blobsをfixtureにし、blob共有は取得の重複排除にのみ使う。名前衝突や異なる依存グラフを同一Modにしない。core/target suffix/renamed/deletedを保持し、実AST出力と候補パスとの差を明示。
- evidence receiptの段階: INVENTORIED → SOURCE_READ → CONTRACT_REVIEWED → CODE_OBSERVED → TEST_EXECUTED → MEASURED。policy rejectは別軸で永続化、unknownやnot runを成功に昇格させない。ライセンス不明の候補は実装生成前に停止。
- 31 dsrp claimを回帰fixtureにする。特にAlwaysExpandRoles、WhoReacted、TypingIndicator、RevealAllSpoilersは同名だが仕様の異なる負例。CopyStickerLinksのように対応source欠落も許容し、由来を捏造しない。
- 設定10件はUI→保存→再起動→挙動→offで基準一致を一連のfixtureにする。設定名のみ存在、保存経路切断、hook no-op、全windowへの漏洩、誤った証拠SHA、入力件数増減で検証が必ず失敗するようにする。
- CIは実装PRと上流同期PRで同一ゲートを適用。scheduleは候補情報更新だけ。調査段階ではこのharnessの実装や実行は行わない。
