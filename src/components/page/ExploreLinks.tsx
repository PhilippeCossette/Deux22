import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import tacos from '#/assets/linksection/luchadors-sharing-tacos.jpg'
import drink from '#/assets/linksection/luchador-serving-beer.jpg'
import shop from '#/assets/linksection/tshirts-on-brick-wall.jpg'
import { EASE } from '#/components/motion/primitives'

export type PageKey = 'concept' | 'equipe' | 'place'

const PAGES: Array<{
  key: PageKey
  to: '/a-propos' | '/equipe' | '/la-place'
  title: string
  line: string
  fill: string
  /** Full-bleed background photo */
  img: string
  /** object-position, to keep the subject in frame */
  imgPos: string
}> = [
  {
    key: 'concept',
    to: '/a-propos',
    title: 'Le concept',
    line: '3 en 1 depuis 2015',
    fill: 'bg-sun-300',
    img: tacos,
    imgPos: 'object-[50%_40%]',
  },
  {
    key: 'equipe',
    to: '/equipe',
    title: "L'équipe",
    line: 'Du monde qui aime le monde',
    fill: 'bg-chili',
    img: drink,
    imgPos: 'object-[50%_30%]',
  },
  {
    key: 'place',
    to: '/la-place',
    title: 'La place',
    line: 'En plein cœur de St-Roch',
    fill: 'bg-luchador',
    img: shop,
    imgPos: 'object-[50%_35%]',
  },
]

/**
 * Cards linking to the inner pages, each over a full-bleed photo. On hover
 * the photo zooms in, a colour disc grows out of the bottom-left corner and
 * tints it, and the arrow shoots off and comes back.
 */
export function ExploreLinks({ exclude }: { exclude?: PageKey }) {
  const pages = PAGES.filter((p) => p.key !== exclude)
  return (
    <ul
      className={`grid gap-3 ${pages.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}
    >
      {pages.map((p, i) => (
        <motion.li
          key={p.key}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
        >
          <motion.div initial="rest" whileHover="hover" animate="rest">
            <Link
              to={p.to}
              className="bg-ink text-cream hover:text-ink relative flex transition-colors duration-500 min-h-96 flex-col justify-between overflow-hidden rounded-lg p-6 md:min-h-112 md:p-8"
            >
              {/* Background photo */}
              <motion.img
                src={p.img}
                alt=""
                aria-hidden="true"
                draggable={false}
                loading="lazy"
                decoding="async"
                className={`pointer-events-none absolute inset-0 size-full object-cover select-none ${p.imgPos}`}
                variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
                transition={{ duration: 0.9, ease: EASE }}
              />
              {/* Legibility gradient */}
              <span
                aria-hidden="true"
                className="from-ink/80 via-ink/25 absolute inset-0 bg-linear-to-t to-transparent"
              />
              {/* Solid colour fill on hover */}
              <motion.span
                aria-hidden="true"
                className={`absolute inset-0 opacity-85 ${p.fill}`}
                variants={{
                  rest: { clipPath: 'circle(0% at 0% 100%)' },
                  hover: { clipPath: 'circle(150% at 0% 100%)' },
                }}
                transition={{ duration: 0.7, ease: EASE }}
              />

              <span className="relative flex justify-end">
                <span className="bg-sand/85 text-ink relative block size-12 overflow-hidden rounded-full backdrop-blur-sm">
                  <motion.span
                    className="absolute inset-0 flex items-center justify-center"
                    variants={{
                      rest: { x: 0, y: 0 },
                      hover: { x: [0, 40, -40, 0], y: [0, -40, 40, 0] },
                    }}
                    transition={{
                      duration: 0.6,
                      ease: EASE,
                      times: [0, 0.45, 0.46, 1],
                    }}
                  >
                    <ArrowUpRight className="size-7" strokeWidth={1.75} />
                  </motion.span>
                </span>
              </span>
              <span className="relative">
                <span className="font-display block text-5xl leading-none uppercase md:text-6xl">
                  {p.title}
                </span>
                <span className="mt-3 block text-base opacity-90">
                  {p.line}
                </span>
              </span>
            </Link>
          </motion.div>
        </motion.li>
      ))}
    </ul>
  )
}
