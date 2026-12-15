/* Where Deux22 is: used by the map, the directions links and the footer. */

export const ADDRESS = {
  street: '222, rue Saint-Joseph Est',
  city: 'Québec (Québec)',
  postal: 'G1K 3A9',
  area: 'Quartier St-Roch',
  lat: 46.813116,
  lng: -71.228254,
}

/** Phone (as listed on RestoQuébec): check it's still current */
export const PHONE = { label: '(581) 742-5222', href: 'tel:+15817425222' }

/** Contact email (the contact section hides the row if set to null) */
export const EMAIL: string | null = 'boutique@deux22.com'

const query = encodeURIComponent(
  `Deux22, ${ADDRESS.street}, Québec, QC ${ADDRESS.postal}`,
)

/** Opens directions in Google Maps (Apple Maps users get it in the browser). */
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${query}`

/** Opens the place in Google Maps. */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${query}`
