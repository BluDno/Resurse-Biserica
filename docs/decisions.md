# Decisions

## 2026-12-15: Project theme
Decision: a platform where BBSO sells its resources (sheet music, tracks, instrument courses), organized by song.
Why: it meets the three criteria: many screens, own data worth a database, several kinds of users (customer, admin).

## 2026-12-15: A resource belongs to exactly one song
Decision: no resource exists without a song. Instrument courses are also tied to a song, plus a teacher and an instrument.
Why: the song page is the center of the app; one rule keeps the data model simple.

## 2026-12-15: Buy per resource, bundles later
Decision: the customer ticks the resources they want. Predefined, sponsored bundles come later.
Why: a pianist wants rhythm and the piano course, not the guitar one.

## 2026-12-15: Romanian interface
Decision: all texts shown to users are in Romanian; code, docs and commits are in English.
Why: users are church members; the course materials and agent files are in English.

## 2026-12-15: Status 1 has no server
Decision: data stays in the browser (ref) for Status 1. Real server, payments and video protection come in semester 2.
Why: Status 1 asks for front-end only; the database comes with Express and Sequelize.

## 2026-12-16: The 10 pages come from the human's mockup
Decision: the app has exactly these pages: Login, Main page, Cantece, Tracks, Partituri, Cursuri, Curs Pian, Curs Bas, Curs Chitara, Cont. The earlier drafts (catalog with tabs, song page, cart, my resources, admin) are dropped; specs follow the mockup `docs/mockups/BBSO Res.excalidraw`.
Why: the human drew and linked these screens; specs must describe exactly what was drawn.

## 2026-12-16: Visual direction
Decision: mostly white pages (the logo blends in), modern but not obviously AI-looking, big page titles half hidden behind a filled panel. Colors live in one place (Tailwind `@theme`) because they are not final.
Why: requested by the human in the mockup review.

## 2026-12-16: No cart, no admin, PDFs open directly
Decision: no cart page and no admin in Status 1. One user type (customer). A sheet-music card opens its PDF directly; buying (direct, no cart) comes later. Sort and filter controls are formal for now.
Why: not in the mockup and there is no time; the Status 1 criteria need neither.
