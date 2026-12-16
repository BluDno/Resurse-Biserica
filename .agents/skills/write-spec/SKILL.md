---
name: write-spec
description: Write the spec for one feature or screen before any code is built. Use when the human asks for a new screen or feature, or says "spec".
---

# Write a spec

1. Read docs/state.md, docs/project.md and the matching mockup in docs/mockups/.
2. Copy docs/specs/TEMPLATE.md to docs/specs/<feature>.md (kebab-case name).
3. Fill it in:
   - Goal: one or two sentences.
   - Out of scope: what an agent might add unasked.
   - Behavior: one line per checkbox, each one testable in the browser at 375 px and 1280 px.
4. Keep it under one page. Interface texts in Romanian, the spec in English.
5. Stop. Show the spec and wait for the human to approve it. Never start coding from a draft.
6. After approval set `Status: approved`.
