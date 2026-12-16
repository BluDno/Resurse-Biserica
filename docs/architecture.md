# Architecture

Single-page app: Vue 3 + Vue Router (hash history) + Tailwind 4, built with Vite 8, running in a Docker container.

## Data (in the browser for now)
- Song: id, title, YouTube id, original (yes/no).
- Resource: id, songId (exactly one song), type (sheet | track | course), title, price, and for a course also teacher and instrument.
- User: id, e-mail. Purchases: user -> resources (not in the mockups yet).
- Song also needs year, style, complexity and its sheet types (for sorting and filtering). Course: instrument, teacher, levels with songs.

## Folders
src/views/ screens · src/components/ reusable blocks · src/router.js routes · src/data/ the in-browser data

Update this file when a part is added or a dependency is chosen.

## Target (from the 10 mockup pages)
- Routes: `/login`, `/` (Main page), `/cantece`, `/tracks`, `/partituri`, `/cursuri`, `/cursuri/pian`, `/cursuri/bas`, `/cursuri/chitara`, `/cont`.
- Views: Login, Main, Songs, Tracks, Sheets, Courses, Course (one view for the 3 course pages), Account.
- Assets: `src/assets/images/` (card photos), `src/assets/partituri/` (sheet PDFs), both found by file name through `src/assets.js`; `src/assets/logo.jpeg`.
- Shared: AppHeader, PageTitle (big title half hidden behind the panel), SongCard, SortPanel.

## Current files
- src/auth.js: shared `currentUser` ref, login/logout. src/assets.js: finds PDFs and photos by name.
- src/data/: users.js, songs.js, courses.js, home.js (fake data).
- Views: Login, Main, SongList (Cântece, Tracks, Partituri), Courses, Course, Account.
- Components: AppHeader, PageShell, HoverCard, SortPanel, LevelSection (props down, events up).
