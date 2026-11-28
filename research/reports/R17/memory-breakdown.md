# Memory breakdown — attribution ledger
Fixed Serein SHA 6d1fa13f776545492a0250ca3973c54890d8a286. Each value currently UNKNOWN for client, not zero. The source links below are code anchors inherited from R01/R05 and not runtime samples. Use matched checkpoints and isolate one variable; categories overlap, no additive pie chart. OS PSS/private resident vs private commit vs logical capacity vs GPU dedicated/shared separated. 

| Component | Existing evidence / anchor | Discriminating experiment |
|---|---|---|
| allocator | [platform memory L28–98](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/memory.rs#L28-L98), glibc trim/arena tuning | heap live/held + OS PSS before/after existing trim; heaptrack/DHAT separate instrumentation lane, CPU/page fault |
| wgpu + driver | [gpu.rs L16–125](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/gpu.rs#L16-L125) | empty UI vs fixture; adapter/LUID dedicated/shared ETW, allocation versus residency |
| font atlas | [UI memory L68–126](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/memory.rs#L68-L126) | CJK/emoji/DPI; atlas dimensions/format/allocated pages; font Arc dedup |
| UI state | same UI diagnostics + R01 | UI off vs on, same event digest; heap call stacks; retained state counts |
| snapshot clone | R01 lexical hotspots (not runtime counts) | allocation profiler by clone stack + lock wait; preserve epoch/order; Arc lifetime |
| message history | [replay main L33–55](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/tools/replay-bench/src/main.rs#L33-L55) | rows/bytes/eviction + 1,000 accessible IDs; disk vs RAM |
| member cache | R05 D22, R08 F-large | resident bytes and hit/miss, 100 switches/10k member search |
| image decoding | UI diagnostics; R05 D19 | actual compressed/decode/staging/texture separate; 100 unique assets, 10 full opens; GIF visibility |
| network buffers | R05 D06 (existing shrink) | local synthetic large READY then reconnect; capacities and live bytes; no real network |
| audio DSP | [audio.rs L495–599](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/audio.rs#L495-L599) | four streams, effects off/on; allocation + underrun, latency |
| video codecs | [watch.rs L25–92](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/watch.rs#L25-L92) | queue bytes, decoded surfaces, hardware backend, stage FPS |
| AI model | [NuSerein LavaSR L18–79](https://github.com/MCShotty/NuSerein/blob/d63ec3b7055b6a122ea4df469e6c6be82c7fa4e3/crates/discord-voice/src/audio/lavasr.rs#L18-L79) | feature off/on, mappings/private memory, load/start delay, teardown; no new model download |
| worker | [teardown L12–54](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-voice/src/teardown.rs#L12-L54) | PID/start ledger, final exit CPU, orphan/handle/thread count, 10 normal/100 fault cycles |

Measure at idle settle 300s + 120s, active and post-release 0/60/300s. Instrumented runs differ from acceptance runs. Process memory cannot be attributed solely by allocation counters; overlapping driver/shared resources explicitly annotated. No component attribution numerical claim.
