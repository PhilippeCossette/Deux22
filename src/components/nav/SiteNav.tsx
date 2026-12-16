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
  isCurrent,
  isSubCurrent,
} from '#/content/nav'
import type { NavLink, NavSubLink } from '#/content/nav'

/**
 * Fixed site nav.
 * - Transparent over the top of the page; once scrolled it becomes a
 *   floating blurred pill. Hides while scrolling down, comes back up.
 * - From lg: links with a pill that slides to the hovered (or current)
 *   link; "Le menu" and "À propos" open a dropdown of their pages.
 *   Réserver on the right.
 * - Below lg: a button that morphs into an ×, opening a full-screen menu
 *   that grows out of the button as a circle. "Le menu" and "À propos"
 *   swap the list for their pages in place.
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
  const filtre = useRouterState({
    select: (s) => (s.location.search as { filtre?: string }).filtre,
  })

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
            <DesktopLinks pathname={pathname} filtre={filtre} />

            <div className="pointer-events-auto ml-auto flex items-center gap-2">
              <a
                href={NAV_CTA.href}
                target="_blank"
                rel="noreferrer"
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

function DesktopLinks({
  pathname,
  filtre,
}: {
  pathname: string
  filtre: string | undefined
}) {
  const [hovered, setHovered] = useState<string | null>(null)
  // which link's dropdown is open
  const [drop, setDrop] = useState<string | null>(null)
  // links are told apart by label (two of them go to /galerie)
  const current = NAV_LINKS.find((l) => isCurrent(l, pathname, filtre))?.label
  const lit = hovered ?? current

  return (
    <nav aria-label="Navigation principale" className="hidden lg:block">
      <ul
        className="bg-ink/5 flex items-center gap-1 rounded-full p-1"
        onMouseLeave={() => setHovered(null)}
      >
        {NAV_LINKS.map((l) => {
          const sub = l.sub
          const isOpen = drop === l.label
          const close = () => setDrop(null)
          return (
            <li
              key={l.label}
              className="relative"
              onMouseEnter={sub ? () => setDrop(l.label) : undefined}
              onMouseLeave={sub ? close : undefined}
              onFocus={sub ? () => setDrop(l.label) : undefined}
              onBlur={
                sub
                  ? (e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) close()
                    }
                  : undefined
              }
              onKeyDown={sub ? (e) => e.key === 'Escape' && close() : undefined}
            >
              <Link
                to={l.to}
                search={l.filtre ? { filtre: l.filtre } : undefined}
                // the router's own "active" must match the filter too, or
                // Galerie would count as current on La boutique
                activeOptions={{ exact: true, includeSearch: true }}
                onMouseEnter={() => setHovered(l.label)}
                onFocus={() => setHovered(l.label)}
                onBlur={() => setHovered(null)}
                onClick={close}
                aria-current={current === l.label ? 'page' : undefined}
                aria-haspopup={sub ? 'true' : undefined}
                aria-expanded={sub ? isOpen : undefined}
                className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-300 outline-none xl:px-5 ${
                  lit === l.label ? 'text-cream' : 'text-ink'
                }`}
              >
                {lit === l.label && (
                  <motion.span
                    layoutId="nav-pill"
                    className="bg-ink absolute inset-0 rounded-full"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{l.label}</span>
                {sub && (
                  <ChevronDown
                    aria-hidden="true"
                    className={`relative -mr-1 size-3.5 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </Link>

              {sub && (
                <AnimatePresence>
                  {isOpen && <Dropdown items={sub} onPick={close} />}
                </AnimatePresence>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** A link to a sub-page (for /menu, with the carte to open). */
function SubLink({
  item,
  className,
  onClick,
  children,
}: {
  item: NavSubLink
  className: string
  onClick: () => void
  children: ReactNode
}) {
  return item.carte ? (
    <Link
      to="/menu"
      search={{ carte: item.carte }}
      onClick={onClick}
      className={className}
    >
      {children}
    </Link>
  ) : (
    <Link to={item.to} onClick={onClick} className={className}>
      {children}
    </Link>
  )
}

/**
 * Desktop dropdown: a black panel under the link with one colour card per
 * page. The cards come in one after the other; on hover a cream disc grows
 * out of the arrow and fills the card, the title nudges right and the
 * arrow flies off and comes back.
 */
function Dropdown({
  items,
  onPick,
}: {
  items: Array<NavSubLink>
  onPick: () => void
}) {
  return (
    // pt-3 is an invisible bridge so the pointer can travel down to it
    <div className="absolute top-full left-0 pt-3">
      <motion.ul
        className="bg-ink flex origin-top-left gap-2.5 rounded-[1.75rem] p-3 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.6)]"
        initial={{ opacity: 0, y: -10, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{
          opacity: 0,
          y: -8,
          scale: 0.96,
          transition: { duration: 0.15 },
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      >
        {items.map((c, i) => (
          <motion.li
            key={c.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.04 + i * 0.05 }}
          >
            <SubLink
              item={c}
              onClick={onPick}
              className={`group text-ink focus-visible:ring-cream relative isolate flex h-40 w-52 flex-col justify-between overflow-hidden rounded-[1.25rem] p-4 outline-none focus-visible:ring-2 ${c.fill}`}
            >
              {/* cream disc, centred on the arrow, grows to fill the card */}
              <span
                aria-hidden="true"
                className="bg-cream absolute top-8 right-8 -z-10 size-[30rem] translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-focus-visible:scale-100"
              />
              <span className="flex items-start justify-between gap-3">
                <span className="text-ink/70 text-xs leading-snug font-medium text-balance">
                  {c.blurb}
                </span>
                <span className="bg-ink text-cream relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full">
                  {/* the arrow flies out top-right and a twin comes in */}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-5 group-hover:-translate-y-5 group-focus-visible:translate-x-5 group-focus-visible:-translate-y-5"
                  />
                  <ArrowUpRight
                    aria-hidden="true"
                    className="absolute size-4 -translate-x-5 translate-y-5 transition-transform delay-100 duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0"
                  />
                </span>
              </span>
              <span className="block text-2xl leading-tight font-bold tracking-tight transition-[translate] duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1">
                {c.label}
              </span>
            </SubLink>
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
  'font-display hover:text-cream inline-block text-[min(15vw,6.5rem)] leading-[1.02] uppercase transition-colors'

const SUB_BACK =
  'text-ink/80 hover:text-cream inline-flex items-center gap-2 py-2 text-sm font-bold tracking-wide uppercase transition-colors'
const SUB_BLURB = 'text-ink/70 mt-1 mb-3 block text-sm font-medium'

function MobileMenu({ onClose }: { onClose: () => void }) {
  const lenis = useLenis()
  // the link whose pages are shown instead of the main list
  const [sub, setSub] = useState<NavLink | null>(null)
  // the first list waits for the circle to open; later swaps don't
  const [swapped, setSwapped] = useState(false)
  const { pathname, carte, filtre } = useRouterState({
    select: (s) => {
      const search = s.location.search as { carte?: string; filtre?: string }
      return {
        pathname: s.location.pathname,
        carte: search.carte,
        filtre: search.filtre,
      }
    },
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
        {/* All the lists share one grid cell: opening a sub-list swaps the
            words in place, so nothing below moves. */}
        <div className="grid *:[grid-area:1/1]">
          {/* invisible copies of every list: the cell keeps the height of
              the tallest one, whichever is showing */}
          <ul aria-hidden="true" className="invisible space-y-1">
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="-mt-[0.3em] pt-[0.3em]">
                <span className={BIG}>{l.label}</span>
              </li>
            ))}
          </ul>
          {NAV_LINKS.filter((l) => l.sub).map((l) => (
            <ul key={l.to} aria-hidden="true" className="invisible space-y-1">
              <li className="-mt-[0.3em] pt-[0.3em]">
                <span className={SUB_BACK}>{l.label}</span>
              </li>
              {l.sub?.map((c) => (
                <li
                  key={c.label}
                  className="-mt-[0.3em] overflow-hidden pt-[0.3em]"
                >
                  <span className={BIG}>{c.label}</span>
                  <span className={SUB_BLURB}>{c.blurb}</span>
                </li>
              ))}
            </ul>
          ))}

          <AnimatePresence initial={false}>
            {sub?.sub ? (
              <ul key={sub.to} className="space-y-1 self-start">
                <MaskLine i={0} delay={0.15}>
                  <button
                    type="button"
                    onClick={() => setSub(null)}
                    className={SUB_BACK}
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                    {sub.label}
                  </button>
                </MaskLine>
                {sub.sub.map((c, i) => (
                  <MaskLine key={c.label} i={i + 1} delay={0.15}>
                    <SubLink
                      item={c}
                      onClick={onClose}
                      className={`${BIG} ${
                        isSubCurrent(c, pathname, carte)
                          ? 'text-cream'
                          : 'text-ink'
                      }`}
                    >
                      {c.label}
                    </SubLink>
                    <span className={SUB_BLURB}>{c.blurb}</span>
                  </MaskLine>
                ))}
              </ul>
            ) : (
              <ul key="main" className="space-y-1 self-start">
                {NAV_LINKS.map((l, i) => (
                  <MaskLine key={l.label} i={i} delay={swapped ? 0.15 : 0.3}>
                    {l.sub ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSwapped(true)
                          setSub(l)
                        }}
                        aria-expanded={false}
                        className={`${BIG} group inline-flex items-center gap-[0.15em] ${
                          isCurrent(l, pathname, filtre)
                            ? 'text-cream'
                            : 'text-ink'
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
                        search={l.filtre ? { filtre: l.filtre } : undefined}
                        onClick={onClose}
                        className={`${BIG} ${
                          isCurrent(l, pathname, filtre)
                            ? 'text-cream'
                            : 'text-ink'
                        }`}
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
            target="_blank"
            rel="noreferrer"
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
