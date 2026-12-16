import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct, type Product } from './data'

export interface CartLine {
  key: string
  slug: string
  qty: number
  color?: string
  size?: string
}

export interface CartItem extends CartLine {
  product: Product
}

interface Flight {
  id: number
  src: string
  from: DOMRect
}

interface CartCtx {
  items: CartItem[]
  count: number
  subtotal: number
  open: boolean
  setOpen: (v: boolean) => void
  add: (p: Product, opts?: { qty?: number; color?: string; size?: string; from?: HTMLElement | null; image?: string }) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
  flights: Flight[]
  land: (id: number) => void
  bump: number
}

const KEY = 'gg.cart.v1'
const Ctx = createContext<CartCtx | null>(null)

function load(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : []
    return Array.isArray(parsed) ? parsed.filter((l) => getProduct(l.slug) && l.qty > 0) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(load)
  const [open, setOpen] = useState(false)
  const [flights, setFlights] = useState<Flight[]>([])
  const [bump, setBump] = useState(0)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable: cart still works for this visit */
    }
  }, [lines])

  const add: CartCtx['add'] = useCallback((p, opts = {}) => {
    if (p.stock <= 0) return
    const key = [p.slug, opts.color, opts.size].filter(Boolean).join('|')
    setLines((ls) => {
      const found = ls.find((l) => l.key === key)
      const qty = opts.qty ?? 1
      if (found) return ls.map((l) => (l.key === key ? { ...l, qty: Math.min(p.stock, l.qty + qty) } : l))
      return [...ls, { key, slug: p.slug, qty: Math.min(p.stock, qty), color: opts.color, size: opts.size }]
    })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (opts.from && opts.image && !reduced) {
      const id = Date.now() + Math.random()
      setFlights((f) => [...f, { id, src: opts.image!, from: opts.from!.getBoundingClientRect() }])
    } else {
      setBump((b) => b + 1)
    }
  }, [])

  const land = useCallback((id: number) => {
    setFlights((f) => f.filter((x) => x.id !== id))
    setBump((b) => b + 1)
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setLines((ls) =>
      ls
        .map((l) => {
          if (l.key !== key) return l
          const max = getProduct(l.slug)?.stock ?? 1
          return { ...l, qty: Math.max(0, Math.min(max, qty)) }
        })
        .filter((l) => l.qty > 0),
    )
  }, [])

  const remove = useCallback((key: string) => setLines((ls) => ls.filter((l) => l.key !== key)), [])
  const clear = useCallback(() => setLines([]), [])

  const value = useMemo<CartCtx>(() => {
    const items = lines.map((l) => ({ ...l, product: getProduct(l.slug)! }))
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.product.price, 0),
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
      flights,
      land,
      bump,
    }
  }, [lines, open, add, setQty, remove, clear, flights, land, bump])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart must be used inside CartProvider')
  return c
}
