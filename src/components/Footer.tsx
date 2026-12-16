import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../lib/data'
import { Logo } from './Logo'

const cols = [
  { title: 'Shop', links: categories.map((c) => ({ to: `/shop?category=${c.id}`, label: c.name })) },
  {
    title: 'GG',
    links: [
      { to: '/story', label: 'Our story' },
      { to: '/shop', label: 'All products' },
      { to: '/cart', label: 'Your bag' },
    ],
  },
  {
    title: 'Help',
    links: [
      { to: '/help#shipping', label: 'Shipping' },
      { to: '/help#returns', label: 'Returns' },
      { to: '/help#care', label: 'Product care' },
      { to: '/help#contact', label: 'Contact' },
    ],
  },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const valid = /^\S+@\S+\.\S+$/.test(email)
  return (
    <footer className="relative overflow-hidden rounded-t-[36px] bg-bone text-ink">
      <div className="container-lux pt-16 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="display max-w-xl text-4xl sm:text-6xl">
              Letters from <span className="font-serif font-normal italic tracking-normal">the studio.</span>
            </h2>
            <p className="mt-4 max-w-md text-ink/60">New objects, restocks and the occasional essay. One email a month, never more.</p>
            <form
              className="mt-8 flex max-w-md items-center gap-2 rounded-full border border-ink/15 p-1.5 pl-5 focus-within:border-ink"
              onSubmit={(e) => {
                e.preventDefault()
                if (valid) setDone(true)
              }}
            >
              <label htmlFor="news" className="sr-only">Email address</label>
              <input
                id="news"
                type="email"
                value={email}
                disabled={done}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-ink/35"
              />
              <button disabled={!valid || done} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-bone transition hover:bg-black disabled:opacity-30" aria-label="Subscribe">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={done ? 'y' : 'n'} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    {done ? <Check size={18} /> : <ArrowRight size={18} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </form>
            <p className="mt-3 h-5 text-sm text-ink/60" aria-live="polite">
              {done && 'Demo only: no email was stored or sent. Thank you all the same.'}
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="mb-4 text-sm text-ink/45">{c.title}</p>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="group relative inline-block text-[15px]">
                        {l.label}
                        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-ink transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-20 flex flex-col-reverse gap-4 border-t border-ink/10 py-6 text-sm text-ink/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GG Studio. A demo storefront — no real orders are taken.</p>
          <p>Photography via Unsplash.</p>
        </div>
      </div>
      <motion.div
        className="pointer-events-none select-none px-2 pb-2 text-ink"
        initial={{ y: '40%', opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden
      >
        <Logo className="h-auto w-full" stroke={3.2} />
      </motion.div>
    </footer>
  )
}
