import { createFileRoute } from '@tanstack/react-router'

import { sitemapXml } from '#/lib/crawl'

// Built from the site's address (see vite.config.ts): /sitemap.xml
export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(sitemapXml(), {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        }),
    },
  },
})
