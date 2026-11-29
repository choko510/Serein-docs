# Provisional optimization ranking

Ranking is experiment order, not adoption or savings estimate. MEASURED applies only to independent cache control, not P00–P21 in client. STATIC = source-level evidence, client unmeasured. UNVERIFIED = proposed experiment with no app measurement. NOT_RECOMMENDED = upstream strategy conflict. All application reductions unknown.

| Candidate | Classification | Priority | Gate |
|---|---|---:|---|
| P00 Instrumentation baseline | STATIC | 1 | Use existing counters and qualify collector |
| P01 Visible decode/cancel/byte charge | STATIC | 2 | Synthetic budget control is not client proof; visible full-size fidelity |
| P02 Offscreen repaint/animation | STATIC | 3 | Tray/GIF; notification and call stay alive |
| P03 Font/atlas lazy budget | STATIC | 7 | CJK/IME parity |
| P04 Queue/resident budget | STATIC | 4 | Trace parity; no lost events |
| P05 Disk vs RAM budget | STATIC | 8 | I/O and refetch |
| P06 Texture/staging lifecycle | STATIC | 5 | Existing in-place update first |
| P07 Network frame capacity | STATIC | 9 | Existing shrink baseline |
| P08 Stream worker | STATIC | 14 | Existing teardown; full tree and IPC |
| P09 Video worker | STATIC | 15 | Compare in-process |
| P10 AI audio worker | STATIC | 13 | Reuse LavaSR boundary assessment |
| P11 Delay GPU/window | STATIC | 16 | Tray restore latency |
| P12 egui software backend | STATIC | 18 | Separate experiment only |
| P13 iced rewrite | NOT_RECOMMENDED | 22 | Large upstream cost |
| P14 Allocator return verification | STATIC | 2 | Existing trim before replacement |
| P15 Encoder loan bytes | STATIC | 10 | Drop/quality guard |
| P16 Worker supervisor reuse | STATIC | 12 | Fault tests and R09 |
| P17 Tray window destruction | STATIC | 17 | Measure hide/eviction first |
| P18 Pressure over image budgets | STATIC | 2 | Synthetic budget control only; actual pressure missing |
| P19 Worker spawn/stop | STATIC | 11 | Required before splitting |
| P20 D3D11 staging reuse | STATIC | 10 | RTX actual device |
| P21 Whole-process accounting | STATIC | 1 | Collector prototype not complete |
| R17 synthetic cache byte-cap | MEASURED (synthetic only) | 0 | 5 pairs, equal digest, lower PSS peak, worse hit rate; no app claim |
| R17 shared-state/clone PoC | UNVERIFIED | 6 | heap profile first, no snapshot rewrite |
| R17 image downsample PoC | UNVERIFIED | 3 | full-size exact; visible resolution and CPU |
| R17 lazy model/init PoC | UNVERIFIED | 9 | startup/first-use latency |
| R17 worker teardown PoC | UNVERIFIED | 11 | normal stop, parent death, orphan and CPU |

First P00/P21, then existing P14/P18/P01, repaint P02, retained state P04, texture P06. One toggle per paired experiment, off returns to fixed tree, no GPL copying, local ephemeral patches only; R07 cache-on failure must be resolved before a candidate claim. 10+ paired acceptance and R08 gate, rollback and upstream replay required. 

## Mechanism control update
Independent synthetic measurements of seven mechanisms (70 trials) are recorded in [mechanism-evidence.md](mechanism-evidence.md). Offscreen eviction, downsample, lazy init, repaint suppression, worker teardown and immutable state sharing show expected directional effects in synthetic lane; allocation reuse did not improve either CPU or PSS. Do not promote any Pxx to client MEASURED. Prioritize existing retention/eviction and allocation profile; blanket scratch reuse is not recommended without call-site evidence. Worker PSS benefit includes interpreter runtime and is not a native forecast; thumbnail MAE is not semantic equality.
