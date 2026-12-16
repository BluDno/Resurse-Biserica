# Architecture

Single-page app: Vue 3 + Vue Router (hash history) + Tailwind 4, built with Vite 8, running in a Docker container.

## Data (in the browser for now)
- Song: id, title, YouTube id, original (yes/no).
- Resource: id, songId (exactly one song), type (sheet | track | course), title, price, and for a course also teacher and instrument.
- User: id, e-mail, role (customer | admin). Purchases: user -> resources.

## Folders
src/views/ screens · src/components/ reusable blocks · src/router.js routes · src/data/ the in-browser data

Update this file when a part is added or a dependency is chosen.

## Current files
- src/auth.js: shared `currentUser` ref, login/logout. src/cart.js: shared cart and purchases (in memory, cleared on logout).
- src/data/: users.js, songs.js, resources.js (fake data).
- Views: Login, Catalog (tabs), Songs, Song, Cart, MyResources.
- Components: TabBar, CartButton, ResourceCard, SongCard, YouTubePlayer, ResourceRow (props down, events up).
