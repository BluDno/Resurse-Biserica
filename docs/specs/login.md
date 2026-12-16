# Login
Status: approved · Owner: Mathias

## Goal
A user signs in with e-mail and password and lands on the catalog. Mockup: docs/mockups/01-login.excalidraw.

## Out of scope
Registration, password reset, real authentication (no server yet), "remember me", social login.

## Behavior (done when)
- [ ] Route `/login` shows the form: e-mail, password, "Intră" button, title "Autentificare".
- [ ] The form uses `v-model` on both fields and `@submit.prevent`; the form has `novalidate`.
- [ ] Empty e-mail or password: error "Completează e-mailul și parola." (`v-if`), no navigation.
- [ ] Wrong credentials: error "E-mail sau parolă greșită." (`v-if`).
- [ ] Demo accounts live in `src/data/users.js`: `client@bbso.ro` / `client123` (customer), `admin@bbso.ro` / `admin123` (admin). They are fake and may be visible in the code.
- [ ] Correct credentials: the signed-in user is kept in a shared `ref` (not lost on route change) and the app goes to `/` (catalog).
- [ ] A signed-in user sees their e-mail and a "Ieșire" button in the header; "Ieșire" clears the user and returns to `/login`.
- [ ] Not signed in: any route other than `/login` redirects to `/login`.
- [ ] Looks right and is usable at 375 px and 1280 px (form centered, max width ~24rem, full-width button).

## Done when
- [ ] every Behavior line is verified
