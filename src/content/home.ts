import { linkOptions } from '@tanstack/react-router'
import type { LinkOptions } from '@tanstack/react-router'

import tacos from '#/assets/stickers/tostada.webp'
import character from '#/assets/stickers/t-shirt-marine.webp'
import drink from '#/assets/stickers/cocktail-rouge.webp'

/* Home page: the three big "Bar / Bouffe / Boutique" rows under the hero.
 * (The promos below them are in promos.ts, the about text in about.ts.) */

export type Pillar = {
  word: string
  link: LinkOptions
  tagline: string
  /** Row fill on hover */
  fill: string
  /** Sticker that follows the cursor (a cut-out, transparent WebP/PNG) */
  sticker: string
  /** Sticker size and tilt */
  stickerClass: string
}

export const PILLARS: Array<Pillar> = [
  {
    word: 'Bar',
    link: linkOptions({ to: '/menu', search: { carte: 'bar' } }),
    tagline: 'Mezcal, cocktails & bières locales',
    fill: 'bg-sun-300',
    sticker: drink,
    stickerClass: 'w-56 -rotate-12',
  },
  {
    word: 'Bouffe',
    link: linkOptions({ to: '/menu', search: { carte: 'bouffe' } }),
    tagline: 'Tacos, ceviche & cuisine de rue',
    fill: 'bg-chili',
    sticker: tacos,
    stickerClass: 'w-80',
  },
  {
    word: 'Boutique',
    // the shop is the gallery's Boutique filter for now
    link: linkOptions({ to: '/galerie', search: { filtre: 'boutique' } }),
    tagline: 'Casquettes, t-shirts, hoodies & sacs',
    fill: 'bg-luchador',
    sticker: character,
    stickerClass: 'w-60',
  },
]
