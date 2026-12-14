import { useEffect, useState } from 'react'

/**
 * Like Motion's useReducedMotion, but always `false` for the server render and
 * the first client render, so SSR markup and hydration match. Updates right
 * after mount (and if the user changes the setting).
 */
export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduce(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return reduce
}
