# R13 / failure analysis

## F01 Serein — same SHA, macOS offline gateway test

[Failed job](https://github.com/ViceVerse-cz/Serein/actions/runs/46141126520/job/140967173242) ran `cargo test --workspace --locked`; `recovery_tests::recovery_probes_a_ready_socket_and_resumes_only_when_it_is_silent` failed, 67 passed / 1 failed in gateway crate, panic at lib.rs:2802:14, Protocol(ResetWithoutClosingHandshake). [Native CI](https://github.com/ViceVerse-cz/Serein/actions/runs/46030631007/job/140613496165) succeeded at identical SHA (R01 reports 68/0). R13 retrieved failing log; prior counts from pinned R01. Classification: fixture/scheduling/flaky or product race hypothesis, not proven. Run exact test 20 times single thread, then 20 normal-thread suite runs; capture each attempt and backtrace. Don't disable assertions or silently retry.

## F02 NuSerein — cancellation

[Native](https://github.com/MCShotty/NuSerein/actions/runs/45589372824): 13/13 cancelled; [Nix](https://github.com/MCShotty/NuSerein/actions/runs/45589372764) cancelled. Ubuntu [job log](https://github.com/MCShotty/NuSerein/actions/runs/45589372824/job/139119188541) retrieval HTTP 404 BlobNotFound. No known causal error; cancellation reason unverified. Historical PR50 final run 45355853091 cannot stand in for fixed main. FFmpeg source archives/patches and SDK build are prerequisites, not evidence of compile failure. Check workflow scheduling and dependencies, then independent run.

## F03 Nivra — candidate compilation, not baseline

[Run](https://github.com/vitorhubdev/Nivra/actions/runs/41097201032/job/124205842354) head_sha equals fixed base but [workflow](https://github.com/vitorhubdev/Nivra/blob/53f89bf4f7e2a64f3d57093ab505716ac163ae37/.github/workflows/native-audit-evidence.yml#L33-L50) applies maintenance scripts and embedded patch for version 1.0.22. Patch SHA256 7464117a37bac715e7a75d5d1ef6f1bfc956d6e8182f94b0bc6531aee77ab5bc. It also formats code before strict clippy. Log reports E0310 generic M may not live long enough at candidate echo.rs:185, discord-voice compile error. Fixed Cargo.toml version 1.0.22; fixed echo.rs start_with bounds include L/P Send + 'static but no explicit M bound in inspected signature. Candidate and base must be independently compiled; possible M: 'static fix is a hypothesis only and must be separate patch/variant. Do not run original workflow (job permissions contents/actions write). Class: compilation, candidate only; all downstream candidate tests skipped/not run. Separate immutable source and candidate patch hashes.

## F04 dsrp — audit

[Security job](https://github.com/projecthorizon993/dsrp/actions/runs/43552918905/job/132319201498) `cargo audit --deny warnings` exit 1. Examples: pulldown-cmark 0.13.4 (RUSTSEC-2026-0433), quinn-proto 0.11.18 (0524/0523), quinn-udp 0.5.15 (0538), rustls-webpki 0.103.15 (0382), webpki-roots/root-certs 1.0.9 (0381/0383), zip 4.6.1 (0429/0369/0368/0367); unmaintained/unsound/yanked warnings also present. List nonexhaustive. Re-run against pinned RustSec DB revision, record dependency chains, target and reachability separately. Class dependency security, not product runtime failure. No ignore-list changes. Other native jobs passing don't negate security failure.

## F05 YapFast — flaky fake stream

[Tests job](https://github.com/yapfast/yapfast/actions/runs/46104661151/job/140854606387): nextest 2137/2137, 137 skipped. Fake Discord 92/92, 1 skipped, 1 flaky. calls::calls_and_goes_live attempt 1 failed after 26.042s at calls.rs:399:29 ("the fake didn't get 6 frames"); attempt 2 passed after 16.832s. Additional suites 20/20 (890 skipped), 1/1, not summed (overlap unverified). WebRTC native compile warns libva and cuda.h unavailable; no HW acceleration proof. Class observed flaky result, underlying scheduling/fixture/product cause unknown. Isolated repeated fake test, preserve attempt counts and frame timing, check process cleanup on parent death/IPC failure. No real accounts, capture devices or outbound Discord.

## Common classification

Environment: SDK/runner/toolchain unavailable; dependency acquisition: network/checksum/registry failures; compilation: compiler/linker errors after prerequisites; product: reproducible assertion in product logic; fixture: invalid synthetic inputs/clock/host; flaky: observed differing results across equivalent attempts, not a root cause. Cancellation or no log = NOT_RUN/BLOCKED, not fabricated FAIL. Security findings distinct. Preserve all raw logs as artifacts, never commit massive logs or credentials.

## Independent follow-up
- F02: fixed NuSerein core commands independently passed (683/0/2); full native remains blocked until staged FFmpeg run.
- F04: all five root locks fail strict cargo-audit gate on the pinned DB; dsrp has 19 advisory entries. Offline registry warning coverage incomplete; separate registry scan verifies root yanked counts Serein 3, Nivra 3, dsrp 4, others 0, plus four Serein/dsrp SDK lock occurrences. Counts are lock occurrences, not distinct affected packages. No evidence of exploitability or runtime reachability.
- F05: YapFast offline build attempted WebRTC download, exit 101; SDK acquisition prerequisite, not a demonstrated product defect. Follow-up checks exact release archive digest before offline build.
- Harness: initial Nivra/dsrp fuzz failures are read-only output path errors, not fuzz crash. Retry writable artifact-only mount. macOS retry canary found actual external connectivity; isolation BLOCKED, never run product under this failed gate. Windows original attempt failed before canary because env deletion was not robust; retry uses process environment snapshot and checks residual keys. Preserve original failed runs.
