import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { MotionConfig, motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import { Suspense, useDeferredValue, useRef } from 'react'

import { Gallery } from '#/components/menu/Gallery'
import { MenuBoard } from '#/components/menu/MenuBoard'
import { FadeUp, RiseTitle } from '#/components/motion/primitives'
import { ExploreLinks } from '#/components/page/ExploreLinks'
import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { MENU } from '#/content/drinks'
import { FOOD } from '#/content/food'
import { Flow } from '#/components/motion/Flow'

import { MENU_GALLERY, MENU_HEROES, MENU_TABS } from '#/content/menu'
import { pickShots } from '#/content/gallery'
import type { Carte } from '#/content/menu'
import { PAGE_SEO } from '#/content/seo'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/menu')({
  // ?carte=bar opens the drinks; anything else shows the food
  validateSearch: (search: Record<string, unknown>): { carte?: Carte } => ({
    carte:
      search.carte === 'bar' || search.carte === 'bouffe'
        ? search.carte
        : undefined,
  }),
  head: ({ match }) =>
    match.search.carte === 'bar'
      ? seo(PAGE_SEO.menuBar, '/menu?carte=bar')
      : seo(PAGE_SEO.menuBouffe, '/menu'),
  component: MenuPage,
})

// "15:00" -> "15h"
const hour = (t: string) => t.replace(/:00$/, 'h').replace(':', 'h')

function MenuPage() {
  const hh = MENU.happyHour
  const { carte = 'bouffe' } = Route.useSearch()
  const navigate = useNavigate({ from: '/menu' })
  const lenis = useLenis()
  const boardRef = useRef<HTMLDivElement>(null)
  // The list is big: rebuild it in the background so the hero's title
  // animation stays smooth when switching between Bouffe and Bar
  const boardCarte = useDeferredValue(carte)

  const choose = (next: Carte) => {
    if (next === carte) return
    void navigate({
      search: { carte: next },
      replace: true,
      resetScroll: false,
    })
    // If we were deep in the list, start the new menu from its top
    const el = boardRef.current
    if (el && el.getBoundingClientRect().top < 0) {
      if (lenis) lenis.scrollTo(el, { immediate: true })
      else el.scrollIntoView()
    }
  }

  const switcher = (
    <div
      role="group"
      aria-label="Choisir le menu"
      className="bg-ink/5 flex shrink-0 rounded-full p-1"
    >
      {MENU_TABS.map((c) => (
        <button
          key={c.key}
          type="button"
          aria-pressed={carte === c.key}
          onClick={() => choose(c.key)}
          className="text-ink relative rounded-full px-3 py-1.5 text-sm font-bold md:px-5 md:text-base"
        >
          {carte === c.key && (
            <motion.span
              layoutId="carte-pill"
              className={`absolute inset-0 rounded-full ${c.fill}`}
              transition={{ type: 'spring', stiffness: 400, damping: 34 }}
            />
          )}
          <span className="relative">{c.label}</span>
        </button>
      ))}
    </div>
  )

  return (
    <MotionConfig reducedMotion="user">
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Flow>
          <HeroSecondary
            {...MENU_HEROES[carte]}
            banner={{
              items: [
                'Happy hour',
                `${hour(hh.start)} à ${hour(hh.end)}`,
                hh.days,
                `${hh.discountPercent}% de rabais`,
              ],
            }}
          />
          {/* Suspense: the long list hydrates on its own (see __root.tsx) */}
          <div ref={boardRef}>
            <Suspense>
              <motion.div
                key={boardCarte}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {boardCarte === 'bar' ? (
                  <MenuBoard categories={MENU.categories} switcher={switcher} />
                ) : (
                  <MenuBoard
                    categories={FOOD.categories}
                    options={FOOD.options}
                    switcher={switcher}
                  />
                )}
              </motion.div>
            </Suspense>
          </div>

          {/* Gallery */}
          <section
            aria-labelledby="gallery-title"
            className="mx-auto max-w-[1280px] px-4 py-20 sm:px-8 md:py-28"
          >
            <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
              <h2
                id="gallery-title"
                className="text-ink text-[clamp(3rem,12vw,7rem)] leading-none uppercase"
              >
                <RiseTitle text="En images" onView />
              </h2>
              <FadeUp>
                <p className="text-ink/70 max-w-xs text-base md:text-right">
                  {MENU_GALLERY[carte].text}
                </p>
              </FadeUp>
            </div>
            <Suspense>
              {/* Photos from the gallery folder of the menu shown */}
              <Gallery
                key={carte}
                shots={pickShots(
                  MENU_GALLERY[carte].folder,
                  MENU_GALLERY[carte].count,
                )}
              />
            </Suspense>
          </section>

          <section className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 md:pb-36">
            <ExploreLinks />
          </section>
        </Flow>
      </main>
    </MotionConfig>
  )
}
