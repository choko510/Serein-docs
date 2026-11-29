# R13 追補: macOS/Windows隔離環境確立とSerein固定SHA製品ビルド・Gateway 20回再現

- **関連**: R13 (`0ce80300`), BLK-09, F01 / F01.1, Phase 1/3
- **目的**: 採用候補に直結する未解決検証のみを最小コストで閉じる（非採用技術・全fork網羅の再調査は禁止）。

## 実施内容
1. macOSおよびWindowsで外部通信canaryが確実に遮断されるVM/Firewall隔離環境を確立する。
2. 固定Serein SHA (`6d1fa13f`) 単体の製品ビルド・テストをLinux/Windows/macOSで実行する（dsrp/YapFastのビルド失敗は優先度外）。
3. Serein macOSの `recovery_tests::recovery_probes_a_ready_socket_and_resumes_only_when_it_is_silent` をシングルスレッド20回＋通常20回実行し再現性を確定する。

## 完了条件
隔離canary遮断PASS＋Serein 3 OS独立ビルド結果＋macOS Gateway 40試行ログartifact。
