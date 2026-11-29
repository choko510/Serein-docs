# R01 / Extension host, SDK, UI action source index

Pinned upstream 6d1fa13f776545492a0250ca3973c54890d8a286. Full text fetched for listed files; lexical declaration and guard index. Guard matches are leads, not proof of complete authorization. This is not a Rust AST/call graph or a runtime security audit.

## crates/extensions/src/runtime.rs
Blob 2d029d3298b6b073fcf44f49aebb7ca442684c18; 150 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs)

### Symbols
- [L7](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L7) `const MEMORY_BYTES: usize = 16 * 1024 * 1024;`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L8) `const FUEL: u64 = 10_000_000;`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L10) `fn engine() -> Engine {`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L24) `fn module(engine: &Engine, bytes: &[u8]) -> Result<Module, Error> {`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L41) `pub(crate) fn validate_module(bytes: &[u8]) -> Result<(), Error> {`
- [L48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L48) `fn execution_error(error: wasmi::Error) -> Error {`
- [L63](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L63) `fn instantiate(engine: &Engine, module: &Module) -> Result<(Store<StoreLimits>, Instance), Error> {`
- [L84](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L84) `pub fn invoke(package: &Package, input: &Invocation) -> Result<Output, Error> {`
- [L97](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L97) `struct HostInvocation<'a> {`

### Guard/navigation index (7)
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L25) `if bytes.len() > MAX_MODULE_BYTES {`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L41) `pub(crate) fn validate_module(bytes: &[u8]) -> Result<(), Error> {`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L88) `package.manifest.validate()?;`
- [L90](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L90) `.validate(&package.manifest)`
- [L107](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L107) `if bytes.len() > MAX_IO_BYTES {`
- [L133](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L133) `if length > MAX_IO_BYTES {`
- [L142](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/runtime.rs#L142) `.validate(&package.manifest, input)`

## crates/extensions/src/lib.rs
Blob 44d54ae9f75fb3b6f77b2eac6e4c14a6724a185f; 1570 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs)

### Symbols
- [L31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L31) `pub const API_VERSION: u32 = 1;`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L32) `pub const MAX_PACKAGE_BYTES: usize = 16 * 1024 * 1024;`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L33) `pub const MAX_MODULE_BYTES: usize = 4 * 1024 * 1024;`
- [L34](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L34) `pub const MAX_BACKGROUND_BYTES: usize = 2 * 1024 * 1024;`
- [L35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L35) `pub const MAX_PREVIEW_BYTES: usize = 256 * 1024;`
- [L36](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L36) `pub const MAX_CATALOG_BYTES: usize = 1024 * 1024;`
- [L37](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L37) `pub const MAX_IO_BYTES: usize = 256 * 1024;`
- [L38](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L38) `pub const MAX_EVENT_CONTENT_BYTES: usize = 16 * 1024;`
- [L39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L39) `pub const MAX_STORAGE_BYTES: usize = 1024 * 1024;`
- [L40](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L40) `pub const MAX_PLUGINS: usize = 8;`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L41) `pub const MAX_PANEL_ELEMENTS: usize = 64;`
- [L42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L42) `pub const MAX_CAPABILITIES: usize = 64;`
- [L44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L44) `pub const TICK_MIN_INTERVAL_MS: u64 = 250;`
- [L47](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L47) `pub enum Error {`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L88) `pub enum ExtensionKind {`
- [L95](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L95) `pub enum Capability {`
- [L166](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L166) `pub enum InterfaceTweak {`
- [L193](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L193) `pub const ALL: &'static [Self] = &[`
- [L208](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L208) `pub enum Surface {`
- [L229](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L229) `pub fn is_context_menu(self) -> bool {`
- [L236](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L236) `pub struct Action {`
- [L244](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L244) `pub struct Manifest {`
- [L261](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L261) `pub struct ThemePalette {`
- [L273](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L273) `pub struct Background {`
- [L282](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L282) `fn default() -> Self {`
- [L295](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L295) `pub struct SectionOpacity {`
- [L304](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L304) `fn default() -> Self {`
- [L318](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L318) `pub enum BackgroundFit {`
- [L326](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L326) `pub enum BackgroundTarget {`
- [L334](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L334) `pub struct Theme {`
- [L346](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L346) `pub struct ThemeStyle {`
- [L386](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L386) `pub struct Package {`
- [L400](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L400) `pub struct Catalog {`
- [L407](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L407) `pub struct CatalogEntry {`
- [L422](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L422) `pub struct Preview {`
- [L429](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L429) `pub fn validate(&self) -> Result<(), Error> {`
- [L444](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L444) `pub struct Invocation {`
- [L486](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L486) `pub enum MessageEventKind {`
- [L494](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L494) `pub struct MessageEvent {`
- [L508](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L508) `pub struct SelectedMessageRef {`
- [L518](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L518) `pub fn validate(&self) -> Result<(), Error> {`
- [L528](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L528) `pub fn bytes(&self) -> usize {`
- [L540](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L540) `pub enum MenuTarget {`
- [L572](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L572) `pub const MAX_ROLE_NAME_CHARS: usize = 100;`
- [L576](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L576) `pub fn surface(&self) -> Surface {`
- [L585](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L585) `fn ids(&self) -> impl Iterator<Item = &String> {`
- [L608](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L608) `pub fn validate(&self) -> Result<(), Error> {`
- [L620](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L620) `pub fn bytes(&self) -> usize {`
- [L630](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L630) `pub fn validate(&self) -> Result<(), Error> {`
- [L659](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L659) `pub enum ApiProxyConfig {`
- [L668](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L668) `fn deserialize<D: serde::Deserializer<'de>>(deserializer: D) -> Result<Self, D::Error> {`
- [L671](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L671) `enum Wire {`
- [L684](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L684) `pub fn validate(&self) -> Result<(), Error> {`
- [L724](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L724) `pub struct Output {`
- [L763](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L763) `pub enum Element {`
- [L806](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L806) `pub fn valid_id(value: &str) -> bool {`
- [L832](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L832) `pub fn valid_https_url(value: &str) -> bool {`
- [L857](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L857) `pub fn validate(&self) -> Result<(), Error> {`
- [L969](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L969) `pub fn parse_color(value: &str) -> Result<[u8; 4], Error> {`
- [L993](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L993) `pub fn overlay(&mut self, other: &Self) {`
- [L1024](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1024) `pub fn validate(&self) -> Result<(), Error> {`
- [L1061](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1061) `const NAMES: &[&str] = &[`
- [L1119](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1119) `pub fn validate(&self) -> Result<(), Error> {`
- [L1145](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1145) `pub fn parse_package(bytes: &[u8]) -> Result<Package, Error> {`
- [L1159](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1159) `pub fn parse_catalog(bytes: &[u8]) -> Result<Catalog, Error> {`
- [L1206](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1206) `pub fn validate(&self, manifest: &Manifest) -> Result<(), Error> {`
- [L1333](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1333) `pub fn validate(&self, manifest: &Manifest, input: &Invocation) -> Result<(), Error> {`
- [L1467](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1467) `fn validate_elements(`

### Guard/navigation index (78)
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L32) `pub const MAX_PACKAGE_BYTES: usize = 16 * 1024 * 1024;`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L33) `pub const MAX_MODULE_BYTES: usize = 4 * 1024 * 1024;`
- [L34](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L34) `pub const MAX_BACKGROUND_BYTES: usize = 2 * 1024 * 1024;`
- [L35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L35) `pub const MAX_PREVIEW_BYTES: usize = 256 * 1024;`
- [L36](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L36) `pub const MAX_CATALOG_BYTES: usize = 1024 * 1024;`
- [L37](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L37) `pub const MAX_IO_BYTES: usize = 256 * 1024;`
- [L38](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L38) `pub const MAX_EVENT_CONTENT_BYTES: usize = 16 * 1024;`
- [L39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L39) `pub const MAX_STORAGE_BYTES: usize = 1024 * 1024;`
- [L40](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L40) `pub const MAX_PLUGINS: usize = 8;`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L41) `pub const MAX_PANEL_ELEMENTS: usize = 64;`
- [L42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L42) `pub const MAX_CAPABILITIES: usize = 64;`
- [L429](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L429) `pub fn validate(&self) -> Result<(), Error> {`
- [L518](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L518) `pub fn validate(&self) -> Result<(), Error> {`
- [L572](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L572) `pub const MAX_ROLE_NAME_CHARS: usize = 100;`
- [L608](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L608) `pub fn validate(&self) -> Result<(), Error> {`
- [L630](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L630) `pub fn validate(&self) -> Result<(), Error> {`
- [L684](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L684) `pub fn validate(&self) -> Result<(), Error> {`
- [L857](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L857) `pub fn validate(&self) -> Result<(), Error> {`
- [L872](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L872) `if self.capabilities.len() > MAX_CAPABILITIES || self.actions.len() > 16 {`
- [L875](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L875) `if self.capabilities.contains(&Capability::ApiProxy)`
- [L889](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L889) `if self.capabilities.iter().any(|c| !capabilities.insert(*c)) {`
- [L892](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L892) `if capabilities.contains(&Capability::DataEvents)`
- [L893](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L893) `&& !capabilities.contains(&Capability::AppEvents)`
- [L897](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L897) `if capabilities.contains(&Capability::ActionFeedback)`
- [L898](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L898) `&& (!capabilities.contains(&Capability::AppEvents)`
- [L906](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L906) `if capabilities.contains(&Capability::DataQueries)`
- [L907](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L907) `&& (!capabilities.contains(&Capability::AppEvents)`
- [L953](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L953) `if required.is_some_and(|c| !capabilities.contains(&c)) {`
- [L1024](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1024) `pub fn validate(&self) -> Result<(), Error> {`
- [L1119](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1119) `pub fn validate(&self) -> Result<(), Error> {`
- [L1120](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1120) `self.manifest.validate()?;`
- [L1121](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1121) `if self.background_image.len() > MAX_BACKGROUND_BYTES`
- [L1128](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1128) `self.theme.as_ref().ok_or(Error::Invalid)?.validate()`
- [L1135](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1135) `if self.wasm.len() > MAX_MODULE_BYTES {`
- [L1146](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1146) `if bytes.len() > MAX_PACKAGE_BYTES {`
- [L1155](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1155) `package.validate()?;`
- [L1160](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1160) `if bytes.len() > MAX_CATALOG_BYTES {`
- [L1172](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1172) `entry.manifest.validate()?;`
- [L1183](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1183) `preview.validate()?;`
- [L1206](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1206) `pub fn validate(&self, manifest: &Manifest) -> Result<(), Error> {`
- [L1213](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1213) `snapshot.validate(manifest)?;`
- [L1216](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1216) `if !manifest.capabilities.contains(&Capability::AppEvents)`
- [L1223](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1223) `self.app_event.ok_or(Error::Invalid)?.validate(manifest)?;`
- [L1230](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1230) `|| !manifest.capabilities.contains(&Capability::ActionFeedback)`
- [L1234](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1234) `result.validate()?;`
- [L1237](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1237) `if !manifest.capabilities.contains(&Capability::DataQueries) {`
- [L1240](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1240) `queries.validate()?;`
- [L1249](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1249) `settings.validate()?;`
- [L1252](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1252) `if !manifest.capabilities.contains(&Capability::GuildFolders) {`
- [L1255](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1255) `folders.validate()?;`
- [L1258](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1258) `if !manifest.capabilities.contains(&Capability::MessageEvents)`
- [L1268](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1268) `.validate()?;`
- [L1278](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1278) `if !manifest.capabilities.contains(&capability) {`
- [L1281](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1281) `if data.len() > MAX_IO_BYTES {`
- [L1288](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1288) `(Some(target), true) if target.surface() == action.surface => target.validate()?,`
- [L1297](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1297) `reference.validate()?;`
- [L1318](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1318) `if self.values.len() > MAX_PANEL_ELEMENTS`
- [L1333](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1333) `pub fn validate(&self, manifest: &Manifest, input: &Invocation) -> Result<(), Error> {`
- [L1341](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1341) `if !manifest.capabilities.contains(&Capability::InterfaceTweaks)`
- [L1352](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1352) `if !manifest.capabilities.contains(&Capability::InterfaceUi)`
- [L1361](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1361) `interface.validate().map_err(|_| Error::Invalid)?;`
- [L1362](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1362) `if serde_json::to_vec(interface).is_ok_and(|bytes| bytes.len() > MAX_IO_BYTES) {`
- [L1367](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1367) `if !manifest.capabilities.contains(&Capability::StartScreen)`
- [L1373](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1373) `screen.validate().map_err(|_| Error::Invalid)?;`
- [L1388](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1388) `if !manifest.capabilities.contains(&Capability::ApiProxy)`
- [L1393](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1393) `config.validate()?;`
- [L1396](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1396) `if !manifest.capabilities.contains(&Capability::RichPresence)`
- [L1402](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1402) `presence.validate()?;`
- [L1419](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1419) `if !manifest.capabilities.contains(&Capability::Appearance) {`
- [L1422](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1422) `appearance.validate()?;`
- [L1425](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1425) `&& (!manifest.capabilities.contains(&Capability::ImageSharing)`
- [L1434](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1434) `&& (!manifest.capabilities.contains(&Capability::DeletedMessages)`
- [L1443](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1443) `&& (input.composer.is_none() || !manifest.capabilities.contains(&Capability::Composer))`
- [L1447](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1447) `if self.storage.is_some() && !manifest.capabilities.contains(&Capability::Storage) {`
- [L1467](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1467) `fn validate_elements(`
- [L1474](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1474) `if depth > 8 || elements.len() > MAX_PANEL_ELEMENTS {`
- [L1479](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1479) `if *count > MAX_PANEL_ELEMENTS {`
- [L1484](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/lib.rs#L1484) `presence.validate()?;`

## crates/extensions/src/app.rs
Blob ca9b0e1e359d85330ea262414f77bf1edb9a07a5; 2324 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs)

### Symbols
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L8) `pub const MAX_APP_SNAPSHOT_BYTES: usize = 64 * 1024;`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L9) `pub const MAX_APP_CHANNELS: usize = 100;`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L11) `pub const MAX_APP_FOCUS_CHANNELS: usize = 250;`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L12) `pub const MAX_APP_GUILDS: usize = 100;`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L13) `pub const MAX_CHANNEL_RECIPIENTS: usize = 32;`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L14) `pub const MAX_APP_MESSAGES: usize = 50;`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L15) `pub const MAX_MESSAGE_DETAILS: usize = 20;`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L16) `pub const MAX_MESSAGE_MENTIONS: usize = 32;`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L17) `pub const MAX_MESSAGE_ATTACHMENTS: usize = 10;`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L18) `pub const MAX_MESSAGE_REACTIONS: usize = 16;`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L19) `pub const MAX_RELATIONSHIPS: usize = 100;`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L20) `pub const MAX_APP_MEMBERS: usize = 100;`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L21) `pub const MAX_APP_PRESENCES: usize = 100;`
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L22) `pub const MAX_VOICE_PARTICIPANTS: usize = 64;`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L24) `pub const MAX_VOICE_ROSTER: usize = 128;`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L25) `pub const MAX_HOST_EFFECTS: usize = 1;`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L26) `pub const MAX_HOST_EFFECT_BYTES: usize = 8 * 1024;`
- [L31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L31) `pub struct AppSnapshot {`
- [L78](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L78) `pub struct MessageDetailsSnapshot {`
- [L86](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L86) `pub struct MessageDetailSnapshot {`
- [L103](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L103) `pub struct AttachmentSnapshot {`
- [L114](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L114) `pub struct ReactionSnapshot {`
- [L126](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L126) `pub struct RelationshipsSnapshot {`
- [L136](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L136) `pub struct RelationshipSnapshot {`
- [L143](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L143) `pub enum RelationshipKind {`
- [L153](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L153) `pub struct AccountProfileSnapshot {`
- [L163](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L163) `pub struct OwnProfileSnapshot {`
- [L172](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L172) `pub struct GuildSnapshot {`
- [L181](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L181) `pub struct GuildDirectorySnapshot {`
- [L188](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L188) `pub struct ChannelDetailsSnapshot {`
- [L205](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L205) `pub struct AppContextSnapshot {`
- [L215](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L215) `pub struct UserSnapshot {`
- [L222](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L222) `pub struct ChannelSnapshot {`
- [L236](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L236) `pub struct ChannelDirectorySnapshot {`
- [L243](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L243) `pub struct TimelineSnapshot {`
- [L251](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L251) `pub struct MessageSnapshot {`
- [L261](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L261) `pub struct MembersSnapshot {`
- [L269](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L269) `pub struct PresenceSnapshot {`
- [L276](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L276) `pub struct PresenceEntry {`
- [L283](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L283) `pub struct VoiceSnapshot {`
- [L301](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L301) `pub struct VoiceRosterEntry {`
- [L318](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L318) `pub struct ReadSnapshot {`
- [L327](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L327) `pub struct LocalSettingsSnapshot {`
- [L342](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L342) `pub struct LocalSettingsPatch {`
- [L362](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L362) `pub struct NotificationSettingsSnapshot {`
- [L383](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L383) `pub struct NotificationSettingsPatch {`
- [L418](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L418) `pub enum AppEventKind {`
- [L444](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L444) `pub enum ActionResultStatus {`
- [L451](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L451) `pub enum ActionResultCode {`
- [L463](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L463) `pub struct ActionResult {`
- [L471](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L471) `pub enum AppView {`
- [L494](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L494) `pub struct AudioSettingsSnapshot {`
- [L508](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L508) `pub struct OwnPresenceSnapshot {`
- [L518](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L518) `pub struct OwnProfilePatch {`
- [L533](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L533) `pub struct OwnPresencePatch {`
- [L544](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L544) `pub struct AudioSettingsPatch {`
- [L568](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L568) `pub struct PermissionOverwriteInput {`
- [L577](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L577) `pub struct ChannelEditInput {`
- [L587](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L587) `pub struct ChannelPositionInput {`
- [L594](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L594) `pub struct ServerTraitInput {`
- [L601](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L601) `pub struct ServerSettingsPatch {`
- [L618](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L618) `pub struct RolePatch {`
- [L634](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L634) `pub enum AppAction {`
- [L967](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L967) `pub enum HostEffect {`
- [L1013](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1013) `fn grant(manifest: &Manifest, capability: Capability) -> Result<(), Error> {`
- [L1021](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1021) `pub(crate) fn entity_id(id: &str) -> Result<(), Error> {`
- [L1031](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1031) `pub(crate) fn label(value: &str, limit: usize) -> Result<(), Error> {`
- [L1041](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1041) `pub(crate) fn user(user: &UserSnapshot) -> Result<(), Error> {`
- [L1046](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1046) `pub(crate) fn channel(channel: &ChannelSnapshot) -> Result<(), Error> {`
- [L1057](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1057) `pub(crate) fn ids<'a>(items: impl Iterator<Item = &'a str>, limit: usize) -> Result<(), Error> {`
- [L1072](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1072) `pub(crate) fn bounded_bytes(`
- [L1076](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1076) `struct Counter {`
- [L1081](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1081) `fn write(&mut self, bytes: &[u8]) -> io::Result<usize> {`
- [L1088](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1088) `fn flush(&mut self) -> io::Result<()> {`
- [L1105](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1105) `pub fn data_granted(self, capabilities: &[Capability]) -> bool {`
- [L1138](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1138) `pub(crate) fn validate(self, manifest: &Manifest) -> Result<(), Error> {`
- [L1166](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1166) `pub(crate) fn image_hash(value: &str) -> Result<(), Error> {`
- [L1180](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1180) `pub(crate) fn profile_text(value: &str, limit: usize, multiline: bool) -> Result<(), Error> {`
- [L1192](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1192) `pub fn bytes(&self) -> Result<usize, Error> {`
- [L1196](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1196) `pub fn validate(&self, manifest: &Manifest) -> Result<(), Error> {`
- [L1448](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1448) `pub fn validate(&self) -> Result<(), Error> {`
- [L1462](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1462) `pub fn validate(&self) -> Result<(), Error> {`
- [L1481](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1481) `pub fn validate(&self) -> Result<(), Error> {`
- [L1490](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1490) `pub fn validate(&self) -> Result<(), Error> {`
- [L1498](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1498) `fn action_text(value: &str, chars: usize, multiline: bool, empty: bool) -> Result<(), Error> {`
- [L1513](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1513) `pub fn validate(&self) -> Result<(), Error> {`
- [L1534](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1534) `pub fn validate(&self) -> Result<(), Error> {`
- [L1554](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1554) `pub fn validate(&self) -> Result<(), Error> {`
- [L1578](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1578) `fn audio_patch(volume: Option<u16>, muted: Option<bool>) -> Result<(), Error> {`
- [L1584](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1584) `fn server_settings_patch(value: &ServerSettingsPatch) -> Result<(), Error> {`
- [L1637](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1637) `fn role_patch(value: &RolePatch) -> Result<(), Error> {`
- [L1681](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1681) `pub fn required_capability(&self) -> Capability {`
- [L1767](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1767) `pub fn validate(&self) -> Result<(), Error> {`
- [L2217](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2217) `pub fn validate(&self) -> Result<(), Error> {`
- [L2229](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2229) `pub fn required_capability(&self) -> Capability {`
- [L2247](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2247) `pub fn validate(&self, manifest: &Manifest) -> Result<(), Error> {`
- [L2287](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2287) `pub(crate) fn validate_effects(effects: &[HostEffect], manifest: &Manifest) -> Result<(), Error> {`
- [L2298](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2298) `pub fn validate(&self) -> Result<(), Error> {`
- [L2315](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2315) `pub fn validate(&self) -> Result<(), Error> {`

### Guard/navigation index (66)
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L8) `pub const MAX_APP_SNAPSHOT_BYTES: usize = 64 * 1024;`
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L9) `pub const MAX_APP_CHANNELS: usize = 100;`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L11) `pub const MAX_APP_FOCUS_CHANNELS: usize = 250;`
- [L12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L12) `pub const MAX_APP_GUILDS: usize = 100;`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L13) `pub const MAX_CHANNEL_RECIPIENTS: usize = 32;`
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L14) `pub const MAX_APP_MESSAGES: usize = 50;`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L15) `pub const MAX_MESSAGE_DETAILS: usize = 20;`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L16) `pub const MAX_MESSAGE_MENTIONS: usize = 32;`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L17) `pub const MAX_MESSAGE_ATTACHMENTS: usize = 10;`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L18) `pub const MAX_MESSAGE_REACTIONS: usize = 16;`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L19) `pub const MAX_RELATIONSHIPS: usize = 100;`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L20) `pub const MAX_APP_MEMBERS: usize = 100;`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L21) `pub const MAX_APP_PRESENCES: usize = 100;`
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L22) `pub const MAX_VOICE_PARTICIPANTS: usize = 64;`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L24) `pub const MAX_VOICE_ROSTER: usize = 128;`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L25) `pub const MAX_HOST_EFFECTS: usize = 1;`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L26) `pub const MAX_HOST_EFFECT_BYTES: usize = 8 * 1024;`
- [L1013](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1013) `fn grant(manifest: &Manifest, capability: Capability) -> Result<(), Error> {`
- [L1016](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1016) `.contains(&capability)`
- [L1105](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1105) `pub fn data_granted(self, capabilities: &[Capability]) -> bool {`
- [L1135](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1135) `.any(|capability| capabilities.contains(capability))`
- [L1138](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1138) `pub(crate) fn validate(self, manifest: &Manifest) -> Result<(), Error> {`
- [L1158](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1158) `if !self.data_granted(&manifest.capabilities) {`
- [L1196](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1196) `pub fn validate(&self, manifest: &Manifest) -> Result<(), Error> {`
- [L1231](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1231) `group.validate()?;`
- [L1234](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1234) `group.validate()?;`
- [L1237](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1237) `group.validate()?;`
- [L1240](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1240) `group.validate()?;`
- [L1243](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1243) `group.validate()?;`
- [L1272](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1272) `if reactions.len() > MAX_MESSAGE_REACTIONS {`
- [L1365](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1365) `if inside > MAX_APP_FOCUS_CHANNELS || directory.items.len() - inside > MAX_APP_CHANNELS`
- [L1381](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1381) `if message.content.len() > MAX_EVENT_CONTENT_BYTES {`
- [L1414](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1414) `if voice.roster.len() > MAX_VOICE_ROSTER {`
- [L1432](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1432) `settings.validate()?;`
- [L1435](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1435) `settings.validate()?;`
- [L1438](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1438) `settings.validate()?;`
- [L1441](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1441) `presence.validate()?;`
- [L1448](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1448) `pub fn validate(&self) -> Result<(), Error> {`
- [L1462](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1462) `pub fn validate(&self) -> Result<(), Error> {`
- [L1481](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1481) `pub fn validate(&self) -> Result<(), Error> {`
- [L1490](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1490) `pub fn validate(&self) -> Result<(), Error> {`
- [L1513](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1513) `pub fn validate(&self) -> Result<(), Error> {`
- [L1534](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1534) `pub fn validate(&self) -> Result<(), Error> {`
- [L1554](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1554) `pub fn validate(&self) -> Result<(), Error> {`
- [L1681](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1681) `pub fn required_capability(&self) -> Capability {`
- [L1767](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1767) `pub fn validate(&self) -> Result<(), Error> {`
- [L1921](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1921) `Self::SetOwnProfile { profile } => profile.validate()?,`
- [L1922](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1922) `Self::SetOwnPresence { presence } => presence.validate()?,`
- [L1923](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1923) `Self::SetAudioSettings { settings } => settings.validate()?,`
- [L1990](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1990) `Self::SetMessagingSettings { change } => change.validate()?,`
- [L1998](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L1998) `if folders.len() > crate::extended::MAX_GUILD_FOLDERS {`
- [L2002](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2002) `folder.validate()?;`
- [L2217](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2217) `pub fn validate(&self) -> Result<(), Error> {`
- [L2229](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2229) `pub fn required_capability(&self) -> Capability {`
- [L2247](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2247) `pub fn validate(&self, manifest: &Manifest) -> Result<(), Error> {`
- [L2250](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2250) `Self::AppAction { action } => action.validate()?,`
- [L2253](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2253) `action.validate()?;`
- [L2279](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2279) `Self::SetLocalSettings { settings } => settings.validate()?,`
- [L2280](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2280) `Self::SetNotificationSettings { settings } => settings.validate()?,`
- [L2287](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2287) `pub(crate) fn validate_effects(effects: &[HostEffect], manifest: &Manifest) -> Result<(), Error> {`
- [L2288](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2288) `if effects.len() > MAX_HOST_EFFECTS {`
- [L2292](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2292) `effect.validate(manifest)?;`
- [L2298](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2298) `pub fn validate(&self) -> Result<(), Error> {`
- [L2311](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2311) `.validate()`
- [L2315](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2315) `pub fn validate(&self) -> Result<(), Error> {`
- [L2321](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/app.rs#L2321) `.validate()`

## crates/extensions/src/interface_ui.rs
Blob 287561670497cf2be3a2c20af26ec89cb5dac908; 260 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs)

### Symbols
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L13) `pub const MAX_INTERFACE_NODES: usize = 512;`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L15) `pub const MAX_INTERFACE_TEXT_BYTES: usize = 256;`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L17) `pub const MAX_INTERFACE_BADGE_BYTES: usize = 32;`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L19) `pub const MAX_INTERFACE_ID_BYTES: usize = 64;`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L21) `pub const MAX_INTERFACE_INDENT: u8 = 8;`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L23) `pub const MAX_INTERFACE_DOCK_ITEMS: usize = 64;`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L28) `pub const INTERFACE_CLICK_ACTION: &str = "interface_click";`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L33) `pub enum InterfaceIcon {`
- [L48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L48) `pub enum InterfaceTint {`
- [L54](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L54) `pub(crate) fn is_false(value: &bool) -> bool {`
- [L61](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L61) `pub struct InterfaceNode {`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L88) `pub enum InterfaceNative {`
- [L98](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L98) `pub struct InterfaceSize {`
- [L104](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L104) `pub const MIN_INTERFACE_WINDOW_SIDE: u16 = 200;`
- [L106](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L106) `pub const MAX_INTERFACE_WINDOW_WIDTH: u16 = 1600;`
- [L108](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L108) `pub const MAX_INTERFACE_WINDOW_HEIGHT: u16 = 1200;`
- [L114](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L114) `pub enum InterfaceWindow {`
- [L127](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L127) `pub struct InterfaceDockItem {`
- [L140](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L140) `pub enum InterfaceControl {`
- [L160](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L160) `pub struct InterfaceUi {`
- [L175](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L175) `fn snowflake(id: &str) -> bool {`
- [L180](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L180) `fn printable(value: &str) -> bool {`
- [L186](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L186) `pub fn validate(&self) -> Result<(), &'static str> {`

### Guard/navigation index (17)
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L13) `pub const MAX_INTERFACE_NODES: usize = 512;`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L15) `pub const MAX_INTERFACE_TEXT_BYTES: usize = 256;`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L17) `pub const MAX_INTERFACE_BADGE_BYTES: usize = 32;`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L19) `pub const MAX_INTERFACE_ID_BYTES: usize = 64;`
- [L21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L21) `pub const MAX_INTERFACE_INDENT: u8 = 8;`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L23) `pub const MAX_INTERFACE_DOCK_ITEMS: usize = 64;`
- [L106](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L106) `pub const MAX_INTERFACE_WINDOW_WIDTH: u16 = 1600;`
- [L108](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L108) `pub const MAX_INTERFACE_WINDOW_HEIGHT: u16 = 1200;`
- [L186](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L186) `pub fn validate(&self) -> Result<(), &'static str> {`
- [L187](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L187) `if self.nodes.len() > MAX_INTERFACE_NODES {`
- [L192](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L192) `if node.id.len() > MAX_INTERFACE_ID_BYTES {`
- [L198](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L198) `if node.text.len() > MAX_INTERFACE_TEXT_BYTES {`
- [L212](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L212) `if node.indent > MAX_INTERFACE_INDENT {`
- [L227](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L227) `!(MIN_INTERFACE_WINDOW_SIDE..=MAX_INTERFACE_WINDOW_WIDTH).contains(&size.width)`
- [L228](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L228) `|| !(MIN_INTERFACE_WINDOW_SIDE..=MAX_INTERFACE_WINDOW_HEIGHT).contains(&size.height)`
- [L232](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L232) `if self.dock.len() > MAX_INTERFACE_DOCK_ITEMS {`
- [L236](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/interface_ui.rs#L236) `if item.id.is_empty() || item.id.len() > MAX_INTERFACE_ID_BYTES {`

## crates/extensions/src/discovery.rs
Blob 53e4be1dacb0a674e7d8ad34c8a79dd16d52902e; 104 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/discovery.rs)

### Symbols
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/discovery.rs#L5) `pub struct HostInfo {`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/discovery.rs#L13) `pub fn current() -> Self {`

### Guard/navigation index (0)


## crates/extensions/src/extended.rs
Blob 428efaed32bd83629d1fc18b07576c20dd822b82; 365 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs)

### Symbols
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L4) `pub const MAX_QUERY_ITEMS: usize = 25;`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L5) `pub const MAX_QUERY_SNAPSHOT_BYTES: usize = 48 * 1024;`
- [L6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L6) `pub const MAX_MESSAGING_SETTINGS_IDS: usize = 1024;`
- [L10](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L10) `pub enum ArchiveQueryKind {`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L18) `pub struct QuerySnapshot {`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L33) `pub struct MessageQuerySnapshot {`
- [L49](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L49) `pub struct MessageQueryItem {`
- [L57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L57) `pub struct ArchiveQuerySnapshot {`
- [L70](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L70) `pub struct MemberQuerySnapshot {`
- [L82](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L82) `pub struct MemberQueryItem {`
- [L91](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L91) `pub struct ProfileQuerySnapshot {`
- [L104](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L104) `pub struct ProfileQueryData {`
- [L118](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L118) `pub struct GifQuerySnapshot {`
- [L131](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L131) `pub struct GifQueryItem {`
- [L142](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L142) `pub struct MessagingSettingsSnapshot {`
- [L157](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L157) `pub struct GuildFoldersSnapshot {`
- [L164](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L164) `pub struct GuildFolderInput {`
- [L176](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L176) `pub enum MessagingSettingsChange {`
- [L192](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L192) `pub enum ServerAdminPage {`
- [L200](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L200) `fn text(value: &str, limit: usize) -> Result<(), Error> {`
- [L204](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L204) `fn error(value: &Option<String>) -> Result<(), Error> {`
- [L212](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L212) `pub fn validate(&self) -> Result<(), Error> {`
- [L306](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L306) `pub fn validate(&self) -> Result<(), Error> {`
- [L322](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L322) `pub fn validate(&self) -> Result<(), Error> {`
- [L338](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L338) `pub const MAX_GUILD_FOLDERS: usize = 1000;`
- [L341](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L341) `pub fn validate(&self) -> Result<(), Error> {`
- [L353](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L353) `pub fn validate(&self) -> Result<(), Error> {`

### Guard/navigation index (15)
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L4) `pub const MAX_QUERY_ITEMS: usize = 25;`
- [L5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L5) `pub const MAX_QUERY_SNAPSHOT_BYTES: usize = 48 * 1024;`
- [L6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L6) `pub const MAX_MESSAGING_SETTINGS_IDS: usize = 1024;`
- [L212](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L212) `pub fn validate(&self) -> Result<(), Error> {`
- [L221](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L221) `if value.items.len() > MAX_QUERY_ITEMS {`
- [L236](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L236) `if value.items.len() > MAX_QUERY_ITEMS {`
- [L247](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L247) `if value.items.len() > MAX_QUERY_ITEMS {`
- [L282](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L282) `if value.items.len() > MAX_QUERY_ITEMS || value.categories.len() > MAX_QUERY_ITEMS {`
- [L306](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L306) `pub fn validate(&self) -> Result<(), Error> {`
- [L322](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L322) `pub fn validate(&self) -> Result<(), Error> {`
- [L338](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L338) `pub const MAX_GUILD_FOLDERS: usize = 1000;`
- [L341](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L341) `pub fn validate(&self) -> Result<(), Error> {`
- [L342](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L342) `if self.folders.len() > MAX_GUILD_FOLDERS {`
- [L346](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L346) `folder.validate()?;`
- [L353](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/extensions/src/extended.rs#L353) `pub fn validate(&self) -> Result<(), Error> {`

## apps/desktop/src/extensions.rs
Blob c52b0f30842653a46329ca253c38b8e963ae298d; 2449 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs)

### Symbols
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L24) `const CATALOG_URL: &str =`
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L26) `const MAX_PACKAGE: usize = 16 * 1024 * 1024;`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L27) `const MAX_RECORD: usize = MAX_PACKAGE + 64 * 1024;`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L28) `const MAX_CATALOG: usize = 1024 * 1024;`
- [L29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L29) `const MAX_STORAGE: usize = 1024 * 1024;`
- [L30](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L30) `const MAX_PER_SCOPE: usize = 40;`
- [L31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L31) `const MAX_ACCOUNTS: usize = 8;`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L32) `const MAX_QUEUE: usize = 4;`
- [L34](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L34) `pub(crate) fn trim_extended_input(invocation: &mut Invocation, limit: usize) -> bool {`
- [L50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L50) `pub enum InstallSource {`
- [L64](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L64) `pub enum Job {`
- [L111](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L111) `pub struct Starter {`
- [L118](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L118) `pub(crate) fn starters() -> Result<Vec<Starter>, String> {`
- [L194](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L194) `pub fn demo_check_examples() -> Result<bool, String> {`
- [L308](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L308) `pub struct InstalledExtension {`
- [L332](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L332) `pub enum Event {`
- [L370](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L370) `pub struct ExtensionHost {`
- [L381](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L381) `pub fn new(root: PathBuf) -> Self {`
- [L393](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L393) `pub fn cancel(&mut self) {`
- [L400](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L400) `pub fn submit(&mut self, job: Job, context: &eframe::egui::Context) -> Result<u64, String> {`
- [L416](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L416) `pub fn busy(&self) -> bool {`
- [L420](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L420) `pub fn poll(&mut self) -> Option<(u64, Result<Event, String>)> {`
- [L439](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L439) `fn start_next(&mut self) {`
- [L480](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L480) `fn drop(&mut self) {`
- [L485](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L485) `struct Gate {`
- [L492](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L492) `fn detached() -> Self {`
- [L499](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L499) `fn check(&self) -> Result<(), String> {`
- [L510](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L510) `struct Stored {`
- [L523](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L523) `fn summary(&self, gate: &Gate, storage: Option<String>, active: bool) -> InstalledExtension {`
- [L635](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L635) `fn validate_job(job: &Job) -> Result<(), String> {`
- [L725](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L725) `fn run(root: &Path, job: Job, gate: &Gate) -> Result<Event, String> {`
- [L950](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L950) `fn cache_catalog(root: &Path, bytes: &[u8], gate: &Gate) -> Result<Catalog, String> {`
- [L957](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L957) `fn enable(`
- [L1017](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1017) `fn encode_theme(package: &Package) -> Result<Vec<u8>, String> {`
- [L1029](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1029) `fn install_stored(`
- [L1085](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1085) `fn validate_grants(manifest: &Manifest, grants: &[Capability]) -> Result<(), String> {`
- [L1097](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1097) `fn is_proxy(manifest: &Manifest) -> bool {`
- [L1100](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1100) `fn manifest_scope(`
- [L1115](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1115) `fn scope(root: &Path, kind: ExtensionKind, account: Option<&str>) -> Result<PathBuf, String> {`
- [L1125](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1125) `pub(crate) fn account_key(account: &str) -> Result<String, String> {`
- [L1132](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1132) `fn valid_id(id: &str) -> Result<(), String> {`
- [L1141](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1141) `fn load(`
- [L1274](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1274) `fn activation_storage(stored: &Stored, directory: &Path) -> Result<Option<String>, String> {`
- [L1285](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1285) `fn read_stored(path: &Path) -> Result<Stored, String> {`
- [L1301](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1301) `fn disable(parent: &Path, id: &str, gate: &Gate) -> Result<(), String> {`
- [L1317](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1317) `fn cleanup(parent: &Path, max: usize, gate: &Gate) -> Result<(), String> {`
- [L1352](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1352) `fn count_directories(path: &Path) -> Result<usize, String> {`
- [L1373](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1373) `pub(crate) fn read_bounded(path: &Path, limit: usize) -> Result<Vec<u8>, String> {`
- [L1392](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1392) `fn export_theme(path: &Path, bytes: &[u8], gate: &Gate) -> Result<(), String> {`
- [L1416](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1416) `fn atomic_write(path: &Path, bytes: &[u8], gate: &Gate) -> Result<(), String> {`
- [L1446](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1446) `pub(crate) fn write_device_file(path: &Path, bytes: Option<&[u8]>) -> Result<(), String> {`
- [L1456](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1456) `fn remove_file(path: &Path) -> Result<(), String> {`
- [L1464](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1464) `fn remove_owned_directory(path: &Path) -> Result<(), String> {`
- [L1476](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1476) `fn load_preview(preview: &Preview, gate: &Gate) -> Option<eframe::egui::ColorImage> {`
- [L1499](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1499) `const MAX_CACHED_PREVIEWS: usize = 32;`
- [L1500](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1500) `const MAX_CACHED_PREVIEW_BYTES: usize = 4 * 1024 * 1024;`
- [L1504](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1504) `fn cached_preview(sha256: &str) -> Option<Vec<u8>> {`
- [L1516](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1516) `fn remember_preview(sha256: &str, bytes: Vec<u8>) {`
- [L1532](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1532) `pub fn read_background(path: &Path) -> Result<(Vec<u8>, eframe::egui::ColorImage), String> {`
- [L1538](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1538) `pub fn read_cover(path: &Path) -> Result<(Vec<u8>, eframe::egui::ColorImage), String> {`
- [L1544](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1544) `fn decode_cover(bytes: &[u8]) -> Result<eframe::egui::ColorImage, String> {`
- [L1558](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1558) `fn package_cover(package: &Package) -> Result<Option<Arc<eframe::egui::ColorImage>>, String> {`
- [L1566](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1566) `pub fn decode_background(bytes: &[u8]) -> Result<eframe::egui::ColorImage, String> {`
- [L1579](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1579) `fn package_background(package: &Package) -> Result<Option<Arc<eframe::egui::ColorImage>>, String> {`
- [L1587](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1587) `fn decode_static_image(bytes: &[u8], max_pixels: u64) -> Option<image::DynamicImage> {`
- [L1613](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1613) `fn decode_preview(bytes: &[u8], preview: &Preview) -> Option<eframe::egui::ColorImage> {`
- [L1631](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1631) `fn digest(bytes: &[u8]) -> String {`
- [L1635](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1635) `fn download(raw: &str, limit: usize, gate: &Gate, timeout: Duration) -> Result<Vec<u8>, String> {`
- [L1649](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1649) `async fn download_https(raw: &str, limit: usize, gate: &Gate) -> Result<Vec<u8>, String> {`
- [L1729](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1729) `fn public_ip(ip: IpAddr) -> bool {`
- [L1758](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1758) `fn extended_input_is_trimmed_after_storage_is_loaded() {`
- [L1773](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1773) `struct Profile(PathBuf);`
- [L1775](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1775) `fn new() -> Self {`
- [L1785](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1785) `fn drop(&mut self) {`
- [L1789](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1789) `fn gate() -> Gate {`
- [L1793](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1793) `fn theme(id: &str) -> Package {`
- [L1813](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1813) `fn source(profile: &Profile, package: &Package) -> InstallSource {`
- [L1823](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1823) `fn message_event_job() -> Job {`
- [L1842](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1842) `fn proxy_plugins_are_prelogin_global_and_survive_account_logout() {`
- [L1914](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1914) `fn bundled_themes_open_without_installing_and_preserve_preview_intent() {`
- [L1969](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1969) `fn message_event_jobs_validate_fields_and_count_payload_bytes_before_queueing() {`
- [L1990](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1990) `fn message_event_worker_requires_grants_serializes_storage_and_rejects_cancelled_jobs() {`
- [L2059](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2059) `fn local_theme_cover_survives_edit_without_another_copy() {`
- [L2118](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2118) `fn catalog_cache_is_bounded_and_does_not_change_installed_themes() {`
- [L2175](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2175) `fn reviewed_theme_updates_preserve_selection_and_reject_local_collisions() {`
- [L2248](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2248) `fn theme_install_select_disable_restart_and_checksum() {`
- [L2314](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2314) `fn cleanup_retries_tombstones_and_accounts_remain_isolated() {`
- [L2343](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2343) `fn invalid_package_remains_disableable_and_cancel_preserves_cleanup() {`
- [L2371](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2371) `fn shop_preview_checks_hash_size_format_and_decode_bounds() {`
- [L2372](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2372) `fn encoded(width: u32, height: u32, format: image::ImageFormat) -> Vec<u8> {`
- [L2379](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2379) `fn metadata(bytes: &[u8]) -> Preview {`
- [L2413](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2413) `fn byte_limits_and_private_download_destinations_fail_closed() {`

### Guard/navigation index (86)
- [L26](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L26) `const MAX_PACKAGE: usize = 16 * 1024 * 1024;`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L27) `const MAX_RECORD: usize = MAX_PACKAGE + 64 * 1024;`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L28) `const MAX_CATALOG: usize = 1024 * 1024;`
- [L29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L29) `const MAX_STORAGE: usize = 1024 * 1024;`
- [L30](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L30) `const MAX_PER_SCOPE: usize = 40;`
- [L31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L31) `const MAX_ACCOUNTS: usize = 8;`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L32) `const MAX_QUEUE: usize = 4;`
- [L250](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L250) `return Err("Plugin activation must require explicit permission".into());`
- [L393](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L393) `pub fn cancel(&mut self) {`
- [L404](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L404) `if self.queue.len() >= MAX_QUEUE {`
- [L448](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L448) `let generation = if matches!(job, Job::Disable { .. } | Job::Logout { .. }) {`
- [L500](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L500) `if self.epoch == self.generation.load(Ordering::Acquire) {`
- [L521](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L521) `/// Builds the installed entry by running the activation action, if any, with saved storage,`
- [L523](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L523) `fn summary(&self, gate: &Gate, storage: Option<String>, active: bool) -> InstalledExtension {`
- [L544](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L544) `&& !self.grants.contains(&Capability::DeletedMessages)`
- [L546](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L546) `return Err("Deleted message access was not granted".into());`
- [L548](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L548) `if output.image_sharing && !self.grants.contains(&Capability::ImageSharing) {`
- [L549](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L549) `return Err("Image sharing access was not granted".into());`
- [L552](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L552) `&& !self.grants.contains(&Capability::InterfaceTweaks)`
- [L554](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L554) `return Err("Interface tweaks were not granted".into());`
- [L556](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L556) `if output.interface_ui.is_some() && !self.grants.contains(&Capability::InterfaceUi) {`
- [L557](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L557) `return Err("Interface replacement was not granted".into());`
- [L559](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L559) `if output.start_screen.is_some() && !self.grants.contains(&Capability::StartScreen) {`
- [L560](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L560) `return Err("Start screen customization was not granted".into());`
- [L627](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L627) `&& self.grants.contains(&Capability::DeletedMessages),`
- [L635](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L635) `fn validate_job(job: &Job) -> Result<(), String> {`
- [L647](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L647) `event.validate().map_err(|error| error.to_string())?;`
- [L696](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L696) `preview.validate().map_err(|e| e.to_string())?;`
- [L705](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L705) `package.validate().map_err(|error| error.to_string())?;`
- [L712](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L712) `Job::Enable { grants, .. } if grants.len() > extensions::MAX_CAPABILITIES => {`
- [L713](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L713) `return Err("Invalid plugin grants".into());`
- [L876](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L876) `return Err("Plugin connection scope changed".into());`
- [L879](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L879) `&& !stored.grants.contains(&Capability::SelectedMessage)`
- [L880](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L880) `|| invocation.composer.is_some() && !stored.grants.contains(&Capability::Composer)`
- [L882](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L882) `&& !stored.grants.contains(&Capability::MessageEvents)`
- [L883](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L883) `|| invocation.app_event.is_some() && !stored.grants.contains(&Capability::AppEvents)`
- [L885](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L885) `&& !stored.grants.contains(&Capability::ContextMenus)`
- [L887](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L887) `return Err("Plugin access was not granted".into());`
- [L892](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L892) `app.validate(&granted).map_err(|error| error.to_string())?;`
- [L894](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L894) `invocation.storage = if stored.grants.contains(&Capability::Storage)`
- [L904](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L904) `if !trim_extended_input(&mut invocation, extensions::MAX_IO_BYTES) {`
- [L911](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L911) `if output.api_proxy.is_some() && !stored.grants.contains(&Capability::ApiProxy) {`
- [L912](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L912) `return Err("API proxy access was not granted".into());`
- [L914](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L914) `if output.rich_presence.is_some() && !stored.grants.contains(&Capability::RichPresence)`
- [L916](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L916) `return Err("Rich presence access was not granted".into());`
- [L919](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L919) `&& !stored.grants.contains(&Capability::InterfaceTweaks)`
- [L921](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L921) `return Err("Interface tweaks were not granted".into());`
- [L923](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L923) `if output.interface_ui.is_some() && !stored.grants.contains(&Capability::InterfaceUi) {`
- [L924](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L924) `return Err("Interface replacement was not granted".into());`
- [L926](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L926) `if output.start_screen.is_some() && !stored.grants.contains(&Capability::StartScreen) {`
- [L927](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L927) `return Err("Start screen customization was not granted".into());`
- [L929](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L929) `if let Some(data) = output.storage.take() {`
- [L930](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L930) `if !stored.grants.contains(&Capability::Storage) || data.len() > MAX_STORAGE {`
- [L931](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L931) `return Err("Plugin data exceeds its granted storage budget".into());`
- [L1021](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1021) `package.validate().map_err(|error| error.to_string())?;`
- [L1023](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1023) `if bytes.len() > MAX_PACKAGE {`
- [L1041](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1041) `if !directory.exists() && count_directories(&parent)? >= MAX_PER_SCOPE {`
- [L1051](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1051) `return Err("Extension storage is full; log out an old account first".into());`
- [L1068](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1068) `if record.len() > MAX_RECORD {`
- [L1069](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1069) `return Err("Extension package exceeds storage budget".into());`
- [L1085](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1085) `fn validate_grants(manifest: &Manifest, grants: &[Capability]) -> Result<(), String> {`
- [L1086](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1086) `if grants.len() != manifest.capabilities.len()`
- [L1090](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1090) `.any(|cap| !grants.contains(cap))`
- [L1092](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1092) `return Err("Confirm every requested capability before enabling this extension".into());`
- [L1098](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1098) `manifest.capabilities.contains(&Capability::ApiProxy)`
- [L1100](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1100) `fn manifest_scope(`
- [L1105](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1105) `manifest.validate().map_err(|error| error.to_string())?;`
- [L1115](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1115) `fn scope(root: &Path, kind: ExtensionKind, account: Option<&str>) -> Result<PathBuf, String> {`
- [L1127](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1127) `return Err("Invalid extension account scope".into());`
- [L1180](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1180) `if installed.len() >= MAX_PER_SCOPE * 3 {`
- [L1208](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1208) `Ok(stored) => match activation_storage(&stored, &entry.path()) {`
- [L1247](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1247) `capabilities: if parent == root.join("proxy-plugins") {`
- [L1274](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1274) `fn activation_storage(stored: &Stored, directory: &Path) -> Result<Option<String>, String> {`
- [L1276](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1276) `if stored.grants.contains(&Capability::Storage) && path.exists() {`
- [L1296](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1296) `stored.package.validate().map_err(|e| e.to_string())?;`
- [L1478](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1478) `preview.validate().ok()?;`
- [L1499](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1499) `const MAX_CACHED_PREVIEWS: usize = 32;`
- [L1500](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1500) `const MAX_CACHED_PREVIEW_BYTES: usize = 4 * 1024 * 1024;`
- [L1517](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1517) `if bytes.is_empty() || bytes.len() > extensions::MAX_PREVIEW_BYTES {`
- [L1545](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1545) `if bytes.len() > extensions::MAX_BACKGROUND_BYTES {`
- [L1567](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1567) `if bytes.len() > extensions::MAX_BACKGROUND_BYTES {`
- [L1614](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1614) `if bytes.len() > extensions::MAX_PREVIEW_BYTES`
- [L1758](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1758) `fn extended_input_is_trimmed_after_storage_is_loaded() {`
- [L1969](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1969) `fn message_event_jobs_validate_fields_and_count_payload_bytes_before_queueing() {`
- [L1990](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L1990) `fn message_event_worker_requires_grants_serializes_storage_and_rejects_cancelled_jobs() {`
- [L2343](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extensions.rs#L2343) `fn invalid_package_remains_disableable_and_cancel_preserves_cleanup() {`

## apps/desktop/src/extension_bridge.rs
Blob 040d02b6030fd027389daa6f882bd1b9523369cd; 2770 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs)

### Symbols
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L17) `struct Pending {`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L28) `fn reactive(&self) -> bool {`
- [L35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L35) `struct TickSchedule {`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L41) `struct Transition {`
- [L48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L48) `const TRANSITION_REPAINT_MS: u64 = 33;`
- [L50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L50) `fn blend_theme(from: &extensions::Theme, to: &extensions::Theme, t: f64) -> extensions::Theme {`
- [L58](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L58) `fn blend_palette(`
- [L85](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L85) `fn lerp_hex(from: &str, to: &str, t: f64) -> Option<String> {`
- [L101](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L101) `fn parse_rgb_hex(text: &str) -> Option<[u8; 3]> {`
- [L110](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L110) `const MAX_MESSAGE_EVENTS: usize = 32;`
- [L111](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L111) `const MAX_MESSAGE_EVENT_BYTES: usize = 64 * 1024;`
- [L112](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L112) `const MESSAGE_EVENT_INTERVAL: Duration = Duration::from_millis(100);`
- [L116](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L116) `fn attach_app_data(`
- [L132](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L132) `enum ReactiveEvent {`
- [L138](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L138) `fn available(&self, state: &State) -> bool {`
- [L145](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L145) `struct QueuedEvent {`
- [L152](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L152) `fn bytes(&self) -> usize {`
- [L168](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L168) `type PickedBackground = (Vec<u8>, Arc<egui::ColorImage>);`
- [L170](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L170) `enum ThemePickerResult {`
- [L176](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L176) `pub struct Bridge {`
- [L213](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L213) `fn tick_pending(&self, generation: u64, id: &str) -> bool {`
- [L218](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L218) `pub fn take_rich_presence_change(&mut self) -> bool {`
- [L223](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L223) `pub fn rich_presence(&self) -> Option<&extensions::CustomRichPresence> {`
- [L239](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L239) `pub fn interface_tweaks(&self) -> BTreeSet<extensions::InterfaceTweak> {`
- [L255](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L255) `pub fn plugin_interface(&self) -> Option<ui::PluginInterface> {`
- [L275](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L275) `pub fn start_screen(&self) -> Option<Arc<ui::DecodedStartScreen>> {`
- [L280](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L280) `fn refresh_start_screen(&mut self) {`
- [L301](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L301) `pub fn api_proxy_ready(&self) -> bool {`
- [L304](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L304) `pub fn api_proxy(&self) -> extensions::ApiProxyConfig {`
- [L307](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L307) `fn refresh_api_proxy(&mut self) {`
- [L326](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L326) `pub fn data_changed(&mut self, mut changes: crate::extension_data_events::Changes) {`
- [L332](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L332) `fn observe_connection(`
- [L348](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L348) `pub fn access_changed(&mut self, messaging: &mut ui::MessagingUi) {`
- [L369](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L369) `fn scope_current(&self, state: &State) -> bool {`
- [L377](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L377) `fn app_events(&mut self, state: &State, messaging: &ui::MessagingUi) {`
- [L485](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L485) `fn subscribes(&self, entry: &InstalledExtension) -> bool {`
- [L498](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L498) `pub fn has_message_events(&self, state: &State) -> bool {`
- [L503](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L503) `pub fn message_event(&mut self, state: &State, event: MessageEvent) {`
- [L537](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L537) `pub fn cancel_stale_message_events(&mut self, state: &State) {`
- [L559](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L559) `pub fn cleanup_pending(&self) -> bool {`
- [L565](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L565) `pub fn logout(&mut self, ctx: &egui::Context) -> Result<(), String> {`
- [L619](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L619) `pub fn tick(`
- [L1492](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1492) `fn schedule_ticks(`
- [L1607](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1607) `fn refresh_catalog_on_open(&mut self, page: Option<ExtensionKind>, busy: bool) -> bool {`
- [L1619](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1619) `fn cancel_previews(&self, messaging: &mut ui::MessagingUi) {`
- [L1628](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1628) `fn submit(`
- [L1673](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1673) `fn source_for(&self, id: &str, sha256: &str, reviewed: bool) -> Option<InstallSource> {`
- [L1695](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1695) `fn entries(&self, messaging: &mut ui::MessagingUi) {`
- [L1787](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1787) `fn blended_theme(&self, id: &str) -> Option<extensions::Theme> {`
- [L1803](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1803) `fn apply_invoked(`
- [L1892](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1892) `fn apply_theme(&self, ctx: &egui::Context) {`
- [L1941](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1941) `fn source_id(source: &InstallSource) -> &str {`
- [L1950](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1950) `fn source_hash(source: &InstallSource) -> &str {`
- [L1962](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1962) `fn tick_pending_tracks_the_current_job_and_color_blending_is_continuous() {`
- [L1985](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1985) `fn message_events_fixture() -> (Bridge, State, MessageEvent) {`
- [L2030](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2030) `fn api_proxy_route_survives_pending_reload_and_plugin_errors() {`
- [L2056](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2056) `fn custom_presence_requires_capability_and_clears_with_disable_error_and_logout() {`
- [L2083](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2083) `fn interface_tweaks_require_capability_and_clear_with_disable_error_and_logout() {`
- [L2110](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2110) `fn plugin_interface_requires_capability_and_clears_with_disable_error_and_logout() {`
- [L2145](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2145) `fn start_screen_persists_lowest_id_wins_and_clears_on_disable() {`
- [L2223](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2223) `fn granted_interface_plugin_result_publishes_its_tree() {`
- [L2333](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2333) `fn invoked_interface_result_replaces_the_tree_and_persists_the_start_screen() {`
- [L2460](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2460) `fn extension_app_events_coalesce_and_share_message_queue_limits() {`
- [L2514](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2514) `fn data_events_are_opt_in_granted_and_coalesce_per_kind() {`
- [L2586](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2586) `fn selected_read_changes_are_observed_without_an_envelope() {`
- [L2631](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2631) `fn message_event_queue_is_bounded_by_items_and_bytes() {`
- [L2660](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2660) `fn message_events_require_an_enabled_subscriber_in_the_current_scope() {`
- [L2681](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2681) `fn message_events_clear_when_conversation_session_or_access_changes() {`
- [L2702](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2702) `fn catalog_refresh_is_once_per_open_delayed_when_busy() {`
- [L2715](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2715) `fn cancelled_import_cannot_replace_the_catalog_bytes_the_user_approved() {`

### Guard/navigation index (39)
- [L110](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L110) `const MAX_MESSAGE_EVENTS: usize = 32;`
- [L111](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L111) `const MAX_MESSAGE_EVENT_BYTES: usize = 64 * 1024;`
- [L213](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L213) `fn tick_pending(&self, generation: u64, id: &str) -> bool {`
- [L309](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L309) `entry.error.is_some() && entry.manifest.capabilities.contains(&Capability::ApiProxy)`
- [L319](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L319) `.filter(|entry| entry.manifest.capabilities.contains(&Capability::ApiProxy))`
- [L357](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L357) `if cancelling {`
- [L364](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L364) `if crate::extension_app::uses_app(&entry.manifest.capabilities) {`
- [L369](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L369) `fn scope_current(&self, state: &State) -> bool {`
- [L378](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L378) `if self.scope_current(state) && crate::extension_app::available(state) {`
- [L383](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L383) `if !self.scope_current(state)`
- [L388](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L388) `&& entry.manifest.capabilities.contains(&Capability::AppEvents)`
- [L432](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L432) `|| !entry.manifest.capabilities.contains(&Capability::AppEvents)`
- [L470](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L470) `if self.message_events.len() >= MAX_MESSAGE_EVENTS`
- [L504](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L504) `if !self.has_message_events(state) || event.validate().is_err() {`
- [L523](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L523) `if self.message_events.len() >= MAX_MESSAGE_EVENTS`
- [L537](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L537) `pub fn cancel_stale_message_events(&mut self, state: &State) {`
- [L582](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L582) `if let Some((_, Some(account))) = &self.scope {`
- [L593](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L593) `if let Some((generation, Some(account))) = &self.scope {`
- [L649](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L649) `if self.scope.as_ref() != Some(&scope) {`
- [L770](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L770) `&& entry.manifest.capabilities.contains(&Capability::ApiProxy)`
- [L1232](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1232) `entry.manifest.capabilities.contains(&Capability::ApiProxy);`
- [L1270](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1270) `&& entry.manifest.capabilities.contains(&Capability::ApiProxy)`
- [L1284](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1284) `if crate::extension_app::uses_app(&manifest.capabilities) {`
- [L1339](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1339) `if self.message_events.len() >= MAX_MESSAGE_EVENTS`
- [L1619](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1619) `fn cancel_previews(&self, messaging: &mut ui::MessagingUi) {`
- [L1803](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1803) `fn apply_invoked(`
- [L1892](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L1892) `fn apply_theme(&self, ctx: &egui::Context) {`
- [L2056](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2056) `fn custom_presence_requires_capability_and_clears_with_disable_error_and_logout() {`
- [L2083](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2083) `fn interface_tweaks_require_capability_and_clear_with_disable_error_and_logout() {`
- [L2110](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2110) `fn plugin_interface_requires_capability_and_clears_with_disable_error_and_logout() {`
- [L2223](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2223) `fn granted_interface_plugin_result_publishes_its_tree() {`
- [L2258](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2258) `.validate()`
- [L2280](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2280) `.validate(&manifest, &click)`
- [L2358](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2358) `manifest.validate().unwrap();`
- [L2373](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2373) `output.validate(&manifest, &invocation).unwrap();`
- [L2440](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2440) `row.validate(&manifest, &click).unwrap();`
- [L2514](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2514) `fn data_events_are_opt_in_granted_and_coalesce_per_kind() {`
- [L2660](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2660) `fn message_events_require_an_enabled_subscriber_in_the_current_scope() {`
- [L2715](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_bridge.rs#L2715) `fn cancelled_import_cannot_replace_the_catalog_bytes_the_user_approved() {`

## apps/desktop/src/extension_app.rs
Blob 21d850db1d188ac70c9856ad51b273ec620e0004; 2533 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs)

### Symbols
- [L6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L6) `pub fn available(state: &State) -> bool {`
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L11) `pub fn uses_app(capabilities: &[Capability]) -> bool {`
- [L64](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L64) `fn bounded_name(value: &str) -> Option<String> {`
- [L73](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L73) `pub(crate) fn name(value: &str) -> String {`
- [L77](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L77) `fn user(value: &model::User) -> UserSnapshot {`
- [L85](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L85) `fn channel(state: &State, value: &model::Channel) -> ChannelSnapshot {`
- [L99](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L99) `pub(crate) fn text(value: &str, limit: usize) -> String {`
- [L110](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L110) `fn asset_hash(value: &Option<String>) -> Option<String> {`
- [L119](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L119) `pub(crate) fn push<T: serde::Serialize>(`
- [L136](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L136) `fn message_detail(message: &model::Message) -> MessageDetailSnapshot {`
- [L238](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L238) `fn channel_metadata(state: &State) -> Option<ChannelMetadataSnapshot> {`
- [L336](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L336) `const PAIRED_MESSAGE_ROWS: usize = 12;`
- [L338](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L338) `const FOCUS_CHANNEL_BYTES: usize = 48 * 1024;`
- [L343](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L343) `pub fn focus_guild(`
- [L373](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L373) `pub fn snapshot(`
- [L944](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L944) `pub fn query_snapshot(state: &State, manifest: &Manifest) -> Option<Box<QuerySnapshot>> {`
- [L1094](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1094) `pub fn messaging_settings_snapshot(`
- [L1134](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1134) `pub fn extended_change_key(state: &State) -> u64 {`
- [L1213](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1213) `pub fn guild_folders_snapshot(`
- [L1238](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1238) `fn conversation_activity(state: &State) -> Option<ConversationActivitySnapshot> {`
- [L1279](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1279) `fn phase(phase: client_core::voice::Phase) -> &'static str {`
- [L1296](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1296) `fn voice_roster<'a>(`
- [L1307](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1307) `pub struct ChangeKey {`
- [L1320](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1320) `struct VoiceKey {`
- [L1331](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1331) `pub fn capture(state: &State, messaging: &ui::MessagingUi) -> Self {`
- [L1398](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1398) `pub fn changed(&self, old: &Self) -> Option<AppEventKind> {`
- [L1422](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1422) `fn manifest(capabilities: Vec<Capability>) -> Manifest {`
- [L1444](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1444) `fn active_call_survives_a_full_roster() {`
- [L1483](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1483) `fn voice_roster_snapshot_carries_names_flags_and_speaking() {`
- [L1713](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1713) `fn extension_app_account_audio_snapshots_are_granted_and_track_preference_changes() {`
- [L1810](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1810) `fn extension_app_message_metadata_and_relationships_are_scoped_and_bounded() {`
- [L1964](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1964) `fn extension_app_new_data_requires_grants_and_stays_bounded_and_current() {`
- [L2098](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L2098) `fn extension_activity_distinguishes_unloaded_pins_and_live_typing() {`
- [L2207](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L2207) `fn extension_channel_metadata_exposes_only_loaded_topics_and_scoped_parents() {`
- [L2327](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L2327) `fn extension_app_snapshot_is_granted_current_and_byte_bounded() {`
- [L2453](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L2453) `fn extension_app_timeline_excludes_private_deleted_and_oversized_rows() {`
- [L2497](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L2497) `fn extension_app_change_key_is_idle_until_meaningful_change() {`

### Guard/navigation index (46)
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L11) `pub fn uses_app(capabilities: &[Capability]) -> bool {`
- [L246](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L246) `if !state.can_view(id) || !state.can_read_history(id) {`
- [L379](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L379) `if !available(state) || !uses_app(&manifest.capabilities) {`
- [L382](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L382) `let granted = |capability| manifest.capabilities.contains(&capability);`
- [L393](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L393) `if granted(Capability::AppContext) {`
- [L402](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L402) `if connected && granted(Capability::AccountProfile) {`
- [L429](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L429) `if connected && granted(Capability::GuildDirectory) {`
- [L452](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L452) `if granted(Capability::ChannelDetails)`
- [L495](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L495) `if connected && granted(Capability::ChannelDirectory) {`
- [L557](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L557) `let max_messages = if granted(Capability::MessageDetails) {`
- [L596](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L596) `if granted(Capability::Members) && (members.is_some() || recipients.is_some()) {`
- [L622](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L622) `if !push(&mut group.items, value, &mut budget, MAX_APP_MEMBERS) {`
- [L630](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L630) `if granted(Capability::Presence) && (members.is_some() || recipients.is_some()) {`
- [L682](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L682) `if granted(Capability::VoiceState) {`
- [L706](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L706) `if !push(&mut roster, entry, &mut budget, MAX_VOICE_ROSTER) {`
- [L727](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L727) `if granted(Capability::ReadState) {`
- [L734](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L734) `if granted(Capability::LocalSettings) {`
- [L737](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L737) `if granted(Capability::NotificationSettings) {`
- [L740](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L740) `if granted(Capability::AudioSettings) {`
- [L742](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L742) `if settings.validate().is_ok() {`
- [L746](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L746) `if granted(Capability::AccountControl) {`
- [L748](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L748) `if presence.validate().is_ok() {`
- [L774](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L774) `if granted(Capability::MessageDetails)`
- [L800](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L800) `if granted(Capability::Timeline) {`
- [L885](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L885) `if granted(Capability::ChannelMetadata) {`
- [L891](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L891) `if granted(Capability::MemberDetails) {`
- [L909](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L909) `if granted(Capability::MessageContent) {`
- [L921](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L921) `if granted(Capability::ForumData) {`
- [L933](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L933) `if granted(Capability::ConversationActivity) {`
- [L940](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L940) `app.validate(manifest).ok()?;`
- [L945](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L945) `if !available(state) || !manifest.capabilities.contains(&Capability::DataQueries) {`
- [L1090](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1090) `snapshot.validate().ok()?;`
- [L1130](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1130) `snapshot.validate().ok()?;`
- [L1190](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1190) `if let Some(value) = &state.messaging_permissions.snapshot {`
- [L1217](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1217) `if !available(state) || !manifest.capabilities.contains(&Capability::GuildFolders) {`
- [L1234](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1234) `snapshot.validate().ok()?;`
- [L1243](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1243) `if !state.can_view(id) || !state.can_read_history(id) {`
- [L1275](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1275) `group.validate().ok()?;`
- [L1422](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1422) `fn manifest(capabilities: Vec<Capability>) -> Manifest {`
- [L1713](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1713) `fn extension_app_account_audio_snapshots_are_granted_and_track_preference_changes() {`
- [L1810](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1810) `fn extension_app_message_metadata_and_relationships_are_scoped_and_bounded() {`
- [L1873](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1873) `.validate(&caps)`
- [L1964](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L1964) `fn extension_app_new_data_requires_grants_and_stays_bounded_and_current() {`
- [L2207](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L2207) `fn extension_channel_metadata_exposes_only_loaded_topics_and_scoped_parents() {`
- [L2257](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L2257) `loaded.validate().unwrap();`
- [L2327](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_app.rs#L2327) `fn extension_app_snapshot_is_granted_current_and_byte_bounded() {`

## apps/desktop/src/extension_events.rs
Blob 6f3924582404b3428559003d17020b219e188fe6; 338 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs)

### Symbols
- [L6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L6) `pub fn available(state: &State) -> bool {`
- [L19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L19) `fn public(message: &Message) -> bool {`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L23) `pub struct Candidate {`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L33) `pub fn capture(state: &State, event: &Event) -> Vec<Candidate> {`
- [L102](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L102) `pub fn admit(self, state: &State) -> Option<MessageEvent> {`
- [L146](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L146) `fn apply(state: &mut State, event: Event) -> Vec<MessageEvent> {`
- [L158](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L158) `fn patch(id: u64, content: Patch<String>, edited: Patch<i128>) -> MessagePatch {`
- [L179](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L179) `fn only_active_public_accepted_gateway_messages_are_admitted() {`
- [L242](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L242) `fn accepted_patches_emit_current_content_while_stale_or_private_patches_do_not() {`
- [L279](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L279) `fn deletions_only_reveal_loaded_public_ids_and_bulk_is_bounded() {`

### Guard/navigation index (2)
- [L52](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L52) `&& !matches!(&patch.content, Patch::Value(text) if text.len() > MAX_EVENT_CONTENT_BYTES) =>`
- [L146](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_events.rs#L146) `fn apply(state: &mut State, event: Event) -> Vec<MessageEvent> {`

## apps/desktop/src/extension_data_events.rs
Blob fde2b76912f0b4e5001e78174da8dee87ca524cd; 967 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs)

### Symbols
- [L6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L6) `const KINDS: [AppEventKind; 15] = [`
- [L25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L25) `pub struct Changes([bool; 15], Option<bool>);`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L27) `pub fn capture(state: &State, envelope: &Envelope) -> Self {`
- [L276](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L276) `pub fn connection(&self) -> Option<bool> {`
- [L279](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L279) `pub fn recovered(&mut self) {`
- [L282](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L282) `pub fn merge(&mut self, other: Self) {`
- [L287](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L287) `pub fn kinds(self, capabilities: &[Capability]) -> impl Iterator<Item = AppEventKind> {`
- [L297](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L297) `fn message_details_changed(state: &State, event: &Event) -> bool {`
- [L395](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L395) `pub struct DataKey {`
- [L411](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L411) `pub fn capture(state: &State) -> Self {`
- [L555](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L555) `pub fn changed(&self, old: &Self) -> Changes {`
- [L592](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L592) `fn data_hints_require_current_generation_context_and_grants() {`
- [L629](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L629) `fn selected_message_metadata_is_invalidated_without_failed_send_or_other_channel_hints() {`
- [L659](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L659) `fn local_profile_and_directory_mutations_use_scalar_invalidation_keys() {`
- [L699](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L699) `fn message_details_hints_require_the_new_grant_and_loaded_readable_context() {`
- [L850](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L850) `fn relationship_events_and_local_revision_require_the_relationship_grant() {`
- [L891](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L891) `fn thread_role_and_permission_hints_are_scoped_and_require_new_grants() {`

### Guard/navigation index (8)
- [L29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L29) `if envelope.generation != state.generation {`
- [L168](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L168) `let (roles, permissions, members) = match event {`
- [L287](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L287) `pub fn kinds(self, capabilities: &[Capability]) -> impl Iterator<Item = AppEventKind> {`
- [L592](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L592) `fn data_hints_require_current_generation_context_and_grants() {`
- [L629](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L629) `fn selected_message_metadata_is_invalidated_without_failed_send_or_other_channel_hints() {`
- [L699](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L699) `fn message_details_hints_require_the_new_grant_and_loaded_readable_context() {`
- [L850](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L850) `fn relationship_events_and_local_revision_require_the_relationship_grant() {`
- [L891](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/extension_data_events.rs#L891) `fn thread_role_and_permission_hints_are_scoped_and_require_new_grants() {`

## crates/ui/src/extension_actions.rs
Blob 496d389a170ab97edaf00e3545a0740fa737d8e2; 902 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs)

### Symbols
- [L7](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L7) `fn id(value: &str) -> Result<Id, String> {`
- [L15](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L15) `fn selected_channel(state: &State, value: &str) -> Result<Id, String> {`
- [L23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L23) `fn reaction(value: &str) -> Result<ReactionEmoji, String> {`
- [L45](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L45) `pub(crate) fn apply_extension_app_action(`
- [L430](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L430) `fn test_state() -> State {`
- [L445](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L445) `fn explicit_send_preserves_composition_and_rejects_stale_scope_and_limits() {`
- [L501](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L501) `fn reply_sticker_and_forward_reuse_native_bounded_send_paths() {`
- [L588](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L588) `fn desired_reaction_does_not_toggle_and_revalidates_pending_and_access() {`
- [L626](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L626) `fn message_mutations_use_native_ownership_and_pending_guards() {`
- [L720](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L720) `fn unread_actions_preserve_native_cursor_and_loaded_jump_behavior() {`
- [L788](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L788) `fn thread_and_forum_creation_reuse_bounded_native_requests() {`
- [L825](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L825) `fn query_and_account_settings_reuse_native_bounded_state() {`

### Guard/navigation index (6)
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L17) `if state.selected != Some(channel) || !state.can_view(channel) {`
- [L45](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L45) `pub(crate) fn apply_extension_app_action(`
- [L362](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L362) `if !state.can_view(channel) {`
- [L417](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L417) `other => return self.apply_extension_account_action(state, other, commands),`
- [L445](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L445) `fn explicit_send_preserves_composition_and_rejects_stale_scope_and_limits() {`
- [L588](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_actions.rs#L588) `fn desired_reaction_does_not_toggle_and_revalidates_pending_and_access() {`

## crates/ui/src/extension_admin_actions.rs
Blob 6c9670b51af5c31a002bbd853ad2ea93a4f4714a; 380 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs)

### Symbols
- [L11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L11) `fn id(value: &str) -> Result<Id, String> {`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L20) `fn queue(command: Option<Command>, commands: &mut Vec<Command>) -> Result<(), String> {`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L27) `fn overwrite(value: PermissionOverwriteInput) -> Result<model::permissions::Overwrite, String> {`
- [L42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L42) `fn edit(value: ChannelEditInput) -> Result<Edit, String> {`
- [L57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L57) `fn guild_anchor(state: &State, guild: Id, manage: bool) -> Option<Id> {`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L88) `pub(crate) fn apply_extension_admin_action(`
- [L232](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L232) `fn apply(action: AppAction) -> (State, Command) {`
- [L243](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L243) `fn channel_and_server_actions_use_native_admission() {`
- [L317](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L317) `fn destructive_and_conversation_actions_keep_native_guards() {`

### Guard/navigation index (5)
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L27) `fn overwrite(value: PermissionOverwriteInput) -> Result<model::permissions::Overwrite, String> {`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L88) `pub(crate) fn apply_extension_admin_action(`
- [L94](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L94) `action.validate().map_err(|error| error.to_string())?;`
- [L222](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L222) `other => return self.apply_extension_server_action(state, other, commands),`
- [L232](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_admin_actions.rs#L232) `fn apply(action: AppAction) -> (State, Command) {`

## crates/ui/src/extension_server_actions.rs
Blob 811b6bcbe72c0b20123dac3288f6c4564fc0fab9; 257 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs)

### Symbols
- [L7](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L7) `fn id(value: &str) -> Result<Id, String> {`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L16) `fn optional_id(value: Option<String>, clear: bool) -> Result<Patch<Id>, String> {`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L27) `fn mask(value: Option<String>) -> Result<Option<u128>, String> {`
- [L33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L33) `fn settings_edit(value: ServerSettingsPatch) -> Result<server_settings::Edit, String> {`
- [L59](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L59) `fn role_edit(value: RolePatch) -> Result<server_roles::Edit, String> {`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L88) `fn queue(command: Option<Command>, commands: &mut Vec<Command>) -> Result<(), String> {`
- [L96](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L96) `pub(crate) fn apply_extension_server_action(`
- [L209](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L209) `fn patches_map_to_native_bounded_models() {`
- [L239](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L239) `fn unloaded_server_controls_are_rejected_by_native_admission() {`

### Guard/navigation index (2)
- [L96](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L96) `pub(crate) fn apply_extension_server_action(`
- [L102](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_server_actions.rs#L102) `action.validate().map_err(|error| error.to_string())?;`

## crates/ui/src/extension_account_actions.rs
Blob 79216c5358d1a461794f281172446598bcbcf6b7; 606 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs)

### Symbols
- [L9](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L9) `fn id(value: &str) -> Result<Id, String> {`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L18) `fn queue(command: Option<Command>, commands: &mut Vec<Command>) -> Result<(), String> {`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L24) `pub fn extension_audio_settings(&self) -> extensions::AudioSettingsSnapshot {`
- [L51](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L51) `pub fn extension_own_presence(&self) -> extensions::OwnPresenceSnapshot {`
- [L60](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L60) `pub(crate) fn apply_extension_account_action(`
- [L373](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L373) `fn audio_patch_uses_visible_preset_and_rejects_invalid_patch_atomically() {`
- [L420](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L420) `fn presence_patch_preserves_omitted_values_and_clears_expiry_with_text() {`
- [L462](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L462) `fn participant_audio_preserves_muted_gain_and_rejects_absent_targets() {`
- [L529](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L529) `fn account_writes_reuse_state_admission_and_do_not_fetch_missing_profiles() {`
- [L573](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L573) `fn media_actions_only_select_current_host_devices() {`

### Guard/navigation index (3)
- [L60](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L60) `pub(crate) fn apply_extension_account_action(`
- [L66](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L66) `action.validate().map_err(|error| error.to_string())?;`
- [L361](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/extension_account_actions.rs#L361) `other => return self.apply_extension_admin_action(state, other, commands),`

## crates/ui/src/interface_ui.rs
Blob f98b78fbcfee55850606c248a7a711a46c88b6b2; 1544 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs)

### Symbols
- [L14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L14) `const ROW: f32 = 22.0;`
- [L16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L16) `const INDENT: f32 = 14.0;`
- [L18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L18) `const GLYPH: f32 = 14.0;`
- [L20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L20) `const DOCK: f32 = 24.0;`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L24) `pub struct PluginInterface {`
- [L30](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L30) `fn icon(icon: extensions::InterfaceIcon) -> icons::Icon {`
- [L45](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L45) `fn tint(`
- [L62](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L62) `pub(super) fn show_plugin_interface(`
- [L125](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L125) `fn select_interface_chat(`
- [L158](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L158) `fn interface_call(`
- [L177](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L177) `fn interface_chat(`
- [L199](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L199) `fn plugin_interface_pane(`
- [L222](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L222) `fn interface_controls(`
- [L273](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L273) `fn interface_disconnect(`
- [L306](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L306) `fn interface_dock(&mut self, ui: &mut egui::Ui, state: &State, interface: &PluginInterface) {`
- [L338](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L338) `fn interface_dock_item(`
- [L398](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L398) `fn interface_tree(&mut self, ui: &mut egui::Ui, state: &State, interface: &PluginInterface) {`
- [L431](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L431) `fn interface_row(`
- [L528](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L528) `fn native_join<'a>(`
- [L544](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L544) `fn row_id(plugin: &str, node: &extensions::InterfaceNode, index: usize) -> egui::Id {`
- [L559](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L559) `fn opened(ui: &egui::Ui, response: &egui::Response) -> bool {`
- [L566](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L566) `fn tree_row(`
- [L583](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L583) `fn paint_hover(ui: &egui::Ui, rect: egui::Rect) {`
- [L589](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L589) `fn glyph_rect(row: egui::Rect, left: f32) -> egui::Rect {`
- [L595](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L595) `fn paint_text(`
- [L610](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L610) `fn paint_badge(ui: &egui::Ui, row: egui::Rect, right: f32, badge: &str) -> f32 {`
- [L642](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L642) `fn user(id: u64, name: &str) -> User {`
- [L656](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L656) `fn channel(id: u64, kind: u8, name: &str) -> Channel {`
- [L676](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L676) `fn one_server() -> State {`
- [L705](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L705) `fn plugin_entry() -> ExtensionEntry {`
- [L745](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L745) `fn node(id: &str, text: &str) -> extensions::InterfaceNode {`
- [L759](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L759) `fn interface(`
- [L774](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L774) `type Frame = (Vec<(String, egui::Pos2)>, Vec<(String, egui::Rect)>);`
- [L778](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L778) `fn control_row(names: &[(String, egui::Rect)], settings: &str, known: &[&str]) -> Vec<String> {`
- [L795](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L795) `struct Client {`
- [L804](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L804) `fn new(interface: Option<PluginInterface>) -> Self {`
- [L820](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L820) `fn frame(&mut self, state: &mut State, events: Vec<egui::Event>) -> Frame {`
- [L873](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L873) `fn routed(&self) -> Vec<&Invocation> {`
- [L892](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L892) `fn granted_tree_replaces_the_panes_and_renders_rows() {`
- [L1133](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L1133) `fn plugin_layout_closes_a_left_open_channel_dialog_and_continues_mark_all_read() {`
- [L1206](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L1206) `fn row_clicks_route_the_node_id_and_flag_double_clicks() {`
- [L1410](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L1410) `fn clearing_the_interface_restores_the_normal_layout() {`
- [L1438](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L1438) `fn window_shows_the_native_stage_or_conversation_beside_the_tree() {`

### Guard/navigation index (3)
- [L139](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L139) `if !state.can_view(channel)`
- [L892](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L892) `fn granted_tree_replaces_the_panes_and_renders_rows() {`
- [L1361](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/ui/src/interface_ui.rs#L1361) `if granted {`

## extensions/sdk/src/manifest.rs
Blob 2220925102e08a0ab6e00382db37c8c7b8e5e208; 118 split lines. [Source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/manifest.rs)

### Symbols
- [L7](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/manifest.rs#L7) `pub struct Manifest {`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/manifest.rs#L24) `pub enum ExtensionKind {`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/manifest.rs#L32) `pub enum Capability {`
- [L96](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/manifest.rs#L96) `pub enum Surface {`
- [L113](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/extensions/sdk/src/manifest.rs#L113) `pub struct Action {`

### Guard/navigation index (0)
