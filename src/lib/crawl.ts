import { SITE } from '#/content/seo'

/** Pages listed in the sitemap (for search engines) */
const PAGES: Array<{ path: string; priority: number }> = [
  { path: '/', priority: 1 },
  { path: '/menu', priority: 0.9 },
  { path: '/menu?carte=bar', priority: 0.9 },
  { path: '/a-propos', priority: 0.7 },
  { path: '/equipe', priority: 0.6 },
  { path: '/la-place', priority: 0.8 },
  { path: '/galerie', priority: 0.6 },
  { path: '/galerie?filtre=boutique', priority: 0.7 },
  { path: '/confidentialite', priority: 0.2 },
]

const xml = (s: string) => s.replace(/&/g, '&amp;')

export function sitemapXml() {
  const urls = PAGES.map(
    (p) =>
      `  <url><loc>${xml(SITE.url + p.path)}</loc><priority>${p.priority.toFixed(1)}</priority></url>`,
  ).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

export function robotsTxt() {
  // Preview deployments stay out of search results
  if (!SITE.indexable) return 'User-agent: *\nDisallow: /\n'
  return `# Search engines and AI assistants are welcome: the more of them know
# the hours and the address, the better.
User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`
}
