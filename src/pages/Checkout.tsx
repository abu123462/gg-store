import { AnimatePresence, motion } from 'motion/react'
import { Banknote, Building2, CreditCard, Info, Loader2, Lock } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { EmptyBag } from '../components/EmptyBag'
import { Img } from '../components/Img'
import { Page } from '../components/PageTransition'
import { ease, SplitWords } from '../components/Reveal'
import { useCart, type CartItem } from '../lib/cart'
import { FREE_SHIPPING, formatPrice, PROMO } from '../lib/data'
import { useTitle } from '../lib/useTitle'

const payments = [
  { id: 'card', label: 'Card on delivery', note: 'Pay by card to the courier', icon: CreditCard },
  { id: 'cash', label: 'Cash on delivery', note: 'Pay in cash when it arrives', icon: Banknote },
  { id: 'bank', label: 'Bank transfer', note: 'Details sent after ordering', icon: Building2 },
] as const

const deliveries = [
  { id: 'standard', label: 'Standard', note: '3–5 business days', price: (sub: number) => (sub >= FREE_SHIPPING ? 0 : 12) },
  { id: 'express', label: 'Express', note: '1–2 business days', price: () => 24 },
] as const

type Form = { name: string; phone: string; email: string; address: string; city: string; zip: string; notes: string }
type Errors = Partial<Record<keyof Form, string>>

interface Order {
  id: string
  items: CartItem[]
  total: number
  name: string
  address: string
  payment: string
  delivery: string
}

function validate(f: Form): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your full name'
  if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number'
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'This email looks incomplete'
  if (f.address.trim().length < 5) e.address = 'Please enter a delivery address'
  if (f.city.trim().length < 2) e.city = 'Please enter a city'
  return e
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-bone/70">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-1.5 text-sm text-signal">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Checkout() {
  useTitle('Checkout')
  const { items, subtotal, clear } = useCart()
  const [form, setForm] = useState<Form>({ name: '', phone: '', email: '', address: '', city: '', zip: '', notes: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [payment, setPayment] = useState<string>('card')
  const [delivery, setDelivery] = useState<string>('standard')
  const [code, setCode] = useState('')
  const [promo, setPromo] = useState<string | null>(null)
  const [promoErr, setPromoErr] = useState(false)
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)

  const discount = promo ? Math.round(subtotal * PROMO.rate) : 0
  const ship = deliveries.find((d) => d.id === delivery)!.price(subtotal)
  const total = subtotal - discount + ship

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...form, [k]: e.target.value }
    setForm(next)
    if (touched) setErrors(validate(next))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(form)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    setPlacing(true)
    setTimeout(() => {
      setOrder({
        id: 'GG-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
        items,
        total,
        name: form.name.trim().split(' ')[0],
        address: `${form.address}, ${form.city}`,
        payment: payments.find((p) => p.id === payment)!.label,
        delivery: deliveries.find((d) => d.id === delivery)!.label,
      })
      clear()
      setPlacing(false)
      window.scrollTo({ top: 0 })
    }, 1600)
  }

  if (order) return <Confirmation order={order} />

  const input = (k: keyof Form, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input id={k} value={form[k]} onChange={set(k)} className="field" aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} {...props} />
  )

  return (
    <Page label="Checkout">
      <section className="container-lux min-h-[70vh] pb-28 pt-32 sm:pt-40">
        <SplitWords as="h1" inView={false} delay={0.4} text="Checkout" className="display text-[clamp(3rem,9vw,7.5rem)]" />
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-signal/40 bg-signal/10 p-4 text-sm text-bone/90" role="note">
          <Info size={18} className="mt-0.5 shrink-0 text-signal" />
          <p>
            <strong className="font-medium">Demo checkout.</strong> GG is a showcase store: no payment is taken, no card details are asked for, and no real order is placed or shipped.
          </p>
        </div>

        {items.length === 0 ? (
          <EmptyBag />
        ) : (
          <form onSubmit={submit} noValidate className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-14">
              <fieldset>
                <legend className="display mb-6 text-2xl">Contact</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field id="name" label="Full name" error={errors.name}>{input('name', { autoComplete: 'name', placeholder: 'Alex Morgan' })}</Field>
                  </div>
                  <Field id="phone" label="Phone number" error={errors.phone}>{input('phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+1 555 000 1234' })}</Field>
                  <Field id="email" label="Email (optional)" error={errors.email}>{input('email', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}</Field>
                </div>
              </fieldset>

              <fieldset>
                <legend className="display mb-6 text-2xl">Delivery</legend>
                <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
                  <div className="sm:col-span-2">
                    <Field id="address" label="Street address" error={errors.address}>{input('address', { autoComplete: 'street-address', placeholder: '12 Gallery Lane, Apt 4' })}</Field>
                  </div>
                  <Field id="city" label="City" error={errors.city}>{input('city', { autoComplete: 'address-level2' })}</Field>
                  <Field id="zip" label="Postal code">{input('zip', { autoComplete: 'postal-code' })}</Field>
                  <div className="sm:col-span-2">
                    <Field id="notes" label="Delivery notes (optional)">
                      <textarea id="notes" value={form.notes} onChange={set('notes')} rows={2} className="field resize-none" placeholder="Leave with the concierge" />
                    </Field>
                  </div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Delivery speed">
                  {deliveries.map((d) => (
                    <Choice key={d.id} name="delivery" checked={delivery === d.id} onChange={() => setDelivery(d.id)} title={d.label} note={d.note} right={d.price(subtotal) ? formatPrice(d.price(subtotal)) : 'Free'} />
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="display mb-6 text-2xl">Payment method</legend>
                <div className="grid gap-3" role="radiogroup" aria-label="Payment method">
                  {payments.map((p) => (
                    <Choice key={p.id} name="payment" checked={payment === p.id} onChange={() => setPayment(p.id)} title={p.label} note={p.note} icon={<p.icon size={20} strokeWidth={1.5} />} />
                  ))}
                </div>
                <p className="mt-4 flex items-center gap-2 text-sm text-smoke"><Lock size={14} /> Demo only. Nothing is charged, whichever you choose.</p>
              </fieldset>
            </div>

            <aside className="h-fit rounded-[28px] bg-coal p-6 sm:p-8 lg:sticky lg:top-28" aria-label="Order summary">
              <h2 className="display text-2xl">Order summary</h2>
              <ul className="mt-6 max-h-72 space-y-4 overflow-y-auto pr-1" data-lenis-prevent>
                {items.map((it) => (
                  <li key={it.key} className="flex items-center gap-4">
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-ash">
                      <Img name={it.product.colors?.find((c) => c.name === it.color)?.image ?? it.product.images[0]} alt="" sizes="56px" className="h-full w-full object-cover" />
                      <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-bone px-1 text-[11px] text-ink">{it.qty}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{it.product.name}</p>
                      <p className="truncate text-xs text-smoke">{[it.color, it.size && `Size ${it.size}`].filter(Boolean).join(' · ') || it.product.tagline}</p>
                    </div>
                    <span className="text-sm tabular-nums">{formatPrice(it.qty * it.product.price)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-2">
                <label htmlFor="promo" className="sr-only">Promo code</label>
                <input
                  id="promo"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value)
                    setPromoErr(false)
                  }}
                  disabled={!!promo}
                  placeholder="Promo code"
                  className="field !rounded-full !py-3 uppercase"
                  aria-invalid={promoErr}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (promo) {
                      setPromo(null)
                      setCode('')
                    } else if (code.trim().toUpperCase() === PROMO.code) setPromo(PROMO.code)
                    else setPromoErr(true)
                  }}
                  className="shrink-0 rounded-full border border-white/15 px-5 text-sm transition hover:border-white/40"
                >
                  {promo ? 'Remove' : 'Apply'}
                </button>
              </div>
              <p className="mt-2 h-5 text-sm" aria-live="polite">
                {promoErr && <span className="text-signal">That code is not valid. Try {PROMO.code}.</span>}
                {promo && <span className="text-emerald-400">{promo} applied: {PROMO.rate * 100}% off.</span>}
              </p>

              <dl className="mt-4 space-y-3 border-t border-white/10 pt-5 text-[15px]">
                <div className="flex justify-between"><dt className="text-smoke">Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
                <AnimatePresence>
                  {discount > 0 && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex justify-between overflow-hidden">
                      <dt className="text-smoke">Discount</dt><dd className="tabular-nums text-emerald-400">−{formatPrice(discount)}</dd>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="flex justify-between"><dt className="text-smoke">Shipping</dt><dd className="tabular-nums">{ship ? formatPrice(ship) : 'Free'}</dd></div>
                <div className="flex justify-between border-t border-white/10 pt-4 text-xl"><dt>Total</dt><dd className="tabular-nums">{formatPrice(total)}</dd></div>
              </dl>
              <button type="submit" disabled={placing} className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-bone font-medium text-ink transition hover:bg-white disabled:opacity-70">
                {placing ? <><Loader2 size={18} className="animate-spin" /> Placing demo order…</> : `Place demo order · ${formatPrice(total)}`}
              </button>
              {touched && Object.keys(errors).length > 0 && <p className="mt-3 text-center text-sm text-signal">Please check the highlighted fields.</p>}
            </aside>
          </form>
        )}
      </section>
    </Page>
  )
}

function Choice({ name, checked, onChange, title, note, right, icon }: { name: string; checked: boolean; onChange: () => void; title: string; note: string; right?: string; icon?: ReactNode }) {
  return (
    <label className={`relative flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition ${checked ? 'border-bone' : 'border-white/12 hover:border-white/30'}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${checked ? 'border-bone' : 'border-white/30'}`}>
        <AnimatePresence>{checked && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="h-2.5 w-2.5 rounded-full bg-bone" />}</AnimatePresence>
      </span>
      {icon && <span className="text-bone/70">{icon}</span>}
      <span className="flex-1">
        <span className="block font-medium">{title}</span>
        <span className="block text-sm text-smoke">{note}</span>
      </span>
      {right && <span className="text-sm tabular-nums">{right}</span>}
    </label>
  )
}

function Confirmation({ order }: { order: Order }) {
  useTitle('Order confirmed')
  return (
    <Page label="Thank you">
      <section className="container-lux flex min-h-[90vh] flex-col items-center pb-24 pt-36 text-center">
        <motion.svg viewBox="0 0 100 100" className="h-28 w-28" initial="h" animate="s">
          <motion.circle cx="50" cy="50" r="46" fill="none" stroke="var(--color-signal)" strokeWidth="3" variants={{ h: { pathLength: 0 }, s: { pathLength: 1, transition: { duration: 0.9, ease: 'easeInOut', delay: 0.6 } } }} />
          <motion.path d="M30 52l13 13 27-29" fill="none" stroke="var(--color-bone)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" variants={{ h: { pathLength: 0 }, s: { pathLength: 1, transition: { duration: 0.5, delay: 1.4 } } }} />
        </motion.svg>
        <SplitWords as="h1" inView={false} delay={0.8} text={`Thank you, ${order.name}.`} className="display mt-8 text-[clamp(2.6rem,7vw,6rem)]" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.8, ease }} className="w-full max-w-xl">
          <p className="mt-4 text-lg text-bone/70">
            Your demo order <span className="text-bone">{order.id}</span> has been recorded on this screen only.
          </p>
          <p className="mt-2 text-sm text-smoke">Nothing was charged and nothing will ship: this is a showcase checkout.</p>
          <div className="mt-10 rounded-[28px] bg-coal p-6 text-left">
            <ul className="space-y-3">
              {order.items.map((it) => (
                <li key={it.key} className="flex justify-between gap-4 text-sm">
                  <span>{it.qty} × {it.product.name}{it.size ? `, ${it.size}` : ''}{it.color ? `, ${it.color}` : ''}</span>
                  <span className="tabular-nums">{formatPrice(it.qty * it.product.price)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 grid gap-2 border-t border-white/10 pt-5 text-sm sm:grid-cols-2">
              <div><dt className="text-smoke">Deliver to</dt><dd>{order.address}</dd></div>
              <div><dt className="text-smoke">Delivery</dt><dd>{order.delivery}</dd></div>
              <div><dt className="text-smoke">Payment</dt><dd>{order.payment} (demo)</dd></div>
              <div><dt className="text-smoke">Total</dt><dd className="text-lg tabular-nums">{formatPrice(order.total)}</dd></div>
            </dl>
          </div>
          <Link to="/shop" className="mt-10 inline-flex h-14 items-center rounded-full bg-bone px-8 font-medium text-ink transition hover:bg-white">
            Continue shopping
          </Link>
        </motion.div>
      </section>
    </Page>
  )
}
