# Partituri
Status: approved · Owner: Mathias

## Goal
Same look as Cântece; clicking a song opens its sheet music PDF. Mockup: screen "Partituri".

## Out of scope
Buying (later: the PDF will open only after purchase), working sort or filters, a sheet detail page.

## Behavior (done when)
- [ ] Route `/partituri` shows the big title "Partituri" half hidden behind the dark panel.
- [ ] Same song-card grid as Cântece. The "Sortare" column has "An apariție", "Stil", "Complexitate", "A-Z", plus "Orchestră", "Rythm", "Cor". All formal: they do nothing.
- [ ] Clicking a card opens that song's PDF in a new tab (`target="_blank"`).
- [ ] PDFs live in `src/assets/partituri/<song-slug>.pdf` (e.g. `cristus-victor.pdf`); the app finds them by file name. A card whose song has no PDF yet is not clickable.

## Done when
- [ ] every Behavior line is verified
