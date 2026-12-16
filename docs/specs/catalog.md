# Catalog and song list
Status: approved (go-ahead given in chat 2026-12-16, built from draft) · Owner: Mathias

## Goal
A signed-in user browses all resources by type (tabs) and can browse songs. Mockups 02, 03.

## Out of scope
Search, sorting, pagination, resource detail page, images.

## Behavior (done when)
- [ ] `/` shows tabs "Partituri", "Track-uri", "Cursuri"; the active tab is highlighted; default is Partituri.
- [ ] Changing the tab shows only resources of that type (`v-for` over a filtered list, `:key` = id).
- [ ] Each resource card shows title, song title (link to the song page), price in lei; a course also shows teacher and instrument.
- [ ] Each card has a button: "Adaugă în coș" / "Scoate din coș" (toggles), or "Cumpărat" (disabled) if already bought.
- [ ] Header has links "Catalog", "Cântece", "Coș (n)", "Resursele mele" with n = items in cart.
- [ ] `/songs` lists all songs as cards (title, "original BBSO" badge if original, number of resources) linking to `/songs/:id`.
- [ ] Grid: 1 column at 375 px, 3 columns at 1280 px.
