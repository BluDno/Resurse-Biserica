# Testing

- Quick check before saying something works: `bin/check` (Windows cmd or PowerShell: `bin\check.cmd`).
- bin/check green does not mean correct: the human still reads the diff and opens the app.
- Also run `docker compose exec app yarn build`.
- Check each screen at 375 px and at 1280 px (F12, Ctrl+Shift+M).

## Browser tests
- Tests live in tests/ and use @playwright/test.
- One test per Behavior line of the spec, named after it.
- Find elements by role or label, not by CSS selector.
- A failing test is reported, never rewritten to pass.
- Keep test-results/ out of Git.
