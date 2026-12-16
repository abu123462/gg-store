import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { formatPrice, products } from '../lib/data'
import { searchProducts } from '../lib/search'
import { Img } from './Img'
import { useScrollLock } from './SmoothScroll'

const suggestions = ['Headphones', 'Watch', 'Lamp', 'Leather', 'Sneakers']

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  useScrollLock(open)
  const results = useMemo(() => (q.trim() ? searchProducts(products, q).slice(0, 6) : products.filter((p) => p.trending).slice(0, 4)), [q])

  useEffect(() => {
    if (!open) return
    setQ('')
    const t = setTimeout(() => input.current?.focus(), 250)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Search">
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            className="absolute inset-x-0 top-0 max-h-[90dvh] overflow-y-auto rounded-b-[32px] border-b border-white/10 bg-coal"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="container-lux py-6 sm:py-10">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  navigate(`/shop${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`)
                  onClose()
                }}
                className="flex items-center gap-3 border-b border-white/15 pb-4"
              >
                <Search className="shrink-0 text-smoke" size={22} />
                <input
                  ref={input}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search objects, colours, materials"
                  aria-label="Search products"
                  className="display w-full bg-transparent text-2xl outline-none placeholder:text-white/25 sm:text-4xl"
                />
                <button type="button" onClick={onClose} aria-label="Close search" className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10">
                  <X size={20} />
                </button>
              </form>
              {!q && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => setQ(s)} className="rounded-full border border-white/10 px-4 py-2 text-sm text-bone/80 hover:border-white/30">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <p className="eyebrow mb-3 mt-8">{q ? `${results.length ? 'Results' : 'No matches'} for “${q}”` : 'Trending now'}</p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {results.map((p, i) => (
                  <motion.li key={p.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                    <Link to={`/product/${p.slug}`} onClick={onClose} className="group flex items-center gap-4 rounded-2xl p-2 transition hover:bg-white/5">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ash">
                        <Img name={p.images[0]} alt="" sizes="64px" className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{p.name}</p>
                        <p className="truncate text-sm text-smoke">{p.tagline}</p>
                      </div>
                      <span className="text-sm tabular-nums">{formatPrice(p.price)}</span>
                      <ArrowRight size={16} className="-translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
