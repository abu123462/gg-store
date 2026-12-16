import { motion } from 'motion/react'
import type { ReactNode } from 'react'

const lux = [0.76, 0, 0.24, 1] as const

/** Each page enters with a fade-up while a curtain carrying the page name sweeps across. */
export function Page({ children, label }: { children: ReactNode; label: string }) {
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-coal"
        initial={{ clipPath: 'inset(0% 0 0% 0)' }}
        animate={{ clipPath: 'inset(0% 0 100% 0)', transition: { duration: 0.75, ease: lux, delay: 0.1 } }}
        exit={{ clipPath: ['inset(100% 0 0% 0)', 'inset(0% 0 0% 0)'], transition: { duration: 0.55, ease: lux } }}
      >
        <motion.span
          className="display text-5xl text-bone sm:text-7xl"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -40, transition: { duration: 0.5, ease: lux } }}
          exit={{ opacity: [0, 1], y: [40, 0], transition: { duration: 0.5, ease: lux, delay: 0.1 } }}
        >
          {label}
        </motion.span>
      </motion.div>
      <motion.main
        id="main"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 } }}
        exit={{ opacity: 0, y: -20, transition: { duration: 0.4, ease: lux } }}
      >
        {children}
      </motion.main>
    </>
  )
}
