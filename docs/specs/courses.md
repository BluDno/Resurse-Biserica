# Cursuri and the three course pages
Status: approved · Owner: Mathias

## Goal
Pick an instrument course (Pian, Bas, Chitară acustică) and see its teacher and the songs taught at each level. Mockups: screens "Cursuri", "Curs Pian", "Curs Bas", "Curs Chitara".

## Out of scope
Video lessons, buying a course, per-song lesson pages (not in the mockups).

## Behavior (done when)
- [ ] Route `/cursuri` shows the big title "Cursuri online" half hidden behind the panel, with 3 image cards in a row: "Pian", "Bas", "Chitară acustică".
- [ ] Each card goes to its course page: `/cursuri/pian`, `/cursuri/bas`, `/cursuri/chitara`. One view serves all three, driven by the route.
- [ ] A course page shows the big title (instrument) and the teacher's name beside it: Pian: Emi Ocos · Bas: B.B. Richie · Chitară: Sergiu Strete. The title is half hidden behind the panel.
- [ ] Inside the panel, three sections "Începător", "Intermediar", "Avansat", each with 3 song cards (image cards with the song title in big white text, from the mockup: Bunătatea Ta, Eu de tine am nevoie, Noel / Victoria în Isus, New Name, Old Church Choir / El îmi schimbă inima, Via Dolorosa, O creste-mi iubirea).
- [ ] All cards on these four pages have a photo (see layout.md). Song cards here are not links.
- [ ] Data (instruments, teacher, levels, songs) lives in `src/data/`; lists use `v-for` with `:key`.
- [ ] Unknown course in the route: message "Cursul nu există." with a link to `/cursuri`.

## Done when
- [ ] every Behavior line is verified
