import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { EASE } from '#/components/motion/primitives'
import { HOURS_EXCEPTIONS, HOURS_NOTES, HOURS_WEEK } from '#/content/location'

const DAY_MS = 86_400_000

// Shown Monday first; `day` is getDay()'s number (0 = dimanche)
const WEEK = [
  { day: 1, name: 'Lundi' },
  { day: 2, name: 'Mardi' },
  { day: 3, name: 'Mercredi' },
  { day: 4, name: 'Jeudi' },
  { day: 5, name: 'Vendredi' },
  { day: 6, name: 'Samedi' },
  { day: 0, name: 'Dimanche' },
]

/** 11 -> "11 h", 25 -> "1 h", 24 -> "minuit" */
const fmt = (h: number) => (h % 24 === 0 ? 'minuit' : `${h % 24} h`)

const range = (open: number, close: number) => `${fmt(open)} – ${fmt(close)}`

/** The date (at 00:00 UTC) and hour (minutes as a fraction) in Québec. */
function nowInQuebec() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Toronto',
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    })
      .formatToParts(new Date())
      .map((p) => [p.type, Number(p.value)]),
  )
  return {
    date: new Date(Date.UTC(parts.year, parts.month - 1, parts.day)),
    hour: parts.hour + parts.minute / 60,
  }
}

type Today = {
  /** Today's real hours, holidays included ("11 h – 16 h", "Fermé").
   * Past midnight it's still the evening before while open (Thursday
   * until 3 h: at 2 h on Friday, it shows Thursday's hours). */
  hours: string
}

function today(): Today {
  const { date, hour } = nowInQuebec()
  const holiday = (d: Date) =>
    HOURS_EXCEPTIONS.find(
      (e) => e.month === d.getUTCMonth() + 1 && e.day === d.getUTCDate(),
    )
  const closeOn = (d: Date) => {
    const h = holiday(d)
    return h ? h.close : HOURS_WEEK[d.getUTCDay()].close
  }

  const yesterday = new Date(date.getTime() - DAY_MS)
  const yClose = closeOn(yesterday)
  const d = yClose !== null && hour < yClose - 24 ? yesterday : date
  const close = closeOn(d)
  return {
    hours:
      close === null ? 'Fermé' : range(HOURS_WEEK[d.getUTCDay()].open, close),
  }
}

/**
 * Opening hours, in place of the map (home page): today's hours on a
 * yellow sticker in the DEUX font, the week as a list like the contact
 * rows, the holiday notes with ✦ bullets.
 */
export function HoursCard({ className = '' }: { className?: string }) {
  // Worked out in the browser only (the server doesn't know the visitor's
  // "now"), and refreshed every minute
  const [now, setNow] = useState<Today | null>(null)
  useEffect(() => {
    const tick = () => setNow(today())
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className={`bg-cream text-ink flex flex-col gap-8 p-6 sm:p-8 md:p-10 ${className}`}
    >
      <h3 className="font-sans text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight font-bold tracking-tight">
        Heures d’ouverture
      </h3>

      {/* Today, as a sticker. The hours are invisible until the browser
          knows the date, so nothing jumps. */}
      <motion.div
        className="bg-sun-300 ring-ink flex flex-wrap items-end justify-between gap-x-6 gap-y-2 rounded-lg p-5 shadow-[5px_5px_0_var(--color-ink)] ring-2 md:p-6"
        initial={{ opacity: 0, y: 20, rotate: -1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ type: 'spring', stiffness: 170, damping: 16 }}
        aria-live="polite"
      >
        <p className="text-xs font-bold tracking-widest uppercase">
          Aujourd’hui
        </p>
        <p
          className={`font-display text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[0.85] uppercase transition-opacity duration-500 ${
            now ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {now?.hours ?? '11 h – 1 h'}
        </p>
      </motion.div>

      <ul className="border-ink/15 border-t">
        {WEEK.map((d, i) => {
          const h = HOURS_WEEK[d.day]
          return (
            <motion.li
              key={d.day}
              className="border-ink/15 flex items-center justify-between gap-4 border-b py-3 text-base md:text-lg"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.04 }}
            >
              <span className="flex items-center gap-3 font-medium">
                {d.name}
              </span>
              <span className="font-bold">{range(h.open, h.close)}</span>
            </motion.li>
          )
        })}
      </ul>

      <ul className="space-y-1 text-sm md:text-base">
        {HOURS_NOTES.map((note) => (
          <li key={note} className="flex items-baseline gap-2.5">
            <span aria-hidden="true" className="text-chili">
              ✦
            </span>
            {note}
          </li>
        ))}
      </ul>
    </div>
  )
}
