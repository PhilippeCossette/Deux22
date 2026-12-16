import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'
import type { MotionValue } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'

import tacos from '#/assets/hero/taco-en-main.webp'
import luchadorFlying from '#/assets/illustrations/luchador-volant.webp'
import lime from '#/assets/illustrations/quartier-de-lime.webp'
import { HeroBand } from './HeroBand'
import type { Banner } from './HeroBand'
import { SunMark } from './SunMark'

/**
 * Every measurement below is in design pixels from the 1280px-wide frame.
 * `u(n)` turns it into a size that scales with the hero's width, so the
 * layout is 1:1 at 1280px and keeps its proportions at any other width.
 *
 * Each part of the hero sets its own `--u`:
 * - desktop (900px+): everything shares one scale, min(100cqw, 1280px) / 1280
 * - mobile: the wordmark (`--ut`) and the taco group (`--uc`) get their own
 *   scales and stack vertically, with the taco group under the text.
 */
const u = (n: number) => `calc(${n} * var(--u))`

/** Taco group sits this much higher than in the design so it fits in the card. */
const LIFT = 75

const LIME_W = 363
const LIME_H = 368

/**
 * Scroll parallax for one lime: each key maps hero scroll progress
 * (0 = hero at top of viewport, 1 = hero scrolled out) to a value.
 */
type Parallax = {
  y: [number, number]
  x?: [number, number]
  rotate?: [number, number]
}

/** Lime position in design pixels (centre + scale). */
type LimePlacement = { cx: number; cy: number; scale: number }

type LimeProps = LimePlacement & {
  /** Optional different placement below the hero breakpoint (900px). */
  mobile?: LimePlacement
  transform: string
  delay: number
  progress: MotionValue<number>
  parallax: Parallax
}

const SPRING = { stiffness: 120, damping: 24, mass: 0.4 }

/** Lime slice placed by its centre, using transforms fitted to the design. */
function Lime({
  cx,
  cy,
  scale,
  transform,
  delay,
  progress,
  parallax,
  mobile,
}: LimeProps) {
  const box = (p: LimePlacement) => {
    const w = LIME_W * p.scale
    const h = LIME_H * p.scale
    return [u(p.cx - w / 2), u(p.cy - h / 2), u(w), u(h)]
  }
  const [x0, y0, w0, h0] = box({ cx, cy, scale })
  const [mx, my, mw, mh] = box(mobile ?? { cx, cy, scale })
  const still = usePrefersReducedMotion()
  const range = (v?: [number, number]): [number, number] =>
    still || !v ? [0, 0] : v

  const y = useSpring(useTransform(progress, [0, 1], range(parallax.y)), SPRING)
  const x = useSpring(useTransform(progress, [0, 1], range(parallax.x)), SPRING)
  const rotate = useSpring(
    useTransform(progress, [0, 1], range(parallax.rotate)),
    SPRING,
  )

  return (
    <motion.div
      className="absolute top-(--my) left-(--mx) h-(--mh) w-(--mw) hero:top-(--y) hero:left-(--x) hero:h-(--h) hero:w-(--w)"
      style={
        {
          '--x': x0,
          '--y': y0,
          '--w': w0,
          '--h': h0,
          '--mx': mx,
          '--my': my,
          '--mw': mw,
          '--mh': mh,
        } as CSSProperties
      }
      initial={{ opacity: 0, scale: 0.4, rotate: -40 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 140, damping: 14, delay }}
    >
      {/* Scroll-driven parallax layer */}
      <motion.div className="size-full" style={{ x, y, rotate }}>
        {/* Static transform lives on a plain element so Motion never overwrites it */}
        <img
          src={lime}
          alt=""
          draggable={false}
          className="size-full max-w-none select-none"
          style={{ transform }}
        />
      </motion.div>
    </motion.div>
  )
}

function WordLine({
  children,
  delay,
  className,
  style,
}: {
  children: ReactNode
  delay: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <motion.span
      className={`text-trim-cap block ${className ?? ''}`}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16, delay }}
    >
      {children}
    </motion.span>
  )
}

/**
 * Home hero: the DEUX 22 wordmark with the taco, luchador and limes, plus an
 * optional moving band attached below. With a band, hero + band together fill
 * the screen height the hero alone used to.
 */
export function HeroMain({ banner }: { banner?: Banner }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        aria-label="Deux22"
        className={`@container relative w-full overflow-x-clip ${
          // --band: the band's height (HeroBand: h-16, md:h-20)
          banner ? '[--band:4rem] md:[--band:5rem]' : '[--band:0px]'
        }`}
      >
        {/*
          The card. Everything is clipped to it.
          - 900px+: full-width yellow banner; the wordmark sits in a centred
            1280px column and the taco group is anchored to the screen's right
            edge (the arm in taco-en-main.webp is cropped, so it must run off-screen).
            --ul = one design px (1280 frame, capped at 1280px).
          - below 900px: exactly one screen tall (100svh); the wordmark sits at
            the top and the taco group fills the space left under it.
        */}
        <div
          className={[
            `bg-sun-gradient relative mx-auto flex flex-col overflow-hidden ${banner ? '' : 'rounded-b-lg'}`,
            // screen height left for the card once the band is taken out
            '[--vh:calc(100svh-var(--band))] h-[var(--vh)]',
            // one design px: scales with the width; past 1280px it keeps growing
            // (wordmark + taco together) as long as the card fits the screen height
            '[--ul:min(100cqw/1280,max(1px,var(--vh)/716))]',
            // mobile spacing scale (390x844 frame)
            '[--m:min(100cqw/390,var(--vh)/844)]',
            // mobile wordmark: full width minus 16px margins on tall phones,
            // limited by height on short ones so the taco keeps its room
            '[--ut:min((100cqw-32px)/517,(var(--vh)-260px)/780)]',
            'hero:block hero:h-[calc(716*var(--ul))] hero:[--ut:var(--ul)]',
          ].join(' ')}
        >
          {/* Wordmark. Mobile/tablet: top of the card, centred.
              Desktop: positions from the design. */}
          <div
            className={[
              'relative shrink-0 [--u:var(--ut)]',
              'h-[calc(580*var(--u))]',
              'mt-[calc(100*var(--m)-235*var(--u))] ml-[calc((100%-517*var(--u))/2-54*var(--u))]',
              // centred content column, 1280 design px wide
              'hero:absolute hero:inset-0 hero:mx-auto hero:my-0 hero:h-full hero:max-w-[calc(1280*var(--ul))]',
            ].join(' ')}
          >
            {/* DEUX 22 wordmark: set --cap to the brand font's cap-height ratio */}
            <h1
              className="font-display text-ink absolute leading-none font-black uppercase [--cap:0.7066] [--tracking:0.0026em]"
              style={{
                left: u(45),
                top: u(235),
                width: u(571 - 45),
                fontSize: `calc(${u(162)} / var(--cap))`,
                letterSpacing: 'var(--tracking)',
              }}
            >
              <WordLine delay={0.1}>Deux</WordLine>
              <WordLine
                delay={0.25}
                className="text-right"
                style={{ marginTop: u(17), marginRight: u(-6) }}
              >
                <span className="sr-only"> </span>22
              </WordLine>
            </h1>

            {/* Sun mark */}
            <SunMark
              className="text-ink absolute"
              style={{ left: u(59), top: u(404), width: u(232) }}
            />
          </div>

          {/* Area under the wordmark. On mobile it's a size container, so the
              taco group can scale to whatever space is left. */}
          <div className="relative mt-[calc(16*var(--m))] min-h-0 flex-1 [container-type:size] hero:absolute hero:inset-0 hero:mt-0 hero:[container-type:normal]">
            {/* Taco, luchador and limes, anchored to the card's right edge.
                Mobile: content (design y 95..721) centred vertically, scaled to
                fit both the width and the height of the area. */}
            <div
              className={[
                'absolute right-0 [--u:var(--uc)]',
                '[--uc:min(100cqw/700,100cqh/640)] hero:[--uc:var(--ul)]',
                'h-[calc(807*var(--u))] w-[calc(1280*var(--u))]',
                'top-[calc(50%-408*var(--u))] hero:top-0',
              ].join(' ')}
            >
              {/* Limes behind the taco */}
              <Lime
                cx={667.5}
                cy={678 - LIFT}
                scale={0.98}
                transform="none"
                delay={0.75}
                progress={scrollYProgress}
                parallax={{ y: [0, -50], rotate: [0, 15] }}
              />

              {/* Taco */}
              <motion.img
                src={tacos}
                alt="Une main qui tient un taco au poisson frit"
                draggable={false}
                className="absolute max-w-none select-none"
                style={{ left: u(531), top: u(216 - LIFT), width: u(749) }}
                initial={{ opacity: 0, x: 120, rotate: 6 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 70,
                  damping: 16,
                  delay: 0.2,
                }}
              />

              {/* Luchador lying on the taco */}
              <motion.div
                className="absolute"
                style={{ left: u(704), top: u(-LIFT), width: u(520) }}
                initial={{ opacity: 0, y: -160, rotate: -12 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 110,
                  damping: 11,
                  delay: 0.7,
                }}
              >
                <img
                  src={luchadorFlying}
                  alt=""
                  draggable={false}
                  className="w-full select-none"
                />
              </motion.div>

              {/* Floating limes */}
              <Lime
                cx={781.5}
                cy={20}
                scale={0.72}
                mobile={{ cx: 600, cy: 140, scale: 0.5 }}
                transform="rotate(165deg)"
                delay={0.55}
                progress={scrollYProgress}
                parallax={{ y: [0, -35], x: [0, -40], rotate: [0, -10] }}
              />
              <Lime
                cx={1226}
                cy={232.5}
                scale={0.58}
                transform="rotate(-150deg) scaleX(-1)"
                delay={0.65}
                progress={scrollYProgress}
                parallax={{
                  y: [0, 60],
                  x: [0, 70],
                  rotate: [0, 20],
                }}
              />
            </div>
          </div>
        </div>
        {banner && <HeroBand {...banner} />}
      </section>
    </MotionConfig>
  )
}
