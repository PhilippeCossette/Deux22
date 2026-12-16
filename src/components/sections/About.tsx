import { MotionConfig } from 'motion/react'

import { WordReveal } from '#/components/motion/primitives'
import { ExploreLinks } from '#/components/page/ExploreLinks'
import { CONCEPT_STATEMENT } from '#/content/about'

/** Home page teaser: the concept in one sentence, key numbers, links out. */
export function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="about-title"
        className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8 md:py-36"
      >
        <h2 id="about-title" className="sr-only">
          À propos
        </h2>

        <WordReveal
          tokens={CONCEPT_STATEMENT}
          className="max-w-5xl text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.08] font-medium tracking-tight"
        />

        <div className="mt-16 md:mt-24">
          <ExploreLinks />
        </div>
      </section>
    </MotionConfig>
  )
}
