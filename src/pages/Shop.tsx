import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Page } from '../components/PageTransition'
import { cardMotion, ProductCard } from '../components/ProductCard'
import { QuickView } from '../components/QuickView'
import { ease } from '../components/Reveal'
import { categories, formatPrice, getCategory, products, type Product } from '../lib/data'
import { searchProducts } from '../lib/search'
import { useTitle } from '../lib/useTitle'

const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'new', label: 'Newest' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
] as const

const MAX_PRICE = Math.ceil(Math.max(...products.map((p) => p.price)) / 50) * 50

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('category') ?? 'all'
  const q = params.get('q') ?? ''
  const sort = params.get('sort') ?? 'featured'
  const inStock = params.get('stock') === '1'
  const max = Number(params.get('max')) || MAX_PRICE
  const [quick, setQuick] = useState<Product | null>(null)
  const [filters, setFilters] = useState(false)
  const category = getCategory(cat)
  useTitle(category ? category.name : 'Shop', 'Shop the full GG collection: audio, wear, accessories, living, tech and ritual.')

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null || v === '') next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const list = useMemo(() => {
    let r = cat === 'all' ? products : products.filter((p) => p.category === cat)
    r = searchProducts(r, q)
    if (inStock) r = r.filter((p) => p.stock > 0)
    r = r.filter((p) => p.price <= max)
    const sorted = [...r]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'new') sorted.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew))
    if (sort === 'featured') sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    return sorted
  }, [cat, q, inStock, max, sort])

  const activeFilters = Number(inStock) + Number(max < MAX_PRICE)
  const reset = () => setParams(new URLSearchParams(cat === 'all' ? {} : { category: cat }), { replace: true })

  return (
    <Page label={category?.name ?? 'Shop'}>
      <section className="container-lux pb-10 pt-32 sm:pt-40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h1
                key={cat}
                className="display text-[clamp(3.2rem,11vw,9rem)]"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              >
                {category?.name ?? 'All objects'}
              </motion.h1>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={cat} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-xs pb-3 text-smoke">
              {category?.blurb ?? 'Everything we make, in one place. Considered, durable, and quietly beautiful.'}
            </motion.p>
          </AnimatePresence>
        </div>
      </section>

      {/* Category tabs + toolbar */}
      <div className="sticky top-[76px] z-30 border-y transition-[top] duration-500 ease-[cubic-bezier(.76,0,.24,1)] [html[data-nav=hidden]_&]:top-0 border-white/10 bg-ink/80 backdrop-blur-xl sm:top-[88px]">
        <div className="container-lux flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Categories">
            {[{ id: 'all', name: 'All' }, ...categories].map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => update({ category: c.id === 'all' ? null : c.id })}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm transition-colors ${cat === c.id ? 'text-ink' : 'text-bone/70 hover:text-bone'}`}
              >
                {cat === c.id && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                <span className="relative">{c.name}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <label className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-white/15 px-4 focus-within:border-bone lg:w-64 lg:flex-none">
              <Search size={16} className="shrink-0 text-smoke" />
              <span className="sr-only">Search products</span>
              <input value={q} onChange={(e) => update({ q: e.target.value })} placeholder="Search" className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-white/35 sm:text-sm" />
              {q && (
                <button onClick={() => update({ q: null })} aria-label="Clear search" className="text-smoke hover:text-bone">
                  <X size={15} />
                </button>
              )}
            </label>
            <div className="relative">
              <label htmlFor="sort" className="sr-only">Sort by</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => update({ sort: e.target.value === 'featured' ? null : e.target.value })}
                className="h-11 appearance-none rounded-full border border-white/15 bg-transparent pl-4 pr-9 text-[16px] outline-none focus:border-bone sm:text-sm [&>option]:bg-coal"
              >
                {sorts.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-smoke" />
            </div>
            <button
              onClick={() => setFilters((f) => !f)}
              aria-expanded={filters}
              aria-controls="filters"
              className={`relative flex h-11 items-center gap-2 rounded-full border px-4 text-sm transition ${filters ? 'border-bone bg-bone text-ink' : 'border-white/15 hover:border-white/40'}`}
            >
              <SlidersHorizontal size={15} /> <span className="hidden sm:inline">Filters</span>
              {activeFilters > 0 && <span className="grid h-5 w-5 place-items-center rounded-full bg-signal text-[11px] text-white">{activeFilters}</span>}
            </button>
          </div>
        </div>
        <AnimatePresence initial={false}>
          {filters && (
            <motion.div id="filters" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
              <div className="container-lux grid gap-6 pb-5 pt-2 sm:grid-cols-[1fr_auto_auto] sm:items-end">
                <div className="max-w-md">
                  <label htmlFor="max" className="mb-2 flex justify-between text-sm">
                    <span className="text-smoke">Max price</span>
                    <span className="tabular-nums">{formatPrice(max)}</span>
                  </label>
                  <input id="max" type="range" min={50} max={MAX_PRICE} step={10} value={max} onChange={(e) => update({ max: Number(e.target.value) >= MAX_PRICE ? null : e.target.value })} className="w-full accent-[var(--color-signal)]" />
                </div>
                <label className="flex h-11 cursor-pointer items-center gap-3 text-sm">
                  <span className={`relative h-6 w-11 rounded-full transition-colors ${inStock ? 'bg-signal' : 'bg-white/15'}`}>
                    <motion.span className="absolute top-1 h-4 w-4 rounded-full bg-white" animate={{ left: inStock ? 24 : 4 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
                  </span>
                  <input type="checkbox" className="sr-only" checked={inStock} onChange={(e) => update({ stock: e.target.checked ? '1' : null })} />
                  In stock only
                </label>
                <button onClick={reset} className="h-11 rounded-full px-4 text-sm text-smoke underline-offset-4 hover:text-bone hover:underline">
                  Reset all
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <section className="container-lux pb-28 pt-8 sm:pb-36">
        <p className="mb-6 text-sm text-smoke" aria-live="polite">
          {list.length} {list.length === 1 ? 'object' : 'objects'}
          {q && <> matching “<span className="text-bone">{q}</span>”</>}
        </p>
        {list.length ? (
          <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.li key={p.slug} {...cardMotion} transition={{ ...cardMotion.transition, delay: Math.min(i, 8) * 0.04 }}>
                  <ProductCard p={p} onQuickView={setQuick} priority={i < 4} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center rounded-[28px] border border-white/10 py-24 text-center">
            <p className="display text-4xl">Nothing here yet</p>
            <p className="mt-3 max-w-sm text-smoke">No objects match these filters. Try a different word or loosen the filters.</p>
            <button onClick={() => setParams(new URLSearchParams(), { replace: true })} className="mt-8 rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink">
              Clear everything
            </button>
          </motion.div>
        )}
      </section>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </Page>
  )
}
