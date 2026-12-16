import { createFileRoute } from '@tanstack/react-router'
import {
  MotionConfig,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useRef } from 'react'
import type { MotionValue } from 'motion/react'

import { SunMark } from '#/components/hero/SunMark'
import { FadeUp, Marquee, WordReveal } from '#/components/motion/primitives'
import { ExploreLinks } from '#/components/page/ExploreLinks'
import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { Stats } from '#/components/sections/Stats'
import {
  CONCEPT_ADDRESS,
  CONCEPT_HISTORY,
  CONCEPT_STATEMENT,
  FAMILY,
  FAMILY_TIMELINE,
  MISSION,
} from '#/content/about'
import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'
import { Flow } from '#/components/motion/Flow'
import { PAGE_SEO } from '#/content/seo'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/a-propos')({
  head: () => seo(PAGE_SEO.concept, '/a-propos'),
  component: ConceptPage,
})

function ConceptPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Flow>
          <HeroSecondary title="Le concept" subtitle="À propos" />

          {/* Concept */}
          <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8 md:py-36">
            <WordReveal
              tokens={CONCEPT_STATEMENT}
              className="max-w-5xl text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.08] font-medium tracking-tight"
            />
            <div className="mt-16 grid gap-8 text-lg leading-relaxed md:mt-24 md:grid-cols-2 md:gap-16 md:text-xl">
              <FadeUp>
                <p>{CONCEPT_ADDRESS}</p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <p>{CONCEPT_HISTORY}</p>
              </FadeUp>
            </div>
            <Stats className="mt-16 md:mt-24" />
          </section>

          {/* Mission */}
          <section aria-labelledby="mission-title" className="pb-24 md:pb-36">
            <h2 id="mission-title" className="sr-only">
              La mission
            </h2>
            <Marquee
              baseVelocity={-2.5}
              className="bg-chili text-ink py-6 md:py-8"
            >
              {/* text-trim-cap: the box hugs the capitals, so the words sit
                  in the vertical middle of the band */}
              <span className="font-display text-trim-cap px-6 text-[clamp(3rem,9vw,8rem)] leading-none uppercase md:px-10">
                Rassembler les gens et les cultures
              </span>
              <SunMark className="text-ink w-24 md:w-36" />
            </Marquee>
            <div className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-8 md:pt-16">
              <FadeUp className="ml-auto max-w-2xl">
                <p className="text-2xl leading-snug font-medium md:text-3xl">
                  {MISSION}
                </p>
              </FadeUp>
            </div>
          </section>

          {/* Family */}
          <Family />

          {/* Next */}
          <section className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 md:pb-36">
            <ExploreLinks exclude="concept" />
          </section>
        </Flow>
      </main>
    </MotionConfig>
  )
}

/* ------------------------------------------------------------------ */
/* Family timeline: the line draws itself while scrolling and each     */
/* year pops when the line reaches it.                                 */
/* ------------------------------------------------------------------ */

function Family() {
  const ref = useRef<HTMLDivElement>(null)
  const still = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.55'],
  })
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const full = useMotionValue(1)
  // Reduced motion: the line is simply drawn
  const line = still ? full : draw
  const last = FAMILY_TIMELINE.length - 1 // the newest gets the yellow dot

  return (
    <section
      aria-labelledby="family-title"
      className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 md:pb-36"
    >
      <div className="grid gap-10 md:grid-cols-12 md:gap-16">
        <FadeUp className="md:col-span-5">
          <h2
            id="family-title"
            className="text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] uppercase"
          >
            Une affaire de famille
          </h2>
          <p className="mt-6 text-lg leading-relaxed md:text-xl">{FAMILY}</p>
        </FadeUp>

        <div ref={ref} className="relative md:col-span-7 md:self-end">
          {/* Track + drawn line: vertical on mobile, horizontal on desktop */}
          <div className="bg-ink/15 absolute top-2 bottom-2 left-[0.6875rem] w-0.5 md:top-[0.6875rem] md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto" />
          <motion.div
            className="bg-ink absolute top-2 bottom-2 left-[0.6875rem] w-0.5 origin-top md:hidden"
            style={{ scaleY: line }}
          />
          <motion.div
            className="bg-ink absolute top-[0.6875rem] right-0 left-0 hidden h-0.5 origin-left md:block"
            style={{ scaleX: line }}
          />

          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-6">
            {FAMILY_TIMELINE.map((item, i) => (
              <TimelineItem
                key={item.year}
                year={item.year}
                name={item.name}
                // items sit at the start of equal columns/rows
                at={i / FAMILY_TIMELINE.length}
                line={line}
                highlight={i === last}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function TimelineItem({
  year,
  name,
  at,
  line,
  highlight,
}: {
  year: number
  name: string
  at: number
  line: MotionValue<number>
  highlight: boolean
}) {
  // Reaches full strength just as the line gets to this item
  const progress = useTransform(
    line,
    [Math.max(0, at - 0.15), Math.max(at, 0.001)],
    [0, 1],
  )
  const scale = useTransform(progress, [0, 1], [0.4, 1])
  const opacity = useTransform(progress, [0, 1], [0.25, 1])

  return (
    <li className="flex gap-6 md:flex-col md:gap-5">
      <motion.span
        aria-hidden="true"
        className={`ring-ink relative z-10 block size-6 shrink-0 rounded-full ring-2 ${highlight ? 'bg-sun-300' : 'bg-sand'}`}
        style={{ scale }}
      />
      <motion.div style={{ opacity }}>
        <p className="font-display text-5xl leading-none md:text-6xl">{year}</p>
        <p className="mt-2 text-base font-medium md:text-lg">{name}</p>
      </motion.div>
    </li>
  )
}
