import { Link, useRouterState } from '@tanstack/react-router'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react'
import { useLenis } from 'lenis/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import { EASE } from '#/components/motion/primitives'
import {
  NAV_CTA,
  NAV_DIRECTIONS,
  NAV_LINKS,
  NAV_MENU_CARTES,
} from '#/content/nav'

/**
 * Fixed site nav.
 * - Transparent over the top of the page; once scrolled it becomes a
 *   floating blurred pill. Hides while scrolling down, comes back up.
 * - From lg: links with a pill that slides to the hovered (or current)
 *   link; "Le menu" opens a dropdown with the two cartes. Réserver on the
 *   right.
 * - Below lg: a button that morphs into an ×, opening a full-screen menu
 *   that grows out of the button as a circle. "Le menu" swaps the list
 *   for the two cartes in place.
 *
 * It publishes its visible height as `--nav-h` on <html>, so sticky bars
 * (the menu's category tabs) can sit under it.
 */
export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    // hide when going down past the top, show again when going up
    if (y > prev && y > 160) setHidden(true)
    else if (y < prev - 4) setHidden(false)
  })

  const shown = !hidden || open

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--nav-h',
      shown ? '5rem' : '0px',
    )
  }, [shown])

  // Close the menu when the page changes
  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <motion.header
        className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 md:pt-4"
        animate={{ y: shown ? '0%' : '-120%' }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="mx-auto max-w-[1280px] px-3 sm:px-6">
          <div
            // The floating cream bar only exists from lg (with the links);
            // below that just the buttons float, and the empty part of the
            // row lets clicks through.
            className={`pointer-events-none flex items-center justify-between gap-4 rounded-full p-1.5 transition-[background-color,box-shadow,backdrop-filter] duration-500 lg:pointer-events-auto ${
              scrolled && !open
                ? 'lg:bg-cream/75 lg:shadow-[0_8px_30px_-12px_rgb(0_0_0/0.35)] lg:backdrop-blur-md'
                : 'bg-transparent'
            }`}
          >
            <DesktopLinks pathname={pathname} />

            <div className="pointer-events-auto ml-auto flex items-center gap-2">
              <a
                href={NAV_CTA.href}
                className="group bg-ink text-cream hover:bg-chili hover:text-ink focus-visible:bg-chili focus-visible:text-ink hidden items-center gap-1.5 rounded-full px-5 py-3 text-sm font-bold transition-colors duration-300 sm:inline-flex"
              >
                {NAV_CTA.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <MenuButton open={open} onToggle={() => setOpen((o) => !o)} />
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && <MobileMenu onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Desktop links with a sliding pill, "Le menu" opens a dropdown       */
/* ------------------------------------------------------------------ */

function DesktopLinks({ pathname }: { pathname: string }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [drop, setDrop] = useState(false)
  // '/' only on the home page itself; the others also cover sub-paths
  const current = NAV_LINKS.find((l) =>
    l.to === '/' ? pathname === '/' : pathname.startsWith(l.to),
  )?.to
  const lit = hovered ?? current

  return (
    <nav aria-label="Navigation principale" className="hidden lg:block">
      <ul
        className="bg-ink/5 flex items-center gap-1 rounded-full p-1"
        onMouseLeave={() => setHovered(null)}
      >
        {NAV_LINKS.map((l) => {
          const hasDrop = l.to === '/menu'
          return (
            <li
              key={l.to}
              className="relative"
              onMouseEnter={hasDrop ? () => setDrop(true) : undefined}
              onMouseLeave={hasDrop ? () => setDrop(false) : undefined}
              onFocus={hasDrop ? () => setDrop(true) : undefined}
              onBlur={
                hasDrop
                  ? (e) => {
                      if (!e.currentTarget.contains(e.relatedTarget))
                        setDrop(false)
                    }
                  : undefined
              }
              onKeyDown={
                hasDrop
                  ? (e) => e.key === 'Escape' && setDrop(false)
                  : undefined
              }
            >
              <Link
                to={l.to}
                onMouseEnter={() => setHovered(l.to)}
                onFocus={() => setHovered(l.to)}
                onBlur={() => setHovered(null)}
                onClick={() => setDrop(false)}
                aria-current={current === l.to ? 'page' : undefined}
                aria-haspopup={hasDrop ? 'true' : undefined}
                aria-expanded={hasDrop ? drop : undefined}
                className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-300 outline-none xl:px-5 ${
                  lit === l.to ? 'text-cream' : 'text-ink'
                }`}
              >
                {lit === l.to && (
                  <motion.span
                    layoutId="nav-pill"
                    className="bg-ink absolute inset-0 rounded-full"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{l.label}</span>
                {hasDrop && (
                  <ChevronDown
                    aria-hidden="true"
                    className={`relative -mr-1 size-3.5 transition-transform duration-300 ${
                      drop ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </Link>

              {hasDrop && (
                <AnimatePresence>
                  {drop && <MenuDropdown onPick={() => setDrop(false)} />}
                </AnimatePresence>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function MenuDropdown({ onPick }: { onPick: () => void }) {
  return (
    // pt-3 is an invisible bridge so the pointer can travel down to it
    <div className="absolute top-full left-0 pt-3">
      <motion.ul
        className="bg-cream w-80 origin-top-left rounded-3xl p-2 shadow-[0_18px_50px_-15px_rgb(0_0_0/0.45)]"
        initial={{ opacity: 0, y: -8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{
          opacity: 0,
          y: -6,
          scale: 0.97,
          transition: { duration: 0.15 },
        }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {NAV_MENU_CARTES.map((c, i) => (
          <motion.li
            key={c.carte}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE, delay: 0.05 + i * 0.05 }}
          >
            <Link
              to="/menu"
              search={{ carte: c.carte }}
              onClick={onPick}
              className="group hover:bg-ink focus-visible:bg-ink flex items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-colors duration-300 outline-none"
            >
              <span>
                <span className="font-display text-ink group-hover:text-sun-300 group-focus-visible:text-sun-300 block text-2xl leading-none uppercase transition-colors duration-300">
                  {c.label}
                </span>
                <span className="text-ink/60 group-hover:text-cream/70 group-focus-visible:text-cream/70 mt-1 block text-xs font-medium transition-colors duration-300">
                  {c.blurb}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="text-ink group-hover:text-cream group-focus-visible:text-cream size-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
              />
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile: menu button (two lines -> ×) and full-screen menu           */
/* ------------------------------------------------------------------ */

function MenuButton({
  open,
  onToggle,
}: {
  open: boolean
  onToggle: () => void
}) {
  const line =
    'bg-cream absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
      className="bg-ink focus-visible:ring-ink ring-cream/25 relative size-12 rounded-full ring-1 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 lg:hidden"
    >
      <motion.span
        className={line}
        initial={false}
        animate={open ? { top: '50%', rotate: 45 } : { top: '40%', rotate: 0 }}
        style={{ translateY: '-50%' }}
        transition={{ duration: 0.4, ease: EASE }}
      />
      <motion.span
        className={line}
        initial={false}
        animate={open ? { top: '50%', rotate: -45 } : { top: '60%', rotate: 0 }}
        style={{ translateY: '-50%' }}
        transition={{ duration: 0.4, ease: EASE }}
      />
    </button>
  )
}

// The menu grows out of the menu button (top right)
const ORIGIN = 'calc(100% - 2.6rem) 2.6rem'

const BIG =
  'font-display text-ink hover:text-cream inline-block text-[min(15vw,6.5rem)] leading-[1.02] uppercase transition-colors'

function MobileMenu({ onClose }: { onClose: () => void }) {
  const lenis = useLenis()
  const [sub, setSub] = useState(false)
  // the first list waits for the circle to open; later swaps don't
  const [swapped, setSwapped] = useState(false)
  const { pathname, carte } = useRouterState({
    select: (s) => ({
      pathname: s.location.pathname,
      carte: (s.location.search as { carte?: string }).carte ?? 'bouffe',
    }),
  })

  // Lock the page while open; Esc closes
  useEffect(() => {
    const root = document.documentElement
    lenis?.stop()
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      root.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lenis, onClose])

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="bg-chili fixed inset-0 z-40 flex flex-col overflow-hidden lg:hidden"
      initial={{ clipPath: `circle(0% at ${ORIGIN})` }}
      animate={{ clipPath: `circle(150% at ${ORIGIN})` }}
      exit={{
        clipPath: `circle(0% at ${ORIGIN})`,
        transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: 0.15 },
      }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
    >
      <nav
        aria-label="Navigation principale"
        className="relative flex flex-1 flex-col justify-center px-5 pt-24 pb-10 sm:px-8"
      >
        {/* Both lists share one grid cell: switching to the cartes swaps
            the words in place, so nothing below moves. */}
        <div className="grid *:[grid-area:1/1]">
          {/* invisible copy of the main list: keeps the cell its height
              while the shorter cartes list shows */}
          <ul aria-hidden="true" className="invisible space-y-1">
            {NAV_LINKS.map((l) => l.label).map((label) => (
              <li key={label} className="-mt-[0.3em] pt-[0.3em]">
                <span className={BIG}>{label}</span>
              </li>
            ))}
          </ul>
          <AnimatePresence initial={false}>
            {sub ? (
              <ul key="cartes" className="space-y-1 self-start">
                <MaskLine i={0} delay={0.15}>
                  <button
                    type="button"
                    onClick={() => setSub(false)}
                    className="text-ink/80 hover:text-cream inline-flex items-center gap-2 py-2 text-sm font-bold tracking-wide uppercase transition-colors"
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                    Le menu
                  </button>
                </MaskLine>
                {NAV_MENU_CARTES.map((c, i) => (
                  <MaskLine key={c.carte} i={i + 1} delay={0.15}>
                    <Link
                      to="/menu"
                      search={{ carte: c.carte }}
                      onClick={onClose}
                      className={`${BIG} ${
                        pathname === '/menu' && carte === c.carte
                          ? 'text-cream'
                          : ''
                      }`}
                    >
                      {c.label}
                    </Link>
                    <span className="text-ink/70 mt-1 mb-3 block text-sm font-medium">
                      {c.blurb}
                    </span>
                  </MaskLine>
                ))}
              </ul>
            ) : (
              <ul key="main" className="space-y-1 self-start">
                {NAV_LINKS.map((l, i) => (
                  <MaskLine key={l.to} i={i} delay={swapped ? 0.15 : 0.3}>
                    {l.to === '/menu' ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSwapped(true)
                          setSub(true)
                        }}
                        aria-expanded={false}
                        className={`${BIG} group inline-flex items-center gap-[0.15em] ${
                          pathname === '/menu' ? 'text-cream' : ''
                        }`}
                      >
                        {l.label}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-[0.45em] -translate-y-[0.14em] transition-transform group-hover:translate-x-1 group-hover:-translate-y-[0.14em]"
                          strokeWidth={3}
                        />
                      </button>
                    ) : (
                      <Link
                        to={l.to}
                        onClick={onClose}
                        // current page in cream (the router sets data-status)
                        className={`${BIG} data-[status=active]:text-cream`}
                        activeOptions={{ exact: true, includeSearch: false }}
                      >
                        {l.label}
                      </Link>
                    )}
                  </MaskLine>
                ))}
              </ul>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          className="mt-10 flex items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.75 }}
        >
          <a
            href={NAV_CTA.href}
            onClick={onClose}
            className="bg-ink text-cream inline-flex h-14 items-center gap-1.5 rounded-full px-6 text-base font-bold"
          >
            {NAV_CTA.label}
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </a>
          <a
            href={NAV_DIRECTIONS}
            target="_blank"
            rel="noreferrer"
            aria-label="Itinéraire vers le Deux22"
            title="Itinéraire"
            className="group text-ink hover:text-cream inline-flex p-1 transition-colors"
          >
            <MapPin
              aria-hidden="true"
              className="size-7 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </nav>
    </motion.div>
  )
}

/** One line of the big list, rising out of a mask (0.3em above the
 * capitals so accents like É show). */
function MaskLine({
  i,
  delay,
  children,
}: {
  i: number
  delay: number
  children: ReactNode
}) {
  return (
    <li className="-mt-[0.3em] overflow-hidden pt-[0.3em]">
      <motion.div
        initial={{ y: '110%', rotate: 4 }}
        animate={{ y: '0%', rotate: 0 }}
        exit={{
          y: '-110%',
          transition: {
            duration: 0.3,
            ease: [0.5, 0, 0.75, 0],
            delay: i * 0.03,
          },
        }}
        transition={{ duration: 0.8, ease: EASE, delay: delay + i * 0.07 }}
        className="origin-bottom-left"
      >
        {children}
      </motion.div>
    </li>
  )
}
