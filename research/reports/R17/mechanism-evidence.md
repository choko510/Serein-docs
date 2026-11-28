# Independent mechanism probes — local evidence
Source SHA256 49546fb2a06341caf324ff424c5362b926d51309b26c49992a7ac3270a8ca96a. Linux 6.18.57 x86_64 glibc2.41, Python 3.13.5, psutil 7.2.2, Pillow 12.3.0, 5 logical CPUs. Seven cases x 5 alternating pairs = 70 fresh subprocess trials. Raw JSON retained locally outside git (hashes below); new hosted workflow repeats them independently and stores raw artifact. Synthetic mechanisms only, not client optimizations, no GPL code. First all-in-one local invocation timed out; each case group then completed with five pairs. No failed/timeout client trial promoted.

| Case | Relevant R05 | Primary metric | Baseline | Candidate | Consequence / decision |
|---|---|---|---:|---:|---|
| Offscreen | P01/P18 | peak PSS B | 102865920 | 90293248 | ~12 MiB less, hits 32→0; cost of actual refetch/decode missing |
| Decode | P01 | peak PSS B | 157963264 | 109618176 | thumbnail MAE 0.2948611111 on 0–255 scale, full-size digest equal; same JPEG repeated six times, not 100 unique F1 assets; candidate thumbnail digest not equal, reference hash is shared, no visual parity claim |
| Lazy | P10/P11 | before-use PSS B | 111245312 | 86071296 | first-use 15.13→22.61 ms, equal peak; dummy bytearray, not model |
| Repaint | P02 | process CPU ns incl sampling | 100533365 | 36639412 | draws 300→100, visible hash equal; no GPU/actual display |
| Worker | P08/P09/P19 | steady tree PSS B | 194776064 | 86102016 | worker exited normally; includes Python runtime, not Rust/codec estimate; CPU parent only, not full tree |
| Shared | snapshot clone | peak PSS B | 153203712 | 102872064 | three immutable copies vs references; no mutable-state ordering proof |
| Allocation | allocation reuse | peak PSS B | 87144448 | 87664640 | CPU 44.25→48.88 ms; no gain despite 96→1 scratch allocations. Reject blanket reuse hypothesis in this workload |

PSS/RSS/USS are sampled phase checkpoints, not continuous max; CPU includes instrumentation; worker separate child CPU not included in scalar process_time_ns. All 70 output digest checks passed, decode full-size digest passed; decode thumbnail output is lossy and measured by MAE, not exact digest; no perceptual threshold predeclared. All positive controls are mechanistic evidence only. Actual client candidates remain STATIC/UNVERIFIED. No savings may be summed or projected to native client.

Raw JSON SHA256:
- mechanism-decode.json dd57701fccd68ed395269ab7249d8c53cd625dcb5fa3c56721478e572a9df3fa
- mechanism-offscreen-lazy.json f10e7398ae1d414e3af9548bb691ab298ee32d27fc8ab3263ebffba2144ca031
- mechanism-repaint-shared-allocation.json ef3b9d748fa6a1501232ba77857018e7a526e4454f5081b4dd4e0666f27f2687
- mechanism-worker.json 116d7f58b77708f5603361aa3040f31a1bdfdc39cefa13198bd133ffbac2e223

## Hosted independent replication
Run [46169943591](https://github.com/choko510/Serein-docs/actions/runs/46169943591) all seven jobs PASS; 70 additional trials. All 7 ZIPs downloaded, SHA256 matches metadata, source hash matches local 49546fb... and each case has ten trials and one output hash. Separate hosts/cases not pooled. Selected medians:

| Case | Artifact ID | ZIP SHA256 | Primary baseline → candidate | Tradeoff |
|---|---:|---|---|---|
| offscreen | 15273730394 | 5a868c366436b4b783948c6d4231360ecd8493319a9a490ea68a9d16f483a2fb | PSS peak 33226752 → 20561920 B | hits 32→0; post50ms PSS 16322560→20561920 B |
| decode | 15273197808 | 4c294484ab4970949bd548b7d6765a4f8af9d0be899992a904e12b2f39d672eb | PSS peak 89198592 → 40834048 B | MAE 0.294861; post50ms 36954112→40834048 B |
| lazy | 15273536792 | ba864566384e6218a675fa60ade305e2745e9119b70bdb607b01f2d1d4e38a6c | before use 41512960 → 16317440 B | first use 15.84→26.35 ms |
| repaint | 15272717924 | 58ea40460ebe77cb7846b42ccc8b0e3ec24e99756a046706bee02f3d3464c7dc | CPU 120340566→52178998 ns | draws 300→100; no PSS gain |
| worker | 15273058161 | 8055bbe8d7effa9ceda9be3ced5cf46ff4ad07f1251e3fd68657d9acb8d89282 | steady PSS 56843264→16302080 B | exit normal, peak essentially equal |
| shared | 15273067035 | 3fce5e1523db8a4eb7724318da5fe5055684df387f49edffacd3d15946d2e8c4 | peak PSS 83965952→33232896 B | immutable references only |
| allocation | 15272827611 | 81886de73559992280bb4cfc354f010734129b37d3bcd87e0e3f1bddbdc748bf | peak PSS 17371136→18067456 B | CPU 67.67→70.32ms; worse |

Local plus hosted controls = 140 new trials. The previously separate cache cap controls are additional, not included. Raw per-trial checkpoints and stats in artifacts; no native extrapolation.
