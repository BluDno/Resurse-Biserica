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
