/* Footer copy and links. */

import { ADDRESS } from '#/content/location'

export const FOOTER_INVITE = 'Viens faire un tour'

export const FOOTER_PLACE = [
  ADDRESS.street,
  `${ADDRESS.city} ${ADDRESS.postal}`,
]

// TODO: put the real profile URLs
export const FOOTER_SOCIALS = [
  { label: 'Instagram', href: '#' },
  { label: 'Facebook', href: '#' },
]
