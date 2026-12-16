# BBSO Resources: project story

A web platform where our church (BBSO) sells the resources we create: sheet music, audio tracks and instrument courses. Customers have accounts, browse by song, and buy what they need.

## Users
- **Customer**: signs in, browses songs, sheet music, tracks and courses, and manages their account. The only user type for Status 1.
- **Admin** (later): adds, edits and deletes songs and resources. Not in the mockups, not in Status 1.

## Core idea: everything hangs on a song
Songs are the center (a dedicated song page is not in the mockups). A song (e.g. "El îmi schimbă inima", an original BBSO song) gathers its resources:
- an embedded YouTube player to listen to the song
- sheet music: choir, orchestra, band (rhythm)
- tracks, in the style of the Multitracks site (one track per instrument or voice)
- instrument courses for that song

Each song has only the resources that exist for it: all of them, or only rhythm, or only tracks, or rhythm plus a piano course, and so on.

## Pages (10, fixed by the mockup `docs/mockups/BBSO Res.excalidraw`)
- Login
- Main page
- Cantece (all songs)
- Tracks
- Partituri
- Cursuri
- Curs Pian
- Curs Bas
- Curs Chitara
- Cont

Every page except Login has the same header: logo, Cantece, Partituri, Tracks, Cursuri, Cont. Specs: docs/specs/.

## Design
Modern but not obviously "AI-made". Everything outside the panel is white so the BBSO logo blends in. List pages show a big title half hidden behind a dark gray panel that holds the content. Cards have big white titles and lift on hover; photo cards on Main page and course pages, solid colors elsewhere. Colors are not final.

## Rules
- Every resource belongs to exactly one song. No resource exists without a song.
- No cart. Buying will be direct, per resource, later. For now a sheet-music card opens its PDF without payment.
- Later: predefined, sponsored bundles. Not in the first version.
- The interface is in Romanian.

## Instrument courses are special
Unlike the other resources, a course belongs to one teacher and one instrument. Teacher and instrument are part of the data.

## Buying
Customers pay to download a resource. Video courses will later need protection (no download, no screen recording, like Netflix). That comes later, not now.

## Out of scope for now
- Real payments, real video protection (DRM), real server and database (semester 2)
- Everything past the 10 mockup pages (cart, song detail page, admin); each feature gets a spec first (docs/specs/)
