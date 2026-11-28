# R07-B — Upstream replay contract failure investigation

Status: FIX_PUSHED / history PASS / corrected contract and supplement results pending at first observation (2026-11-29 JST). No EVIDENCE_READY or merge-ready. See latest run section below. Scope is research-only, disposable clone.

## 1. Fixed provenance and reproducible failure

Original runner source 882a2531caed49b66347f5961451860009eedbc2 ([run 46157850494](https://github.com/choko510/Serein-docs/actions/runs/46157850494)); repeated run 46158081103 at 4d59f813b5b61fbe9bb225f260ab73febe8d9c10 ([run](https://github.com/choko510/Serein-docs/actions/runs/46158081103)). Four contracts jobs each, both intervals A and H. All eight cache-on invocations in each run fail identically (16/16 total); all other original contract commands succeed. History jobs succeed. PR event run 46157851402 cancelled, not test evidence.

Command: `cargo test --locked -p session-cache --features r07-low-cache`, exit 101, 11 passed / 1 failed / 0 ignored on each invocation. Test `tests::deleted_rows_keep_payloads_reject_late_content_and_hide_from_get`, candidate crates/session-cache/src/lib.rs:1079:13, assertion left actual 449, right expected 498. Windows paths use backslashes. Old logs contain "run with RUST_BACKTRACE=1 ..."; full stack traces were not collected in the old run and cannot be reconstructed. Corrected harness sets RUST_BACKTRACE=1, including expected-failure mutation tests.

| Run | OS | Job | Candidate A | Candidate H | Artifact ID | SHA256 |
|---|---|---:|---|---|---:|---|
| 46157850494 | Windows x64 | 141018335895 | f1e3a763967e4fb9c1412325a4ea655c21ae9357 | 2e5fe81a9d46ca411b68bb3cf84cd60bba113dab | 15269343238 | d3fd50e7db61bab8e0dd51bed9d7ab64c9d59838bf1dc83f34f1af24a61d9692 |
| 46157850494 | Windows ARM64 | 141018335908 | 451f801cf8078676571915b85692eb1dccc76820 | 2c0172689b0e0e4ac9552ffc90c3ee91e2b5b715 | 15269546881 | fc0e5d4cedfc33ddbe93c2af1de4b8cd7d0c4ec9fff8448a0b4353de40110b2e |
| 46157850494 | Linux | 141018335927 | aed770aaec126553e5c69308b79099135f44cbcb | 69c972723368638113be817c6813ed3e00e61bfb | 15269157609 | 42f6ac9e7b04026e9a7313f64422200eb01eff029013a4d37bdc8a2fe25e44e8 |
| 46157850494 | macOS | 141018335934 | d535e65a5338688d974ff530cfebe641c71892fa | 0d37dca3132d896f4490e76b3716dec2057a24b7 | 15268674980 | 92585d63dfb16e0c2501ba0695b98a65edafcb9012bea26c87ca7513cd3a7f02 |
| 46158081103 | macOS | 141030105390 | f5358beae37f0a4e37d8e04aedafc13eba808792 | 25aa7cb2efdbf17f88de2134cfa1ce64e78e053e | 15270861174 | 42db6d70d0e95ea65326d85d66987bf418ae397fd45c80b7f2d45bee030c7b62 |
| 46158081103 | Windows x64 | 141030105622 | c8a44bf933c0d207834947fcb20507ba24d6e897 | c60e5a6c8702e4310aff51453e5b449504cce073 | 15271040655 | bec6cc4fb0312834c8b4a69a267acf50cfb85a6958e0b0dba8050e3ab590fbda |
| 46158081103 | Windows ARM64 | 141030105692 | 72522c5b52ac33732f497553f95f528335f914e1 | 0c7e11879ee4c21a8216f4de6fb96134e27a62f8 | 15271626571 | a8aae6b20835f131c7059261399ea38101268a32e1992400e833af32a3e065b8 |
| 46158081103 | Linux | 141030105753 | 1b48aeeb496587ab8ff5cd96c5c8330092b5aef5 | f3299884837bb7aa7701085dcb314b0f448aea0d | 15270870141 | db4a903bc416136e4b368258b66f261756cbdfe11457d2743f5689cc2f97095f |

All eight ZIPs downloaded; SHA256 verified against API, commands.log and results.json read. Repeat history job 141030105716 artifact 15269822300 digest dcc05f53505acec6332654ff0f98a1c8bffecdb9afc6d17eb16444eb6d378344 also verified. Links: `https://github.com/choko510/Serein-docs/actions/runs/{run}/job/{job}` and `https://github.com/choko510/Serein-docs/actions/runs/{run}/artifacts/{artifact}`. Original history in actions-evidence.md. Candidate SHA is a local runner commit, not a public Serein ref. Raw logs contain all commands and per-gate commit SHA; do not confuse candidate SHA with workflow HEAD.

## 2. Root cause: deliberate cache capacity change exposes hidden test dependency

Upstream B 16b235feb309d6cf6071d19dfd939ea9af18b73f, A e5fe9f0b58a53237a338aca36351d6325420199e, H 6d1fa13f776545492a0250ca3973c54890d8a286: same fixture [H lines 1069–1105](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L1069-L1105), also [B](https://github.com/ViceVerse-cz/Serein/blob/16b235feb309d6cf6071d19dfd939ea9af18b73f/crates/session-cache/src/lib.rs#L1069-L1105), [A](https://github.com/ViceVerse-cz/Serein/blob/e5fe9f0b58a53237a338aca36351d6325420199e/crates/session-cache/src/lib.rs#L1069-L1105). Upstream insert [H 275–288](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/session-cache/src/lib.rs#L275-L288) pops oldest for new messages when row_count > MAX_MESSAGES or byte cap. Original fixture fills 1001..=1500 (500 rows), deletes first/last, asserts 498 live / 500 total. OFF 500: both resident; ON 450: IDs 1001..1050 already evicted, deletion of 1001 guard-only, deletion of 1500 resident; live=449. The 498 assertion correctly detects incompatibility with the fixture assumptions. Subsequent exact 499, oldest 1002, older pages 1000/999 also need coherent adjustment; merely changing expected 498 to 449 would break intended coverage. Original byte budget 4 MiB and mutation guards 1024 unchanged. Baseline and off each pass on all four OS, so this is not demonstrated upstream defect. It is a derivative semantic change; lowering history window is intentional and user-visible, not full behavioral parity; product acceptance still required.

The original candidate-replay and candidate-soak commands were OFF only (cargo replay / cargo replay --soak 5); candidate-desktop-on is compile check, not GUI execution. Upstream soak has exact 500 assertion for small-message pressure; wide-channel replay has exact 500 too. This was missing coverage, not evidence of ON success. [Replay source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L34-L88), [soak](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/soak.rs#L120-L154).

## 3. Corrected research harness

Commit [d72c774156bf838af31f20ca9e53f1a5983f57b2](https://github.com/choko510/Serein-docs/commit/d72c774156bf838af31f20ca9e53f1a5983f57b2). Keep feature OFF 500, ON 450, independent exact cap contract; parameterize the resident-window setup first=1501-MAX_MESSAGES, check full window, delete both resident boundaries, exact cap-2 and cap-1, first+1, older first-1/first-2, preserve exact last IDs, late reinsertion rejection, byte/row/mutation guards. At 500 the original ID sequence is identical. At 450 exactly 450 resident rows are populated before testing. No deletion/ignore/continue-on-error, no upper-bound relaxation. All upstream tests remain; extra exact check added.

Bench expected cap is independent input R07_EXPECTED_CAP, valid values 500/450 only (default 500); preserve byte/row/resident/log-out checks, tighten normal reducer final row equality and ON cap. Build enabled reducer via cargo build --locked --release -p replay-bench -p session-cache --features session-cache/r07-low-cache then explicitly run binary default, --wide-channels, --soak 5 with expected 450; run original OFF and baseline commands too. Feature-unification is verified by exact enabled result; build error is FAIL, missing enabled execution NOT_RUN. Negative cap mutation 451 triggers named test and exact expected panic values; compilation failure alone does not pass. Real SDK JSON schema rename with independent author patch cherry-pick tests semantic incompatibility with zero text conflicts (named test and expected None vs Some HELLO). Synthetic API version and dependency version provider/consumer drift fixtures require clean positive test, conflict-free replay and exit 23 with named mismatch. They do not prove detection of all real dependency or API changes; actual upgrade-specific tests remain required. Old/new SDK host capability, release signing and native app behavior still need their actual contracts.

## 4. Previous supplemental run — verified, not promoted to corrected candidate

Run [46158081121](https://github.com/choko510/Serein-docs/actions/runs/46158081121), workflow SHA 4d59f813b5b61fbe9bb225f260ab73febe8d9c10. All 3 jobs completed SUCCESS, raw ZIP SHA256 verified:

| Job | Artifact | SHA256 |
|---|---:|---|
| 141019037499 SDK | 15268961354 | d3f86ba3777063da7efc0d29e708498c99a7c1a71597bb74894dd6ce2ee7619f |
| 141019037677 perf | 15268279016 | 54e7b38dd4ff112c298302e647d40b8f13bb8305c7ecd8b641af57977901fddc |
| 141019037751 audit | 15268393773 | cb5ea2e5dee8de657f48cb23b44561da952203caf6f5f477aa0ba5b59a2685ad |

SDK commands exit 0: rustup target add wasm32-unknown-unknown; python3 extensions/test_catalog.py; python3 extensions/catalog.py --validate; cargo test --locked -p extensions --test app_contract --example manifest_check; cargo test --manifest-path examples/extensions/Cargo.toml --workspace --locked; cargo test --manifest-path extensions/Cargo.toml --workspace --locked; cargo build for both separate workspaces with --workspace --locked --release --target wasm32-unknown-unknown; cargo run --locked --release -p extensions --example sdk_check -- examples/extensions/target/wasm32-unknown-unknown/release extensions/target/wasm32-unknown-unknown/release; cargo run --locked --release -p extensions --example legacy_sdk_check. Host runs actual upstream examples/catalog/legacy fixtures; A author probe is separate, no claim of installed product plugin.

Audit commands exit 0: cargo install cargo-audit --version 0.22.2 --locked --no-default-features; cargo install cargo-deny --version 0.20.2 --locked; npm install -g bun@1.4.2; cargo fetch --locked; cargo fetch --locked --manifest-path fuzz/Cargo.toml; cargo audit --deny warnings; cargo xtask licenses; bun tests/license-policy.cjs. Advisory DB SHA 3eebb903ba6c43f60c57dc0e15fa61eef06231d1. Lock digests root 9163536991d2b72d726599e67c8dda204c8b0fa19b9fbf58f9f2c7003c3ce127; extensions 07be1d1f9570693a2b0be09503307aa70c99be52e332f7216bc6d8e717686faf; examples e731a53499b127a2a85644ab35c596987aa96a13842e065a27ca77b92e02782e; fuzz d1d5d1f8e6d5d6da6be30d328c1699c390a3b998be6728edfe614a93d65517c5. Audit root lock and upstream license policy, not all assets/dependencies of future product.

Perf command cargo build --locked --release -p replay-bench for baseline/off; on adds -p session-cache --features session-cache/r07-low-cache. Candidate 3ae6ee47622e4bb6b5208e8e7dd63b9057ab0533. Warmup then 5 rounds alternating order, /usr/bin/time -f R07_RSS_KIB=%M. Baseline/off identical binary digest bec36723d130e2739dc8347becae604b02a86dde403ae4e1fa7e07c32b6f9a; ON 41d5ad337832b980f735b60b3398bdea7ff3c6d4e83f1131930ffc0f390ede25.

| Variant | median reducer ms | RSS KiB | retained estimate min..max bytes | rows |
|---|---:|---:|---|---:|
| baseline | 103.471218 | 4220 | 431992..432477 | 500 |
| off | 103.666653 | 4160 | 431992..432477 | 500 |
| on | 102.912866 | 4096 | 388950..388950 | 450 |

OFF elapsed ratio 1.001888786, RSS 0.985781991; provisional 5% gate passed. ON previously only checked median <=450, now checks every run ==450 and byte cap. Not native UI/GPU/audio performance or long-running workload. Passing perf cannot override failed deletion contract.

## 5. Corrected runs — initial observation

Source SHA d72c774156bf838af31f20ca9e53f1a5983f57b2; [history/contracts run 46168492059](https://github.com/choko510/Serein-docs/actions/runs/46168492059), [supplement run 46168492038](https://github.com/choko510/Serein-docs/actions/runs/46168492038).

History job 141051317716 SUCCESS, artifact 15272522688 digest 2e65e813475dfd5250a66a5d8a24925a67f77920cf099a457f5cdaa9d7c889c2 verified after download. Actual 6/6 replay (8+21 commits), no conflict, no repair. Source→applied:
- B→A A ba1ac7c2353d330d7d71339915076aa256b3f701 → 84b87db2d3d7e4bc8d364648fa4697bbdae280c0; B 24a9896c0b1f6f814a2ab822a65693bbdd62961b → 87dd0f67a9ea02b646498fe86efc2508447a1b34; C 9018861682c0e7cdfb289683662f86f5d65e8f0c → d9052f9f5600c767efc12702cd83166c3440153d.
- A→H A 84b87db2d3d7e4bc8d364648fa4697bbdae280c0 → f71193c0ded3ba7c12e2ddac52b2209eccbc3c4d; B 87dd0f67a9ea02b646498fe86efc2508447a1b34 → d0c8905286b4af9bb372b554a20df27782f23dea; C d9052f9f5600c767efc12702cd83166c3440153d → 08f98b500555c468c5d9d66dd54a10697ce191f3.
- Candidate trees e2f4189bfde6615d0701840746ef0e6db2f656bb, 6c4fdf1c414d91b87b3227ac98188bafa5836455. Exact-tree integration 457ea691bc27c7b9aeb3945053c27ac637976fc1, ancestor assertions PASS, checkout H clean PASS.
- 90d 2440 paths, same 1177/1196 commit counts; P=6 existing paths, H∩P=2 (session-cache lib rank66 and replay-bench main rank182/183), overlap 33.3% (old 1/4=25%). Soak rank249, cutoff rank244; ties by path name. Above provisional 25% warning limit; avoid production adoption until ADR/review. Test-only file changes have real maintenance costs. No changes to production Serein repository.

Initial status: contracts macOS 141051317899, Windows x64 141051317927, Linux 141051317956, Windows ARM64 141051318604; extra audit 141051317479, perf 141051317806, SDK 141051317904 all in progress at observation. Must inspect final job results and artifact digests before closing. Old backtrace absent; corrected mutation trace pending. No real UI/audio/GPU/device or user profile rollback, no full integration/product release/license approval. Draft retained.
