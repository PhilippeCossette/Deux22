import { Link } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { FadeUp } from '#/components/motion/primitives'

const LINKS = [
  { to: '/', label: 'Accueil', fill: 'bg-sun-300' },
  { to: '/menu', label: 'Le menu', fill: 'bg-chili' },
  { to: '/la-place', label: 'Nous trouver', fill: 'bg-luchador' },
] as const

/** 404: shown for any address the site doesn't have. */
export function NotFound() {
  return (
    <MotionConfig reducedMotion="user">
      <main id="contenu" tabIndex={-1} className="outline-none">
        <HeroSecondary
          title="404"
          subtitle="Cette page s’est perdue en chemin"
        />

        <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8 md:py-36">
          <FadeUp className="max-w-2xl">
            <h2 className="font-sans text-2xl font-bold md:text-3xl">
              Page introuvable
            </h2>
            <p className="mt-4 text-lg leading-relaxed md:text-xl">
              L’adresse est peut-être mal écrite, ou la page a déménagé. Pas de
              panique : les tacos, eux, sont toujours au même endroit.
            </p>
          </FadeUp>

          <ul className="mt-12 flex flex-wrap gap-3">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`ring-ink inline-flex items-center gap-2 rounded-full px-6 py-3 text-lg font-bold ring-2 transition-transform duration-300 hover:-translate-y-0.5 ${l.fill}`}
                >
                  {l.label}
                  <ArrowUpRight aria-hidden className="size-5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </MotionConfig>
  )
}
