# BBSO Resources: project story

A web platform where our church (BBSO) sells the resources we create: sheet music, audio tracks and instrument courses. Customers have accounts, browse by song, and buy what they need.

## Users
- **Customer**: signs in, browses resources, previews, buys and downloads.
- **Admin**: signs in, adds, edits and deletes songs and resources.

## Core idea: everything hangs on a song
A song page (e.g. "El îmi schimbă inima", an original BBSO song) gathers its resources:
- an embedded YouTube player to listen to the song
- sheet music: choir, orchestra, band (rhythm)
- tracks, in the style of the Multitracks site (one track per instrument or voice)
- instrument courses for that song

Each song has only the resources that exist for it: all of them, or only rhythm, or only tracks, or rhythm plus a piano course, and so on.

## Browsing
Tabs or categories by resource type: sheet music, tracks, courses. Plus browsing by song.

## Rules
- Every resource belongs to exactly one song. No resource exists without a song.
- Customers buy resource by resource, with checkboxes (a pianist picks rhythm plus the piano course, not the guitar one).
- Later: predefined, sponsored bundles. Not in the first version.
- The interface is in Romanian.

## Instrument courses are special
Unlike the other resources, a course belongs to one teacher and one instrument. Teacher and instrument are part of the data.

## Buying
Customers pay to download a resource. Video courses will later need protection (no download, no screen recording, like Netflix). That comes later, not now.

## Out of scope for now
- Real payments, real video protection (DRM), real server and database (semester 2)
- Everything past the first version of the screens; each feature gets a spec first (docs/specs/)
