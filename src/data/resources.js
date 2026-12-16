// type: 'sheet' | 'track' | 'course'. Every resource belongs to exactly one song.
export const resources = [
  { id: 1, songId: 1, type: 'sheet', title: 'Partitură cor', price: 15 },
  { id: 2, songId: 1, type: 'sheet', title: 'Partitură orchestră', price: 20 },
  { id: 3, songId: 1, type: 'track', title: 'Track chitară', price: 10 },
  { id: 4, songId: 1, type: 'track', title: 'Track pian', price: 10 },
  { id: 5, songId: 1, type: 'course', title: 'Curs pian', price: 80, teacher: 'Ana Popescu', instrument: 'Pian' },
  { id: 6, songId: 2, type: 'sheet', title: 'Ritm (chitară, bas, tobe)', price: 12 },
  { id: 7, songId: 2, type: 'track', title: 'Track tobe', price: 10 },
  { id: 8, songId: 3, type: 'sheet', title: 'Partitură cor', price: 15 },
  { id: 9, songId: 3, type: 'course', title: 'Curs chitară', price: 70, teacher: 'Dan Ionescu', instrument: 'Chitară' },
]

export const typeLabels = { sheet: 'Partituri', track: 'Track-uri', course: 'Cursuri' }
