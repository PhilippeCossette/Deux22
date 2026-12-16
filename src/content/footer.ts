/* Footer copy and links. */

import { ADDRESS } from '#/content/location'

export const FOOTER_INVITE = 'Viens faire un tour'

export const FOOTER_PLACE = [
  ADDRESS.street,
  `${ADDRESS.city} ${ADDRESS.postal}`,
]

// Also the gallery's "Regarde sur nos réseaux" buttons
export const FOOTER_SOCIALS = [
  {
    label: 'Instagram',
    handle: '@deux.22',
    href: 'https://instagram.com/deux.22',
  },
  { label: 'Facebook', handle: 'Deux22', href: 'https://facebook.com/deux22' },
]
