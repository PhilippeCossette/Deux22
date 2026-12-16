import { createFileRoute } from '@tanstack/react-router'
import { MotionConfig, motion } from 'motion/react'
import { useRef } from 'react'

import welcomeImage from '#/assets/equipe/bienvenue.webp?photo&wide'
import { FadeUp, RiseTitle, WordReveal } from '#/components/motion/primitives'
import { ExploreLinks } from '#/components/page/ExploreLinks'
import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { TEAM_BODY, TEAM_CLOSING, TEAM_LEAD, TEAM_ROLES } from '#/content/about'
import { Flow } from '#/components/motion/Flow'
import { PAGE_SEO } from '#/content/seo'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/equipe')({
  head: () => seo(PAGE_SEO.equipe, '/equipe'),
  component: TeamPage,
})

// Fixed per index (not random) so server and client render the same thing
const COLORS = ['bg-sun-300', 'bg-chili', 'bg-luchador', 'bg-lime', 'bg-cream']
const TILTS = [-6, 4, -3, 7, -5, 3, -8, 5, -2, 6]

function TeamPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Flow>
          <HeroSecondary title="L'équipe" subtitle="Ou la famille Deux22" />

          <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8 md:py-36">
            <WordReveal
              tokens={TEAM_LEAD}
              className="max-w-5xl text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.08] font-medium tracking-tight"
            />
          </section>

          <Roles />

          <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8 md:py-36">
            <FadeUp className="max-w-2xl">
              <p className="text-lg leading-relaxed md:text-xl">{TEAM_BODY}</p>
            </FadeUp>

            <WordReveal
              tokens={TEAM_CLOSING}
              className="mt-24 max-w-5xl text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.08] font-medium tracking-tight md:mt-36"
            />
          </section>

          {/* Welcome */}
          <section className="relative mx-auto max-w-[1280px] overflow-x-clip px-4 pb-24 sm:px-8 md:pb-36">
            <FadeUp className="mb-8 md:mb-12">
              <img
                src={welcomeImage.src}
                srcSet={welcomeImage.srcset}
                sizes="(min-width: 1280px) 1216px, 100vw"
                width={welcomeImage.w}
                height={welcomeImage.h}
                alt=""
                draggable={false}
                className="bg-ink/5 aspect-video w-full rounded-lg object-cover select-none"
              />
            </FadeUp>
            <h2 className="text-[min(17vw,10rem)] leading-none uppercase">
              <RiseTitle text="Bienvenue au Deux22!" onView />
            </h2>
          </section>

          <section className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 md:pb-36">
            <ExploreLinks exclude="equipe" />
          </section>
        </Flow>
      </main>
    </MotionConfig>
  )
}

/* ------------------------------------------------------------------ */
/* Roles: big stickers that fall into place, then can be dragged       */
/* ------------------------------------------------------------------ */

function Roles() {
  const area = useRef<HTMLUListElement>(null)

  return (
    <section aria-labelledby="roles-title" className="bg-ink/5 py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 id="roles-title" className="text-2xl uppercase md:text-3xl">
            Qui fait partie de la famille?
          </h2>
          <p className="text-sm opacity-60">Glissez-les ✦</p>
        </div>

        <motion.ul
          ref={area}
          className="flex min-h-[26rem] flex-wrap content-center items-center justify-center gap-3 md:min-h-[32rem] md:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {TEAM_ROLES.map((role, i) => (
            <motion.li
              key={role}
              drag
              dragConstraints={area}
              dragElastic={0.2}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
              whileDrag={{ scale: 1.08, zIndex: 20, cursor: 'grabbing' }}
              whileHover={{ scale: 1.04 }}
              variants={{
                hidden: {
                  y: -260,
                  opacity: 0,
                  rotate: TILTS[i % TILTS.length] * 4,
                },
                visible: {
                  y: 0,
                  opacity: 1,
                  rotate: TILTS[i % TILTS.length],
                  transition: {
                    type: 'spring',
                    stiffness: 160,
                    damping: 13,
                    delay: i * 0.07,
                  },
                },
              }}
              className={`font-display text-ink cursor-grab touch-none rounded-full px-6 py-3 text-[clamp(1.75rem,5vw,4rem)] leading-none uppercase shadow-[0_10px_0_rgba(0,0,0,0.9)] select-none md:px-9 md:py-5 ${COLORS[i % COLORS.length]} ring-ink ring-2`}
            >
              {role}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
