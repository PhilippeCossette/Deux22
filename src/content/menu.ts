import drinkCut from '#/assets/stickers/cocktail-rouge.webp?photo'
import drink from '#/assets/menu/luchador-qui-sert-une-biere.webp?photo'
import shopCut from '#/assets/stickers/t-shirt-marine.webp?photo'
import shop from '#/assets/menu/t-shirts-sur-un-mur-de-briques.webp?photo'
import tacosCut from '#/assets/stickers/tostada.webp?photo'
import tacos from '#/assets/menu/luchadors-qui-partagent-des-tacos.webp?photo'
import type { Shot } from '#/components/menu/Gallery'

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

/** Photo strip under the menu. `bg` is the colour behind a cut-out. */
export const MENU_SHOTS: Array<Shot> = [
  { src: tacos, alt: 'Tacos partagés entre luchadors masqués' },
  { src: drink, alt: 'Luchador servant une bière au comptoir' },
  { src: shop, alt: 'T-shirts Deux22 sur le mur de briques' },
  { src: drinkCut, alt: 'Cocktail rouge à la lime', bg: 'bg-sun-300' },
  { src: shopCut, alt: 'T-shirt Deux22', bg: 'bg-luchador' },
  { src: tacosCut, alt: 'Un taco garni', bg: 'bg-chili' },
]
