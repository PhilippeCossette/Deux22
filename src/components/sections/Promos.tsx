import { MotionConfig, motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { RiseTitle } from '#/components/motion/primitives'
import { DRINK, HAPPY_HOUR, TACO_TUESDAY } from '#/content/promos'
import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'
import type { Photo } from '#/lib/photo'

/**
 * Home page, after the three links: on a cream band, a full-width
 * "Promos" title, then Taco Tuesday, the happy hour and the cocktail du
 * moment. Each promo is a clean photo with its text underneath, laid out
 * the same way so everything lines up. Desktop: one row. Phones:
 * stacked, one under the other.
 * Content lives in content/promos.ts. Hides itself if all three are off.
 */
export function Promos() {
  const promos = [
    TACO_TUESDAY && (
      <PromoCard
        key="tacos"
        label={TACO_TUESDAY.label}
        photo={TACO_TUESDAY.photo}
        alt={TACO_TUESDAY.alt}
        title={TACO_TUESDAY.title}
        value={`${TACO_TUESDAY.price} ${TACO_TUESDAY.unit}`}
        text={TACO_TUESDAY.text}
      />
    ),
    HAPPY_HOUR && <HappyHourCard key="happy" {...HAPPY_HOUR} />,
    DRINK && (
      <PromoCard
        key="drink"
        label={DRINK.label}
        photo={DRINK.photo}
        alt={DRINK.alt}
        title={DRINK.name}
        text={DRINK.text}
      />
    ),
  ].filter(Boolean)

  const count = promos.length
  if (count === 0) return null

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="promos-title"
        className="bg-cream text-ink mt-24 rounded-lg md:mt-36"
      >
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 md:py-24">
          {/* Giant title, the full width of the content */}
          <h2 id="promos-title">
            <FitText className="text-[min(16vw,10rem)] leading-[0.85] uppercase">
              <RiseTitle text="Promos" onView />
            </FitText>
          </h2>

          {/* Phones and small tablets: stacked, one promo per row (kept
              from getting too wide). md+: one column per promo. */}
          <ul
            className={`mx-auto mt-12 grid max-w-md gap-x-6 gap-y-14 md:mt-16 md:max-w-none ${GRID[count]}`}
          >
            {promos.map((promo, i) => (
              <Reveal key={i} i={i}>
                {promo}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  )
}

const GRID: Record<number, string> = {
  1: 'md:max-w-md! md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
}

/** Each promo rises in, one after the other. */
function Reveal({ i, children }: { i: number; children: ReactNode }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
    >
      {children}
    </motion.li>
  )
}

/* ------------------------------------------------------------------ */
/* One promo, read like a line on a menu: the photo, then the title    */
/* with the key info (price, hours) on the right, a thin rule, and     */
/* under it when it runs and an optional description.                  */
/* ------------------------------------------------------------------ */

function PromoCard({
  label,
  photo,
  alt,
  title,
  value,
  text,
  extra,
}: {
  /** When it runs ("Tous les mardis"), under the rule */
  label: string
  photo: Photo
  alt: string
  title: string
  /** Price or hours, on the title's line (optional) */
  value?: string
  /** Optional description, after the label */
  text?: string
  /** Anything else at the bottom (the happy hour's live dot) */
  extra?: ReactNode
}) {
  return (
    <article>
      {/* The photo: portrait, ink outline, hard shadow. Not clickable, so
          no hover effect. */}
      <div className="ring-ink bg-ink relative aspect-4/5 overflow-hidden rounded-lg shadow-[5px_5px_0_var(--color-ink)] ring-2">
        <ParallaxPhoto src={photo} alt={alt} />
      </div>

      {/* Title left, price / hours right. Same title size on every card; a
          long one wraps, and the value drops under it if there's no room. */}
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3 className="text-[2rem] leading-[0.9] uppercase lg:text-[2.5rem]">
          <RiseTitle text={title} onView delay={0.2} />
        </h3>
        {value && (
          <motion.p
            className="text-lg font-bold whitespace-nowrap tabular-nums lg:text-xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {value}
          </motion.p>
        )}
      </div>

      {/* The rule draws itself from the left */}
      <motion.hr
        className="border-ink mt-4 origin-left border-t"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      />

      <p className="mt-4 text-base font-bold">{label}</p>
      {text && (
        <p className="text-ink/70 mt-1 text-base leading-snug">{text}</p>
      )}
      {extra}
    </article>
  )
}

/** A photo filling its frame, drifting slightly inside it while the page
 * scrolls (a gentle parallax; still for reduced motion). */
function ParallaxPhoto({ src, alt }: { src: Photo; alt: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const still = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    still ? ['0%', '0%'] : ['-5%', '5%'],
  )
  return (
    <motion.img
      ref={ref}
      src={src.src}
      srcSet={src.srcset}
      // the card is at most 28rem wide, a third of the row from md
      sizes="(min-width: 768px) min(34vw, 420px), min(100vw, 28rem)"
      alt={alt}
      loading="lazy"
      draggable={false}
      // a bit larger than the frame, so the drift never shows an edge
      className="size-full scale-[1.12] object-cover select-none"
      style={{ y }}
    />
  )
}

/**
 * A one-line title stretched to the full width of its box: the font size
 * is measured in the browser and redone when the box resizes. Before that
 * (and on the server) it uses the size from `className`.
 */
function FitText({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState<number | null>(null)

  useEffect(() => {
    const b = box.current
    const t = text.current
    if (!b || !t) return
    const fit = () => {
      // width scales with font size, so measure once at 100px
      const prev = t.style.fontSize
      t.style.fontSize = '100px'
      const w = t.scrollWidth
      t.style.fontSize = prev
      if (w > 0) setSize((100 * b.clientWidth) / w)
    }
    fit()
    void document.fonts.ready.then(fit) // again once DEUX has loaded
    const ro = new ResizeObserver(fit)
    ro.observe(b)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={box} className={className}>
      <span
        ref={text}
        className="inline-block w-max"
        style={size ? { fontSize: `${size}px` } : undefined}
      >
        {children}
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Happy hour: a promo like the others, plus a dot that pulses while   */
/* it's happening (Québec time).                                       */
/* ------------------------------------------------------------------ */

/** Hour of the day in Québec, minutes as a fraction */
function hourInQuebec() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Toronto',
    hourCycle: 'h23',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(new Date())
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value)
  return get('hour') + get('minute') / 60
}

function HappyHourCard({
  label,
  title,
  from,
  to,
  deal,
  photo,
  alt,
}: {
  label: string
  title: string
  from: number
  to: number
  deal: string
  photo: Photo
  alt: string
}) {
  // Browser only (the server doesn't know the visitor's "now"), each minute
  const [on, setOn] = useState(false)
  useEffect(() => {
    const tick = () => {
      const h = hourInQuebec()
      setOn(h >= from && h < to)
    }
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [from, to])

  return (
    <PromoCard
      label={label}
      photo={photo}
      alt={alt}
      title={title}
      // French style: a space before the h, and « à » between the hours
      value={`${from} h à ${to} h`}
      text={deal}
      extra={
        on && (
          <p className="mt-3 flex items-center gap-2 text-sm font-bold">
            <span className="relative flex size-2.5">
              <span className="bg-chili absolute inset-0 animate-ping rounded-full opacity-75" />
              <span className="bg-chili relative size-2.5 rounded-full" />
            </span>
            En ce moment
          </p>
        )
      }
    />
  )
}
