---
name: deploy-pages
description: Publish the site to GitHub Pages. Manual only; use when the human types /deploy-pages or asks to publish.
---

# Deploy to GitHub Pages

1. Read docs/workflow.md (Publishing).
2. Run `docker compose exec app yarn build`. Stop if it fails.
3. Run `bin/check`. Stop if it is not green.
4. Check that `git status` is clean; commit anything pending first.
5. Ask the human to confirm, then `git push origin main`. The workflow .github/workflows/deploy-pages.yml builds and publishes dist/.
6. Report the Actions run result and the address from README.md. Do not claim it works until the page opens.

One-time setup (human): Settings > Pages > Source: GitHub Actions.
