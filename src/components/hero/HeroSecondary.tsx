import { Link } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import type { CSSProperties } from 'react'

import luchadorDrinking from '#/assets/illustrations/luchador-qui-boit.webp'
import luchadorEating from '#/assets/illustrations/luchador-qui-mange.webp'
import luchadorArmsUp from '#/assets/illustrations/luchador-bras-leves.webp'
import { EASE, RiseTitle } from '#/components/motion/primitives'
import { HeroBand } from './HeroBand'
import type { Banner } from './HeroBand'

/* ------------------------------------------------------------------ */
/* Figures that sit on the title                                       */
/* ------------------------------------------------------------------ */

/**
 * A character drawn on top of the title. Sizes are in em, i.e. relative to
 * the title's font size, so it scales with the title on every screen.
 */
export type HeroFigure = {
  src: string
  /** Where the figure is inside the PNG (the rest is transparent margin) */
  crop: { x: number; y: number; w: number; h: number; imgW: number }
  /** Width of the figure, in em of the title. */
  width: number
  /** Distance from the title's left edge, in em. */
  x?: number
  /**
   * Vertical nudge, in em. 0 = the bottom of the figure rests on the top of
   * the capitals. Positive moves it down (into the letters), negative up.
   */
  y?: number
}

// Crops measured from the PNGs (pixels with alpha > 40)
export const FIGURES = {
  /** Sitting with a cocktail */
  drinking: {
    src: luchadorDrinking,
    crop: { x: 277, y: 349, w: 737, h: 664, imgW: 1202 },
    width: 1.25,
    x: 0.1,
  },
  /** Sitting with a taco */
  eating: {
    src: luchadorEating,
    crop: { x: 327, y: 371, w: 562, h: 618, imgW: 1201 },
    width: 0.95,
    x: 0.1,
  },
} satisfies Record<string, HeroFigure>

/* ------------------------------------------------------------------ */
/* Character peeking in from the right edge of the screen              */
/* ------------------------------------------------------------------ */

/**
 * A character rising from the hero's bottom-right corner, partly off-screen.
 * Its size is worked out from the hero's height.
 */
export type HeroPeek = {
  src: string
  /** Image width / height */
  aspect: number
  /** Height as a share of the hero's height (0.82 = 82%), side-by-side layout */
  height: number
  /** Share of its own width hidden past the right edge of the screen */
  hide: number
  /** Lean into the screen (towards the left), in degrees */
  rotate: number
  /**
   * Stacked layout (phones and portrait tablets): the character sits under
   * the text, in the space left down to the band. `height` is a share of that
   * space below 640px, `tabletHeight` from 640px.
   */
  mobile: { height: number; tabletHeight: number; hide: number }
}

export const PEEKS = {
  /** Arms up, legs cut off by the bottom of the hero */
  luchador: {
    src: luchadorArmsUp,
    aspect: 429 / 999,
    height: 0.82,
    hide: -0.35,
    rotate: 10,
    mobile: { height: 1.05, tabletHeight: 1, hide: 0.1 },
  },
} satisfies Record<string, HeroPeek>

// Deux is ~0.5em wide per character (measured); a little extra for safety.
// Titles next to a peeking character are sized from their length with it.
const EM_PER_CHAR = 0.53

const peekVars = (p: HeroPeek) =>
  ({
    '--pa': p.aspect,
    '--ph': p.height,
    '--phide': p.hide,
    '--ph-m': p.mobile.height,
    '--ph-t': p.mobile.tabletHeight,
    '--phide-m': p.mobile.hide,
  }) as CSSProperties

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

/**
 * Hero for inner pages: yellow banner (full width, content max 1280px), a big
 * title rising in letter by letter with a character sitting on it, the
 * subtitle under it, and an optional moving band attached below.
 *
 * When the title changes (e.g. the menu switching between La bouffe and
 * Le bar), the old title, figure and subtitle animate out before the new
 * ones animate in.
 */
export function HeroSecondary({
  title,
  subtitle,
  banner,
  figure = null,
  peek = PEEKS.luchador,
}: {
  title: string
  subtitle?: string
  banner?: Banner
  /** Character sitting on the title (see FIGURES); none by default */
  figure?: HeroFigure | null
  /**
   * Character peeking in from the right edge (re-peeks when the title
   * changes). The standing luchador by default; pass `null` for none.
   */
  peek?: HeroPeek | null
}) {
  return (
    <header
      className={banner ? '[--band:4rem] md:[--band:5rem]' : '[--band:0px]'}
    >
      <div
        className={[
          'bg-sun-gradient relative h-(--hh) overflow-hidden',
          banner ? '' : 'rounded-b-lg',
          // --hh: the hero's height
          // stacked (phones, portrait tablets): 70% of the screen, 80% from 640px
          '[--hh:max(70svh,32rem)] sm:[--hh:80svh]',
          // Same height on every page (with or without a band):
          // side by side, like the home hero (the screen minus the band's
          // room, capped at 1280×716 proportions)
          'side:[--hh:min(calc(100svh-5rem),calc(100vw*716/1280))]',
        ].join(' ')}
        style={peek ? peekVars(peek) : undefined}
      >
        <div
          className={[
            'mx-auto flex max-w-[1280px] flex-col justify-between px-4 pt-24 pb-10 sm:px-8 md:pb-14',
            'h-full',
            // With a peeking character, stacked: the text sits at the top and
            // the character fills the space under it. Side by side: the
            // column is `static` so the character can hug the screen's edge.
            peek ? 'relative gap-8 side:static' : 'relative gap-24',
          ].join(' ')}
        >
          {/* Back to home: above the character's layer (z-20). Below lg it
              sits on the nav's row, mirroring the menu button (same size,
              same inset as the nav: 0.75rem/1.5rem + the bar's 0.375rem) */}
          <motion.div
            className="absolute top-[1.125rem] left-[1.125rem] z-20 w-fit sm:left-[1.875rem] md:top-[1.375rem] lg:relative lg:top-auto lg:left-auto"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            <Link
              to="/"
              aria-label="Retour à l’accueil"
              className="group bg-ink hover:bg-cream focus-visible:ring-ink focus-visible:ring-offset-sun-300 relative flex size-12 items-center justify-center overflow-hidden rounded-full shadow-sm transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              {/* On hover the arrow slides out to the left and a copy slides
                  in from the right */}
              <ArrowLeft
                aria-hidden="true"
                className="text-cream group-hover:text-ink size-5 transition duration-300 ease-out group-hover:-translate-x-10"
              />
              <ArrowLeft
                aria-hidden="true"
                className="text-ink absolute size-5 translate-x-10 transition duration-300 ease-out group-hover:translate-x-0"
              />
            </Link>
          </motion.div>

          <AnimatePresence mode="wait">
            {/* The wrapper's own (invisible) exit keeps the old title on screen
                long enough for the letters to leave one after another */}
            <motion.div
              key={title}
              exit={{ opacity: 1, transition: { duration: 0.5 } }}
              className="relative z-10"
            >
              <h1
                className={`text-ink relative leading-none uppercase ${
                  peek
                    ? // Sized from the title's length to fit the width
                      // available: the full column when stacked, the space
                      // left of the character side by side (also capped by
                      // the hero's height there). Never above 11rem.
                      [
                        'text-[min(11rem,calc((100vw-2rem)/var(--fit)))]',
                        'sm:text-[min(11rem,calc((100vw-4rem)/var(--fit)))]',
                        'side:text-[min(11rem,calc(var(--hh)*0.3),calc((100vw-(100vw-min(100vw,1280px))/2-4rem-var(--hh)*(var(--ph)*var(--pa)*(1-var(--phide))+0.09))/var(--fit)))]',
                      ].join(' ')
                    : 'text-[min(19vw,11rem)]'
                }`}
                style={
                  peek
                    ? ({ '--fit': EM_PER_CHAR * title.length } as CSSProperties)
                    : undefined
                }
              >
                {figure && <Figure figure={figure} />}
                <RiseTitle text={title} />
              </h1>
              {subtitle && (
                <motion.p
                  className="text-ink/80 mt-6 text-base font-medium md:mt-8 md:text-lg"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: -12,
                    transition: { duration: 0.3, ease: EASE },
                  }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
                >
                  {subtitle}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>

          {peek && (
            // Stacked: the space under the text (a size container, so the
            // character can be sized from its height), bleeding to the edges.
            // Side by side: covers the whole hero.
            <div className="pointer-events-none relative -mx-4 -mb-10 min-h-0 flex-1 [container-type:size] sm:-mx-8 md:-mb-14 side:absolute side:inset-0 side:m-0 side:[container-type:normal]">
              <AnimatePresence>
                <Peek key={title} peek={peek} />
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
      {banner && <HeroBand {...banner} />}
    </header>
  )
}

/** Slides up and in from the bottom-right corner, ducks back out on exit. */
function Peek({ peek }: { peek: HeroPeek }) {
  const rest = { x: '0%', y: '0%', rotate: -peek.rotate }
  return (
    <motion.img
      src={peek.src}
      alt=""
      aria-hidden="true"
      draggable={false}
      // Sized from the space it has (stacked) or the hero height (side by
      // side); `right` hides part of it off-screen. Anchored a bit below
      // the hero so the cut-off legs never show.
      className={[
        'pointer-events-none absolute bottom-[-3%] w-auto max-w-none origin-bottom select-none',
        'h-[calc(100cqh*var(--ph-m))] right-[calc(100cqh*var(--ph-m)*var(--pa)*var(--phide-m)*-1)]',
        'sm:h-[calc(100cqh*var(--ph-t))] sm:right-[calc(100cqh*var(--ph-t)*var(--pa)*var(--phide-m)*-1)]',
        'side:h-[calc(var(--hh)*var(--ph))] side:right-[calc(var(--hh)*var(--ph)*var(--pa)*var(--phide)*-1)]',
      ].join(' ')}
      initial={{ x: '100%', y: '20%', rotate: 10 }}
      animate={rest}
      exit={{
        x: '100%',
        y: '10%',
        rotate: 10,
        transition: { duration: 0.4, ease: [0.5, 0, 0.75, 0] },
      }}
      transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.3 }}
    />
  )
}

/**
 * The wrapper has the figure's own proportions and the image is offset so
 * the figure fills it exactly: the wrapper's bottom is the figure's bottom.
 */
function Figure({ figure }: { figure: HeroFigure }) {
  const { src, crop, width, x = 0, y = 0 } = figure
  return (
    <motion.span
      aria-hidden="true"
      // z-10: drawn over the letters, so it sits on (and overlaps) the title
      className="pointer-events-none absolute z-10 block"
      style={{
        left: `${x}em`,
        width: `${width}em`,
        // -0.06em sinks it a hair into the letters, so it reads as sitting
        bottom: `calc(100% - 0.06em - ${y}em)`,
        aspectRatio: `${crop.w} / ${crop.h}`,
      }}
      initial={{ opacity: 0, y: '-60%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{
        opacity: 0,
        y: '-40%',
        transition: { duration: 0.3, ease: [0.5, 0, 0.75, 0] },
      }}
      transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.7 }}
    >
      <img
        src={src}
        alt=""
        draggable={false}
        className="absolute max-w-none select-none"
        style={{
          width: `${(crop.imgW / crop.w) * 100}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </motion.span>
  )
}
