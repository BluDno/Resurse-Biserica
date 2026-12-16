# Cântece
Status: approved · Owner: Mathias

## Goal
Show all BBSO songs as a grid. Mockup: screen "Cantece".

## Out of scope
Working sort or filters, search, pagination, a song detail page, playing audio.

## Behavior (done when)
- [ ] Route `/cantece` shows the big title "Cântece" half hidden behind the dark panel (see layout.md).
- [ ] Inside the panel, a left column "Sortare" with "An apariție", "Stil", "Complexitate", "A-Z" (and "Orchestră" as drawn). They are formal: they look like options but do nothing.
- [ ] To the right, a grid of song cards (4 per row at 1280 px), solid color background, big white title. Titles from the mockup: Cristus Victor, Almost There, O creste-mi iubirea, New Name, Hymn of Heaven, The Manger King, Halle Halle, Domnu-i Bun, Bunătatea Ta, Nobody, Frumoasa Zi, Gratitude.
- [ ] Cards are not links. Data from `src/data/songs.js`, `v-for` with `:key` = id.

## Done when
- [ ] every Behavior line is verified
