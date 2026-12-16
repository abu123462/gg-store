import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

export function EmptyBag({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col items-center py-14 text-center">
      <motion.svg viewBox="0 0 120 120" className="h-32 w-32 text-bone/80" initial="h" animate="s">
        <motion.path
          d="M30 44h60l-6 56H36z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          variants={{ h: { pathLength: 0 }, s: { pathLength: 1, transition: { duration: 1.2, ease: 'easeInOut' } } }}
        />
        <motion.path
          d="M46 44v-6a14 14 0 0 1 28 0v6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          variants={{ h: { pathLength: 0 }, s: { pathLength: 1, transition: { duration: 0.8, delay: 0.8 } } }}
        />
        <motion.circle cx="60" cy="72" r="4" fill="var(--color-signal)" variants={{ h: { scale: 0 }, s: { scale: [0, 1.3, 1], y: [0, -8, 0], transition: { delay: 1.4, duration: 0.7 } } }} />
      </motion.svg>
      <h3 className="display mt-6 text-3xl">Your bag is empty</h3>
      <p className="mt-2 max-w-xs text-smoke">Good things are waiting. Start with something you will keep for years.</p>
      <Link to="/shop" onClick={onNavigate} className="mt-8 rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-white">
        Explore the collection
      </Link>
    </div>
  )
}
