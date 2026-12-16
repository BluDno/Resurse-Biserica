# Cart and my resources
Status: approved (go-ahead given in chat 2026-12-16, built from draft) · Owner: Mathias

## Goal
Review chosen resources, pay (simulated), then see them in "Resursele mele". Mockups 06, 07.

## Out of scope
Real payments, quantities, discounts, real downloads, per-user purchase history after reload.

## Behavior (done when)
- [ ] `/cart` lists cart items (title, song, price) each with a remove button, and the total in lei.
- [ ] Empty cart: "Coșul este gol." (`v-if`) and no buy button.
- [ ] "Cumpără" moves all cart items to purchased, empties the cart, goes to `/my-resources`.
- [ ] `/my-resources` lists purchased resources with a "Descarcă" button (shows an alert "Descărcare simulată"); empty: "Nu ai cumpărat nimic încă."
- [ ] Cart and purchases live in memory (lost on reload) and are cleared on sign-out.
