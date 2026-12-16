import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'
import { Logo } from './Logo'

const SEEN = 'gg.intro.seen'

function seenIntro() {
  try {
    return sessionStorage.getItem(SEEN) === '1'
  } catch {
    return false
  }
}

/** Cinematic GG intro: the mark draws itself, a counter runs, then a curtain lifts. Once per session. */
export function Loader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(() => !seenIntro())
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!show) {
      onDone()
      return
    }
    document.documentElement.style.overflow = 'hidden'
    const start = performance.now()
    const total = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1900
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else
        setTimeout(() => {
          try {
            sessionStorage.setItem(SEEN, '1')
          } catch {
            /* ignore */
          }
          setShow(false)
        }, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show])

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = ''
        onDone()
      }}
    >
      {show && (
        <motion.div
          key="loader"
          className="grain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-bone"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-live="polite"
          aria-label="Loading GG"
        >
          <motion.div exit={{ y: -60, opacity: 0 }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
            <Logo animate className="h-20 w-auto sm:h-28" stroke={5} />
          </motion.div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-6 sm:px-10 sm:pb-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="max-w-[14rem] text-sm text-smoke"
            >
              Modern objects, <span className="font-serif text-base italic text-bone">made to be kept.</span>
            </motion.p>
            <span className="display text-6xl tabular-nums sm:text-8xl">{n}</span>
          </div>
          <motion.div
            className="absolute bottom-0 left-0 h-px bg-signal"
            style={{ width: `${n}%` }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
