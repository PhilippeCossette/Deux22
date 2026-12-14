import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

/**
 * The half-sun under "DEUX". Geometry measured from the design (1280px frame):
 * a 232 × 4.5 bar, a half-ellipse (rx 50.5, ry 45) and ten rounded rays.
 */
const CX = 116.5
const CY = 4
const RX = 50.5
const RY = 45
const STROKE = 3.6

// [angle below horizontal in degrees, outer extent incl. round cap]
const RAYS: Array<[number, number]> = [
  [12.5, 111],
  [28.5, 108],
  [46.5, 106],
  [65, 104],
  [81.5, 102],
  [98.5, 102],
  [115, 104],
  [133.5, 106],
  [151.5, 108],
  [167.5, 111],
]

/** Round so server and client render identical attribute strings. */
const r2dp = (n: number) => Math.round(n * 100) / 100

function ellipseRadius(rad: number) {
  return (RX * RY) / Math.hypot(RY * Math.cos(rad), RX * Math.sin(rad))
}

export function SunMark({
  className,
  style,
}: {
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg
      viewBox="0 0 232 106"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <motion.rect
        x="0"
        y="0"
        width="232"
        height="4.5"
        rx="2.25"
        fill="currentColor"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        style={{ originX: 0.5 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
      />
      <motion.path
        d={`M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 0 ${CX + RX} ${CY} Z`}
        fill="currentColor"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        style={{ originX: 0.5, originY: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.5 }}
      />
      {RAYS.map(([deg, outer], i) => {
        const rad = (deg * Math.PI) / 180
        const r1 = ellipseRadius(rad) - 2
        const r2 = outer - STROKE / 2
        const cos = Math.cos(rad)
        const sin = Math.sin(rad)
        return (
          <motion.line
            key={deg}
            x1={r2dp(CX + r1 * cos)}
            y1={r2dp(CY + r1 * sin)}
            x2={r2dp(CX + r2 * cos)}
            y2={r2dp(CY + r2 * sin)}
            stroke="currentColor"
            strokeWidth={STROKE}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 0.45,
              ease: 'easeOut',
              delay: 0.7 + i * 0.04,
            }}
          />
        )
      })}
    </svg>
  )
}
