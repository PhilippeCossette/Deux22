import { words } from '#/components/motion/primitives'
import type { Token } from '#/components/motion/primitives'

import type { Photo } from '#/lib/photo'
import conceptPhoto from '#/assets/explore/le-concept.webp?photo'
import teamPhoto from '#/assets/explore/l-equipe.webp?photo'
import placePhoto from '#/assets/explore/la-place.webp?photo'
import spotBar from '#/assets/la-place/bar.webp?photo'
import spotShop from '#/assets/la-place/boutique.webp?photo'
import spotTable from '#/assets/la-place/table.webp?photo'
import spotTerrasse from '#/assets/la-place/terrasse.webp?photo'

/* All the "about" copy in one place. */

/** Le concept: the lead sentence, with the three passions highlighted. */
export const CONCEPT_STATEMENT: Array<Token> = [
  ...words(
    'Le Deux22, c’est un concept 3 en 1 qui fusionne les passions de quatre joyeux entrepreneurs :',
  ),
  { w: 'la bonne bouffe', hl: 'bg-chili' },
  { w: ',', glue: true },
  { w: 'les voyages', hl: 'bg-sun-300' },
  { w: 'et' },
  { w: 'le style', hl: 'bg-luchador' },
  { w: '.', glue: true },
]

export const CONCEPT_ADDRESS =
  'On retrouve donc à une même adresse un menu d’inspiration mexicaine, un bar de quartier et une boutique de vêtements et accessoires dans une ambiance décontractée et accessible.'

export const CONCEPT_HISTORY =
  'Le Deux22, qui a ouvert ses portes en 2015, a vu son concept évoluer au fil des opportunités tout en maintenant son authenticité avec son concept unique.'

export const MISSION =
  'La mission de la place : rassembler les gens et les cultures autour de ces passions tout en respectant l’esprit du quartier.'

export const FAMILY =
  'Le Deux22 fait partie de la famille de Boutique Séraphin et de Boutique Schü’z, deux adresses incontournables de la mode à Québec depuis respectivement 1996 et 2006.'

export const FAMILY_TIMELINE = [
  { year: 1996, name: 'Boutique Séraphin' },
  { year: 2006, name: 'Boutique Schü’z' },
  { year: 2015, name: 'Le Deux22' },
]

/* L'équipe */

export const TEAM_LEAD: Array<Token> = [
  ...words('Le Deux22, c’est avant tout une équipe'),
  { w: 'tissée serrée', hl: 'bg-sun-300' },
  { w: '.', glue: true },
]

export const TEAM_ROLES = [
  'Musiciens',
  'DJs',
  'Skaters',
  'Gamers',
  'Danseurs',
  'Rappeurs',
  'Stylistes',
  'Cuisiniers',
  'Voyageurs',
  'Entrepreneurs',
]

export const TEAM_BODY =
  'Des musiciens, DJs, skaters, gamers, danseurs, rappeurs, stylistes, cuisiniers, voyageurs, entrepreneurs… rassemblés pour former une famille d’employés qui prend plaisir à rendre l’expérience Deux22 exceptionnelle.'

export const TEAM_CLOSING: Array<Token> = [
  ...words('Avant tout et surtout, c’est'),
  { w: 'du monde qui aime le monde', hl: 'bg-luchador' },
  { w: '.', glue: true },
]

/* La place */

export const PLACE_LEAD: Array<Token> = [
  ...words('Le Deux22 est situé en plein cœur de l’effervescent quartier'),
  { w: 'St-Roch', hl: 'bg-chili' },
  { w: 'à Québec.' },
]

export const PLACE_BODY =
  'Le local à aire ouverte permet de siroter un drink au comptoir du bar, de manger entre amis aux tables bistro ou de magasiner un verre à la main. Une terrasse intérieure fait également le bonheur des habitués de la place.'

/* ------------------------------------------------------------------ */
/* Photo cards linking the about pages (shown at the bottom of them)   */
/* ------------------------------------------------------------------ */

export type PageKey = 'concept' | 'equipe' | 'place'

export const ABOUT_PAGES: Array<{
  key: PageKey
  to: '/a-propos' | '/equipe' | '/la-place'
  title: string
  line: string
  fill: string
  /** Full-bleed background photo */
  img: Photo
  /** object-position, to keep the subject in frame */
  imgPos: string
}> = [
  {
    key: 'concept',
    to: '/a-propos',
    title: 'Le concept',
    line: '3 en 1 depuis 2015',
    fill: 'bg-sun-300',
    img: conceptPhoto,
    imgPos: 'object-[50%_40%]',
  },
  {
    key: 'equipe',
    to: '/equipe',
    title: "L'équipe",
    line: 'Du monde qui aime le monde',
    fill: 'bg-chili',
    img: teamPhoto,
    imgPos: 'object-[50%_30%]',
  },
  {
    key: 'place',
    to: '/la-place',
    title: 'La place',
    line: 'En plein cœur de St-Roch',
    fill: 'bg-luchador',
    img: placePhoto,
    imgPos: 'object-[50%_35%]',
  },
]

/* ------------------------------------------------------------------ */
/* La place: the four spots of the open-plan space                     */
/* ------------------------------------------------------------------ */

export const PLACE_SPOTS = [
  {
    title: 'Le bar',
    line: 'Siroter un drink au comptoir du bar.',
    fill: 'bg-sun-300',
    img: spotBar,
    imgPos: 'object-[50%_35%]',
  },
  {
    title: 'Les tables bistro',
    line: 'Manger entre amis aux tables bistro.',
    fill: 'bg-chili',
    img: spotTable,
    imgPos: 'object-[50%_45%]',
  },
  {
    title: 'La boutique',
    line: 'Magasiner un verre à la main.',
    fill: 'bg-luchador',
    img: spotShop,
    imgPos: 'object-[50%_35%]',
  },
  {
    title: 'La terrasse intérieure',
    line: 'Le bonheur des habitués de la place.',
    fill: 'bg-lime',
    img: spotTerrasse,
    imgPos: 'object-[50%_75%]',
  },
]
