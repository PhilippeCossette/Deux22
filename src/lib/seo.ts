import { PAGE_SEO, SITE } from '#/content/seo'
import type { PageSeo } from '#/content/seo'
import {
  ADDRESS,
  BOOKING_URL,
  EMAIL,
  HOURS_WEEK,
  PHONE,
} from '#/content/location'
import { FOOTER_SOCIALS } from '#/content/footer'

/**
 * A route's head: title, description, the social (Open Graph) versions and
 * the canonical address. `path` is the page's address, e.g. '/menu?carte=bar'.
 */
export function seo(page: PageSeo, path: string) {
  const title =
    page === PAGE_SEO.home ? page.title : `${page.title} · ${SITE.name}`
  const url = SITE.url + path
  return {
    meta: [
      { title },
      { name: 'description', content: page.description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: page.description },
      { property: 'og:url', content: url },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: page.description },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

/** Meta shared by every page (a page's own `seo()` overrides the text). */
export const DEFAULT_META = [
  { charSet: 'utf-8' },
  { name: 'viewport', content: 'width=device-width, initial-scale=1' },
  { name: 'theme-color', content: '#ffda48' },
  { property: 'og:site_name', content: SITE.name },
  { property: 'og:locale', content: SITE.locale },
  { property: 'og:type', content: 'website' },
  { property: 'og:image', content: SITE.url + SITE.ogImage },
  { property: 'og:image:width', content: '1200' },
  { property: 'og:image:height', content: '630' },
  { property: 'og:image:alt', content: SITE.ogImageAlt },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:image', content: SITE.url + SITE.ogImage },
]

const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]
// 25 -> "01:00" (past midnight)
const time = (h: number) => `${String(h % 24).padStart(2, '0')}:00`

/**
 * Structured data (schema.org) describing the business: lets Google, maps
 * and AI assistants answer "where / when / what" about Deux22 correctly.
 * Built from the content files, so it stays in step with the site.
 */
export const BUSINESS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': ['BarOrPub', 'Restaurant'],
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  description: PAGE_SEO.home.description,
  url: SITE.url,
  image: SITE.url + SITE.ogImage,
  logo: `${SITE.url}/icon-512.png`,
  telephone: PHONE.href.replace('tel:', ''),
  ...(EMAIL ? { email: EMAIL } : {}),
  foundingDate: '2015',
  servesCuisine: ['Mexicaine', 'Cuisine de rue'],
  priceRange: '$$',
  acceptsReservations: true,
  hasMenu: `${SITE.url}/menu`,
  potentialAction: {
    '@type': 'ReserveAction',
    target: BOOKING_URL,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: ADDRESS.street,
    addressLocality: 'Québec',
    addressRegion: 'QC',
    postalCode: ADDRESS.postal,
    addressCountry: 'CA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: ADDRESS.lat,
    longitude: ADDRESS.lng,
  },
  openingHoursSpecification: HOURS_WEEK.map((h, day) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: DAYS[day],
    opens: time(h.open),
    closes: time(h.close),
  })),
  sameAs: FOOTER_SOCIALS.map((s) => s.href),
}
