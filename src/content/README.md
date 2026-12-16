# Site content

All the site's text, prices, hours and photos are edited here, with no
component code to touch. Each file starts with a comment explaining what it
controls. After a change, the site updates by itself in `npm run dev`.

## Which file for what

| To change…                                                                    | File          |
| ----------------------------------------------------------------------------- | ------------- |
| Address, phone, email, booking link, **opening hours**, holiday exceptions    | `location.ts` |
| The **food** menu (dishes, prices, proteins, toppings)                        | `food.ts`     |
| The **bar** menu (drinks, prices) and the **happy hour** (times, %)           | `drinks.ts`   |
| Home **promos**: Mardi tacos, happy hour photo, cocktail du moment            | `promos.ts`   |
| Home: the three big rows "Bar / Bouffe / Boutique"                            | `home.ts`     |
| About text: concept, team, the place, and the photo cards linking those pages | `about.ts`    |
| Menu page: hero titles, Bouffe/Bar switch, how many "En images" photos        | `menu.ts`     |
| Gallery photo details (captions, prices shown in the viewer)                  | `gallery.ts`  |
| Scrolling bands under the heroes                                              | `banners.ts`  |
| Navigation links (top bar, mobile menu)                                       | `nav.ts`      |
| Privacy page (/confidentialite): text, contact, update date                   | `privacy.ts`  |
| Footer and social networks (Instagram, Facebook)                              | `footer.ts`   |
| **Google / sharing**: page titles, descriptions, site address                 | `seo.ts`      |

Happy hour is set **only** in `drinks.ts`: the home promo, the menu band,
the Google descriptions and `/llms.txt` read it from there.

## Photos

Photos live in `src/assets/`, one folder per use. Names are in French, in
lower case with dashes (`mardi-tacos.webp`). WebP is preferred; JPG works too.
Add each photo once, at the size below: the build makes the smaller
versions (400 and 800 px) by itself, and phones download those.

| Folder                    | Use                                                                     | Minimum size |
| ------------------------- | ----------------------------------------------------------------------- | ------------ |
| `gallery/<filter>/`       | Gallery (`ambiance`, `bar`, `bouffe`, `boutique`)                       | 1200 px wide |
| `promos/`                 | Home promo cards (4:5 portrait)                                         | 1200 × 1500  |
| `la-place/`               | The four spots on /la-place                                             | 1240 px wide |
| `explore/`                | Photo cards for concept / team / place                                  | 1000 px wide |
| `equipe/`                 | Wide photo above "Bienvenue au Deux22!" (16:9)                          | 2048 × 1152  |
| `stickers/`               | Cut-outs on a transparent background                                    | 1000 px wide |
| `illustrations/`, `hero/` | Luchador drawings (do not resize: their position is measured in pixels) | —            |

**Gallery:** just drop a photo into the right folder and it appears. The
file name becomes the description read by screen readers and Google:
`03-margarita-au-piment.webp` → "Margarita au piment". The number at the
front sets the order. The menu page also shows 10 photos from `bouffe/`
(food menu) or `bar/` (drinks menu), a new pick every day. A `.png` is treated as a cut-out (coloured
background).

## In `/public`

- `og-image.jpg`: the image shown when the site is shared (1200 × 630).
- `favicon-*.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`:
  icons (browser tab, phone home screen).

`/llms.txt` (a summary of the site for AI assistants), `/sitemap.xml`,
`/robots.txt` and the Google structured data (hours, address, menu) are
generated automatically from the files above: nothing to maintain. A new
page goes in the sitemap list in `src/lib/crawl.ts`.

The site address used in share cards and the sitemap is set by itself from
the Vercel domain (see `vite.config.ts`). Vercel preview links are kept out
of Google.
