# Song page
Status: approved (go-ahead given in chat 2026-12-16, built from draft) · Owner: Mathias

## Goal
One song with its player and all its resources, picked with checkboxes. Mockup 04.

## Out of scope
Real audio/video previews, bundles, a separate course page.

## Behavior (done when)
- [ ] `/songs/:id` shows the song title and an embedded YouTube player for its YouTube id.
- [ ] Resources are grouped by type (Partituri, Track-uri, Cursuri); a group with no resources is not shown (`v-if`).
- [ ] Each resource row has a checkbox, title, price (course: teacher and instrument). Checked = in cart; already bought = checked and disabled.
- [ ] Ticking/unticking updates the cart and the header counter immediately.
- [ ] Unknown song id: message "Cântecul nu există." with a link to `/songs`.
