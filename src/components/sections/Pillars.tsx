import { Link, linkOptions } from '@tanstack/react-router'
import type { LinkOptions } from '@tanstack/react-router'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'
import { ArrowUpRight } from 'lucide-react'
import type { MotionValue, Variants } from 'motion/react'

// First Version I will decide
import tacos from '#/assets/linksection/tostada-cutout.png'
import character from '#/assets/linksection/navy-tshirt-cutout.png'
import drink from '#/assets/linksection/red-cocktail-cutout.png'

// Second Version I will decide
// import tacos from '#/assets/linksection/luchadors-sharing-tacos.jpg'
// import character from '#/assets/linksection/tshirts-on-brick-wall.jpg'
// import drink from '#/assets/linksection/luchador-serving-beer.jpg'

type Pillar = {
  word: string
  link: LinkOptions
  tagline: string
  /** Row fill on hover */
  fill: string
  /** Sticker that follows the cursor */
  sticker: string
  stickerClass: string
}

// Copy is placeholder: swap in the real descriptions and links.
const PILLARS: Array<Pillar> = [
  {
    word: 'Bar',
    link: linkOptions({ to: '/menu', search: { carte: 'bar' } }),
    tagline: 'Mezcal, cocktails & bières locales',
    fill: 'bg-sun-300',
    sticker: drink,
    stickerClass: 'w-56 -rotate-12',
  },
  {
    word: 'Bouffe',
    link: linkOptions({ to: '/menu', search: { carte: 'bouffe' } }),
    tagline: 'Tacos, ceviche & cuisine de rue',
    fill: 'bg-chili',
    sticker: tacos,
    stickerClass: 'w-80',
  },
  {
    word: 'Boutique',
    // the shop is the gallery's Boutique filter for now
    link: linkOptions({ to: '/galerie', search: { filtre: 'boutique' } }),
    tagline: 'Sauces, merch & épicerie',
    fill: 'bg-luchador',
    sticker: character,
    stickerClass: 'w-80',
  },
]

const EASE = [0.22, 1, 0.36, 1] as const

/* ------------------------------------------------------------------ */
/* Letters: rise in on scroll, roll to a second copy on hover          */
/* ------------------------------------------------------------------ */

const riseVariants: Variants = {
  hidden: { y: '115%' },
  visible: (i: number) => ({
    y: '0%',
    transition: { duration: 0.9, ease: EASE, delay: i * 0.035 },
  }),
}

const rollVariants: Variants = {
  visible: (i: number) => ({
    y: '0%',
    transition: { duration: 0.5, ease: EASE, delay: i * 0.025 },
  }),
  hover: (i: number) => ({
    y: '-100%',
    transition: { duration: 0.5, ease: EASE, delay: i * 0.025 },
  }),
}

function RollingWord({ word, offset }: { word: string; offset: number }) {
  return (
    <span aria-hidden="true" className="flex">
      {word.split('').map((ch, i) => (
        <span key={i} className="relative block overflow-hidden">
          <motion.span
            className="block"
            custom={offset + i}
            variants={riseVariants}
          >
            <motion.span
              className="relative block"
              custom={i}
              variants={rollVariants}
            >
              {/* Each copy is trimmed to cap height plus padding (room for the Q tail),
                  so the clip hides the second copy exactly */}
              <span className="text-trim-cap block pt-[0.04em] pb-[0.16em]">
                {ch}
              </span>
              <span className="text-trim-cap absolute top-full left-0 block pt-[0.04em] pb-[0.16em]">
                {ch}
              </span>
            </motion.span>
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* One row                                                             */
/* ------------------------------------------------------------------ */

/** True on devices without hover (phones, tablets). False during SSR. */
function useIsTouch() {
  const [touch, setTouch] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: none)')
    const update = () => setTouch(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return touch
}

function PillarRow({
  pillar,
  index,
  progress,
  onHover,
}: {
  pillar: Pillar
  index: number
  progress: MotionValue<number>
  onHover: (i: number | null) => void
}) {
  const still = usePrefersReducedMotion()
  // Rows drift in alternating directions while the section scrolls by
  const dir = index % 2 === 0 ? 1 : -1
  const drift = useSpring(
    useTransform(progress, [0, 1], still ? [0, 0] : [dir * 6, dir * -6]),
    { stiffness: 80, damping: 20, mass: 0.5 },
  )
  const x = useTransform(drift, (v) => `${v}%`)

  const ref = useRef<HTMLLIElement>(null)
  // Letters rise in once the row is 40% visible
  const entered = useInView(ref, { once: true, amount: 0.4 })
  // Touch screens: the row crossing the middle of the screen gets the hover look
  const centered = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const isTouch = useIsTouch()
  const highlighted = isTouch && entered && centered

  return (
    <motion.li
      ref={ref}
      className="border-ink/15 relative border-t last:border-b"
      initial="hidden"
      animate={!entered ? 'hidden' : highlighted ? 'hover' : 'visible'}
      whileHover="hover"
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
    >
      <Link
        {...pillar.link}
        className="group text-ink relative block overflow-hidden outline-none"
      >
        {/* Colour fill wiping up from the bottom, full screen width */}
        <motion.span
          aria-hidden="true"
          className={`absolute inset-0 origin-bottom ${pillar.fill} group-focus-visible:scale-y-100`}
          variants={{
            hidden: { scaleY: 0 },
            visible: { scaleY: 0, transition: { duration: 0.5, ease: EASE } },
            hover: { scaleY: 1, transition: { duration: 0.5, ease: EASE } },
          }}
        />

        {/* Content: max 1280px */}
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-5 sm:px-8 sm:py-6 lg:flex-row lg:items-center lg:gap-8">
          {/* Index + tagline */}
          <div className="flex items-baseline justify-between gap-4 lg:w-48 lg:shrink-0 lg:flex-col lg:items-start lg:gap-2">
            <span className="text-right text-sm leading-snug opacity-80 md:text-base lg:text-left lg:text-lg">
              {pillar.tagline}
            </span>
          </div>

          {/* The word */}
          <motion.span
            style={{ x }}
            // Stacked below lg (full-width word). Side by side from lg: sized to the
            // room left beside the tagline (192px) and arrow (80px) + gaps/padding,
            // with a margin for the scroll drift; capped at 10.5rem.
            className="font-display block min-w-0 flex-1 text-[min(19vw,13.5rem)] leading-[0.8] font-black uppercase lg:text-[min(10.5rem,calc((min(100vw,1280px)-400px)/4.8))]"
          >
            <span className="sr-only">{pillar.word}</span>
            <RollingWord word={pillar.word} offset={index * 3} />
          </motion.span>

          {/* Arrow */}
          <motion.span
            aria-hidden="true"
            className="border-current/30 absolute top-5 right-4 hidden size-14 items-center justify-center rounded-full border sm:right-8 lg:static lg:flex lg:size-20 xl:size-16"
            variants={{
              hidden: { rotate: 45, scale: 0.6, opacity: 0 },
              visible: { rotate: 45, scale: 0.85, opacity: 1 },
              hover: { rotate: 0, scale: 1, opacity: 1 },
            }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <ArrowUpRight className="size-1/2" strokeWidth={1.75} />
          </motion.span>
        </div>
      </Link>
    </motion.li>
  )
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Pillars() {
  const ref = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const still = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Cursor-following sticker
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 260, damping: 26, mass: 0.6 })
  const tilt = useTransform(useVelocity(sx), [-2000, 0, 2000], [-25, 0, 25], {
    clamp: true,
  })

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !listRef.current) return
    const r = listRef.current.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        aria-label="Bar, Bouffe, Boutique"
        className="text-ink overflow-x-clip pt-14 md:pt-20"
      >
        {/* Intro: max 1280px */}
        <div className="mx-auto flex max-w-[1280px] px-4 pb-10 sm:px-8 md:justify-end md:pb-14">
          <motion.p
            className="max-w-md text-xl md:text-2xl leading-snug md:text-right"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            Un bar, une cuisine, une boutique. Trois façons de vivre Deux22, une
            seule adresse.
          </motion.p>
        </div>

        {/* The three links */}
        <ul
          ref={listRef}
          className="relative"
          onPointerMove={onPointerMove}
          onPointerLeave={() => setActive(null)}
        >
          {PILLARS.map((p, i) => (
            <PillarRow
              key={p.word}
              pillar={p}
              index={i}
              progress={scrollYProgress}
              onHover={setActive}
            />
          ))}

          {/* Sticker that follows the cursor (mouse only) */}
          {!still && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-10 hidden md:block"
              style={{ x: sx, y: sy, rotate: tilt }}
            >
              <AnimatePresence mode="popLayout">
                {active !== null && (
                  <motion.img
                    key={active}
                    src={PILLARS[active].sticker}
                    alt=""
                    className={`max-w-none -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)] ${PILLARS[active].stickerClass}`}
                    initial={{ opacity: 0, scale: 0.3, rotate: -30 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.3, rotate: 30 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </ul>

        <div className="h-14 md:h-20" />
      </section>
    </MotionConfig>
  )
}
