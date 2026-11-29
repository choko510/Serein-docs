# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## 選定方式：保護された統合refとexact-commit昇格
製品mainには事前に検証・人間承認済みの最終integration commit Cのみをfast-forwardで反映する。GitHub上の通常PR/merge queueはprivate integration refで利用できるが、生成されたmerge_group SHAや最終merge SHAをPR headの承認で代用しない。mainでは「PR経由必須」と手動commit pushを同時に要求する設計を避ける。製品repo未決定のため実設定は未検証。選択案はmainにforce push/delete禁止、許可されたintegratorへのpush制限、trusted App発行のrequired status checks（exact SHAの人間承認・独立検証・安全gate）を設定する。通常のfast-forward pushのみ。管理者bypass不要、bypass actorなし。適用GitHub plan/権限・server enforcementを専用fixtureで確認できなければ昇格BLOCKED。GitHubがPR必須の保護方針なら別の保護統合refと昇格設計をADR再審議する。事後承認で製品mainを先に進めない。
参照: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches ; https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets ; https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue
## Transaction
1. upstream old/new、previous main B、immutable ordered patch refs、patch stack digest、control manifest、policy、toolchain、selected scopeを固定。upstream non-FFは拒否。
2. private candidate Aをreplayし、integration Cを作成。Cのfirst parentがBで、treeがcandidate treeに一致することを検証。patch撤回は逆依存閉包と必須security invariantを検査。必要な修正が消えるなら中止。
3. CそのものをCI checkoutして全required check・実target/feature結果・artifact digestsを発行。人間はCとtree、B、manifest、scope、policy、証拠digest、期限/nonceに署名。CとAを混同しない。署名trust rootは保護された設定に置く。
4. integrator leaseを排他取得し、B/C/A/manifest/upstream/approval freshnessを再読込。trusted check issuerは未承認SHAにsuccessを出さない。古いreceipt・再利用・改変を拒否。GitHub required checksを変更しない。通常push（CはBの子、mainが動けばfast-forward不可または親不一致で停止）。承認後に別commitを生成しない。
5. mainのrefを再取得しC一致を確認。release gateはさらにM-10/M-11。rollbackは新しい検証・承認付きforward fix。脆弱なUへの戻し禁止。GitHub merge queueを使う統合refではmerge_group eventの検査と最終commit再検証を必須とし、mainに直結しない。
## 合成試験契約
upstream正常FF、依存patch撤回、同tree異commit、stale main/candidate/manifest、nonFF、semantic conflict、receipt改変/期限/再利用、security withdrawalを別fixtureで拒否/受理検証。R12担当とは実装・証跡を別にする。実GitHub ruleset/queue試験、実Serein replayは別ゲートであり未実証。
