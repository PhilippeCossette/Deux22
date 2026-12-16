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

/** Reservations, on Libro (opens in a new tab) */
export const BOOKING_URL =
  'https://booking.libroreserve.com/2404e85debeb058/QC016221592349/seat'

/** Contact email (the contact section hides the row if set to null) */
export const EMAIL: string | null = 'boutique@deux22.com'

const query = encodeURIComponent(
  `Deux22, ${ADDRESS.street}, Québec, QC ${ADDRESS.postal}`,
)

/** Opens directions in Google Maps (Apple Maps users get it in the browser). */
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${query}`

/** Opens the place in Google Maps. */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${query}`

/* Opening hours (as on Google). Hours of the day: 11 = 11 h, and past
 * midnight keeps counting: 25 = 1 h, 27 = 3 h the next morning. The
 * home page's hours card shows the week from them and works out "Ouvert /
 * Fermé" in Québec time. */

/** Sunday first (0 = dimanche … 6 = samedi), like JavaScript's getDay() */
export const HOURS_WEEK: Array<{ open: number; close: number }> = [
  { open: 11, close: 25 }, // dimanche
  { open: 11, close: 25 }, // lundi
  { open: 11, close: 25 }, // mardi
  { open: 11, close: 25 }, // mercredi
  { open: 11, close: 27 }, // jeudi
  { open: 11, close: 27 }, // vendredi
  { open: 11, close: 27 }, // samedi
]

/** Days that differ from the usual hours, by month and day. `close: null`
 * means closed all day (the night before still ends as usual). */
export const HOURS_EXCEPTIONS: Array<{
  month: number
  day: number
  close: number | null
}> = [
  { month: 12, day: 24, close: 16 },
  { month: 12, day: 25, close: null },
  { month: 1, day: 1, close: null },
]

/** The exceptions as worded on the site (keep in step with the list above) */
export const HOURS_NOTES = [
  'Fermeture à 16 h le 24 décembre',
  'Fermé les 25 décembre et 1er janvier',
]
