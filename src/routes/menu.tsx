import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { MotionConfig, motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import { useDeferredValue, useRef } from 'react'

import drinkCut from '#/assets/linksection/red-cocktail-cutout.png'
import drink from '#/assets/linksection/luchador-serving-beer.jpg'
import shopCut from '#/assets/linksection/navy-tshirt-cutout.png'
import shop from '#/assets/linksection/tshirts-on-brick-wall.jpg'
import tacosCut from '#/assets/linksection/tostada-cutout.png'
import tacos from '#/assets/linksection/luchadors-sharing-tacos.jpg'
import { Gallery } from '#/components/menu/Gallery'
import type { Shot } from '#/components/menu/Gallery'
import { MenuBoard } from '#/components/menu/MenuBoard'
import { FadeUp, RiseTitle } from '#/components/motion/primitives'
import { ExploreLinks } from '#/components/page/ExploreLinks'
import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { MENU } from '#/content/drinks'
import { FOOD } from '#/content/food'
import { Flow } from '#/components/motion/Flow'

type Carte = 'bouffe' | 'bar'

export const Route = createFileRoute('/menu')({
  // ?carte=bar opens the drinks; anything else shows the food
  validateSearch: (search: Record<string, unknown>): { carte?: Carte } => ({
    carte:
      search.carte === 'bar' || search.carte === 'bouffe'
        ? search.carte
        : undefined,
  }),
  head: ({ match }) => ({
    meta: [
      { title: `${HEROES[match.search.carte ?? 'bouffe'].title} · Deux22` },
    ],
  }),
  component: MenuPage,
})

// Hero for each menu. The standing luchador peeks in by default: tune him
// in PEEKS (HeroSecondary.tsx) or pass `peek={{ ...PEEKS.luchador, … }}`.
const HEROES: Record<Carte, { title: string; subtitle: string }> = {
  bouffe: { title: 'La bouffe', subtitle: 'Cuisine mexicaine de rue' },
  bar: { title: 'Le bar', subtitle: 'Bières, mezcal, tequila & cocktails' },
}

const CARTES: Array<{ key: Carte; label: string; fill: string }> = [
  { key: 'bouffe', label: 'Bouffe', fill: 'bg-chili' },
  { key: 'bar', label: 'Bar', fill: 'bg-sun-300' },
]

// Placeholder images from the link section: swap in real menu shots
const SHOTS: Array<Shot> = [
  { src: tacos, alt: 'Tacos partagés entre luchadors masqués' },
  { src: drink, alt: 'Luchador servant une bière au comptoir' },
  { src: shop, alt: 'T-shirts Deux22 sur le mur de briques' },
  { src: drinkCut, alt: 'Cocktail rouge à la lime', bg: 'bg-sun-300' },
  { src: shopCut, alt: 'T-shirt Deux22', bg: 'bg-luchador' },
  { src: tacosCut, alt: 'Un taco garni', bg: 'bg-chili' },
]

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
      {CARTES.map((c) => (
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
      <main>
        <Flow>
          <HeroSecondary
            {...HEROES[carte]}
            banner={{
              items: [
                'Happy hour',
                `${hour(hh.start)} à ${hour(hh.end)}`,
                hh.days,
                `${hh.discountPercent}% de rabais`,
              ],
            }}
          />
          <div ref={boardRef}>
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
                  Un aperçu du bar, de la bouffe et de la boutique.
                </p>
              </FadeUp>
            </div>
            <Gallery shots={SHOTS} />
          </section>

          <section className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 md:pb-36">
            <ExploreLinks />
          </section>
        </Flow>
      </main>
    </MotionConfig>
  )
}
