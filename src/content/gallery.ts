import type { Shot } from '#/components/menu/Gallery'
import type { Photo } from '#/lib/photo'

/* ------------------------------------------------------------------ */
/* Gallery photos: drop them in a folder, that's it                    */
/* ------------------------------------------------------------------ */
/*
 * Every image in src/assets/gallery/<filter>/ shows up on /galerie under
 * that filter:
 *
 *   src/assets/gallery/ambiance/   -> Ambiance
 *   src/assets/gallery/bouffe/     -> Bouffe
 *   src/assets/gallery/bar/        -> Bar
 *   src/assets/gallery/boutique/   -> Boutique (the nav's "La boutique")
 *
 * - Order: by file name, so start names with a number (01-, 02-…).
 * - Description: the file name, cleaned up. "03-taco-al-pastor.jpg" is
 *   described as "Taco al pastor" (screen readers and Google read it).
 * - JPG/WEBP photos fill their tile. PNGs (cut-outs with a transparent
 *   background) are shown whole, on a colour.
 * - "Tout" mixes the folders: one of each in turn.
 *
 * To fix an accent in a description, add a caption (name · price) or pick
 * a PNG's colour, add a line to GALLERY_DETAILS below.
 */

/** The folders, in the order of the filter buttons */
export const GALLERY_TAGS = ['ambiance', 'bouffe', 'bar', 'boutique'] as const

export type GalleryTag = (typeof GALLERY_TAGS)[number]

export const GALLERY_FILTERS: Array<{
  key: GalleryTag | 'tout'
  label: string
  fill: string
  /** Shown above the photos while this filter is on */
  blurb?: string
}> = [
  { key: 'tout', label: 'Tout', fill: 'bg-cream' },
  { key: 'ambiance', label: 'Ambiance', fill: 'bg-luchador' },
  { key: 'bouffe', label: 'Bouffe', fill: 'bg-chili' },
  { key: 'bar', label: 'Bar', fill: 'bg-sun-300' },
  {
    key: 'boutique',
    label: 'Boutique',
    fill: 'bg-lime',
    blurb: 'T-shirts, casquettes et trouvailles, en vente sur place.',
  },
]

/**
 * Optional extras per photo, by "<folder>/<file name>":
 * - alt: the description, when the file name isn't enough (accents…)
 * - caption: shown under the photo in the full-screen viewer
 * - bg: the colour behind a PNG (bg-sun-300, bg-chili, bg-luchador,
 *   bg-lime, bg-cream)
 */
const GALLERY_DETAILS: Record<string, Partial<Shot>> = {
  // e.g. 'boutique/14-casquette-blanche-Deux22.jpg': { caption: '30 $' },
}

/* ------------------------------------------------------------------ */

// Vite finds the files at build time and makes each one in several
// widths (see ?photo in vite.config.ts)
const FILES = import.meta.glob<Photo>(
  '/src/assets/gallery/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, query: '?photo', import: 'default' },
)

// Colours taken in turn by the PNGs that don't pick one
const CUTOUT_BG = ['bg-sun-300', 'bg-chili', 'bg-luchador', 'bg-lime']

/** "02-taco-al_pastor.jpg" -> "Taco al pastor" */
const describe = (file: string) => {
  const words = file
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_ ]*/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b([tT]) shirt/g, '$1-shirt')
    .trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

const byTag = (tag: GalleryTag): Array<Shot & { tag: GalleryTag }> => {
  let cutouts = 0
  return Object.entries(FILES)
    .filter(([path]) => path.split('/').at(-2) === tag)
    .sort(([a], [b]) => a.localeCompare(b, 'fr', { numeric: true }))
    .map(([path, src]) => {
      const file = path.split('/').at(-1) ?? ''
      const extra = GALLERY_DETAILS[`${tag}/${file}`] ?? {}
      const cutout = /\.png$/i.test(file)
      return {
        tag,
        src,
        alt: describe(file),
        bg: cutout ? CUTOUT_BG[cutouts++ % CUTOUT_BG.length] : undefined,
        ...extra,
      }
    })
}

const LISTS = GALLERY_TAGS.map(byTag)

/** Every photo, the folders taken in turn so "Tout" is mixed. */
export const GALLERY: Array<Shot & { tag: GalleryTag }> = Array.from(
  { length: Math.max(...LISTS.map((l) => l.length)) },
  (_, i) => LISTS.map((l) => l.at(i)).filter((s) => s !== undefined),
).flat()

/* ------------------------------------------------------------------ */
/* A few photos from one folder, in a shuffled order (menu page)       */
/* ------------------------------------------------------------------ */

// Small seeded random generator: the same seed gives the same order, so
// the server and the browser pick the same photos.
const seeded = (text: string) => {
  let h = 2166136261
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), h | 1)
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61)
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * `count` photos from a gallery folder, shuffled. The pick changes every
 * day (not on every visit, so the page doesn't flash while loading).
 */
export function pickShots(tag: GalleryTag, count: number): Array<Shot> {
  const day = new Date().toISOString().slice(0, 10)
  const random = seeded(`${tag}-${day}`)
  const list = [...LISTS[GALLERY_TAGS.indexOf(tag)]]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list.slice(0, count)
}
