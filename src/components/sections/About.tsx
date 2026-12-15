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

// export function Stats({ className }: { className?: string }) {
//   return (
//     <dl
//       className={`border-ink/15 grid grid-cols-3 gap-4 border-t pt-8 md:gap-8 ${className ?? ''}`}
//     >
//       <FadeUp>
//         <dt className="sr-only">Concept</dt>
//         <dd className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none">
//           <Counter to={3} />
//           <span className="text-[0.45em]"> en 1</span>
//         </dd>
//         <dd className="mt-3 text-sm opacity-70 md:text-base">
//           Bouffe, bar & boutique
//         </dd>
//       </FadeUp>
//       <FadeUp delay={0.08}>
//         <dt className="sr-only">Fondateurs</dt>
//         <dd className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none">
//           <Counter to={4} />
//         </dd>
//         <dd className="mt-3 text-sm opacity-70 md:text-base">
//           Joyeux entrepreneurs
//         </dd>
//       </FadeUp>
//       <FadeUp delay={0.16}>
//         <dt className="sr-only">Ouverture</dt>
//         <dd className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none">
//           <Counter from={1996} to={2015} duration={2} />
//         </dd>
//         <dd className="mt-3 text-sm opacity-70 md:text-base">
//           Ouverture des portes
//         </dd>
//       </FadeUp>
//     </dl>
//   )
// }
