import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { Suspense } from 'react'

import appCss from '../styles.css?url'
import { SmoothScroll } from '#/components/SmoothScroll'
import { SiteNav } from '#/components/nav/SiteNav'
import { SiteFooter } from '#/components/footer/SiteFooter'
import { NotFound } from '#/components/page/NotFound'
import { BUSINESS_JSON_LD, DEFAULT_META, seo } from '#/lib/seo'
import { PAGE_SEO, SITE } from '#/content/seo'

export const Route = createRootRoute({
  head: ({ matches }) => {
    // Home text by default; each page's head() replaces it. An unknown
    // address matches no page (only this root): that's the 404.
    const notFound = matches.length < 2
    const page = notFound
      ? seo(PAGE_SEO.notFound, '/404')
      : seo(PAGE_SEO.home, '/')
    return {
      meta: [
        ...DEFAULT_META,
        ...page.meta,
        // The 404 and preview deployments stay out of search results
        ...(notFound || !SITE.indexable
          ? [{ name: 'robots', content: 'noindex' }]
          : []),
      ],
      links: [
        { rel: 'stylesheet', href: appCss },
        // Fonts: fetched early so the text doesn't jump when they arrive
        ...['/fonts/deux.ttf', '/fonts/satoshi-variable.woff2'].map((href) => ({
          rel: 'preload',
          href,
          as: 'font',
          crossOrigin: 'anonymous' as const,
        })),
        // Icons, in /public
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32',
          href: '/favicon-32x32.png',
        },
        {
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16',
          href: '/favicon-16x16.png',
        },
        {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(BUSINESS_JSON_LD),
        },
      ],
    }
  },
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA">
      <head>
        <HeadContent />
      </head>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React hydrates */}
      <body suppressHydrationWarning>
        {/* Keyboard users: jump past the navigation (shows on Tab) */}
        <a
          href="#contenu"
          className="bg-ink text-cream sr-only z-100 rounded-full px-5 py-3 font-bold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Passer au contenu
        </a>
        <SmoothScroll>
          {/* Each Suspense boundary hydrates on its own, so the page stays
              responsive while it starts up (lower Total Blocking Time) */}
          <Suspense>
            <SiteNav />
          </Suspense>
          <Suspense>{children}</Suspense>
          <Suspense>
            <SiteFooter />
          </Suspense>
        </SmoothScroll>
        {import.meta.env.DEV && (
          <TanStackDevtools
            config={{ position: 'bottom-right' }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        )}
        <Scripts />
      </body>
    </html>
  )
}
