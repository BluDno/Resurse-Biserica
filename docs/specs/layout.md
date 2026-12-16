# Layout: header, dark page, glowing title, cards
Status: approved (revised 2026-12-16 after the human's design feedback) · Owner: Mathias

## Goal
Every page except Login shares the same modern header. White pages (Main page, Cont) and dark pages (Cântece, Tracks, Partituri, Cursuri, the three course pages) follow `docs/mockups/BBSO Res.excalidraw`, with a more modern look: glow, gradients, soft blur.

## Out of scope
Final colors (they live in one place), dark mode toggle, a polished phone layout, a cart, extra fonts packages (the font comes from Google Fonts via a `<link>`).

## Behavior (done when)
- [ ] One modern font (Plus Jakarta Sans) is used on the whole app.
- [ ] Header: a rounded bar with a light blur, sticky at the top, kept simple. Logo on the left (its white background must not show as a box), links "Cântece", "Partituri", "Tracks", "Cursuri" as plain links (the current page is blue with a faint blue background), a small outlined "Cont" button on the right. Logo goes to Main page, "Cont" to Cont. Login has no header.
- [ ] Dark pages: the dark gray panel covers the whole page from the middle of the big title down to the bottom of the window (full width, rounded top corners). Above it the page is white, with the header and the title.
- [ ] The title is much bigger than before, solid blue with a white outline and a subtle glow. The panel hides only the lower third of the letters. On hover the title pops up (lifts and grows a little) and its glow gets a bit stronger.
- [ ] Each of Cântece, Partituri and Tracks has its own theme color (blue, amber, violet) used for the title, its glow, the panel tint and the card gradients.
- [ ] Course photos are named `<Name>-Horizontal` and `<Name>-Vertical` (Emi, Ricchie, Sergiu). Main page course cards use the horizontal photo, the Cursuri page cards the vertical one.
- [ ] Course pages show the teacher's name in a light pill on the right of the title area.
- [ ] Content (filters, cards) sits inside the panel, centered, max width ~72rem. The filter column ("Sortare") is a glass block.
- [ ] One background photo (`src/assets/images/main-bg.avif`, turned upside down: white at the top, dark at the bottom) lies behind every page except Login and Cont. Pages cover it; on the dark pages only its top shows, in the white area above the panel.
- [ ] Cards: rounded; all 16:9 except the three on the Cursuri page (3:4). Cards without a photo have a muted two-tone gradient and a faint sheen. Cards with a photo have a white border and a dark overlay only when they have a title.
- [ ] Card hover: tilts toward the mouse, lifts, bigger shadow; the big white title floats above the card in 3D.
- [ ] Photos live in `src/assets/images/`, named after the card (slug of the title, e.g. `pian.jpg`; Main page EA25 cards have no text).
- [ ] Accent, panel and card gradients are defined once in `src/style.css` (`@theme`).
- [ ] Not signed in: any route other than Login redirects to Login.
- [ ] Desktop (1280 px) is the design target. Make it responsive only where that costs nothing in quality.

## Done when
- [ ] every Behavior line is verified
