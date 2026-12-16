import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Page } from '../components/PageTransition'
import { Reveal, SplitWords } from '../components/Reveal'
import { useLenis } from '../components/SmoothScroll'
import { FREE_SHIPPING, formatPrice } from '../lib/data'
import { useTitle } from '../lib/useTitle'

const sections = [
  {
    id: 'shipping',
    t: 'Shipping',
    body: [`Standard delivery takes 3–5 business days and is free on orders over ${formatPrice(FREE_SHIPPING)}; otherwise it costs $12.`, 'Express delivery takes 1–2 business days for $24.', 'Every order ships carbon-neutral in plastic-free packaging.'],
  },
  {
    id: 'returns',
    t: 'Returns and repairs',
    body: ['Return anything unused within 30 days of delivery for a full refund.', 'After that, we repair GG objects for as long as you own them. You cover postage to us; we cover the rest for the first two years.'],
  },
  {
    id: 'care',
    t: 'Product care',
    body: ['Leather: condition twice a year and keep away from direct heat.', 'Knitwear and cotton: wash cold, dry flat.', 'Electronics: keep firmware current through the GG app, and store away from moisture.'],
  },
  {
    id: 'contact',
    t: 'Contact',
    body: ['This is a demo storefront, so there is no real support inbox.', 'In a live store, this is where the studio email, phone number and opening hours would sit.'],
  },
]

export default function Help() {
  useTitle('Help', 'Shipping, returns, product care and contact for GG.')
  const { hash } = useLocation()
  const lenis = useLenis()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => {
      const el = document.querySelector(hash)
      if (!el) return
      if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -110 })
      else el.scrollIntoView({ behavior: 'smooth' })
    }, 900)
    return () => clearTimeout(t)
  }, [hash, lenis])
  return (
    <Page label="Help">
      <section className="container-lux pb-28 pt-32 sm:pt-40">
        <SplitWords as="h1" inView={false} delay={0.4} text="How can we help?" className="display max-w-4xl text-[clamp(3rem,9vw,7.5rem)]" />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {sections.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 0.1}>
              <article id={s.id} className="h-full scroll-mt-32 rounded-[28px] border border-white/10 bg-coal p-8">
                <h2 className="display text-3xl">{s.t}</h2>
                <div className="mt-4 space-y-3 leading-relaxed text-bone/70">
                  {s.body.map((b) => <p key={b}>{b}</p>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </Page>
  )
}
