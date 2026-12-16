# Workflow

Per feature: spec (approved) -> plan (approved) -> code -> browser tests -> human verifies in the app -> decisions.md -> ai-log.md.

## Publishing
- Publish only when the human asks (`/deploy-pages`).
- GitHub Pages through a GitHub Actions workflow: on `git push` to main it installs, builds (`yarn build`) and publishes dist/.
- vite.config.js has `base: ""`. The router uses `createWebHashHistory()`.
- Settings > Pages > Source: GitHub Actions (the human does this once).
