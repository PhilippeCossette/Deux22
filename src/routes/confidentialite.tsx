import { createFileRoute } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'

import { HeroSecondary } from '#/components/hero/HeroSecondary'
import { FadeUp } from '#/components/motion/primitives'
import { Flow } from '#/components/motion/Flow'
import {
  PRIVACY_INTRO,
  PRIVACY_OFFICER,
  PRIVACY_SECTIONS,
  PRIVACY_UPDATED,
} from '#/content/privacy'
import type { Inline } from '#/content/privacy'
import { PAGE_SEO } from '#/content/seo'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/confidentialite')({
  head: () => seo(PAGE_SEO.privacy, '/confidentialite'),
  component: PrivacyPage,
})

const LINK =
  'decoration-ink/40 hover:decoration-ink font-medium underline underline-offset-4 transition-colors'

// "2026-12-16" -> "16 décembre 2026" (noon, so no time zone shifts the day)
const updated = new Date(`${PRIVACY_UPDATED}T12:00:00`).toLocaleDateString(
  'fr-CA',
  { day: 'numeric', month: 'long', year: 'numeric' },
)

/** A paragraph's pieces: text, and links to other sites */
function Text({ parts }: { parts: Array<Inline> }) {
  return parts.map((p, i) =>
    typeof p === 'string' ? (
      p
    ) : (
      <a
        key={i}
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        className={LINK}
      >
        {p.text}
        <span className="sr-only"> (nouvel onglet)</span>
      </a>
    ),
  )
}

function PrivacyPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Flow>
          <HeroSecondary
            title="Confidentialité"
            subtitle="Politique de confidentialité"
          />

          <article className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8 md:py-36">
            <div className="max-w-3xl">
              <FadeUp>
                <p className="text-ink/60 text-sm font-medium tracking-wider uppercase">
                  Dernière mise à jour : {updated}
                </p>
                <p className="mt-6 text-xl leading-relaxed md:text-2xl">
                  {PRIVACY_INTRO}
                </p>
              </FadeUp>

              {PRIVACY_SECTIONS.map((s) => (
                <FadeUp key={s.title}>
                  <section className="border-ink/15 mt-16 border-t pt-10 md:mt-20">
                    <h2 className="font-sans text-2xl font-bold md:text-3xl">
                      {s.title}
                    </h2>
                    {s.paragraphs?.map((p, i) => (
                      <p
                        key={i}
                        className="mt-5 text-lg leading-relaxed md:text-xl"
                      >
                        <Text parts={p} />
                      </p>
                    ))}
                    {s.items && (
                      <ul className="mt-6 space-y-4">
                        {s.items.map((item) => (
                          <li
                            key={item.label}
                            className="border-ink/15 border-l-2 pl-4 text-lg leading-relaxed md:text-xl"
                          >
                            <span className="font-bold">{item.label}</span>{' '}
                            <Text parts={item.text} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                </FadeUp>
              ))}

              {/* Law 25: who to contact, published on the site */}
              <FadeUp>
                <section
                  aria-labelledby="responsable-title"
                  className="bg-sun-300 ring-ink mt-16 rounded-lg p-6 ring-2 md:mt-20 md:p-8"
                >
                  <h2
                    id="responsable-title"
                    className="font-sans text-2xl font-bold md:text-3xl"
                  >
                    Nous joindre
                  </h2>
                  <p className="mt-4 text-lg md:text-xl">
                    {PRIVACY_OFFICER.title}
                  </p>
                  <p className="mt-2 text-lg md:text-xl">
                    <a
                      href={`mailto:${PRIVACY_OFFICER.email}`}
                      className={`${LINK} [overflow-wrap:anywhere]`}
                    >
                      {PRIVACY_OFFICER.email}
                    </a>
                  </p>
                  <p className="mt-2 text-lg md:text-xl">
                    Deux22, {PRIVACY_OFFICER.address}
                  </p>
                </section>
              </FadeUp>
            </div>
          </article>
        </Flow>
      </main>
    </MotionConfig>
  )
}
