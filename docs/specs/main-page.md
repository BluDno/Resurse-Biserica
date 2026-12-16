# Main page
Status: approved · Owner: Mathias

## Goal
The landing page after login: who BBSO is, what is new, and recommended instrument courses. Mockup: screen "Main page".

## Out of scope
Making the "EA25" cards do anything, search, news management.

## Behavior (done when)
- [ ] Route `/` shows the shared header (see layout.md) on a white page (no panel).
- [ ] Under the header: the text "Suntem o comunitate de creștini autentici care doresc să trăiască dinamic și real adevărurile Sfintei Scripturi. Suntem Speranța care te ridică!".
- [ ] A subtitle "EA25" and under it a row of 3 image cards. They do nothing for now (not links, no pointer cursor); they still have the hover effect from layout.md.
- [ ] A subtitle "Vrei să înveți un instrument online? Uite câteva recomandări:" and under it a row of 3 image cards, in order: Pian, Bas, Chitară. They link to Curs Pian, Curs Bas, Curs Chitara.
- [ ] The EA25 cards have a photo and no text. The course cards have a photo and a big white title. All are 16:9.
- [ ] Cards are built with `v-for` from a list in `src/data/` (`:key` = id).

## Done when
- [ ] every Behavior line is verified
