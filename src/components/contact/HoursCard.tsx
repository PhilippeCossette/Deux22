import { HOURS_NOTES, HOURS_WEEK } from '#/content/location'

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

/** Opening hours (home page, in place of the map): a title, the week, the
 * holiday notes. */
export function HoursCard({ className = '' }: { className?: string }) {
  return (
    <div className={`text-ink flex flex-col gap-5 ${className}`}>
      {/* font-sans: headings default to the display font */}
      <h3 className="font-sans text-xl font-bold md:text-2xl">
        Heures d’ouverture
      </h3>

      {/* The regular week: big and bold */}
      <ul className="text-lg md:text-xl">
        {WEEK.map((d) => {
          const h = HOURS_WEEK[d.day]
          return (
            <li key={d.day} className="flex justify-between gap-4 py-1.5">
              <span className="font-medium">{d.name}</span>
              <span className="font-bold tabular-nums">
                {range(h.open, h.close)}
              </span>
            </li>
          )
        })}
      </ul>

      {/* Exceptions: set apart under a line, small and muted */}
      <div className="border-ink/15 border-t pt-4">
        <p className="text-ink/60 mb-1 text-xs font-bold tracking-widest uppercase">
          Exceptions
        </p>
        <ul className="text-ink/70 space-y-1 text-sm">
          {HOURS_NOTES.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
