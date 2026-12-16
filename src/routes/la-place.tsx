import { createFileRoute } from '@tanstack/react-router'
import { MotionConfig, motion } from 'motion/react'

import drink from '#/assets/linksection/luchador-serving-beer.jpg'
import shop from '#/assets/linksection/tshirts-on-brick-wall.jpg'
import tacos from '#/assets/linksection/luchadors-sharing-tacos.jpg'
import { EASE, FadeUp, WordReveal } from '#/components/motion/primitives'
import { ExploreLinks } from '#/components/page/ExploreLinks'
import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { Flow } from '#/components/motion/Flow'
import { ContactSection } from '#/components/contact/ContactSection'
import { PLACE_BODY, PLACE_LEAD } from '#/content/about'

export const Route = createFileRoute('/la-place')({
  head: () => ({ meta: [{ title: 'La place · Deux22' }] }),
  component: PlacePage,
})

// The four spots of the open-plan space, taken from the description.
// Placeholder photos from the link section: swap in real shots of each
// space (`imgPos` keeps the subject in frame).
const SPOTS = [
  {
    title: 'Le bar',
    line: 'Siroter un drink au comptoir du bar.',
    fill: 'bg-sun-300',
    img: drink,
    imgPos: 'object-[50%_35%]',
  },
  {
    title: 'Les tables bistro',
    line: 'Manger entre amis aux tables bistro.',
    fill: 'bg-chili',
    img: tacos,
    imgPos: 'object-[50%_45%]',
  },
  {
    title: 'La boutique',
    line: 'Magasiner un verre à la main.',
    fill: 'bg-luchador',
    img: shop,
    imgPos: 'object-[50%_35%]',
  },
  {
    title: 'La terrasse intérieure',
    line: 'Le bonheur des habitués de la place.',
    fill: 'bg-lime',
    img: drink, // TODO: a photo of the terrace
    imgPos: 'object-[50%_75%]',
  },
]

function PlacePage() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Flow>
          <HeroSecondary title="La place" subtitle="Quartier St-Roch, Québec" />

          <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8 md:py-36">
            <WordReveal
              tokens={PLACE_LEAD}
              className="max-w-5xl text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.08] font-medium tracking-tight"
            />
            <FadeUp className="mt-16 max-w-2xl md:mt-24">
              <p className="text-lg leading-relaxed md:text-xl">{PLACE_BODY}</p>
            </FadeUp>
          </section>

          <Spots />

          <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8 md:py-36">
            <ExploreLinks exclude="place" />
          </section>
        </Flow>
        <ContactSection aside="map" />
      </main>
    </MotionConfig>
  )
}

/* ------------------------------------------------------------------ */
/* Spots: printed-photo cards. A coloured frame, the photo set in it    */
/* and the caption underneath. On hover the photo zooms in.            */
/* ------------------------------------------------------------------ */

function Spots() {
  return (
    <section
      aria-labelledby="spots-title"
      className="mx-auto max-w-[1280px] px-4 sm:px-8"
    >
      <FadeUp>
        <h2
          id="spots-title"
          className="mb-8 text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] uppercase md:mb-12"
        >
          Les espaces
        </h2>
      </FadeUp>
      <ul className="grid gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-10">
        {SPOTS.map((spot, i) => (
          <motion.li
            key={spot.title}
            className={`group text-ink ring-ink rounded-lg p-3 ring-2 md:p-4 ${spot.fill}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE, delay: (i % 2) * 0.12 }}
          >
            <div className="relative">
              <div className="ring-ink aspect-[4/3] overflow-hidden rounded-[0.35rem] ring-2">
                <img
                  src={spot.img}
                  alt={spot.title}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className={`size-full object-cover transition-transform duration-700 ease-out select-none group-hover:scale-105 ${spot.imgPos}`}
                />
              </div>
            </div>
            <div className="px-2 pt-5 pb-3 md:px-3 md:pt-6 md:pb-4">
              <h3 className="text-[clamp(2rem,3.6vw,3.25rem)] leading-[1] uppercase">
                {spot.title}
              </h3>
              <p className="mt-2 text-base font-medium md:text-lg">
                {spot.line}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
