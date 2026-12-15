import { ReactLenis, useLenis } from 'lenis/react'
import { useRouterState } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'

/**
 * Lenis smooth scrolling on the window. It drives the native scroll position,
 * so Motion's useScroll and position: sticky keep working as usual.
 * Turned off for people who ask for reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const still = usePrefersReducedMotion()
  if (still) return <>{children}</>
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: { offset: 0 },
        stopInertiaOnNavigate: true,
        allowNestedScroll: true,
      }}
    >
      <RouteSync />
      {children}
    </ReactLenis>
  )
}

/** On page change, jump to the top and remeasure the new page's height. */
function RouteSync() {
  const lenis = useLenis()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const first = useRef(true)
  useEffect(() => {
    if (!lenis) return
    // Leave the first load alone so #hash links and reloads keep their spot
    if (first.current) {
      first.current = false
      return
    }
    lenis.scrollTo(0, { immediate: true, force: true })
    lenis.resize()
  }, [lenis, pathname])
  return null
}
