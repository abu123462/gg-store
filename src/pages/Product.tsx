import { AnimatePresence, motion } from 'motion/react'
import { ChevronRight, Minus, Plus, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Img } from '../components/Img'
import { Magnetic } from '../components/Magnetic'
import { Options } from '../components/Options'
import { Page } from '../components/PageTransition'
import { Badge, ProductCard } from '../components/ProductCard'
import { QtyStepper } from '../components/QtyStepper'
import { QuickView } from '../components/QuickView'
import { ease, Reveal, SplitWords } from '../components/Reveal'
import { useCart } from '../lib/cart'
import { FREE_SHIPPING, formatPrice, getCategory, getProduct, products, type Product } from '../lib/data'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const p = getProduct(slug)
  if (!p) return <NotFound />
  return <Detail key={p.slug} p={p} />
}

function Gallery({ p, active, setActive }: { p: Product; active: number; setActive: (i: number) => void }) {
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const track = useRef<HTMLDivElement>(null)
  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      {/* Desktop: zoomable stage */}
      <div
        className="relative hidden aspect-[4/5] overflow-hidden rounded-[32px] bg-ash lg:block"
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return
          const r = e.currentTarget.getBoundingClientRect()
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
        }}
        onPointerLeave={() => setZoom(null)}
        data-cursor="Zoom"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={p.images[active]}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <Img
              name={p.images[active]}
              alt={`${p.name}, view ${active + 1}`}
              eager
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="h-full w-full object-cover transition-transform duration-300 ease-out"
              style={zoom ? { transform: 'scale(1.8)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute left-5 top-5"><Badge p={p} /></div>
      </div>

      {/* Mobile and tablet: swipe gallery */}
      <div
        ref={track}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory overflow-x-auto sm:mx-0 sm:rounded-[28px] lg:hidden"
        onScroll={(e) => {
          const el = e.currentTarget
          setActive(Math.round(el.scrollLeft / el.clientWidth))
        }}
        aria-label="Product images"
      >
        {p.images.map((im, i) => (
          <div key={im} className="relative aspect-[4/5] w-full shrink-0 snap-center bg-ash md:aspect-[5/4]">
            <Img name={im} alt={`${p.name}, view ${i + 1}`} eager={i === 0} sizes="100vw" className="h-full w-full object-cover" />
            {i === 0 && <div className="absolute left-4 top-4"><Badge p={p} /></div>}
          </div>
        ))}
      </div>

      {p.images.length > 1 && (
        <div className="mt-4 flex gap-3" role="tablist" aria-label="Choose image">
          {p.images.map((im, i) => (
            <button
              key={im}
              role="tab"
              aria-selected={active === i}
              aria-label={`Show image ${i + 1}`}
              onClick={() => {
                setActive(i)
                const el = track.current
                if (el && el.offsetParent) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
              }}
              className={`relative h-20 w-16 overflow-hidden rounded-2xl transition-opacity sm:h-24 sm:w-20 ${active === i ? 'opacity-100' : 'opacity-45 hover:opacity-80'}`}
            >
              <Img name={im} alt="" sizes="80px" className="h-full w-full object-cover" />
              {active === i && <motion.span layoutId="thumb-ring" className="absolute inset-0 rounded-2xl ring-2 ring-inset ring-bone" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Accordion({ items }: { items: { t: string; body: React.ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((it, i) => (
        <div key={it.t}>
          <button className="flex w-full items-center justify-between py-5 text-left" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span className="font-medium">{it.t}</span>
            <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.4, ease }}>
              {open === i ? <Minus size={16} /> : <Plus size={16} />}
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                <div className="pb-6 text-[15px] leading-relaxed text-bone/70">{it.body}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

function Detail({ p }: { p: Product }) {
  useTitle(p.name, `${p.name} — ${p.tagline}. ${p.description}`)
  const { add, setOpen } = useCart()
  const [color, setColorState] = useState(p.colors?.[0].name)
  const [size, setSize] = useState<string>()
  const [qty, setQty] = useState(1)
  const [err, setErr] = useState(false)
  const [active, setActive] = useState(0)
  const [added, setAdded] = useState(false)
  const [quick, setQuick] = useState<Product | null>(null)
  const btn = useRef<HTMLDivElement>(null)
  const cat = getCategory(p.category)!
  const soldOut = p.stock === 0

  const setColor = (c: string) => {
    setColorState(c)
    const im = p.colors?.find((x) => x.name === c)?.image
    if (im) setActive(Math.max(0, p.images.indexOf(im)))
  }

  const related = [...products.filter((x) => x.category === p.category && x.slug !== p.slug), ...products.filter((x) => x.category !== p.category && x.trending)].slice(0, 4)

  const handleAdd = () => {
    if (p.sizes && !size) {
      setErr(true)
      return
    }
    add(p, { qty, color, size, from: btn.current, image: p.images[active] })
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
    setTimeout(() => setOpen(true), 900)
  }

  return (
    <Page label={p.name}>
      <div className="container-lux pb-24 pt-28 sm:pt-32">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-smoke">
          <Link to="/shop" className="hover:text-bone">Shop</Link>
          <ChevronRight size={14} />
          <Link to={`/shop?category=${cat.id}`} className="hover:text-bone">{cat.name}</Link>
          <ChevronRight size={14} />
          <span className="truncate text-bone" aria-current="page">{p.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Gallery p={p} active={active} setActive={setActive} />

          <div className="lg:pt-6">
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              {cat.name} · {p.tagline}
            </motion.p>
            <SplitWords as="h1" inView={false} delay={0.45} text={p.name} className="display mt-3 text-[clamp(2.8rem,6vw,5.5rem)]" />
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.8, ease }}>
              <p className="mt-5 flex items-baseline gap-3 text-2xl tabular-nums">
                {formatPrice(p.price)}
                {p.compareAt && (
                  <>
                    <span className="text-base text-smoke line-through">{formatPrice(p.compareAt)}</span>
                    <span className="rounded-full bg-signal px-2.5 py-0.5 text-xs text-white">Save {formatPrice(p.compareAt - p.price)}</span>
                  </>
                )}
              </p>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-bone/75">{p.description}</p>

              <p className={`mt-6 flex items-center gap-2 text-sm ${soldOut ? 'text-smoke' : p.stock <= 5 ? 'text-signal' : 'text-bone/80'}`}>
                <span className={`h-2 w-2 rounded-full ${soldOut ? 'bg-smoke' : p.stock <= 5 ? 'bg-signal' : 'bg-emerald-400'}`} />
                {soldOut ? 'Sold out — restocking soon' : p.stock <= 5 ? `Low stock: only ${p.stock} left` : 'In stock, ships in 1–2 days'}
              </p>

              <div className="mt-8">
                <Options p={p} color={color} setColor={setColor} size={size} setSize={(s) => { setSize(s); setErr(false) }} sizeError={err} />
              </div>

              <div ref={btn} className="mt-8 flex gap-3">
                {!soldOut && <QtyStepper value={qty} max={p.stock} onChange={(n) => setQty(Math.max(1, n))} />}
                <Magnetic strength={0.12} className="flex-1">
                  <button
                    onClick={handleAdd}
                    disabled={soldOut}
                    className="relative h-12 w-full overflow-hidden rounded-full bg-bone font-medium text-ink transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span key={added ? 'a' : 'n'} className="block" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.3 }}>
                        {soldOut ? 'Sold out' : added ? 'Added to your bag ✓' : `Add to bag · ${formatPrice(p.price * qty)}`}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </Magnetic>
              </div>

              <ul className="mt-8 grid gap-3 text-sm text-bone/70 sm:grid-cols-3">
                <li className="flex items-center gap-2"><Truck size={16} /> Free over {formatPrice(FREE_SHIPPING)}</li>
                <li className="flex items-center gap-2"><RotateCcw size={16} /> 30-day returns</li>
                <li className="flex items-center gap-2"><ShieldCheck size={16} /> 2-year warranty</li>
              </ul>

              <div className="mt-10">
                <Accordion
                  items={[
                    { t: 'Details', body: <ul className="list-inside list-disc space-y-1">{p.details.map((d) => <li key={d}>{d}</li>)}</ul> },
                    { t: 'Shipping', body: <>Standard delivery in 3–5 business days, free over {formatPrice(FREE_SHIPPING)} and $12 below that. Express in 1–2 days for $24. Every order ships in plastic-free packaging.</> },
                    { t: 'Returns and repairs', body: <>Return anything unused within 30 days. After that, we repair GG objects for as long as you own them. <Link to="/help#returns" className="underline">Read more</Link></> },
                  ]}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <section className="container-lux border-t border-white/10 py-24 sm:py-32" aria-labelledby="related">
        <div className="mb-12 flex items-end justify-between">
          <SplitWords as="h2" text="You may also like" className="display text-[clamp(2.2rem,5vw,4.5rem)]" />
          <span id="related" className="sr-only">Related products</span>
          <Link to={`/shop?category=${cat.id}`} className="hidden text-sm text-smoke hover:text-bone sm:block">More in {cat.name}</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {related.map((r, i) => (
            <Reveal key={r.slug} delay={i * 0.08}>
              <ProductCard p={r} onQuickView={setQuick} />
            </Reveal>
          ))}
        </div>
      </section>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </Page>
  )
}
