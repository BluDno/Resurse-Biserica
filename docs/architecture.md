# Architecture

Single-page app: Vue 3 + Vue Router (hash history) + Tailwind 4, built with Vite 8, running in a Docker container.

## Data (in the browser for now)
- Song: id, title, YouTube id, original (yes/no).
- Resource: id, songId (exactly one song), type (sheet | track | course), title, price, and for a course also teacher and instrument.
- User: id, e-mail, role (customer | admin). Purchases: user -> resources.

## Folders
src/views/ screens · src/components/ reusable blocks · src/router.js routes · src/data/ the in-browser data

Update this file when a part is added or a dependency is chosen.
