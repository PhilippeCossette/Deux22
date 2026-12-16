import type { GalleryTag } from '#/content/gallery'

/* The /menu page around the lists. The dishes are in food.ts, the drinks
 * (and happy hour) in drinks.ts. */

export type Carte = 'bouffe' | 'bar'

/** Hero title and subtitle for each menu */
export const MENU_HEROES: Record<Carte, { title: string; subtitle: string }> = {
  bouffe: { title: 'La bouffe', subtitle: 'Cuisine mexicaine de rue' },
  bar: { title: 'Le bar', subtitle: 'Bières, mezcal, tequila & cocktails' },
}

/** The Bouffe / Bar switch */
export const MENU_TABS: Array<{ key: Carte; label: string; fill: string }> = [
  { key: 'bouffe', label: 'Bouffe', fill: 'bg-chili' },
  { key: 'bar', label: 'Bar', fill: 'bg-sun-300' },
]

/**
 * "En images" under each menu: photos picked from a gallery folder
 * (src/assets/gallery/<folder>/), shuffled, a new pick every day.
 */
export const MENU_GALLERY: Record<
  Carte,
  { folder: GalleryTag; count: number; text: string }
> = {
  bouffe: {
    folder: 'bouffe',
    count: 10,
    text: 'Un aperçu de ce qui sort de la cuisine.',
  },
  bar: {
    folder: 'bar',
    count: 10,
    text: 'Un aperçu de ce qui se passe au comptoir.',
  },
}
