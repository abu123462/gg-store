import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, X } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { FREE_SHIPPING, formatPrice } from '../lib/data'
import { CartLines } from './CartLines'
import { EmptyBag } from './EmptyBag'
import { useScrollLock } from './SmoothScroll'

export function CartDrawer() {
  const { open, setOpen, items, subtotal, count } = useCart()
  const { pathname } = useLocation()
  useScrollLock(open)
  const close = () => setOpen(false)

  useEffect(() => close(), [pathname]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const toFree = Math.max(0, FREE_SHIPPING - subtotal)
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-coal sm:inset-y-3 sm:right-3 sm:rounded-[28px] sm:border sm:border-white/10"
            initial={{ x: '105%' }}
            animate={{ x: 0 }}
            exit={{ x: '105%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <header className="flex items-center justify-between px-6 pb-4 pt-6">
              <h2 className="display text-2xl">
                Bag <sup className="font-sans text-sm font-normal text-smoke">{count}</sup>
              </h2>
              <button onClick={close} className="grid h-11 w-11 place-items-center rounded-full transition hover:bg-white/10" aria-label="Close bag">
                <X size={20} />
              </button>
            </header>
            {items.length > 0 && (
              <div className="px-6">
                <p className="text-sm text-smoke">{toFree > 0 ? <>Add <span className="text-bone">{formatPrice(toFree)}</span> for free shipping</> : 'You have unlocked free shipping'}</p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div className="h-full rounded-full bg-signal" initial={false} animate={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
                </div>
              </div>
            )}
            <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent>
              {items.length ? <CartLines onNavigate={close} /> : <EmptyBag onNavigate={close} />}
            </div>
            {items.length > 0 && (
              <footer className="border-t border-white/10 p-6">
                <div className="flex justify-between text-lg">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-1 text-sm text-smoke">Shipping and promo codes at checkout.</p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Link to="/cart" onClick={close} className="grid h-13 place-items-center rounded-full border border-white/15 py-3.5 text-sm transition hover:border-white/40">
                    View bag
                  </Link>
                  <Link to="/checkout" onClick={close} className="group flex items-center justify-center gap-2 rounded-full bg-bone py-3.5 text-sm font-medium text-ink transition hover:bg-white">
                    Checkout <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
