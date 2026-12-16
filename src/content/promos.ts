/*
 * Home page "Promos" section: three promos (photo, text under it). Edit this
 * file when the client asks for a change: no code to touch. Set any of
 * them to null to hide its card (the others fill the row).
 *
 * Photos go in src/assets/promos/ (WebP or JPG, 1200 x 1500 px, 4:5 portrait
 * like an Instagram post).
 */

import type { Photo } from '#/lib/photo'
import taco from '#/assets/promos/mardi-tacos.webp?photo'
import happyHour from '#/assets/promos/happy-hour.webp?photo'
import espressoGalliano from '#/assets/promos/espresso-galliano.webp?photo'
import { MENU } from '#/content/drinks'

// Happy hour times and discount come from the bar menu (drinks.ts), so
// the home page and /menu always agree.
const hh = MENU.happyHour

/** Taco Tuesday: the photo, then the title with the price on its right. */
export const TACO_TUESDAY: {
  /** When it runs, under the title ("Tous les mardis") */
  label: string
  title: string
  /** Price ("5 $") and what it's for ("/ un."), right of the title */
  price: string
  unit: string
  /** One line under the title */
  text: string
  photo: Photo
  /** Describes the photo, for screen readers */
  alt: string
} | null = {
  label: 'Tous les mardis',
  title: 'Mardi tacos',
  price: '5 $',
  unit: '/ un.',
  text: 'Le meilleur jour de la semaine pour goûter nos tacos.',
  photo: taco,
  alt: 'Taco sur une assiette bleue émaillée, oignon et coriandre',
}

/** Happy hour: the photo, then the title with the hours on its right,
 * and the deal under. The hours and % are set in drinks.ts. */
export const HAPPY_HOUR: {
  /** When it runs, under the title ("Tous les mardis") */
  label: string
  title: string
  from: number
  to: number
  /** One line under the title */
  deal: string
  photo: Photo
  /** Describes the photo, for screen readers */
  alt: string
} | null = {
  label: 'Tous les jours',
  title: 'Happy hour',
  from: parseInt(hh.start),
  to: parseInt(hh.end),
  deal: `${hh.discountPercent} % de rabais sur tout ce qui se boit.`,
  photo: happyHour,
  alt: 'Cocktail au rebord épicé avec un macaron jaune « Happy hour Deux22 », 15 h – 18 h',
}

/** The cocktail du moment: swap it each month. */
export const DRINK: {
  label: string
  name: string
  text: string
  photo: Photo
  /** Describes the photo, for screen readers */
  alt: string
} | null = {
  label: 'Cocktail du moment',
  name: 'Espresso Galliano',
  text: 'Café, Galliano et une touche de liqueur d’orange.',
  photo: espressoGalliano,
  alt: 'Espresso Galliano mousseux dans un verre taillé, zeste d’orange, devant des bouteilles du bar',
}
