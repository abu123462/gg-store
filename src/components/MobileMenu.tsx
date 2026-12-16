import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../lib/data'
import { useScrollLock } from './SmoothScroll'

const main = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/story', label: 'Story' },
  { to: '/cart', label: 'Bag' },
  { to: '/help', label: 'Help' },
]

export function MobileMenu({ open, onClose, onSearch }: { open: boolean; onClose: () => void; onSearch: () => void }) {
  useScrollLock(open)
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="grain fixed inset-0 z-40 flex flex-col bg-coal px-6 pb-8 pt-24 md:hidden"
          initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
        >
          <nav className="flex-1 overflow-y-auto">
            <ul>
              {main.map((l, i) => (
                <li key={l.to} className="overflow-hidden">
                  <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                    <Link to={l.to} onClick={onClose} className="display flex items-center justify-between py-1.5 text-[13vw] leading-none">
                      {l.label}
                      <ArrowUpRight className="text-smoke" size={28} strokeWidth={1.2} />
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-8">
              <p className="eyebrow mb-3">Collections</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link key={c.id} to={`/shop?category=${c.id}`} onClick={onClose} className="rounded-full border border-white/15 px-4 py-2.5 text-sm">
                    {c.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          </nav>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            onClick={onSearch}
            className="mt-6 flex h-14 items-center gap-3 rounded-full bg-white/5 px-5 text-left text-bone/70"
          >
            <Search size={18} /> Search GG
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
