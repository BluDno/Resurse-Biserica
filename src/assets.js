// Files the human adds are found by name, so a missing file is simply "not there yet".
const pdfs = import.meta.glob('./assets/partituri/*.pdf', { eager: true, query: '?url', import: 'default' })
const images = import.meta.glob('./assets/images/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })

function byName(files) {
  const map = {}
  for (const path in files) {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '')
    map[name] = files[path]
  }
  return map
}

const previews = import.meta.glob('./assets/previews/*.mp3', { eager: true, query: '?url', import: 'default' })

const previewMap = byName(previews)
const pdfMap = byName(pdfs)
const imageMap = byName(images)

export function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// partituri/<slug>.pdf
export function pdfFor(title) {
  return pdfMap[slugify(title)] ?? null
}

// previews/<name>.mp3 (same name as the card image)
export function previewFor(name) {
  return previewMap[name] ?? null
}

// images/<name>.jpg (name is the slug of the card title, or an explicit name)
export function imageFor(name) {
  return imageMap[name] ?? null
}
