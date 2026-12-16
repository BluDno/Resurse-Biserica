# Hard rules

- Never run npm, node or yarn on the host. They run in the container (`docker compose exec app ...`). A host `npm install` creates package-lock.json and breaks node_modules.
- Never write secrets (keys, passwords, .env) in a prompt, a file or a commit.
- Never edit docs/ai-log.md: it is the human's own log.
- Never use the Options API.
- Never add a dependency without asking first, with the reason.
- Never edit a test to make it pass; report it. Fix the app.
- Never `git push --force`.
- Never commit dist/, node_modules/ or .env.
