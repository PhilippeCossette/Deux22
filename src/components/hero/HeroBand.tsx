import { ArrowUpRight } from 'lucide-react'

import { Marquee } from '#/components/motion/primitives'
import { SunMark } from './SunMark'

/** Content of the moving band under a hero. */
export type Banner = {
  /** Phrases that scroll by, separated by a sun mark */
  items: Array<string>
  /** Optional button pinned to the right end of the band */
  action?: { label: string; href: string }
}

/**
 * Black band with white text that scrolls sideways, attached to the bottom
 * of a hero. Its height is fixed (4rem, 5rem from md) so the hero above can
 * subtract it and keep hero + band within one screen: see `--band`.
 */
export function HeroBand({ items, action }: Banner) {
  return (
    <div className="bg-ink text-cream relative flex h-16 items-center overflow-hidden rounded-b-lg md:h-20">
      {/* Screen readers get the phrases once, not the looping copies */}
      <p className="sr-only">{items.join(' · ')}</p>
      <div aria-hidden="true" className="min-w-0 flex-1">
        {/* Vertical padding so accents (À) and the Q's tail aren't clipped */}
        <Marquee baseVelocity={-2} className="py-3">
          {items.map((t, i) => (
            <span key={`${t}-${i}`} className="flex items-center">
              <span className="font-display text-trim-cap px-5 text-[clamp(1.75rem,4vw,3rem)] leading-none uppercase md:px-8">
                {t}
              </span>
              <SunMark className="text-cream w-10 md:w-14" />
            </span>
          ))}
        </Marquee>
      </div>
      {action && (
        <a
          href={action.href}
          // outside links (the booking) open in a new tab
          {...(action.href.startsWith('http')
            ? { target: '_blank', rel: 'noreferrer' }
            : {})}
          className="bg-chili text-ink hover:bg-cream group mr-2 ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-base font-bold transition-colors md:mr-4 md:px-7 md:py-3.5 md:text-lg"
        >
          {action.label}
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      )}
    </div>
  )
}
