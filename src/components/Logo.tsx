import { motion } from 'motion/react'

// Two open geometric G's sharing one baseline, with a signal dot: the GG mark.
const g = (cx: number, r: number) =>
  `M ${cx + r * 0.707} ${28 - r * 0.707} A ${r} ${r} 0 1 0 ${cx + r} 28 H ${cx + r * 0.12}`

interface Props {
  className?: string
  animate?: boolean
  stroke?: number
}

export function Logo({ className = 'h-7 w-auto', animate = false, stroke = 6 }: Props) {
  const draw = (delay: number) =>
    animate
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { pathLength: { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] as const }, opacity: { duration: 0.2, delay } },
        }
      : {}
  return (
    <svg viewBox="0 0 120 56" className={className} role="img" aria-label="GG">
      <g fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        <motion.path d={g(29, 21)} {...draw(0)} />
        <motion.path d={g(83, 21)} {...draw(0.18)} />
      </g>
      <motion.circle
        cx="56"
        cy="47"
        r="4.2"
        fill="var(--color-signal)"
        {...(animate
          ? { initial: { scale: 0 }, animate: { scale: 1 }, transition: { delay: 1.05, type: 'spring', stiffness: 400, damping: 14 } }
          : {})}
      />
    </svg>
  )
}
