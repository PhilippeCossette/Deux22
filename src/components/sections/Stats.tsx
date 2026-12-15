import { Counter, FadeUp } from '#/components/motion/primitives'

/** Key numbers that count up when scrolled into view (used on /a-propos). */
export function Stats({ className }: { className?: string }) {
  return (
    <dl
      className={`border-ink/15 grid grid-cols-3 gap-4 border-t pt-8 md:gap-8 ${className ?? ''}`}
    >
      <FadeUp>
        <dt className="sr-only">Concept</dt>
        <dd className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none">
          <Counter to={3} />
          <span className="text-[0.45em]"> en 1</span>
        </dd>
        <dd className="mt-3 text-sm opacity-70 md:text-base">
          Bouffe, bar & boutique
        </dd>
      </FadeUp>
      <FadeUp delay={0.08}>
        <dt className="sr-only">Fondateurs</dt>
        <dd className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none">
          <Counter to={4} />
        </dd>
        <dd className="mt-3 text-sm opacity-70 md:text-base">
          Joyeux entrepreneurs
        </dd>
      </FadeUp>
      <FadeUp delay={0.16}>
        <dt className="sr-only">Ouverture</dt>
        <dd className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-none">
          <Counter from={1996} to={2015} duration={2} />
        </dd>
        <dd className="mt-3 text-sm opacity-70 md:text-base">
          Ouverture des portes
        </dd>
      </FadeUp>
    </dl>
  )
}
