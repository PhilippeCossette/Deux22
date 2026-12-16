import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useLenis } from 'lenis/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { MotionValue } from 'motion/react'

import { EASE } from '#/components/motion/primitives'
import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'
import type { Photo } from '#/lib/photo'

export type Shot = {
  src: Photo
  alt: string
  /** For cut-out images: a colour behind them, shown whole instead of cropped */
  bg?: string
  /** Shown under the photo in the full-screen viewer (e.g. name · price) */
  caption?: string
}

// Bento layout, one entry per tile (repeats if there are more photos)
const TILES = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-2 row-span-1',
]

// Each column drifts at its own speed as you scroll
const DRIFT = [40, -30, 60, -20, 30, -40]

/**
 * Photo grid: tiles wipe in when scrolled to and drift a little with the
 * scroll. A click opens a full-screen viewer (arrows, Esc, swipe).
 * `priority`: how many of the first photos load right away (when the
 * gallery is near the top of the page); the rest load as you scroll.
 */
export function Gallery({
  shots,
  priority = 0,
}: {
  shots: Array<Shot>
  priority?: number
}) {
  const ref = useRef<HTMLUListElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <ul
        ref={ref}
        className="grid auto-rows-[42vw] grid-cols-2 gap-3 md:auto-rows-60 md:grid-cols-4 lg:auto-rows-72"
      >
        {shots.map((s, i) => (
          <Tile
            key={i}
            shot={s}
            index={i}
            className={TILES[i % TILES.length]}
            progress={scrollYProgress}
            eager={i < priority}
            onOpen={() => setOpen(i)}
          />
        ))}
      </ul>
      <Lightbox shots={shots} index={open} onChange={setOpen} />
    </>
  )
}

function Tile({
  shot,
  index,
  className,
  progress,
  eager,
  onOpen,
}: {
  shot: Shot
  index: number
  className: string
  progress: MotionValue<number>
  eager: boolean
  onOpen: () => void
}) {
  const still = usePrefersReducedMotion()
  const drift = DRIFT[index % DRIFT.length]
  const y = useTransform(progress, [0, 1], still ? [0, 0] : [drift, -drift])

  return (
    // The tile is watched for "in view"; the clip goes on an inner wrapper,
    // because Chrome counts a fully clipped element as not visible.
    <motion.li
      className={`relative ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
      // When the gallery leaves (switching filters on /galerie), each tile
      // wipes up and away, one after the other. On the tile itself, not
      // the inner wipe: tiles never scrolled to must leave too.
      style={{ clipPath: 'inset(0% 0% 0% 0% round 0.75rem)' }}
      exit={{
        clipPath: 'inset(0% 0% 100% 0% round 0.75rem)',
        transition: {
          duration: 0.35,
          ease: [0.65, 0, 0.35, 1],
          delay: Math.min(index, 6) * 0.03,
        },
      }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-lg"
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0% round 0.75rem)' },
          shown: { clipPath: 'inset(0% 0% 0% 0% round 0.75rem)' },
        }}
        transition={{ duration: 1, ease: EASE, delay: (index % 3) * 0.08 }}
      >
        <button
          type="button"
          onClick={onOpen}
          className="group focus-visible:ring-ink block size-full outline-none focus-visible:ring-4 focus-visible:ring-inset"
        >
          <span className="sr-only">Agrandir : {shot.alt}</span>
          {/* Taller than the tile so the drift never shows an edge */}
          <span
            className={`absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 ${shot.bg ?? ''}`}
          >
            <motion.img
              src={shot.src.src}
              srcSet={shot.src.srcset}
              sizes={
                className.includes('col-span-2')
                  ? '(min-width: 768px) min(50vw, 640px), 100vw'
                  : '(min-width: 768px) min(25vw, 320px), 50vw'
              }
              alt=""
              loading={eager ? 'eager' : 'lazy'}
              fetchPriority={eager ? 'high' : 'auto'}
              decoding="async"
              draggable={false}
              className={`absolute inset-x-0 top-[-15%] h-[130%] w-full select-none ${
                shot.bg ? 'object-contain p-[12%]' : 'object-cover'
              }`}
              style={{ y }}
            />
          </span>
        </button>
      </motion.div>
    </motion.li>
  )
}

function Lightbox({
  shots,
  index,
  onChange,
}: {
  shots: Array<Shot>
  index: number | null
  onChange: (i: number | null) => void
}) {
  const lenis = useLenis()
  const [dir, setDir] = useState(1)
  const isOpen = index !== null

  const step = useCallback(
    (d: number) => {
      if (index === null) return
      setDir(d)
      onChange((index + d + shots.length) % shots.length)
    },
    [index, onChange, shots.length],
  )

  // Lock the page scroll and listen to the keyboard while open
  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    lenis?.stop()
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      root.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, lenis, onChange, step])

  const shot = index === null ? null : shots[index]

  const box = (
    <AnimatePresence>
      {shot && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={shot.alt}
          className="bg-ink/90 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm md:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => onChange(null)}
        >
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.img
              key={index}
              src={shot.src.src}
              srcSet={shot.src.srcset}
              sizes="(min-width: 768px) 80vw, 100vw"
              alt={shot.alt}
              custom={dir}
              draggable={false}
              className={`max-h-full max-w-full rounded-lg object-contain select-none ${shot.bg ?? ''}`}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 80, scale: 0.96 }),
                center: { opacity: 1, x: 0, scale: 1 },
                exit: (d: number) => ({ opacity: 0, x: d * -80, scale: 0.96 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) step(1)
                else if (info.offset.x > 80) step(-1)
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </AnimatePresence>

          <LightboxButton
            label="Fermer"
            className="top-4 right-4"
            onClick={() => onChange(null)}
          >
            <X className="size-6" />
          </LightboxButton>
          <LightboxButton
            label="Photo précédente"
            className="top-1/2 left-4 -translate-y-1/2"
            onClick={() => step(-1)}
          >
            <ChevronLeft className="size-6" />
          </LightboxButton>
          <LightboxButton
            label="Photo suivante"
            className="top-1/2 right-4 -translate-y-1/2"
            onClick={() => step(1)}
          >
            <ChevronRight className="size-6" />
          </LightboxButton>
          <p className="text-cream absolute bottom-5 left-1/2 w-max max-w-[80vw] -translate-x-1/2 text-center text-sm">
            {shot.caption && (
              <span className="mb-1 block text-base font-bold">
                {shot.caption}
              </span>
            )}
            <span className="tabular-nums">
              {index + 1} / {shots.length}
            </span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
  // On <body>: the sections move while scrolling (Flow), and a fixed
  // overlay inside a transformed parent would be stuck to it
  return typeof document === 'undefined'
    ? box
    : createPortal(box, document.body)
}

function LightboxButton({
  label,
  className,
  onClick,
  children,
}: {
  label: string
  className: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className={`bg-sand text-ink hover:bg-sun-300 absolute flex size-12 items-center justify-center rounded-full transition-colors ${className}`}
    >
      {children}
    </button>
  )
}
