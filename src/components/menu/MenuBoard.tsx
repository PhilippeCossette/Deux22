import { AnimatePresence, motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import { Flame, Plus } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { EASE, RiseTitle } from '#/components/motion/primitives'
import { reveal } from '#/lib/reveal'
import type { MenuCategory, MenuItem, MenuOptions } from '#/content/drinks'

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

// Written by hand rather than with Intl so the server and the browser
// always print exactly the same thing (no hydration mismatch).
export const formatPrice = (n: number) =>
  Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',')

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** What the row shows on the right: one price, a pair, or a range. */
function priceLabel(item: MenuItem) {
  if (item.variants?.length) {
    const prices = item.variants.map((v) => v.price)
    if (prices.length <= 2) return prices.map(formatPrice).join(' / ')
    return `${formatPrice(Math.min(...prices))}–${formatPrice(Math.max(...prices))}`
  }
  if (item.price == null) return item.priceNote ?? 'PM'
  return formatPrice(item.price)
}

const hasDetails = (item: MenuItem) =>
  Boolean(
    item.description ||
    item.note ||
    item.variants?.length ||
    item.choices?.length ||
    item.addOns,
  )

const CHOICE_TITLES = {
  proteines: 'Choix de protéine',
  garnitures: 'Choix de garniture',
} as const

// Each category gets one of the brand colours, in turn
const ACCENTS = ['bg-sun-300', 'bg-chili', 'bg-luchador', 'bg-lime']

/* ------------------------------------------------------------------ */
/* Board: sticky category tabs + the categories                        */
/* ------------------------------------------------------------------ */

export function MenuBoard({
  categories,
  options,
  switcher,
}: {
  categories: Array<MenuCategory>
  /** Option lists the items' `choices` and `addOns` point to (food) */
  options?: MenuOptions
  /** Shown at the start of the sticky bar (the Bouffe / Bar switch) */
  switcher?: ReactNode
}) {
  const [active, setActive] = useState(0)
  const lenis = useLenis()
  const barRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)

  // Scroll-spy: the category crossing the upper part of the screen is active
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.index))
          }
        }
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    categories.forEach((c) => {
      const el = document.getElementById(slug(c.name))
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [categories])

  // Keep the active tab centred in the tab strip
  useEffect(() => {
    const strip = tabsRef.current
    const tab = strip?.querySelector<HTMLElement>(`[data-tab="${active}"]`)
    if (!strip || !tab) return
    strip.scrollTo({
      left: tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2,
      behavior: 'smooth',
    })
  }, [active])

  const goTo = (i: number) => {
    const el = document.getElementById(slug(categories[i].name))
    if (!el) return
    const offset = -((barRef.current?.offsetHeight ?? 0) + 8)
    if (lenis) lenis.scrollTo(el, { offset })
    else
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY + offset,
        behavior: 'smooth',
      })
  }

  return (
    <div>
      {/* Sticky tabs */}
      <div
        ref={barRef}
        // sits under the site nav while it shows (it sets --nav-h)
        className="bg-sand/85 border-ink/10 sticky top-(--nav-h,0px) z-30 border-b backdrop-blur-md transition-[top] duration-[450ms] ease-out"
      >
        <div className="mx-auto flex max-w-[1280px] items-center gap-2 px-4 sm:gap-4 sm:px-8">
          {switcher}
          <nav
            aria-label="Catégories du menu"
            className="min-w-0 flex-1 mask-r-from-90%"
          >
            <div
              ref={tabsRef}
              className="no-scrollbar relative flex gap-1 overflow-x-auto py-3 pr-8"
            >
              {categories.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  data-tab={i}
                  onClick={() => goTo(i)}
                  aria-current={active === i ? 'true' : undefined}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300 md:text-base ${
                    active === i ? 'text-cream' : 'text-ink hover:bg-ink/5'
                  }`}
                >
                  {active === i && (
                    <motion.span
                      layoutId="menu-tab"
                      className="bg-ink absolute inset-0 rounded-full"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 34,
                      }}
                    />
                  )}
                  <span className="relative">{c.name}</span>
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {categories.map((c, i) => (
          <Category
            key={c.name}
            category={c}
            index={i}
            accent={ACCENTS[i % ACCENTS.length]}
            options={options}
          />
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Category: big title (sticky on desktop) + rows                      */
/* ------------------------------------------------------------------ */

function Category({
  category,
  index,
  accent,
  options,
}: {
  category: MenuCategory
  index: number
  accent: string
  options?: MenuOptions
}) {
  return (
    <section
      id={slug(category.name)}
      data-index={index}
      aria-labelledby={`${slug(category.name)}-title`}
      className="border-ink/15 border-t py-14 first:border-t-0 md:py-20 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
    >
      {/* A size container: the title scales with its column, so the longest
          word (QUESADILLAS is ~5.8× the font size) always fits */}
      <div className="@container mb-8 lg:sticky lg:top-28 lg:mb-0 lg:self-start">
        <span
          className={`text-ink mb-5 inline-block rounded-full px-3 py-1 text-sm font-medium ${accent}`}
        >
          {category.items.length} choix
        </span>
        <h2
          id={`${slug(category.name)}-title`}
          className="text-ink text-[min(5.5rem,16cqw)] leading-none uppercase"
        >
          <RiseTitle text={category.name} onView />
        </h2>
        {category.note && (
          <p className="text-ink/70 mt-5 max-w-sm text-base">{category.note}</p>
        )}
      </div>

      <ul className="border-ink/15 border-t">
        {category.items.map((item, i) => (
          // Fades up when scrolled to: plain CSS + one shared observer
          // (lib/reveal), not a motion component per row
          <li
            key={`${item.name}-${i}`}
            ref={reveal}
            style={{ transitionDelay: `${(i % 6) * 40}ms` }}
            className="border-ink/15 translate-y-4 border-b opacity-0 transition-[opacity,translate] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 data-shown:translate-y-0 data-shown:opacity-100"
          >
            <ItemRow item={item} accent={accent} options={options} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Row: name + price, opens to show the full description               */
/* ------------------------------------------------------------------ */

function ItemRow({
  item,
  accent,
  options,
}: {
  item: MenuItem
  accent: string
  options?: MenuOptions
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const details = hasDetails(item)

  const summary = (
    <>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-lg leading-tight font-bold md:text-xl">
          {item.name}
          {item.spicy && (
            <span className="bg-chili text-ink inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium">
              <Flame className="size-3.5" aria-hidden="true" />
              Épicé
            </span>
          )}
        </span>
        {item.brand && (
          <span className="text-ink/60 mt-0.5 block text-sm">{item.brand}</span>
        )}
      </span>
      <span className="shrink-0 text-lg font-medium tabular-nums md:text-xl">
        {priceLabel(item)}
      </span>
    </>
  )

  if (!details) {
    return (
      <div className="flex items-center gap-4 py-4 pr-14 md:py-5">
        {summary}
      </div>
    )
  }

  return (
    // The + button animates with CSS (not motion): there are dozens of
    // rows, and plain CSS keeps the page quick to start. No hover state
    // while open, so the × keeps its angle.
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="group relative flex w-full items-center gap-4 py-4 text-left outline-none md:py-5"
      >
        {summary}
        <span
          aria-hidden="true"
          className="border-ink/20 group-focus-visible:ring-ink relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border group-focus-visible:ring-2"
        >
          {/* Accent fill growing in the button */}
          <span
            className={`absolute inset-0 rounded-full transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${accent} ${open ? 'scale-100' : 'scale-0 group-hover:scale-100'}`}
          />
          {/* Turns into an ×, with a little overshoot */}
          <span
            className={`relative transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${open ? 'rotate-135' : 'group-hover:rotate-90'}`}
          >
            <Plus className="size-5" strokeWidth={2} />
          </span>
        </span>
        <span className="sr-only">
          {open ? 'Masquer les détails' : 'Voir les détails'}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="space-y-4 pr-14 pb-6">
              {item.description && (
                <p className="text-ink/80 text-base md:text-lg">
                  {item.description}
                </p>
              )}
              {item.variants && item.variants.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {item.variants.map((v, i) => (
                    <motion.li
                      key={v.label}
                      className="border-ink/20 flex items-baseline gap-2 rounded-full border px-4 py-1.5 text-sm md:text-base"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: EASE,
                        delay: 0.1 + i * 0.05,
                      }}
                    >
                      <span>{capitalize(v.label)}</span>
                      <span className="font-bold tabular-nums">
                        {formatPrice(v.price)} $
                      </span>
                    </motion.li>
                  ))}
                </ul>
              )}
              {options &&
                item.choices?.map((key) => (
                  <div key={key}>
                    <p className="text-ink/60 mb-2 text-xs font-medium tracking-wider uppercase">
                      {CHOICE_TITLES[key]}
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {options[key].map((o, i) => (
                        <motion.li
                          key={o.name}
                          className="border-ink/15 rounded-md border px-3 py-2"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: EASE,
                            delay: 0.1 + i * 0.04,
                          }}
                        >
                          <span className="block font-bold">{o.name}</span>
                          <span className="text-ink/70 block text-sm">
                            {o.description}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                ))}
              {options && item.addOns && (
                <div className={`text-ink rounded-md px-4 py-3 ${accent}`}>
                  <p className="flex items-baseline justify-between gap-4 font-bold">
                    <span>{options[item.addOns].label}</span>
                    <span className="shrink-0 tabular-nums">
                      +{formatPrice(options[item.addOns].price)} $
                    </span>
                  </p>
                  <p className="mt-1 text-sm">
                    {options[item.addOns].choices.join(' · ')}
                  </p>
                </div>
              )}
              {item.note && (
                <p
                  className={`text-ink inline-block rounded-md px-3 py-1.5 text-sm ${accent}`}
                >
                  {item.note}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
