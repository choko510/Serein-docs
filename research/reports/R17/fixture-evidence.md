# R17 neutral fixture asset generator
Source SHA256 d96373b76d5c3dd84c166f2507343f6f199f72f6dc62207298b3ffe1f9322983; generator is independent Python, no client patches. F1 contract [R08 scenarios](https://github.com/choko510/Serein-docs/blob/2111436dfaaf24090ed30f6ad4e7adcc45a63657/research/reports/R08/scenarios.md). All local assets created in disposable scratch, canonical manifests and hashes generated. No live service.
| Lane | Local observed result | Manifest SHA256 |
|---|---|---|
| small | 5 guilds / 100 channels / 1000 members / 20 DMs / 2000 messages / 50 authors | c81afca8aa63f2b931ee0f6baa11754a9489acd7486653bdc10f594fa154d1a9 |
| large | 100 guilds / 20000 channels / 29800 members / 20 DMs / 2000 messages | 8e3a633592a66857e215e109837d61e70e683c15ff6a2abd8b826c57f81cf351 |
| image | 100 unique 1920x1080 JPEG quality85 | 850bfcf4f438207c8c26e4639650f4ae8a1bb35e203972f287a11f478ab8c5d0 |
| gif | 20 unique 480x270, 30 frames each, quantized 15fps | 6d7582e3e355458cdcf6e5b5538ddf02859748e4c41652d324350603ec95ee31 |
| audio | 4 ×330 seconds, 48kHz mono WAV and Opus, 16500 frames/stream | 2e379a6075935618ad818197931ffc81956d21bf79d64a91050697f235362fa1 |
| video 1080 smoke | 2 seconds, 1920x1080 60 fps H264 + Opus format checks | c7bab0000ebdc2ea2812e6b194782ef352ec329090f899c1cf1e673117590e76 |
| video 4K smoke | 2 seconds, 3840x2160 60 fps H264 + Opus format checks | d19f14c7b92cbbe5f6a55ed1714981b80fc96a231a84cb23f34b2c93478db2ee |

All manifest inventory/hash/size checks pass, image and GIF uniqueness checked. Local toolchain recorded in manifests. These are neutral assets, not common protocol events, not verified byte-reproducible across encoders/builds; canonical manifest is distributed as the authority. Ogg/MKV container identifiers may vary, Pillow/ffmpeg/font version recorded. Media encoding flags are nominal: independent actual packet count, GOP, bitrate, decoded quality, audio marker survival and device playback still required. Video short smoke is not full R08 workload. Hosted workflow generates 150s 1080p60 (three independent streams) and 4K60 assets, 330s four-channel audio, and other shards; artifact results must be checked. No runtime comparison yet.

Missing: actual semantic adapter for each client, event/action schedules/expected consumed events, F1 profile translation, loopback mock, IME input script, GPU/audio device and 24h orchestration. Existing replay and offline preview remain separate. Never claim neutral file generation alone satisfies S01–S17. Raw media are not committed.
