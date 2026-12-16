import 'leaflet/dist/leaflet.css'
import { Minus, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Map as LeafletMap } from 'leaflet'

import face from '#/assets/illustrations/masque-luchador.webp'
import { ADDRESS } from '#/content/location'

const ZOOM = { start: 16, min: 13, max: 19 }

/**
 * The St-Roch map with the Deux22 pin. Leaflet + OpenStreetMap tiles,
 * tinted to the site's warm sand (see .place-map in styles.css).
 *
 * Leaflet needs `window`, so it's loaded in the browser only; the server
 * renders the empty frame. Scroll-wheel zoom is off so the page keeps
 * scrolling over it, and on touch screens it doesn't grab the finger.
 * Zoom with our own + / − buttons.
 */
export function PlaceMap({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const map = useRef<LeafletMap | null>(null)
  const [zoom, setZoom] = useState(ZOOM.start)

  useEffect(() => {
    let cancelled = false

    void import('leaflet').then((mod) => {
      const L = mod.default
      if (cancelled || !ref.current) return

      const m = L.map(ref.current, {
        center: [ADDRESS.lat, ADDRESS.lng],
        zoom: ZOOM.start,
        minZoom: ZOOM.min,
        maxZoom: ZOOM.max,
        scrollWheelZoom: false,
        dragging: !L.Browser.mobile,
        zoomControl: false,
      })
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: ZOOM.max,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(m)

      // A map pin whose tip is on the address, the luchador in its window
      L.marker([ADDRESS.lat, ADDRESS.lng], {
        title: 'Deux22',
        keyboard: false,
        icon: L.divIcon({
          className: 'deux-pin',
          html: `<span class="deux-pin__body"><img src="${face}" alt="" /></span>`,
          iconSize: [56, 72],
          iconAnchor: [28, 72],
        }),
      }).addTo(m)

      m.on('zoomend', () => setZoom(m.getZoom()))
      map.current = m
    })

    return () => {
      cancelled = true
      map.current?.remove()
      map.current = null
    }
  }, [])

  return (
    <div className={`relative ${className ?? ''}`}>
      <div
        ref={ref}
        role="region"
        aria-label={`Carte : Deux22, ${ADDRESS.street}, Québec`}
        className="place-map bg-sand absolute inset-0"
      />
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <ZoomButton
          label="Zoom avant"
          disabled={zoom >= ZOOM.max}
          onClick={() => map.current?.zoomIn()}
        >
          <Plus aria-hidden="true" className="size-5" strokeWidth={2.5} />
        </ZoomButton>
        <ZoomButton
          label="Zoom arrière"
          disabled={zoom <= ZOOM.min}
          onClick={() => map.current?.zoomOut()}
        >
          <Minus aria-hidden="true" className="size-5" strokeWidth={2.5} />
        </ZoomButton>
      </div>
    </div>
  )
}

function ZoomButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="bg-ink text-cream hover:bg-chili hover:text-ink focus-visible:ring-ink grid size-11 place-items-center rounded-full shadow-[0_8px_20px_-8px_rgb(0_0_0/0.5)] transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40"
    >
      {children}
    </button>
  )
}
