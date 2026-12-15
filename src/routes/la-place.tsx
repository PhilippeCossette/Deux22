import { createFileRoute } from '@tanstack/react-router'
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { MotionValue } from 'motion/react'

import tacos from '#/assets/hero/tacos.png'
import character from '#/assets/hero/character.png'
import lime from '#/assets/illustration/lime.png'
import { FadeUp, WordReveal } from '#/components/motion/primitives'
import { ExploreLinks } from '#/components/page/ExploreLinks'
import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { PLACE_BODY, PLACE_LEAD } from '#/content/about'
import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'

export const Route = createFileRoute('/la-place')({
  head: () => ({ meta: [{ title: 'La place · Deux22' }] }),
  component: PlacePage,
})

// The four spots of the open-plan space, taken from the description
const SPOTS = [
  {
    title: 'Le bar',
    line: 'Siroter un drink au comptoir du bar.',
    fill: 'bg-sun-300',
    img: lime,
    imgClass: 'w-48 md:w-64 -right-6 -bottom-6',
  },
  {
    title: 'Les tables bistro',
    line: 'Manger entre amis aux tables bistro.',
    fill: 'bg-chili',
    img: tacos,
    imgClass: 'w-72 md:w-96 -right-16 -bottom-10',
  },
  {
    title: 'La boutique',
    line: 'Magasiner un verre à la main.',
    fill: 'bg-luchador',
    img: character,
    imgClass: 'w-72 md:w-96 -right-12 -bottom-16',
  },
  {
    title: 'La terrasse intérieure',
    line: 'Le bonheur des habitués de la place.',
    fill: 'bg-lime',
    img: lime,
    imgClass: 'w-44 md:w-56 -right-4 -bottom-8 rotate-180',
  },
]

function PlacePage() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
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
      </main>
    </MotionConfig>
  )
}

/* ------------------------------------------------------------------ */
/* Spots: the section pins while you scroll and the cards slide by     */
/* sideways. Reduced motion: a plain vertical stack.                   */
/* ------------------------------------------------------------------ */

function Spots() {
  const still = usePrefersReducedMotion()
  const outer = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const [distance, setDistance] = useState(0)

  // How far the track has to travel so the last card ends on screen
  useEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () =>
      setDistance(
        Math.max(0, el.scrollWidth - document.documentElement.clientWidth),
      )
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: outer,
    offset: ['start start', 'end end'],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  })
  const x = useTransform(smooth, [0, 1], [0, -distance])

  if (still) {
    return (
      <section
        aria-label="Les espaces"
        className="mx-auto max-w-[1280px] px-4 sm:px-8"
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {SPOTS.map((s, i) => (
            <SpotCard key={s.title} spot={s} index={i} />
          ))}
        </ul>
      </section>
    )
  }

  return (
    <section
      ref={outer}
      aria-label="Les espaces"
      className="relative"
      // Scroll length: one screen per card
      style={{ height: `${SPOTS.length * 100}svh` }}
    >
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <motion.ul
          ref={track}
          className="flex gap-4 px-4 sm:px-8 md:gap-6"
          style={{ x }}
        >
          {SPOTS.map((s, i) => (
            <SpotCard
              key={s.title}
              spot={s}
              index={i}
              progress={smooth}
              className="w-[82vw] shrink-0 sm:w-[60vw] lg:w-[44rem]"
            />
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

function SpotCard({
  spot,
  index,
  progress,
  className,
}: {
  spot: (typeof SPOTS)[number]
  index: number
  progress?: MotionValue<number>
  className?: string
}) {
  // Each sticker spins at its own pace while the track scrolls
  const fallback = useSpring(0)
  const rotate = useTransform(
    progress ?? fallback,
    [0, 1],
    [0, index % 2 === 0 ? 40 : -40],
  )

  return (
    <li
      className={`text-ink ring-ink relative flex h-[68svh] min-h-[26rem] flex-col justify-between overflow-hidden rounded-lg p-6 ring-2 md:p-10 ${spot.fill} ${className ?? ''}`}
    >
      <span className="text-sm font-medium opacity-70">
        {String(index + 1).padStart(2, '0')} /{' '}
        {String(SPOTS.length).padStart(2, '0')}
      </span>
      <div className="relative z-10 max-w-[80%]">
        <h3 className="text-[clamp(2.75rem,7vw,6rem)] leading-[0.9] uppercase">
          {spot.title}
        </h3>
        <p className="mt-4 text-lg font-medium md:text-2xl">{spot.line}</p>
      </div>
      <motion.img
        src={spot.img}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`pointer-events-none absolute max-w-none select-none ${spot.imgClass}`}
        style={{ rotate }}
      />
    </li>
  )
}
