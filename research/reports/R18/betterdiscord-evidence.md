# BetterDiscord individual source evidence

Fixed repo [LICENSE](https://github.com/mwittrien/BetterDiscordAddons/blob/b4e30ecb59a8a95ba81fe6d53ae1ae908bfbc214/LICENSE): GPL version 2 text. Individual headers, BDFDB closure and assets not cleared. Four UTF-8 files fetched, no execution. All use BDFDB and a library download fallback near lines 20–60; never execute/download plugin dynamically in the product. No direct code reuse.

- [PinDMs](https://github.com/mwittrien/BetterDiscordAddons/blob/b4e30ecb59a8a95ba81fe6d53ae1ae908bfbc214/Plugins/PinDMs/PinDMs.plugin.js), blob 0459ff139726125894f5433077cf75a29c96dfa4: DM ordering/pinning; local account state, independent of web UI.
- [SpotifyControls](https://github.com/mwittrien/BetterDiscordAddons/blob/b4e30ecb59a8a95ba81fe6d53ae1ae908bfbc214/Plugins/SpotifyControls/SpotifyControls.plugin.js), blob 5fe47ced27ace3510fa75054b0a92b4f54d6520a: connected account playback control; official OAuth and scope required.
- [Translator](https://github.com/mwittrien/BetterDiscordAddons/blob/b4e30ecb59a8a95ba81fe6d53ae1ae908bfbc214/Plugins/Translator/Translator.plugin.js), blob 9cab658232fd9a67340512cab1821170b9c67111: incoming/outgoing translation; explicit selected text only in proposed scope.
- [ImageUtilities](https://github.com/mwittrien/BetterDiscordAddons/blob/b4e30ecb59a8a95ba81fe6d53ae1ae908bfbc214/Plugins/ImageUtilities/ImageUtilities.plugin.js), blob b8458fcc97276e6a56d20eb5c5741e82e2170b95: gallery/download/zoom/etc; only zoom sub-contract overlaps.

R04 public listing is not frozen store API. Four sources are sample, not closure; remaining listing rows require official source mapping, exact commit/license/asset and dependency provenance, missing/removed/ambiguous states. Do not infer Apache from BetterDiscord framework. Do not copy source or descriptions. The CSV updates exact listed names only; ImageUtilities is partial relation even if not in store snapshot.
