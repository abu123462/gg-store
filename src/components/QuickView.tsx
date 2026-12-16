import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { formatPrice, getCategory, type Product } from '../lib/data'
import { Img } from './Img'
import { Options } from './Options'
import { QtyStepper } from './QtyStepper'
import { Badge } from './ProductCard'
import { useScrollLock } from './SmoothScroll'

export function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  useScrollLock(!!product)
  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, onClose])
  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[65] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`Quick view: ${product.name}`}>
          <motion.div className="absolute inset-0 bg-black/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            className="relative grid max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-[28px] bg-coal sm:grid-cols-2 sm:rounded-[28px]"
            initial={{ y: 80, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
          >
            <QuickBody key={product.slug} p={product} onClose={onClose} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

function QuickBody({ p, onClose }: { p: Product; onClose: () => void }) {
  const { add, setOpen } = useCart()
  const [color, setColor] = useState(p.colors?.[0].name)
  const [size, setSize] = useState<string>()
  const [qty, setQty] = useState(1)
  const [err, setErr] = useState(false)
  const media = useRef<HTMLDivElement>(null)
  const image = p.colors?.find((c) => c.name === color)?.image ?? p.images[0]
  const soldOut = p.stock === 0

  return (
    <>
      <div ref={media} className="relative aspect-square overflow-hidden bg-ash sm:aspect-auto sm:min-h-[520px]">
        <AnimatePresence mode="popLayout">
          <motion.div key={image} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <Img name={image} alt={p.name} eager sizes="(min-width: 640px) 450px, 100vw" className="h-full w-full object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute left-4 top-4"><Badge p={p} /></div>
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between">
          <p className="eyebrow">{getCategory(p.category)?.name}</p>
          <button onClick={onClose} className="-mr-2 -mt-2 grid h-11 w-11 place-items-center rounded-full hover:bg-white/10" aria-label="Close quick view">
            <X size={20} />
          </button>
        </div>
        <h2 className="display mt-1 text-4xl">{p.name}</h2>
        <p className="mt-2 text-xl tabular-nums">
          {formatPrice(p.price)} {p.compareAt && <span className="ml-2 text-base text-smoke line-through">{formatPrice(p.compareAt)}</span>}
        </p>
        <p className="mt-4 leading-relaxed text-bone/70">{p.description}</p>
        <div className="mt-6">
          <Options p={p} color={color} setColor={setColor} size={size} setSize={(s) => { setSize(s); setErr(false) }} sizeError={err} />
        </div>
        <div className="mt-auto flex gap-3 pt-8">
          {!soldOut && <QtyStepper value={qty} max={p.stock} onChange={(n) => setQty(Math.max(1, n))} />}
          <button
            disabled={soldOut}
            onClick={() => {
              if (p.sizes && !size) return setErr(true)
              add(p, { qty, color, size, from: media.current, image })
              onClose()
              setTimeout(() => setOpen(true), 900)
            }}
            className="h-12 flex-1 rounded-full bg-bone text-sm font-medium text-ink transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {soldOut ? 'Sold out' : `Add to bag · ${formatPrice(p.price * qty)}`}
          </button>
        </div>
        <Link to={`/product/${p.slug}`} onClick={onClose} className="mt-4 inline-flex items-center gap-1 self-start text-sm text-smoke hover:text-bone">
          Full details <ArrowUpRight size={14} />
        </Link>
      </div>
    </>
  )
}
