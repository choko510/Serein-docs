# R22 Security delta

固定 upstream `e1b6e32facf34e40e3647d4df590e64d88073670` / docs `dec7fd937d0ca01c84bb906f16ee219834d5e585`。判定は静的選択調査、実機 NOT_RUN。過去の研究は改変しない。ADR-DEV-001を優先。

[Cargo.lock](https://github.com/ViceVerse-cz/Serein/blob/e1b6e32facf34e40e3647d4df590e64d88073670/Cargo.lock) 比較（rootのみ）: serde_json 1.0.151→1.0.157（HEAD RUSTSEC-2026-0649/-0650対応commit）、wasmi 2.0.0→2.0.4、async-executor 1.14.0→1.14.1。crypto-bigint 0.5.5、curve25519-dalek 4.1.3、hpke-rs 0.6.1、davey 0.1.4は残る。R16のcrypto-bigint>=0.7.6/hpke-rs0.8.1の旧要求未達。advisoryが修正済み・悪用可能と断定せず、provider/feature/patch/lock全体の証拠が必要。PR-103を削除しない。dependency-delta.csvはpackage identityの追加削除、source/target解決や全lock監査ではない。Rust toolchain 1.100.1、egui 0.37.0 vendorの更新（d5b7e219 upstream 41a2b3f; #1212 patch0032）。vendor diff全hunk監査は未完。

#1287 route credentialsとlocal relay認証の追加は既存OS credential/診断redactionの保証ではない。Route::Unavailableと初期Direct・in-flight旧経路、UDP未証明はarchitecture-delta参照。B04/B05/B06/B07/B13を自動解除しない。Stage権限・suppression、SDK grants、storage制限は上流を維持。#1150/#1237のmerged表示はmain存在を意味しない（双方diverged、#1238 open）。権限/認証回避の機能は移植対象外。

CI HEAD: [native-client 47836636832](https://github.com/ViceVerse-cz/Serein/actions/runs/47836636832) in_progress、[Nix 47836636807](https://github.com/ViceVerse-cz/Serein/actions/runs/47836636807) failure（jobs Ubuntu success、macOS cancelled、原因未確定）。最新取得release [v1.0.0-nightly.20261205.116](https://github.com/ViceVerse-cz/Serein/releases/tag/v1.0.0-nightly.20261205.116) 2026-12-05T12:56:06Z、prerelease。HEADのrelease/全CI成功は主張しない。Intel macOS/Windows ARM修正commitあり。配布権利、asset replacement、SBOM、署名updater、継承release停止は独立の残作業。ADR-DEV-001により日常開発は止めず、実サービス/配布の安全性を別判断。
