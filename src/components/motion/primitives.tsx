import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { Fragment, useEffect, useRef } from 'react'
import type { MotionValue } from 'motion/react'
import type { ReactNode } from 'react'

import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'

export const EASE = [0.22, 1, 0.36, 1] as const

/* ------------------------------------------------------------------ */
/* FadeUp: simple reveal when scrolled into view                       */
/* ------------------------------------------------------------------ */

export function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/* WordReveal: words light up one by one as the text scrolls through   */
/* the viewport. Highlighted phrases get a colour chip that wipes in.  */
/* ------------------------------------------------------------------ */

export type Token = { w: string; hl?: string; glue?: boolean }

/** Turn plain text into tokens (one per word). */
export const words = (text: string): Array<Token> =>
  text
    .split(' ')
    .filter(Boolean)
    .map((w) => ({ w }))

export function WordReveal({
  tokens,
  className,
}: {
  tokens: Array<Token>
  className?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'end 0.55'],
  })
  const n = tokens.length
  return (
    <p ref={ref} className={className}>
      {tokens.map((t, i) => (
        <Fragment key={i}>
          {i > 0 && !t.glue ? ' ' : null}
          <RevealWord
            token={t}
            range={[i / n, (i + 1) / n]}
            progress={scrollYProgress}
          />
        </Fragment>
      ))}
    </p>
  )
}

function RevealWord({
  token,
  range,
  progress,
}: {
  token: Token
  range: [number, number]
  progress: MotionValue<number>
}) {
  const still = usePrefersReducedMotion()
  const opacity = useTransform(progress, range, still ? [1, 1] : [0.15, 1])
  const fill = useTransform(progress, range, still ? [1, 1] : [0, 1])

  if (!token.hl) return <motion.span style={{ opacity }}>{token.w}</motion.span>

  return (
    <span className="relative inline-block px-[0.16em]">
      <motion.span
        aria-hidden="true"
        className={`absolute inset-x-0 top-[0.1em] bottom-[0.02em] origin-left rounded-[0.18em] ${token.hl}`}
        style={{ scaleX: fill }}
      />
      <motion.span className="relative" style={{ opacity }}>
        {token.w}
      </motion.span>
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Counter: counts up when scrolled into view                          */
/* ------------------------------------------------------------------ */

export function Counter({
  from = 0,
  to,
  duration = 1.6,
  className,
}: {
  from?: number
  to: number
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const still = usePrefersReducedMotion()
  const value = useMotionValue(from)
  const text = useTransform(value, (v) => String(Math.round(v)))

  useEffect(() => {
    if (!inView) return
    if (still) {
      value.set(to)
      return
    }
    const controls = animate(value, to, { duration, ease: EASE })
    return () => controls.stop()
  }, [inView, still, to, duration, value])

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  )
}

/* ------------------------------------------------------------------ */
/* Marquee: endless band, speeds up and flips with scroll velocity     */
/* ------------------------------------------------------------------ */

const wrap = (min: number, max: number, v: number) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

export function Marquee({
  children,
  baseVelocity = -3,
  className,
}: {
  children: ReactNode
  /** % of one copy per second; negative moves left */
  baseVelocity?: number
  className?: string
}) {
  const still = usePrefersReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), {
    damping: 50,
    stiffness: 400,
  })
  const boost = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  // Four copies: moving between -25% and -50% shifts by exactly one copy
  const x = useTransform(baseX, (v) => `${wrap(-50, -25, v)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (still) return
    let move = direction.current * baseVelocity * (delta / 1000)
    const b = boost.get()
    if (b < 0) direction.current = -1
    else if (b > 0) direction.current = 1
    move += direction.current * move * b
    baseX.set(baseX.get() + move)
  })

  return (
    <div className={`overflow-hidden ${className ?? ''}`}>
      <motion.div className="flex w-max whitespace-nowrap" style={{ x }}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            aria-hidden={i > 0 ? true : undefined}
            className="flex shrink-0 items-center"
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* RiseTitle: letters rise out of a mask, on mount or when in view     */
/* ------------------------------------------------------------------ */

export function RiseTitle({
  text,
  delay = 0,
  onView = false,
  className,
}: {
  text: string
  delay?: number
  /** Animate when scrolled into view instead of on mount */
  onView?: boolean
  className?: string
}) {
  // Watch the whole title: the letters themselves start hidden by their mask,
  // so they would never count as "in view" on their own.
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const show = !onView || inView
  let k = 0

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flex flex-wrap gap-x-[0.22em]">
        {text.split(' ').map((word, wi) => (
          <span key={wi} className="flex">
            {[...word].map((ch, ci) => {
              const i = k++
              return (
                // Mask extends 0.2em above the capitals so accents (É) show
                <span
                  key={ci}
                  className="-mt-[0.2em] block overflow-hidden pt-[0.2em]"
                >
                  <motion.span
                    className="text-trim-cap block pt-[0.04em] pb-[0.16em]"
                    initial={{ y: '110%' }}
                    animate={{ y: show ? '0%' : '110%' }}
                    // Leaving (inside AnimatePresence): lift out the top
                    exit={{
                      y: '-110%',
                      transition: {
                        duration: 0.35,
                        // accelerate away (the entrance decelerates in)
                        ease: [0.5, 0, 0.75, 0],
                        delay: i * 0.02,
                      },
                    }}
                    transition={{
                      duration: 0.9,
                      ease: EASE,
                      delay: delay + i * 0.03,
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              )
            })}
          </span>
        ))}
      </span>
    </span>
  )
}
