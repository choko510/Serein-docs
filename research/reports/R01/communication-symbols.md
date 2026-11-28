# R01 / Communication & credential source index

Pinned upstream 6d1fa13f776545492a0250ca3973c54890d8a286. Index generated from complete UTF-8 retrieval of the files below, lexical matching only. Symbol extraction may omit multiline/macro/impl declarations and is not a complete call graph. Selected lines are source navigation aids, not security proof. No secrets or live requests were used.

## apps/desktop/src/native_login.rs
Blob a6abf1f829ab814815e766b043044c66060642f9; 1358 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs)

| Line | Declaration |
|---:|---|
| [29](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L29) | `const FIXTURE_CODE: &str = "https://discord.com/ra/synthetic-fixture-not-a-sign-in-code";` |
| [33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L33) | `fn drop(&mut self) {` |
| [159](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L159) | `pub(super) fn close(&mut self) {` |
| [168](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L168) | `pub(super) fn wide(&self) -> bool {` |
| [171](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L171) | `fn cooling(&self) -> Option<Duration> {` |
| [177](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L177) | `fn password_attempt(&self) -> bool {` |
| [185](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L185) | `fn close_captcha(&mut self, target: CaptchaFor) {` |
| [195](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L195) | `fn sync_qr(&mut self) {` |
| [219](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L219) | `fn restart_qr(&mut self) {` |
| [232](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L232) | `fn rate_limited(&mut self, error: LoginError) {` |
| [238](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L238) | `fn expire_captcha(&mut self) {` |
| [252](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L252) | `fn fail(&mut self, error: LoginError) {` |
| [265](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L265) | `fn submit(&mut self, request: Request) {` |
| [279](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L279) | `fn submit_login(&mut self, solved: Option<Solved>) {` |
| [290](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L290) | `fn submit_code(&mut self) {` |
| [301](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L301) | `fn choose_method(&mut self, chosen: MfaMethod) {` |
| [315](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L315) | `fn back_to_credentials(&mut self) {` |
| [322](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L322) | `fn start(` |
| [359](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L359) | `fn stop_workers(&mut self) {` |
| [368](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L368) | `pub(super) fn poll(&mut self, ctx: &egui::Context) -> Option<SessionSecret> {` |
| [486](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L486) | `pub(super) fn preview(&mut self, state: &str) {` |
| [515](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L515) | `async fn run_requests(` |
| [554](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L554) | `async fn unless_asked<T>(` |
| [577](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L577) | `async fn emit(&self, epoch: u64, event: QrEvent) -> bool {` |
| [585](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L585) | `async fn run(mut self) {` |
| [642](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L642) | `async fn code(&mut self, epoch: u64) -> Ended {` |
| [718](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L718) | `fn qr_texture(ctx: &egui::Context, address: &str) -> Option<egui::TextureHandle> {` |
| [741](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L741) | `fn link(ui: &mut egui::Ui, text: &str) -> egui::Response {` |
| [760](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L760) | `fn secret_input(ui: &mut egui::Ui, edit: egui::TextEdit<'_>) -> egui::Response {` |
| [769](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L769) | `fn pressed_enter(ui: &egui::Ui, field: &egui::Response) -> bool {` |
| [775](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L775) | `fn native_login_heading(&self, returning: bool) -> (&'static str, &'static str) {` |
| [803](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L803) | `pub(super) fn native_login_form(&mut self, ui: &mut egui::Ui, wide: bool, returning: bool) {` |
| [890](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L890) | `fn native_login_messages(&self, ui: &mut egui::Ui) {` |
| [899](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L899) | `fn native_login_credentials(&mut self, ui: &mut egui::Ui) {` |
| [972](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L972) | `fn native_login_mfa(&mut self, ui: &mut egui::Ui) {` |
| [1070](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L1070) | `fn native_login_captcha(&mut self, ui: &mut egui::Ui) {` |
| [1172](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L1172) | `fn native_login_qr(&mut self, ui: &mut egui::Ui) {` |
| [1321](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L1321) | `fn form_heading(ui: &mut egui::Ui, (title, subtitle): (&str, &str)) {` |
| [1339](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L1339) | `pub(super) fn or_divider(ui: &mut egui::Ui) {` |

Selected navigation lines:
- [L357](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L357): `/// dropped with the secrets it needed. A reached MFA step stays, since its code is not`
- [L393](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L393): `Event::Step(Ok(Step::Token(secret))) | Event::Mfa(Ok(secret)) => {`
- [L394](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L394): `return Some(secret);`
- [L433](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L433): `Event::Qr(_, QrEvent::Token(secret)) => return Some(secret),`
- [L677](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L677): `let Some(secret) = auth.open_token(&token) else {`
- [L682](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L682): `self.emit(epoch, QrEvent::Token(secret)).await;`
- [L700](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L700): `let wait = tokio::time::timeout(client_core::captcha::LIFETIME, answer);`
- [L918](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L918): `let password = secret_input(`
- [L938](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L938): `.open_url(egui::OpenUrl::new_tab("https://discord.com/login"));`
- [L965](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L965): `.open_url(egui::OpenUrl::new_tab("https://discord.com/register"));`
- [L1003](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/native_login.rs#L1003): `let code = secret_input(`

## apps/desktop/src/sign_in.rs
Blob eba4da24962a8dae84c43406c43260731663e442; 1207 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs)

| Line | Declaration |
|---:|---|
| [20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L20) | `pub(super) fn connect(&mut self, secret: SessionSecret, save: bool, ctx: &egui::Context) {` |
| [96](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L96) | `fn logout(&mut self, ctx: &egui::Context) {` |
| [101](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L101) | `fn end_session(&mut self, ctx: &egui::Context, intent: SessionEnd) {` |
| [201](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L201) | `pub(super) fn request_session_end(&mut self, ctx: &egui::Context, intent: SessionEnd) {` |
| [231](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L231) | `pub(super) fn finish_session_end(&mut self, ctx: &egui::Context, intent: SessionEnd) {` |
| [238](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L238) | `fn begin_switch(&mut self, account: model::Id) {` |
| [253](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L253) | `fn forget_saved_account(&mut self, ctx: &egui::Context, account: model::Id) {` |
| [279](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L279) | `pub(super) fn sync_account_roster(&mut self) {` |
| [327](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L327) | `pub(super) fn restoring(&self) -> Option<String> {` |
| [360](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L360) | `pub(super) fn restoring_screen(&mut self, ui: &mut egui::Ui, stage: &str) {` |
| [463](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L463) | `pub(super) fn traffic_light_inset(&self) -> f32 {` |
| [470](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L470) | `pub(super) fn sign_in_screen(&mut self, ui: &mut egui::Ui) {` |
| [589](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L589) | `fn sign_in_shows_form(&self) -> bool {` |
| [594](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L594) | `fn sign_in_form(&mut self, ui: &mut egui::Ui, wide: bool) {` |
| [661](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L661) | `fn open_web_login(&mut self, ctx: &egui::Context) {` |
| [681](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L681) | `fn sign_in_header(&self, ui: &mut egui::Ui) {` |
| [708](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L708) | `fn sign_in_accounts(&mut self, ui: &mut egui::Ui, enabled: bool) {` |
| [765](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L765) | `pub(super) fn confirm_forget_dialog(&mut self, ctx: &egui::Context) {` |
| [803](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L803) | `fn sign_in_credentials_note(&self, ui: &mut egui::Ui) {` |
| [841](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L841) | `fn sign_in_notice(&mut self, ui: &egui::Ui) -> Option<&'static str> {` |
| [862](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L862) | `fn sign_in_status(&mut self, ui: &mut egui::Ui) {` |
| [958](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L958) | `fn sign_in_failure_details(&mut self, ui: &mut egui::Ui, muted: egui::Color32) {` |
| [997](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L997) | `fn sign_in_preview(&mut self, ui: &mut egui::Ui) {` |
| [1035](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L1035) | `fn sign_in_more(&mut self, ui: &mut egui::Ui, ctx: &egui::Context) {` |
| [1170](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L1170) | `fn settings_button(ui: &mut egui::Ui, hint: &str, update: bool) -> egui::Response {` |
| [1195](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L1195) | `fn app_mark(ui: &mut egui::Ui, size: f32) {` |

Selected navigation lines:
- [L22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L22): `self.deferred_connect = Some((secret, save));`
- [L57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L57): `self.state.generation += 1;`
- [L83](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L83): `let secret = Arc::new(secret);`
- [L84](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L84): `self.pending_save = save.then(|| secret.clone());`
- [L85](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L85): `self.pending_account_save = Some(secret.clone());`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L88): `secret,`
- [L89](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L89): `self.state.generation,`
- [L102](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L102): `self.captcha.close();`
- [L141](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L141): `if cache.queue(self.state.generation, account, cache::Operation::Forget) {`
- [L177](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L177): `self.state.generation,`
- [L184](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L184): `self.state.generation,`
- [L243](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L243): `store.load_account(self.state.generation, account, std::time::Instant::now())`
- [L266](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L266): `self.state.generation,`
- [L304](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L304): `let recorded = self.roster_generation == Some(self.state.generation);`
- [L319](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L319): `self.roster_generation = Some(self.state.generation);`
- [L1014](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L1014): `let generation = self.state.generation + 1;`
- [L1018](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L1018): `self.state.generation = generation;`
- [L1139](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/apps/desktop/src/sign_in.rs#L1139): `Ok(secret) => self.connect(secret, true, ctx),`

## crates/discord-api/src/login.rs
Blob df0f0401ddd98ae2c122111e8d72c6cddc4d6057; 675 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs)

| Line | Declaration |
|---:|---|
| [22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L22) | `pub enum LoginError {` |
| [47](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L47) | `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {` |
| [91](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L91) | `pub enum MfaMethod {` |
| [97](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L97) | `fn route(self) -> &'static str {` |
| [105](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L105) | `fn normalize(self, code: &str) -> Option<Zeroizing<String>> {` |
| [123](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L123) | `pub struct MfaChallenge {` |
| [132](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L132) | `pub fn fixture() -> Self {` |
| [141](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L141) | `pub fn allows(&self, method: MfaMethod) -> bool {` |
| [150](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L150) | `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {` |
| [156](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L156) | `pub enum Step {` |
| [163](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L163) | `pub enum Exchange {` |
| [176](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L176) | `pub struct LoginApi {` |
| [187](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L187) | `pub fn new(` |
| [201](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L201) | `fn base(&self) -> &str {` |
| [207](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L207) | `async fn client(&self) -> Result<Client, LoginError> {` |
| [219](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L219) | `async fn prepare(&self, client: &Client) -> Option<HeaderValue> {` |
| [278](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L278) | `pub async fn open_page(&self) {` |
| [283](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L283) | `fn request(` |
| [307](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L307) | `async fn post(` |
| [370](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L370) | `pub async fn login(` |
| [407](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L407) | `pub async fn mfa(` |
| [445](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L445) | `pub async fn send_sms(&self, challenge: &MfaChallenge) -> Result<(), LoginError> {` |
| [465](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L465) | `pub async fn remote_auth(` |
| [502](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L502) | `async fn read(response: wreq::Response, max: usize) -> Option<Vec<u8>> {` |
| [520](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L520) | `fn captcha(answer: &Answer) -> Option<Result<Challenge, LoginError>> {` |
| [539](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L539) | `fn rejected(answer: &Answer) -> Result<(), LoginError> {` |
| [598](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L598) | `fn field_code(errors: &serde_json::Value, depth: u8) -> Option<&str> {` |
| [617](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L617) | `fn granted(answer: &Answer) -> Result<Step, LoginError> {` |
| [634](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L634) | `fn drop(&mut self) {` |

Selected navigation lines:
- [L7](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L7): `//! the user. Passwords, codes, tickets and tokens are zeroized where this crate owns them`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L17): `/// A ticket or encrypted token longer than this is not one Discord issued.`
- [L31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L31): `CaptchaRejected,`
- [L32](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L32): `UnsupportedMfa,`
- [L35](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L35): `UnsupportedCaptcha,`
- [L58](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L58): `Self::CaptchaRejected => {`
- [L61](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L61): `Self::UnsupportedMfa => {`
- [L67](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L67): `Self::UnsupportedCaptcha => {`
- [L96](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L96): `impl MfaMethod {`
- [L126](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L126): `pub totp: bool,`
- [L127](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L127): `pub sms: bool,`
- [L128](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L128): `pub backup: bool,`
- [L130](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L130): `impl MfaChallenge {`
- [L143](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L143): `MfaMethod::Totp => self.totp,`
- [L144](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L144): `MfaMethod::Sms => self.sms,`
- [L145](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L145): `MfaMethod::Backup => self.backup,`
- [L149](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L149): `impl fmt::Debug for MfaChallenge {`
- [L151](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L151): `f.write_str("MfaChallenge([REDACTED])")`
- [L158](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L158): `Mfa(MfaChallenge),`
- [L159](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L159): `Captcha(Challenge),`
- [L162](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L162): `/// A QR ticket exchange: the token still encrypted to the QR session's key, or a challenge.`
- [L165](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/login.rs#L165): `Captcha(Challenge),`

## crates/discord-gateway/src/remote_auth.rs
Blob 329c6cc759c0ad7e0837f1449ffc752e8f7e1456; 413 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs)

| Line | Declaration |
|---:|---|
| [40](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L40) | `pub struct Account {` |
| [48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L48) | `pub enum Progress {` |
| [56](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L56) | `pub enum Stop {` |
| [65](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L65) | `pub struct RemoteAuth {` |
| [70](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L70) | `pub fn new() -> Result<Self, Stop> {` |
| [76](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L76) | `pub async fn approve(` |
| [229](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L229) | `pub fn open_token(&self, encrypted: &str) -> Option<SessionSecret> {` |
| [238](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L238) | `fn decrypt(&self, base64: &str) -> Option<Zeroizing<Vec<u8>>> {` |
| [257](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L257) | `fn base64_url(bytes: &[u8]) -> String {` |
| [264](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L264) | `async fn send<S>(socket: &mut S, packet: serde_json::Value) -> Result<(), Stop>` |
| [279](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L279) | `fn account(payload: &[u8]) -> Option<Account> {` |
| [308](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L308) | `fn unpad(block: &[u8]) -> Option<Zeroizing<Vec<u8>>> {` |
| [326](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L326) | `fn mask(target: &mut [u8], seed: &[u8]) {` |
| [372](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L372) | `fn opens_openssl_oaep_sha256_and_rejects_altered_ciphertext() {` |
| [393](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L393) | `fn scanned_account_keeps_colons_in_the_name_and_rejects_malformed_payloads() {` |

Selected navigation lines:
- [L3](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L3): `//! it never carries the account token. An approved login yields a ticket, which REST trades`
- [L13](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L13): `use tokio::time::{Instant, sleep_until, timeout};`
- [L41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L41): `pub id: model::Id,`
- [L42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L42): `pub name: String,`
- [L43](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L43): `pub discriminator: String,`
- [L44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L44): `pub avatar: Option<String>,`
- [L75](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L75): `/// Runs the socket until the phone approves, returning the ticket for the REST exchange.`
- [L87](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L87): `timeout_ms: Option<u64>,`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L88): `encrypted_nonce: Option<String>,`
- [L89](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L89): `fingerprint: Option<String>,`
- [L91](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L91): `ticket: Option<String>,`
- [L99](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L99): `let mut socket = timeout(`
- [L101](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L101): `client_core::fingerprint::websocket(URL, config),`
- [L156](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L156): `if let Some(lifetime) = packet.timeout_ms {`
- [L169](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L169): `("nonce_proof", Phase::Greeted) => {`
- [L170](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L170): `let nonce = packet`
- [L171](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L171): `.encrypted_nonce`
- [L172](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L172): `.and_then(|nonce| self.decrypt(&nonce))`
- [L176](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L176): `serde_json::json!({"op": "nonce_proof", "nonce": base64_url(&nonce)}),`
- [L182](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L182): `// The fingerprint is the SHA-256 of the key sent in 'init' (unofficial;`
- [L186](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L186): `if packet.fingerprint.as_deref() != Some(expected.as_str()) {`
- [L194](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/remote_auth.rs#L194): `("pending_ticket", Phase::Shown) => {`

## crates/platform/src/login_keyring.rs
Blob 9170387571f31df35ff9b931fe3f1a2d590e785a; 123 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs)

| Line | Declaration |
|---:|---|
| [21](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L21) | `fn start_worker(execute: impl Fn(Operation) -> Result + Send + 'static) -> mpsc::SyncSender<Job> {` |
| [33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L33) | `fn worker() -> &'static mpsc::SyncSender<Job> {` |
| [42](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L42) | `fn request_with(send: &mpsc::SyncSender<Job>, operation: Operation, timeout: Duration) -> Result {` |
| [53](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L53) | `fn request(operation: Operation) -> Result {` |
| [56](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L56) | `pub(crate) fn load(name: &str) -> Result {` |
| [59](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L59) | `pub(crate) fn save(name: &str, secret: &SessionSecret) -> std::result::Result<(), CredentialError> {` |
| [64](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L64) | `pub(crate) fn forget(name: &str) -> std::result::Result<(), CredentialError> {` |
| [72](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/login_keyring.rs#L72) | `fn stalled_native_work_is_bounded_and_expired_queued_writes_are_skipped() {` |

Selected navigation lines:


## crates/platform/src/plaintext_login.rs
Blob 417993b9abaaa08e5009aa0d4104448e07815e3a; 329 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs)

| Line | Declaration |
|---:|---|
| [16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L16) | `pub fn configure(directory: Option<PathBuf>) {` |
| [19](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L19) | `pub fn configuration() -> Option<PathBuf> {` |
| [25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L25) | `fn valid_name(name: &str) -> bool {` |
| [33](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L33) | `fn marker(name: &str) -> String {` |
| [36](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L36) | `fn entries(directory: &Path) -> Result<Vec<std::fs::DirEntry>, CredentialError> {` |
| [50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L50) | `pub fn cleanup_temporary(directory: &Path) -> Result<(), CredentialError> {` |
| [62](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L62) | `pub fn retain_accounts(directory: &Path, accounts: &[model::Id]) -> Result<(), CredentialError> {` |
| [81](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L81) | `pub(crate) fn keyring_stale(directory: &Path, name: &str) -> Result<bool, CredentialError> {` |
| [92](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L92) | `pub(crate) fn mark_stale(directory: &Path, name: &str) -> Result<(), CredentialError> {` |
| [111](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L111) | `pub(crate) fn load(directory: &Path, name: &str) -> Result<Option<SessionSecret>, CredentialError> {` |
| [147](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L147) | `pub(crate) fn save(` |
| [167](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L167) | `fn atomic_write(directory: &Path, name: &str, bytes: &[u8]) -> Result<(), CredentialError> {` |
| [181](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L181) | `pub(crate) fn forget(directory: &Path, name: &str) -> Result<(), CredentialError> {` |
| [195](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L195) | `pub(crate) fn keyring_current(directory: &Path, name: &str) -> Result<(), CredentialError> {` |
| [203](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L203) | `fn sync_directory(directory: &Path) -> Result<(), CredentialError> {` |
| [218](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L218) | `fn private_directory(directory: &Path, create: bool) -> Result<bool, CredentialError> {` |
| [254](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L254) | `fn round_trips_privately_and_forgets_without_restoring_stale_keyring() {` |
| [298](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L298) | `fn rejects_insecure_paths_and_ignores_predictable_temporary_symlinks() {` |

Selected navigation lines:
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L8): `use zeroize::Zeroizing;`
- [L85](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L85): `match std::fs::symlink_metadata(directory.join(marker(name))) {`
- [L86](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L86): `Ok(metadata) if metadata.is_file() && !metadata.file_type().is_symlink() => Ok(true),`
- [L119](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L119): `let metadata = match std::fs::symlink_metadata(&path) {`
- [L124](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L124): `// In particular, do not open a FIFO or follow a preexisting symlink.`
- [L125](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L125): `if !metadata.is_file() || metadata.file_type().is_symlink() || metadata.len() > MAX_BYTES {`
- [L131](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L131): `if metadata.mode() & 0o077 != 0 || metadata.nlink() != 1 {`
- [L225](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L225): `.mode(0o700)`
- [L232](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L232): `let metadata = match std::fs::symlink_metadata(directory) {`
- [L237](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L237): `if !metadata.is_dir() || metadata.file_type().is_symlink() {`
- [L243](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L243): `if metadata.permissions().mode() & 0o077 != 0 {`
- [L299](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L299): `use std::os::unix::fs::{PermissionsExt, symlink};`
- [L307](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L307): `.permissions()`
- [L308](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L308): `.mode() & 0o077,`
- [L313](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L313): `symlink(&outside, directory.join(format!(".{}.tmp", crate::ACCOUNT))).unwrap();`
- [L317](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L317): `symlink(&outside, directory.join(crate::ACCOUNT)).unwrap();`
- [L322](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/plaintext_login.rs#L322): `std::fs::set_permissions(&directory, std::fs::Permissions::from_mode(0o755)).unwrap();`

## crates/platform/src/proxy_credentials.rs
Blob 07c021868c648c6548efc1b997ea8acf2b08f601; 100 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs)

| Line | Declaration |
|---:|---|
| [5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L5) | `pub struct Credentials {` |
| [11](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L11) | `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {` |
| [16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L16) | `pub fn validate(&self) -> Result<(), CredentialError> {` |
| [41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L41) | `fn name() -> String {` |
| [44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L44) | `pub fn load() -> Result<Option<Credentials>, CredentialError> {` |
| [63](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L63) | `pub fn save(credentials: &Credentials) -> Result<(), CredentialError> {` |
| [77](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L77) | `pub fn forget() -> Result<(), CredentialError> {` |
| [85](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L85) | `fn credentials_are_bounded_and_debug_is_redacted() {` |

Selected navigation lines:
- [L6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L6): `pub endpoint: String,`
- [L7](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L7): `pub username: Zeroizing<String>,`
- [L8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L8): `pub password: Zeroizing<String>,`
- [L47](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/proxy_credentials.rs#L47): `Err(keyring_core::Error::NoEntry) => return Ok(None),`

## crates/discord-api/src/proxy.rs
Blob f2bf2066d8ede59c7b2334fcb38486fd39e96a56; 194 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs)

| Line | Declaration |
|---:|---|
| [8](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L8) | `pub enum ApiProxy {` |
| [25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L25) | `fn deserialize<D: serde::Deserializer<'de>>(deserializer: D) -> Result<Self, D::Error> {` |
| [41](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L41) | `fn validate_url(value: &str) -> Result<(), &'static str> {` |
| [72](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L72) | `pub fn validate(&self) -> Result<(), &'static str> {` |
| [119](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L119) | `pub fn client_builder(&self, builder: ClientBuilder) -> Result<ClientBuilder, &'static str> {` |
| [144](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L144) | `fn accepts_only_bounded_credential_free_http_proxy_addresses() {` |

Selected navigation lines:
- [L48](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L48): `return Err("API proxy URL rejected");`
- [L51](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L51): `let (_, address) = value.split_once("://").ok_or("API proxy URL rejected")?;`
- [L55](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L55): `return Err("Use an HTTP(S) proxy address without credentials, path, query or fragment");`
- [L57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L57): `let url = Url::parse(value).map_err(|_| "API proxy URL rejected")?;`
- [L58](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L58): `if !matches!(url.scheme(), "http" | "https")`
- [L66](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L66): `return Err("Use an HTTP(S) proxy address without credentials, path, query or fragment");`
- [L99](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L99): `"http_proxy",`
- [L101](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L101): `"https_proxy",`
- [L103](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L103): `"all_proxy",`
- [L108](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L108): `return Err("API proxy environment setting rejected");`
- [L122](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L122): `Self::Direct => builder.no_proxy(),`
- [L128](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L128): `} => builder.no_proxy().proxy(`
- [L130](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L130): `.map_err(|_| "API proxy URL rejected")?`
- [L134](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L134): `.no_proxy()`
- [L135](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L135): `.proxy(Proxy::all(url).map_err(|_| "API proxy URL rejected")?),`
- [L147](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L147): `"https://proxy.example/",`
- [L154](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L154): `"socks5://proxy.example",`
- [L155](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L155): `"http://user:secret@proxy.example",`
- [L156](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L156): `"http://@proxy.example",`
- [L157](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L157): `"http://proxy.example/path",`
- [L158](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L158): `"http://proxy.example/a/..",`
- [L159](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/proxy.rs#L159): `"http://proxy.example/./",`

## crates/discord-api/src/device.rs
Blob 9fd01150f2a37eef4986a789c81c8fe1432862b9; 503 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs)

| Line | Declaration |
|---:|---|
| [58](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L58) | `pub(crate) fn store() -> &'static Arc<Device> {` |
| [73](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L73) | `pub fn keep_in(file: PathBuf) {` |
| [98](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L98) | `pub(crate) fn set_installation(id: &str) {` |
| [107](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L107) | `fn save(&self) {` |
| [133](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L133) | `fn set_cookies(&self, headers: &mut dyn Iterator<Item = &HeaderValue>, uri: &Uri) {` |
| [216](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L216) | `fn cookies(&self, uri: &Uri, version: Version) -> Cookies {` |
| [254](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L254) | `fn is_discord(uri: &Uri) -> bool {` |
| [262](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L262) | `fn path_matches(request: &str, cookie: &str) -> bool {` |
| [269](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L269) | `fn default_path(request: &str) -> &str {` |
| [276](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L276) | `fn valid(cookie: &Cookie) -> bool {` |
| [298](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L298) | `fn persistent(cookies: &[Cookie]) -> impl Iterator<Item = &Cookie> {` |
| [304](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L304) | `fn stale(saved: &[Cookie], cookies: &[Cookie]) -> bool {` |
| [322](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L322) | `fn write_private(file: &Path, saved: &Saved) -> bool {` |
| [352](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L352) | `fn unix_now() -> u64 {` |
| [362](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L362) | `fn set(device: &Device, path: &str, cookies: &[&str]) {` |
| [371](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L371) | `fn sent(device: &Device, url: &str, version: Version) -> Vec<String> {` |
| [384](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L384) | `fn cookies_keep_browser_scope_order_and_deletion() {` |
| [437](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L437) | `fn a_full_device_evicts_and_saves_privately() {` |

Selected navigation lines:
- [L1](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L1): `//! Discord device state kept across launches, as a browser profile keeps it: the cookies the`
- [L6](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L6): `//! Only 'https://discord.com' cookies are taken and sent. Session cookies stay in memory;`
- [L17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L17): `cookie::{CookieStore, Cookies, IntoCookie},`
- [L24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L24): `/// Name plus value, the limit browsers apply to one cookie.`
- [L28](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L28): `/// Chromium's cap on a cookie's lifetime.`
- [L38](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L38): `/// Unix seconds; a session cookie has none and is never saved.`
- [L45](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L45): `cookies: Vec<Cookie>,`
- [L51](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L51): `/// Oldest first; a cookie whose value changes counts as new, as in Chromium.`
- [L52](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L52): `cookies: Vec<Cookie>,`
- [L53](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L53): `/// The persistent cookies as the file last held them.`
- [L67](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L67): `/// no request waits on the disk while holding the cookies.`
- [L87](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L87): `state.cookies = saved`
- [L88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L88): `.cookies`
- [L90](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L90): `.filter(|cookie| valid(cookie) && cookie.expires.is_some_and(|at| at > now))`
- [L93](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L93): `state.saved = state.cookies.clone();`
- [L105](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L105): `/// Saves the persistent cookies and the installation ID. The snapshot is taken under the`
- [L106](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L106): `/// cookie lock and written outside it.`
- [L111](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L111): `let (file, cookies) = {`
- [L118](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L118): `(file, persistent(&state.cookies).cloned().collect())`
- [L122](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L122): `cookies,`
- [L127](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L127): `state.saved = saved.cookies;`
- [L142](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/device.rs#L142): `.cookies`

## crates/discord-gateway/src/compression.rs
Blob 1b44662d3ab0dc60ca9107f27a48738e9ee6a989; 177 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs)

| Line | Declaration |
|---:|---|
| [12](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L12) | `fn default() -> Self {` |
| [20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L20) | `pub fn frame(&mut self, frame: Frame) -> Result<Option<Frame>, Failure> {` |
| [82](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L82) | `fn large_fragmented_payload_releases_capacity_but_keeps_stream_dictionary() {` |
| [126](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L126) | `fn split_payloads_share_the_dictionary_and_enforce_both_byte_limits() {` |

Selected navigation lines:
- [L1](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L1): `use crate::{Failure, Frame, MAX_GATEWAY_WIRE};`
- [L27](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L27): `if bytes.len() > MAX_GATEWAY_WIRE.saturating_sub(self.pending.len()) {`
- [L51](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L51): `if written > MAX_GATEWAY_WIRE.saturating_sub(output.len()) {`
- [L153](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L153): `Decoder::default().frame(Frame::Binary(vec![0; MAX_GATEWAY_WIRE + 1].into())),`
- [L160](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L160): `let mut compressed = Vec::with_capacity(MAX_GATEWAY_WIRE + 1024);`
- [L162](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L162): `&vec![b'x'; MAX_GATEWAY_WIRE + 1],`
- [L167](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/compression.rs#L167): `assert_eq!(bomb.total_in(), (MAX_GATEWAY_WIRE + 1) as u64);`

## crates/discord-gateway/src/lib.rs
Blob 130df0f5b077ce7952546d8182161e06de90725f; 4879 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs)

| Line | Declaration |
|---:|---|
| [57](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L57) | `pub enum Reconnect {` |
| [65](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L65) | `pub fn close_action(code: u16) -> Reconnect {` |
| [377](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L377) | `struct ResumeState {` |
| [417](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L417) | `struct Heartbeat {` |
| [1390](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1390) | `pub async fn run(` |
| [1409](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1409) | `pub async fn run_with_voice(` |
| [1431](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1431) | `pub async fn run_with_activity(` |
| [1468](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1468) | `pub async fn run_with_activity_recovery(` |
| [1514](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1514) | `async fn run_inner(` |
| [1541](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1541) | `async fn run_recoverable(` |
| [1640](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1640) | `async fn run_session(` |

Selected navigation lines:
- [L4](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L4): `mod compression;`
- [L1748](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1748): `let mut compression = compression::Decoder::default();`
- [L1753](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L1753): `if let Some(frame) = compression.frame(frame)? {`
- [L2182](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L2182): `Some(Ok(frame)) => match compression.frame(frame)? {`
- [L2243](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L2243): `state.url = Some(validated_url(&ready.resume_gateway_url).map_err(|f|f.protocol_at("Gateway login: resume address rejected"))?);`
- [L2830](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L2830): `"resume_gateway_url":"wss://gateway.discord.gg/", "guilds":[], "private_channels":[]`
- [L4567](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L4567): `socket.send(Frame::Text(json!({"op":0,"t":"READY","s":1,"d":{"user":{"id":"1","username":"Owner"},"session_id":"synthetic-members","resume_gateway_url":"wss://gateway.discord.gg/","guilds":[],"private_channels":[]}}).to_string().into())).await.unwrap();`
- [L4664](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-gateway/src/lib.rs#L4664): `socket.send(Frame::Text(json!({"op":0,"t":"READY","s":1,"d":{"user":{"id":"1","username":"Owner"},"session_id":"synthetic-members","resume_gateway_url":"wss://gateway.discord.gg/","guilds":[],"private_channels":[]}}).to_string().into())).await.unwrap();`

## crates/discord-api/src/restrictions.rs
Blob e157dec421f166aebae531dab38c3cae4ded8b42; 349 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs)

| Line | Declaration |
|---:|---|
| [14](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L14) | `pub(crate) const OPENING_TOO_FAST: &str =` |
| [16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L16) | `pub(crate) const NOT_MESSAGEABLE: &str =` |
| [20](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L20) | `const OPENING_HOLD: Duration = Duration::from_secs(10 * 60);` |
| [22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L22) | `const MAX_OPENING_HOLD: Duration = Duration::from_secs(60 * 60);` |
| [23](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L23) | `const MAX_HELD_ROUTES: usize = 16;` |
| [24](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L24) | `const MAX_UNREACHABLE: usize = 64;` |
| [25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L25) | `const OPEN_DM: &str = "/users/@me/channels";` |
| [37](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L37) | `fn route(method: &Method, path: &str) -> u64 {` |
| [50](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L50) | `fn message_channel(method: &Method, path: &str) -> Option<model::Id> {` |
| [64](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L64) | `pub(crate) fn check(` |
| [88](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L88) | `fn hold(&mut self, class: u64, until: Instant, reason: &'static str) {` |
| [97](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L97) | `pub(crate) fn rejected(` |
| [155](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L155) | `async fn serve(bodies: &'static [&'static str]) -> (DiscordApi, Arc<AtomicUsize>) {` |
| [158](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L158) | `async fn serve_status(` |
| [190](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L190) | `async fn send(api: &DiscordApi, channel: u64) -> Option<Failure> {` |
| [197](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L197) | `async fn scoped_refusals_stay_local_and_account_verification_stops_all_routes() {` |
| [255](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L255) | `async fn account_refusal_on_read_stops_writes_but_guild_ban_is_local() {` |
| [271](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L271) | `async fn revoked_link_does_not_expire_the_discord_session() {` |
| [287](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L287) | `async fn scoped_429_retains_its_reason_and_advances_shared_admission() {` |
| [304](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L304) | `async fn malformed_scoped_429_stops_unrelated_reads_too() {` |
| [318](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/restrictions.rs#L318) | `fn holds_are_bounded_and_expire() {` |

Selected navigation lines:


## crates/client-core/src/fingerprint/transport.rs
Blob 15cd7e8f984f2fd2b76b161f3682b6adbd074203; 145 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs)

| Line | Declaration |
|---:|---|
| [5](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs#L5) | `fn profile() -> (wreq_util::Profile, wreq_util::Platform) {` |
| [22](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs#L22) | `pub fn emulation() -> wreq::Emulation {` |
| [39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs#L39) | `const DISCORD_DOMAINS: [&str; 5] = [` |
| [47](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs#L47) | `fn discord_host(host: &str) -> bool {` |
| [56](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs#L56) | `pub fn discord_request(request: wreq::RequestBuilder, url: &str) -> wreq::RequestBuilder {` |
| [72](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs#L72) | `const WEBSOCKET_HEADER_ORDER: [&str; 12] = [` |
| [89](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs#L89) | `pub async fn websocket(` |
| [131](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/client-core/src/fingerprint/transport.rs#L131) | `fn only_discord_hosts_take_the_browser_identity() {` |

Selected navigation lines:


## crates/platform/src/session.rs
Blob 5a70ae341df11752efa11948073c6a3084c5ea97; 73 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/session.rs)

| Line | Declaration |
|---:|---|
| [18](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/session.rs#L18) | `pub struct Monitor {` |
| [25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/session.rs#L25) | `pub fn start(wake: impl Fn() + Send + Sync + 'static) -> Option<Self> {` |
| [39](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/session.rs#L39) | `pub fn start(_wake: impl Fn() + Send + Sync + 'static) -> Option<Self> {` |
| [44](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/session.rs#L44) | `pub fn ending(&self) -> bool {` |
| [49](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/session.rs#L49) | `pub fn ended(&self) -> bool {` |
| [55](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/platform/src/session.rs#L55) | `async fn watch(state: &AtomicU8, wake: &impl Fn()) -> ashpd::Result<()> {` |

Selected navigation lines:


## crates/discord-api/src/admission.rs
Blob 9cc99559e93e3deac062d673e81ef7b38b033b2b; 473 split lines. [Fixed source](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs)

| Line | Declaration |
|---:|---|
| [16](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L16) | `const MAX_ENTRIES: usize = 128;` |
| [17](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L17) | `const MAX_BUCKET_BYTES: usize = 128;` |
| [25](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L25) | `fn hash(value: impl Hash) -> u64 {` |
| [31](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L31) | `fn route(method: &Method, path: &str) -> Route {` |
| [74](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L74) | `const _: () = assert!(MAX_ENTRIES * (size_of::<(Route, Key)>() + size_of::<Slot>()) <= 16 * 1024);` |
| [77](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L77) | `fn default() -> Self {` |
| [86](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L86) | `fn collect(&mut self) {` |
| [91](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L91) | `fn index(&mut self, route: Route, now: Instant) -> Result<usize, Failure> {` |
| [139](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L139) | `pub(crate) async fn acquire(` |
| [182](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L182) | `pub(crate) fn feedback(&mut self, headers: &HeaderMap) {` |
| [230](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L230) | `pub(crate) fn hold(&self, delay: Duration) {` |
| [240](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L240) | `fn drop(&mut self) {` |
| [265](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L265) | `async fn pending(mut future: Pin<&mut impl Future>) -> bool {` |
| [270](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L270) | `async fn verification_expiring_during_admission_is_not_sent() {` |
| [298](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L298) | `async fn exhausted_success_holds_its_route_without_stalling_another_channel() {` |
| [344](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L344) | `async fn security_stop_wakes_route_and_cooldown_waiters_without_dispatch() {` |
| [369](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L369) | `async fn discovery_aliases_major_resources_and_cancellation() {` |
| [432](https://github.com/ViceVerse-cz/Serein/blob/6d1fa13f776545492a0250ca3973c54890d8a286/crates/discord-api/src/admission.rs#L432) | `async fn bounded_tracking_does_not_evict_a_live_cooldown() {` |

Selected navigation lines:

