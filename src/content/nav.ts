import { DIRECTIONS_URL } from '#/content/location'

/* Site navigation: the links shown in the nav bar and the mobile menu. */

export type NavLink = {
  to: '/' | '/menu' | '/a-propos' | '/equipe' | '/la-place'
  label: string
}

export const NAV_LINKS: Array<NavLink> = [
  { to: '/', label: 'Accueil' },
  { to: '/menu', label: 'Le menu' },
  { to: '/a-propos', label: 'Le concept' },
  { to: '/equipe', label: 'L’équipe' },
  { to: '/la-place', label: 'La place' },
]

// The two cartes of /menu, shown in the "Le menu" dropdown (desktop) and
// sub-menu (mobile)
export const NAV_MENU_CARTES = [
  { carte: 'bouffe', label: 'La bouffe', blurb: 'Cuisine mexicaine de rue' },
  {
    carte: 'bar',
    label: 'Le bar',
    blurb: 'Bières, mezcal, tequila & cocktails',
  },
] as const

// Placeholder link until reservations are set up (same as the home banner)
export const NAV_CTA = { label: 'Réserver', href: '#reserver' }

// Directions to the bar (see location.ts)
export const NAV_DIRECTIONS = DIRECTIONS_URL
