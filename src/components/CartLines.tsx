import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { formatPrice } from '../lib/data'
import { Img } from './Img'
import { QtyStepper } from './QtyStepper'

export function CartLines({ onNavigate, large = false }: { onNavigate?: () => void; large?: boolean }) {
  const { items, setQty, remove } = useCart()
  return (
    <ul className="divide-y divide-white/10">
      <AnimatePresence initial={false}>
        {items.map((it) => {
          const color = it.product.colors?.find((c) => c.name === it.color)
          return (
            <motion.li
              key={it.key}
              layout
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60, height: 0, paddingTop: 0, paddingBottom: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-4 overflow-hidden py-5"
            >
              <Link to={`/product/${it.slug}`} onClick={onNavigate} className={`${large ? 'h-32 w-28 sm:h-40 sm:w-36' : 'h-28 w-24'} shrink-0 overflow-hidden rounded-2xl bg-ash`}>
                <Img name={color?.image ?? it.product.images[0]} alt={it.product.name} sizes="160px" className="h-full w-full object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link to={`/product/${it.slug}`} onClick={onNavigate} className={`font-medium hover:underline ${large ? 'text-lg' : ''}`}>
                      {it.product.name}
                    </Link>
                    <p className="mt-0.5 text-sm text-smoke">{[it.color, it.size && `Size ${it.size}`].filter(Boolean).join(' · ') || it.product.tagline}</p>
                  </div>
                  <button onClick={() => remove(it.key)} className="-mr-2 -mt-2 grid h-10 w-10 shrink-0 place-items-center rounded-full text-smoke transition hover:bg-white/10 hover:text-bone" aria-label={`Remove ${it.product.name}`}>
                    <X size={16} />
                  </button>
                </div>
                <div className="mt-auto flex items-end justify-between pt-3">
                  <QtyStepper size="sm" value={it.qty} max={it.product.stock} onChange={(n) => setQty(it.key, n)} label={`Quantity of ${it.product.name}`} />
                  <span className="tabular-nums">{formatPrice(it.qty * it.product.price)}</span>
                </div>
              </div>
            </motion.li>
          )
        })}
      </AnimatePresence>
    </ul>
  )
}
