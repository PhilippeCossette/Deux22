import { Link } from '@tanstack/react-router'
import { MotionConfig, motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import type { ReactNode } from 'react'

import luchadorLying from '#/assets/illustrations/luchador-couche.webp'
import { EASE } from '#/components/motion/primitives'
import { FOOTER_INVITE, FOOTER_PLACE, FOOTER_SOCIALS } from '#/content/footer'
import {
  NAV_CTA,
  NAV_DIRECTIONS,
  NAV_ABOUT,
  NAV_LINKS,
  NAV_MENU_CARTES,
} from '#/content/nav'

/**
 * Site footer, on black like the bands: an invitation with Réserver and
 * directions, the links, and a giant DEUX22 with a luchador lying on it.
 */
export function SiteFooter() {
  const lenis = useLenis()

  return (
    <MotionConfig reducedMotion="user">
      <footer className="bg-ink text-cream relative overflow-hidden rounded-t-lg">
        <div className="mx-auto max-w-[1280px] px-4 pt-20 sm:px-8 md:pt-28">
          {/* Invitation */}
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <motion.div
              className="relative text-[clamp(3.25rem,9vw,7.5rem)]"
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.6 }}
            >
              <h2 className="overflow-hidden pt-[0.15em] text-[1em] leading-[0.9] uppercase">
                <motion.span
                  className="block origin-bottom-left"
                  variants={{
                    hidden: { y: '105%', rotate: 3 },
                    shown: { y: '0%', rotate: 0 },
                  }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  {FOOTER_INVITE}
                </motion.span>
              </h2>
            </motion.div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={NAV_CTA.href}
                target="_blank"
                rel="noreferrer"
                className="group bg-chili text-ink hover:bg-cream inline-flex h-12 items-center gap-1.5 rounded-full px-6 font-bold transition-colors duration-300"
              >
                {NAV_CTA.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={NAV_DIRECTIONS}
                target="_blank"
                rel="noreferrer"
                className="group border-cream/30 hover:border-cream inline-flex h-12 items-center gap-2 rounded-full border px-5 font-bold transition-colors duration-300"
              >
                <MapPin
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                />
                Itinéraire
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="border-cream/15 mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t pt-10 md:mt-24 md:grid-cols-4">
            <Column title="Explorer">
              {/* the top links without a sub-list, then the À propos pages */}
              {[...NAV_LINKS.filter((l) => !l.sub), ...NAV_ABOUT].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    search={'filtre' in l ? { filtre: l.filtre } : undefined}
                    className={LINK}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </Column>
            <Column title="Le menu">
              {NAV_MENU_CARTES.map((c) => (
                <li key={c.label}>
                  <Link to="/menu" search={{ carte: c.carte }} className={LINK}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </Column>
            <Column title="Nous trouver">
              {FOOTER_PLACE.map((line) => (
                <li key={line} className="text-cream/70">
                  {line}
                </li>
              ))}
              <li>
                <a
                  href={NAV_DIRECTIONS}
                  target="_blank"
                  rel="noreferrer"
                  className={`${LINK} inline-flex items-center gap-1`}
                >
                  Itinéraire
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </li>
            </Column>
            <Column title="Suivre">
              {FOOTER_SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${LINK} inline-flex items-center gap-1`}
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </li>
              ))}
            </Column>
          </div>
        </div>

        {/* Giant wordmark, the luchador lying on top of it. The wrapper's
            font size is the wordmark's, so the luchador is placed in em. */}
        <div
          aria-hidden="true"
          className="@container relative mx-auto max-w-[1280px] px-4 sm:px-8"
        >
          <motion.div
            className="relative text-[30cqw]"
            style={{ marginTop: `calc(${LYING_H}em + 2rem)` }}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* The letters reach above their tight line box: the padding
                gives them room inside the mask, the margin cancels it out */}
            <div className="-mt-[0.2em] overflow-hidden pt-[0.2em]">
              <motion.p
                className="font-display text-sun-300 text-[1em] leading-[0.8] uppercase"
                variants={{ hidden: { y: '40%' }, shown: { y: '0%' } }}
                transition={{ duration: 1, ease: EASE }}
              >
                Deux22
              </motion.p>
            </div>
            <Lying />
          </motion.div>
        </div>

        {/* Bottom line */}
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-6 text-sm sm:px-8">
          <p className="text-cream/50">
            © {new Date().getFullYear()} Deux22 ·{' '}
            <Link
              to="/confidentialite"
              className="text-cream/70 hover:text-sun-300 underline underline-offset-4 transition-colors"
            >
              Confidentialité
            </Link>{' '}
            · Made by <span className="text-cream/80 font-bold">PhilK7</span>
          </p>
          <button
            type="button"
            onClick={() =>
              lenis
                ? lenis.scrollTo(0, { duration: 1.6 })
                : window.scrollTo({ top: 0, behavior: 'smooth' })
            }
            className="group text-cream/70 hover:text-sun-300 inline-flex shrink-0 items-center gap-1.5 font-bold whitespace-nowrap transition-colors"
          >
            Haut de page
            <ArrowUp
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </footer>
    </MotionConfig>
  )
}

/* ------------------------------------------------------------------ */
/* The luchador lying on top of the giant DEUX22                       */
/* ------------------------------------------------------------------ */

/**
 * Tune him here. All in em of the wordmark (1em = the DEUX22 letter
 * size), so he stays on the same letters at every screen size.
 * - width: width of the figure (the drawing itself, not the PNG)
 * - x: from the wordmark's left edge
 * - y: 0 = lying right on top of the letters; positive sinks him into
 *   them, negative lifts him
 */
const LYING = { width: 1.2, x: 1.95, y: 0.18 }

// Where the drawing is inside luchador-couche.webp, and the PNG's size
const CROP = { x: 64, y: 459, bottom: 827, w: 1098, imgW: 1202 }
// Top of the capitals, in em of the wordmark
const CAP_TOP = 0.05
// Room he needs above the letters, in em
const LYING_H = Math.max(
  0,
  ((CROP.bottom - CROP.y) * LYING.width) / CROP.w - CAP_TOP - LYING.y,
)

function Lying() {
  const s = LYING.width / CROP.w // em per PNG pixel
  return (
    <motion.img
      src={luchadorLying}
      alt=""
      aria-hidden="true"
      draggable={false}
      className="pointer-events-none absolute max-w-none select-none"
      style={{
        width: `${CROP.imgW * s}em`,
        left: `${LYING.x - CROP.x * s}em`,
        top: `${CAP_TOP + LYING.y - CROP.bottom * s}em`,
      }}
      variants={{
        hidden: { opacity: 0, y: '-30%', rotate: -6 },
        shown: { opacity: 1, y: '0%', rotate: 0 },
      }}
      transition={{
        type: 'spring',
        stiffness: 160,
        damping: 13,
        delay: 0.55,
      }}
    />
  )
}

const LINK = 'text-cream hover:text-sun-300 font-medium transition-colors'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-cream/50 text-xs font-bold tracking-widest uppercase">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  )
}
