import { CONCEPT_ADDRESS } from '#/content/about'
import { MENU } from '#/content/drinks'
import type { MenuCategory, MenuItem } from '#/content/drinks'
import { FOOD } from '#/content/food'
import { FOOTER_SOCIALS } from '#/content/footer'
import {
  ADDRESS,
  BOOKING_URL,
  EMAIL,
  HOURS_NOTES,
  HOURS_WEEK,
  PHONE,
} from '#/content/location'
import { DRINK, HAPPY_HOUR, TACO_TUESDAY } from '#/content/promos'
import { PAGE_SEO, SITE } from '#/content/seo'

const DAYS = [
  'dimanche',
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
]
const h = (n: number) => `${n % 24} h`
const money = (n: number) => `${n.toFixed(2).replace('.', ',')} $`

const price = (item: MenuItem) => {
  if (item.variants?.length)
    return item.variants.map((v) => `${v.label} ${money(v.price)}`).join(', ')
  if (item.price === null) return item.priceNote ?? 'prix du marché'
  return item.price === undefined ? '' : money(item.price)
}

const menu = (categories: Array<MenuCategory>) =>
  categories
    .map(
      (c) =>
        `### ${c.name}\n` +
        c.items
          .map((i) => {
            const name = [i.name, i.brand && `(${i.brand})`]
              .filter(Boolean)
              .join(' ')
            const p = price(i)
            return `- ${name}${p ? ` : ${p}` : ''}${i.description ? `. ${i.description}` : ''}`
          })
          .join('\n'),
    )
    .join('\n\n')

/**
 * /llms.txt: the site in plain text, for AI assistants (see llmstxt.org).
 * Built from the content files, so it always matches the site.
 */
export function llmsTxt() {
  const hh = MENU.happyHour
  const promos = [
    TACO_TUESDAY &&
      `- ${TACO_TUESDAY.title} (${TACO_TUESDAY.label.toLowerCase()}) : ${TACO_TUESDAY.price} ${TACO_TUESDAY.unit.replace(/\.$/, '')}. ${TACO_TUESDAY.text}`,
    HAPPY_HOUR &&
      `- ${HAPPY_HOUR.title} (${HAPPY_HOUR.label.toLowerCase()}, de ${h(HAPPY_HOUR.from)} à ${h(HAPPY_HOUR.to)}) : ${HAPPY_HOUR.deal}`,
    DRINK && `- ${DRINK.label} : ${DRINK.name}. ${DRINK.text}`,
  ].filter(Boolean)

  return `# ${SITE.name}

> ${PAGE_SEO.home.description}

${CONCEPT_ADDRESS.replace('On retrouve donc', 'On retrouve')}

## Infos pratiques

- Adresse : ${ADDRESS.street}, ${ADDRESS.city} ${ADDRESS.postal}, Canada (${ADDRESS.area})
- Téléphone : ${PHONE.label}
${EMAIL ? `- Courriel : ${EMAIL}\n` : ''}- Réservations : ${BOOKING_URL}
- Ouvert depuis 2015
${FOOTER_SOCIALS.map((s) => `- ${s.label} : ${s.href}`).join('\n')}

## Heures d’ouverture

${HOURS_WEEK.map((d, i) => `- ${DAYS[i]} : ${h(d.open)} à ${h(d.close)}`).join('\n')}
${HOURS_NOTES.map((n) => `- ${n}`).join('\n')}

## Promos

${promos.join('\n')}

## Pages

- [Accueil](${SITE.url}/) : ${PAGE_SEO.home.description}
- [Menu bouffe](${SITE.url}/menu) : ${PAGE_SEO.menuBouffe.description}
- [Menu bar](${SITE.url}/menu?carte=bar) : ${PAGE_SEO.menuBar.description}
- [Le concept](${SITE.url}/a-propos) : ${PAGE_SEO.concept.description}
- [L’équipe](${SITE.url}/equipe) : ${PAGE_SEO.equipe.description}
- [La place](${SITE.url}/la-place) : ${PAGE_SEO.place.description}
- [Galerie](${SITE.url}/galerie) : ${PAGE_SEO.galerie.description}
- [La boutique](${SITE.url}/galerie?filtre=boutique) : ${PAGE_SEO.boutique.description}

## Menu bouffe (prix en $ CA)

${menu(FOOD.categories)}

## Menu bar (prix en $ CA)

Happy hour ${hh.days}, de ${h(parseInt(hh.start))} à ${h(parseInt(hh.end))} : ${hh.discountPercent} % de rabais sur tout ce qui se boit.

${menu(MENU.categories)}
`
}
