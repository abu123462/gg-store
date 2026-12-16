import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CartLines } from '../components/CartLines'
import { EmptyBag } from '../components/EmptyBag'
import { Page } from '../components/PageTransition'
import { SplitWords } from '../components/Reveal'
import { useCart } from '../lib/cart'
import { FREE_SHIPPING, formatPrice } from '../lib/data'
import { useTitle } from '../lib/useTitle'

export default function CartPage() {
  useTitle('Your bag')
  const { items, subtotal, count, clear } = useCart()
  const shipping = subtotal >= FREE_SHIPPING || !items.length ? 0 : 12
  return (
    <Page label="Bag">
      <section className="container-lux min-h-[70vh] pb-28 pt-32 sm:pt-40">
        <div className="mb-10 flex items-end justify-between gap-4">
          <SplitWords as="h1" inView={false} delay={0.4} text="Your bag" className="display text-[clamp(3rem,9vw,7.5rem)]" />
          {items.length > 0 && (
            <button onClick={clear} className="pb-4 text-sm text-smoke underline-offset-4 hover:text-bone hover:underline">
              Clear bag
            </button>
          )}
        </div>
        {items.length === 0 ? (
          <EmptyBag />
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="border-t border-white/10">
              <CartLines large />
            </div>
            <aside className="h-fit rounded-[28px] bg-coal p-6 sm:p-8 lg:sticky lg:top-28" aria-label="Order summary">
              <h2 className="display text-2xl">Summary</h2>
              <dl className="mt-6 space-y-3 text-[15px]">
                <div className="flex justify-between"><dt className="text-smoke">Items</dt><dd className="tabular-nums">{count}</dd></div>
                <div className="flex justify-between"><dt className="text-smoke">Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-smoke">Standard shipping</dt><dd className="tabular-nums">{shipping ? formatPrice(shipping) : 'Free'}</dd></div>
                <div className="flex justify-between border-t border-white/10 pt-4 text-lg"><dt>Total</dt><dd className="tabular-nums">{formatPrice(subtotal + shipping)}</dd></div>
              </dl>
              <p className="mt-2 text-sm text-smoke">Taxes included. Promo codes at checkout.</p>
              <Link to="/checkout" className="group mt-8 flex h-14 items-center justify-center gap-2 rounded-full bg-bone font-medium text-ink transition hover:bg-white">
                Continue to checkout <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </Link>
              <Link to="/shop" className="mt-3 flex h-12 items-center justify-center text-sm text-smoke hover:text-bone">
                Keep shopping
              </Link>
            </aside>
          </div>
        )}
      </section>
    </Page>
  )
}
