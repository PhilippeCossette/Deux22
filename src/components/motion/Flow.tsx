import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { Children, isValidElement, useRef } from 'react'
import type { ReactNode } from 'react'

import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'

/**
 * Scroll hand-over between a page's sections: as a section leaves through
 * the top of the screen it shrinks back a little, so the next one
 * takes over. (Arrivals are left to each section's own reveals.)
 * Off with reduced motion.
 */
export function Flow({ children }: { children: ReactNode }) {
  const still = usePrefersReducedMotion()
  if (still) return <>{children}</>
  return (
    <>
      {Children.map(children, (child) =>
        isValidElement(child) ? <FlowItem>{child}</FlowItem> : child,
      )}
    </>
  )
}

function FlowItem({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  // from its bottom at 40% of the screen to its bottom leaving the top
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['end 0.4', 'end start'],
  })
  // a soft spring so it glides instead of tracking every wheel tick
  const leave = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  })
  const scale = useTransform(leave, [0, 1], [1, 0.96])

  return (
    <motion.div ref={ref} style={{ scale, transformOrigin: '50% 100%' }}>
      {children}
    </motion.div>
  )
}
