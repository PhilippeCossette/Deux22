import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { ArrowUpRight, Facebook, Instagram, Plus } from 'lucide-react'
import { useState } from 'react'

import { Gallery } from '#/components/menu/Gallery'
import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { Flow } from '#/components/motion/Flow'
import { EASE } from '#/components/motion/primitives'
import { ExploreLinks } from '#/components/page/ExploreLinks'
import { GALLERY, GALLERY_FILTERS, GALLERY_TAGS } from '#/content/gallery'
import type { GalleryTag } from '#/content/gallery'
import { FOOTER_SOCIALS } from '#/content/footer'
import type { Shot } from '#/components/menu/Gallery'
import { PAGE_SEO } from '#/content/seo'
import { seo } from '#/lib/seo'

// Photos shown at first, and added by each click on "Plus de photos"
const PAGE = 12

const SOCIAL_ICONS = { Instagram, Facebook }

export const Route = createFileRoute('/galerie')({
  // ?filtre=ambiance, bouffe, bar or boutique; anything else shows every
  // photo
  validateSearch: (
    search: Record<string, unknown>,
  ): { filtre?: GalleryTag } => ({
    filtre: GALLERY_TAGS.find((t) => t === search.filtre),
  }),
  // The Boutique filter is its own page for search engines
  head: ({ match }) =>
    match.search.filtre === 'boutique'
      ? seo(PAGE_SEO.boutique, '/galerie?filtre=boutique')
      : seo(PAGE_SEO.galerie, '/galerie'),
  component: GalleryPage,
})

function GalleryPage() {
  const { filtre } = Route.useSearch()
  const navigate = useNavigate({ from: '/galerie' })
  const active = filtre ?? 'tout'
  const shots = filtre ? GALLERY.filter((s) => s.tag === filtre) : GALLERY
  const blurb = GALLERY_FILTERS.find((f) => f.key === active)?.blurb

  return (
    <MotionConfig reducedMotion="user">
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Flow>
          <HeroSecondary
            {...(filtre === 'boutique'
              ? { title: 'La boutique' }
              : { title: 'Galerie' })}
          />

          <section
            aria-label="Photos"
            className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 md:py-24"
          >
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 md:mb-14">
              <div
                role="group"
                aria-label="Filtrer les photos"
                className="bg-ink/5 no-scrollbar flex max-w-full overflow-x-auto rounded-full p-1"
              >
                {GALLERY_FILTERS.map((f) => {
                  const on = active === f.key
                  const count =
                    f.key === 'tout'
                      ? GALLERY.length
                      : GALLERY.filter((s) => s.tag === f.key).length
                  return (
                    <button
                      key={f.key}
                      type="button"
                      aria-pressed={on}
                      onClick={() =>
                        void navigate({
                          search: {
                            filtre: f.key === 'tout' ? undefined : f.key,
                          },
                          replace: true,
                          resetScroll: false,
                        })
                      }
                      className="text-ink relative shrink-0 rounded-full px-3 py-2 text-sm font-bold whitespace-nowrap sm:px-4 md:px-6 md:text-base"
                    >
                      {on && (
                        <motion.span
                          layoutId="galerie-pill"
                          className={`absolute inset-0 rounded-full ${f.fill}`}
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 34,
                          }}
                        />
                      )}
                      <span className="relative">
                        {f.label}
                        <span className="ml-1.5 text-xs opacity-60 tabular-nums">
                          {count}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
              <p className="text-ink/60 text-sm" aria-live="polite">
                {shots.length} photo{shots.length > 1 ? 's' : ''}
              </p>
            </div>

            {/* On each filter the old photos wipe out (see the tiles' exit
                in Gallery), then the new ones wipe in */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={active}>
                {blurb && (
                  <motion.p
                    className="mb-10 max-w-xl text-xl leading-snug font-medium md:mb-14 md:text-2xl"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      y: -12,
                      transition: { duration: 0.25, ease: EASE },
                    }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {blurb}
                  </motion.p>
                )}
                <PagedGallery shots={shots} />
              </motion.div>
            </AnimatePresence>
          </section>

          <Socials />

          <section className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 md:pb-36">
            <ExploreLinks />
          </section>
        </Flow>
      </main>
    </MotionConfig>
  )
}

/**
 * The grid, PAGE photos at a time, with a "Plus de photos" button under
 * it. A new one per filter (keyed by the page), so each starts at PAGE.
 */
function PagedGallery({ shots }: { shots: Array<Shot> }) {
  const [count, setCount] = useState(PAGE)
  const left = shots.length - count

  return (
    <>
      <Gallery shots={shots.slice(0, count)} priority={2} />
      {left > 0 && (
        <div className="mt-12 flex justify-center md:mt-16">
          <motion.button
            type="button"
            onClick={() => setCount((c) => c + PAGE)}
            className="group bg-ink text-cream hover:bg-chili hover:text-ink inline-flex h-14 items-center gap-2 rounded-full px-7 font-bold transition-colors duration-300"
            whileTap={{ scale: 0.96 }}
          >
            <Plus
              aria-hidden="true"
              className="size-5 transition-transform duration-300 group-hover:rotate-90"
            />
            Plus de photos
            <span className="opacity-60">({left})</span>
          </motion.button>
        </div>
      )}
    </>
  )
}

/** "Regarde sur nos réseaux": a black block with the social links. */
function Socials() {
  return (
    <section
      aria-labelledby="socials-title"
      className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 md:pb-36"
    >
      <motion.div
        className="bg-ink text-cream flex flex-col gap-8 rounded-lg p-8 md:flex-row md:items-center md:justify-between md:p-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div>
          <h2
            id="socials-title"
            className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.02] uppercase"
          >
            Regarde sur nos réseaux
          </h2>
          <p className="text-cream/60 mt-3 text-base md:text-lg">
            Les nouveautés, les soirées et les coulisses.
          </p>
        </div>
        <ul className="flex shrink-0 flex-wrap gap-3">
          {FOOTER_SOCIALS.map((s) => {
            const Icon = SOCIAL_ICONS[s.label as keyof typeof SOCIAL_ICONS]
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group border-cream/30 hover:bg-cream hover:text-ink hover:border-cream inline-flex h-14 items-center gap-3 rounded-full border px-6 font-bold transition-colors duration-300"
                >
                  <Icon aria-hidden="true" className="size-5" />
                  <span>
                    {s.label}
                    <span className="sr-only"> ({s.handle})</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </motion.div>
    </section>
  )
}
