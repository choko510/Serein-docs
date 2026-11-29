# R11-B — 改訂設計（未承認）

正本: [canonical-plan.json](canonical-plan.json)。R12 #19 固定監査 SHA: `b92ddc4950bd2da01876ff070314362a89055cb9`。この文書は設計契約であり、実装・試験の合格・ADR承認を意味しない。

## MIT OR Apache-2.0案（未承認）
固定source/licenseとexact packageを検査。Serein/派生fork、YapFast/Vencord/Equicord/BetterDiscord、GPL plugins、matrix-rtc-livekit、FFmpeg構成、GPU shaders、DeepFilterNet/LavaSRv2 weights/runtime、通知音、font/Twemoji、vendor patch/SDKを区別する。動的link/別process/WASMは自動的に義務を消さない。iced/GPUI framework自体のlicenseとGPL client由来コードを混同しない。
クリーンルーム：GPL等非互換source閲覧者がbehavior-only仕様と公開仕様・独立fixtureを作成し、実装者は非互換sourceにアクセスしない。人員/AI context/source accessと仕様review/commit provenanceを記録。独立review・similarity確認は法的保証ではない。分離不能なら保留又は互換ライセンス方針の人間/法務承認。直接コピー禁止。
PR-105で未許諾asset置換とSHA manifest、PR-1101でSBOM/NOTICE/source-offer/署名/OS SDK・codec・font/model等のclosureを作りPhase 10でexact package検査。公開に必要な法務判断は未完。
