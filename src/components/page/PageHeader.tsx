import { Link } from '@tanstack/react-router'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'

import lime from '#/assets/illustration/lime.png'
import { EASE, RiseTitle } from '#/components/motion/primitives'
import { usePrefersReducedMotion } from '#/lib/use-prefers-reduced-motion'

/**
 * Yellow banner at the top of each inner page: full width, content max 1280px.
 * Big title in the brand font rising in letter by letter, a lime that spins
 * away as you scroll.
 */
export function PageHeader({
  title,
  kicker,
  children,
}: {
  title: string
  kicker: string
  children?: ReactNode
}) {
  const still = usePrefersReducedMotion()
  const { scrollY } = useScroll()
  const limeY = useTransform(scrollY, [0, 600], still ? [0, 0] : [0, -160])
  const limeRotate = useTransform(scrollY, [0, 600], still ? [0, 0] : [0, 120])

  return (
    <header className="bg-sun-gradient relative overflow-hidden rounded-b-lg">
      {/* Decorative lime */}
      <motion.img
        src={lime}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute -top-10 -right-16 w-56 select-none sm:w-72 md:top-6 md:right-[6%] md:w-96"
        style={{ y: limeY, rotate: limeRotate }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.4 }}
      />

      <div className="relative mx-auto flex min-h-[62svh] max-w-[1280px] flex-col justify-between gap-16 px-4 pt-6 pb-10 sm:px-8 md:min-h-[70svh] md:pb-14">
        <Link
          to="/"
          className="text-ink inline-flex w-fit items-center gap-2 text-sm font-medium"
        >
          <ArrowLeft className="size-4" />
          Deux22
        </Link>

        <div>
          <motion.p
            className="text-ink/80 mb-4 text-base font-medium md:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          >
            {kicker}
          </motion.p>
          <h1 className="text-ink text-[min(19vw,11rem)] leading-none uppercase">
            <RiseTitle text={title} />
          </h1>
          {children}
        </div>
      </div>
    </header>
  )
}
