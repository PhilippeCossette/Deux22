import { BOOKING_URL, DIRECTIONS_URL } from '#/content/location'

/* Site navigation: the links shown in the nav bar, the mobile menu and the
 * footer. A link with `sub` opens a dropdown (desktop) or swaps the list
 * for its sub-links (mobile). */

export type NavPath =
  '/' | '/menu' | '/a-propos' | '/equipe' | '/la-place' | '/galerie'

export type NavSubLink = {
  to: NavPath
  /** For /menu: which carte to open */
  carte?: 'bouffe' | 'bar'
  label: string
  blurb: string
  /** Card colour in the desktop dropdown */
  fill: string
}

export type NavLink = {
  to: NavPath
  /** For /galerie: open it on this filter */
  filtre?: 'boutique'
  label: string
  sub?: Array<NavSubLink>
}

// The two cartes of /menu
export const NAV_MENU_CARTES: Array<NavSubLink> = [
  {
    to: '/menu',
    carte: 'bouffe',
    label: 'La bouffe',
    blurb: 'Cuisine mexicaine de rue',
    fill: 'bg-chili',
  },
  {
    to: '/menu',
    carte: 'bar',
    label: 'Le bar',
    blurb: 'Bières, mezcal, tequila & cocktails',
    fill: 'bg-sun-300',
  },
]

// The pages about the place, grouped under "À propos"
export const NAV_ABOUT: Array<NavSubLink> = [
  {
    to: '/a-propos',
    label: 'Le concept',
    blurb: '3 en 1 depuis 2015',
    fill: 'bg-sun-300',
  },
  {
    to: '/equipe',
    label: 'L’équipe',
    blurb: 'Du monde qui aime le monde',
    fill: 'bg-chili',
  },
  {
    to: '/la-place',
    label: 'La place',
    blurb: 'En plein cœur de St-Roch',
    fill: 'bg-luchador',
  },
]

export const NAV_LINKS: Array<NavLink> = [
  { to: '/', label: 'Accueil' },
  { to: '/menu', label: 'Le menu', sub: NAV_MENU_CARTES },
  { to: '/a-propos', label: 'À propos', sub: NAV_ABOUT },
  // The shop is the gallery's Boutique filter for now
  { to: '/galerie', filtre: 'boutique', label: 'La boutique' },
  { to: '/galerie', label: 'Galerie' },
]

/** Is this top link the current page (or the parent of it)? `filtre` is
 * the gallery's filter: La boutique and Galerie share /galerie. */
export const isCurrent = (
  l: NavLink,
  pathname: string,
  filtre: string | undefined,
) =>
  l.to === '/'
    ? pathname === '/'
    : l.sub
      ? l.sub.some((s) => pathname.startsWith(s.to))
      : l.to === '/galerie'
        ? pathname === '/galerie' &&
          (l.filtre ? filtre === l.filtre : filtre !== 'boutique')
        : pathname.startsWith(l.to)

/** Is this sub-link the page being shown? */
export const isSubCurrent = (
  s: NavSubLink,
  pathname: string,
  carte: string | undefined,
) => pathname === s.to && (!s.carte || (carte ?? 'bouffe') === s.carte)

// Reservations on Libro (also the footer's and the home banner's button)
export const NAV_CTA = { label: 'Réserver', href: BOOKING_URL }

// Directions to the bar (see location.ts)
export const NAV_DIRECTIONS = DIRECTIONS_URL
