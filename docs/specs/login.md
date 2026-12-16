# Login
Status: approved · Owner: Mathias

## Goal
A user signs in with e-mail and password and lands on Main page. Mockup: screen "Login" in `docs/mockups/BBSO Res.excalidraw`.

## Out of scope
Registration, password reset, real authentication (no server yet), "remember me", social login.

## Behavior (done when)
- [ ] Route `/login` on a white page shows the title "Conectare", a field "E-mail", a field "Parolă" and a button "Intră". No header, no logo.
- [ ] The form uses `v-model` on both fields and `@submit.prevent`; the form has `novalidate`.
- [ ] Empty e-mail or password: error "Completează e-mailul și parola." (`v-if`), no navigation. The error is shown under the form.
- [ ] Wrong credentials: error "E-mail sau parolă greșită." (`v-if`).
- [ ] Demo accounts live in `src/data/users.js`: `client@bbso.ro` / `client123`. They are fake and may be visible in the code.
- [ ] Correct credentials: the signed-in user is kept in a shared `ref` (not lost on route change) and the app goes to `/` (Main page).
- [ ] Looks right and is usable at 375 px and 1280 px (form centered, max width ~24rem, full-width button).

## Done when
- [ ] every Behavior line is verified
