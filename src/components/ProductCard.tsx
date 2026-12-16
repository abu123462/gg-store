import { motion } from 'motion/react'
import { Eye, Plus } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { formatPrice, getCategory, type Product } from '../lib/data'
import { Img } from './Img'

export function Badge({ p }: { p: Product }) {
  const label = p.stock === 0 ? 'Sold out' : p.stock <= 5 ? `Only ${p.stock} left` : p.compareAt ? 'Sale' : p.isNew ? 'New' : null
  if (!label) return null
  const tone = p.stock === 0 ? 'bg-ink/80 text-bone' : p.stock <= 5 || p.compareAt ? 'bg-signal text-white' : 'bg-bone text-ink'
  return <span className={`rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur ${tone}`}>{label}</span>
}

export function ProductCard({ p, onQuickView, priority, aspect = 'aspect-[4/5]' }: { p: Product; onQuickView?: (p: Product) => void; priority?: boolean; aspect?: string }) {
  const { add, setOpen } = useCart()
  const media = useRef<HTMLDivElement>(null)
  const needsChoice = !!(p.sizes || p.colors)
  const soldOut = p.stock === 0

  return (
    <article className="group relative">
      <div ref={media} className={`relative ${aspect} overflow-hidden rounded-[22px] bg-ash`}>
        <Link to={`/product/${p.slug}`} data-cursor="View" aria-label={`${p.name}, ${formatPrice(p.price)}`} className="absolute inset-0">
          <Img
            name={p.images[0]}
            alt={p.name}
            eager={priority}
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
            className={`h-full w-full object-cover transition-[transform,opacity] duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] ${soldOut ? 'grayscale-[60%]' : ''}`}
          />
          {p.images[1] && (
            <Img name={p.images[1]} alt="" aria-hidden sizes="(min-width: 768px) 33vw, 50vw" className="!absolute inset-0 h-full w-full object-cover !opacity-0 transition-opacity duration-700 group-hover:!opacity-100" />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
          <Badge p={p} />
        </div>
        <div className="absolute inset-x-3 bottom-3 flex translate-y-0 gap-2 opacity-100 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:translate-y-4 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          {onQuickView && (
            <button
              onClick={() => onQuickView(p)}
              className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-ink/70 text-bone backdrop-blur-md transition hover:bg-ink sm:grid"
              aria-label={`Quick view ${p.name}`}
            >
              <Eye size={17} />
            </button>
          )}
          <button
            disabled={soldOut}
            onClick={() => {
              if (needsChoice && onQuickView) return onQuickView(p)
              if (needsChoice) return
              add(p, { from: media.current, image: p.images[0] })
              setTimeout(() => setOpen(true), 900)
            }}
            aria-label={soldOut ? `${p.name} is sold out` : needsChoice ? `Choose options for ${p.name}` : `Add ${p.name} to bag`}
            className={`${soldOut ? 'hidden sm:flex' : 'flex'} ml-auto h-10 w-10 flex-none items-center justify-center gap-2 rounded-full sm:ml-0 sm:h-11 sm:w-auto sm:flex-1 bg-bone/95 text-sm font-medium text-ink backdrop-blur-md transition hover:bg-white disabled:cursor-not-allowed disabled:bg-ink/60 disabled:text-bone/60`}
          >
            {soldOut ? <span className="hidden sm:inline">Sold out</span> : <><Plus size={16} /> <span className="hidden sm:inline">{needsChoice ? 'Choose options' : 'Add to bag'}</span></>}
          </button>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <h3 className="truncate font-medium">
            <Link to={`/product/${p.slug}`} className="hover:underline">{p.name}</Link>
          </h3>
          <p className="truncate text-sm text-smoke">{getCategory(p.category)?.name} · {p.tagline}</p>
        </div>
        <p className="shrink-0 text-right tabular-nums">
          {formatPrice(p.price)}
          {p.compareAt && <span className="block text-xs text-smoke line-through">{formatPrice(p.compareAt)}</span>}
        </p>
      </div>
      {p.colors && (
        <div className="mt-2 flex gap-1.5 px-1" aria-label="Available colours">
          {p.colors.map((c) => (
            <span key={c.name} title={c.name} className="h-3 w-3 rounded-full ring-1 ring-white/20" style={{ background: c.hex }} />
          ))}
        </div>
      )}
    </article>
  )
}

export const cardMotion = {
  layout: true,
  initial: { opacity: 0, y: 30, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.25 } },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
} as const

export const MotionLi = motion.li
