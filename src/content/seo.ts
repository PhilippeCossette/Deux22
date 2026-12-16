import { MENU } from '#/content/drinks'

/*
 * What Google, social networks and AI assistants show for each page: the
 * title (browser tab and search result) and a short description (about
 * 150 characters). The share image is public/og-image.jpg (1200 x 630).
 */

export const SITE = {
  name: 'Deux22',
  /** The live address (no slash at the end), used in share cards and
   * search results. Set automatically at build time from the Vercel
   * domain, see vite.config.ts; to force one, set SITE_URL on Vercel. */
  url: import.meta.env.VITE_SITE_URL as string,
  /** False on Vercel preview deployments: kept out of search results */
  indexable: import.meta.env.VITE_INDEXABLE as boolean,
  /** Short line used in the home page title */
  tagline: 'Bar, bouffe mexicaine & boutique à Québec',
  ogImage: '/og-image.jpg',
  ogImageAlt:
    'Le logo soleil Deux22 sur le comptoir du bar, avec vue sur la rue Saint-Joseph',
  locale: 'fr_CA',
}

const hh = MENU.happyHour
const hour = (t: string) => `${parseInt(t)} h`

export type PageSeo = { title: string; description: string }

export const PAGE_SEO = {
  home: {
    title: `${SITE.name} · ${SITE.tagline}`,
    description:
      'Bar de quartier, cuisine mexicaine de rue et boutique sous un même toit, en plein cœur de Saint-Roch à Québec. Ouvert tous les jours dès 11 h.',
  },
  menuBouffe: {
    title: 'Menu bouffe',
    description:
      'Tacos, burritos, nachos, quesadillas, ceviche et autres classiques de la cuisine mexicaine de rue. Le menu bouffe du Deux22, à Saint-Roch.',
  },
  menuBar: {
    title: 'Menu bar',
    description: `Mezcal, tequila, cocktails et bières. Happy hour ${hh.days} de ${hour(hh.start)} à ${hour(hh.end)} : ${hh.discountPercent} % de rabais sur tout ce qui se boit.`,
  },
  concept: {
    title: 'Le concept',
    description:
      'Un concept 3 en 1 depuis 2015 : bouffe d’inspiration mexicaine, bar de quartier et boutique de vêtements, une affaire de famille à Québec.',
  },
  equipe: {
    title: 'L’équipe',
    description:
      'Rencontrez la famille Deux22 : du monde qui aime le monde, en cuisine, derrière le bar et en boutique, dans le quartier Saint-Roch.',
  },
  place: {
    title: 'La place',
    description:
      'Bar, tables bistro, boutique et terrasse intérieure : le Deux22 vous attend au 222, rue Saint-Joseph Est, dans le quartier Saint-Roch à Québec.',
  },
  galerie: {
    title: 'Galerie',
    description:
      'Photos du Deux22 : l’ambiance, le bar, la bouffe et la boutique, en plein cœur de Saint-Roch à Québec.',
  },
  boutique: {
    title: 'La boutique',
    description:
      'T-shirts, hoodies, casquettes et accessoires Deux22, à magasiner sur place un verre à la main, au 222, rue Saint-Joseph Est à Québec.',
  },
  privacy: {
    title: 'Confidentialité',
    description:
      'Comment le site du Deux22 traite vos renseignements personnels : ce qui est recueilli, les services externes utilisés et vos droits.',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'Cette page n’existe pas ou a déménagé.',
  },
} satisfies Record<string, PageSeo>
