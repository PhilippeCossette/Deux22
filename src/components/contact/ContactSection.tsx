import { MotionConfig, motion } from 'motion/react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'

import { EASE, FadeUp } from '#/components/motion/primitives'
import { HoursCard } from '#/components/contact/HoursCard'
import { PlaceMap } from '#/components/place/PlaceMap'
import { ADDRESS, DIRECTIONS_URL, EMAIL, PHONE } from '#/content/location'

/**
 * "Passe nous voir": the last section of the home page and La place, right
 * above the footer. The contact rows (address, phone, email) on the left;
 * on the right (under them on phones) the opening hours or the map.
 */
export function ContactSection({ aside }: { aside: 'hours' | 'map' }) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="contact-title"
        className="mx-auto max-w-[1280px] px-4 pb-24 sm:px-8 md:pb-36"
      >
        <div className="grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* min-w-0 on both columns: a long value (the email) wraps instead of
              widening the column past the screen on small phones */}
          <div className="flex min-w-0 flex-col md:col-span-5">
            <FadeUp>
              <h2
                id="contact-title"
                className="text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9] uppercase"
              >
                Passe nous voir
              </h2>
            </FadeUp>

            <ul className="border-ink/15 mt-10 border-t md:mt-auto">
              <Row
                i={0}
                icon={<MapPin className="size-5" />}
                label="Adresse"
                href={DIRECTIONS_URL}
                external
              >
                {ADDRESS.street}
                <span className="text-ink/60 block text-base font-medium">
                  {ADDRESS.city} {ADDRESS.postal}
                </span>
              </Row>
              <Row
                i={1}
                icon={<Phone className="size-5" />}
                label="Téléphone"
                href={PHONE.href}
              >
                {PHONE.label}
              </Row>
              {EMAIL && (
                <Row
                  i={2}
                  icon={<Mail className="size-5" />}
                  label="Courriel"
                  href={`mailto:${EMAIL}`}
                >
                  {EMAIL}
                </Row>
              )}
            </ul>
          </div>

          <motion.div
            // isolate: keeps Leaflet's own z-indexes (up to 1000) under the nav.
            // The map gets a frame; the hours are plain text.
            className={`relative isolate min-w-0 md:col-span-7 ${
              aside === 'map'
                ? 'ring-ink overflow-hidden rounded-lg ring-2'
                : ''
            }`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {aside === 'hours' ? (
              <HoursCard />
            ) : (
              <PlaceMap className="h-[24rem] md:h-full md:min-h-[34rem]" />
            )}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}

/** One contact line: a round icon, a small label, the value as a link. */
function Row({
  i,
  icon,
  label,
  href,
  external,
  children,
}: {
  i: number
  icon: ReactNode
  label: string
  href: string
  external?: boolean
  children: ReactNode
}) {
  return (
    <motion.li
      className="border-ink/15 border-b"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
    >
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className="group flex items-center gap-4 py-5 md:py-6"
      >
        <span
          aria-hidden="true"
          className="bg-ink text-cream group-hover:bg-chili group-hover:text-ink grid size-12 shrink-0 place-items-center rounded-full transition-colors duration-300"
        >
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="text-ink/50 block text-xs font-bold tracking-widest uppercase">
            {label}
          </span>
          <span className="mt-1 block text-xl font-bold [overflow-wrap:anywhere] md:text-2xl">
            {children}
          </span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </motion.li>
  )
}
