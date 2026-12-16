import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { Page } from '../components/PageTransition'
import { useTitle } from '../lib/useTitle'

export default function NotFound() {
  useTitle('Not found')
  return (
    <Page label="404">
      <section className="container-lux flex min-h-[90vh] flex-col items-center justify-center text-center">
        <motion.p className="display text-[clamp(8rem,30vw,22rem)] leading-none" initial={{ letterSpacing: '0.2em', opacity: 0 }} animate={{ letterSpacing: '-0.04em', opacity: 1 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}>
          404
        </motion.p>
        <p className="mt-2 max-w-sm text-smoke">This page has been moved, sold out, or never existed. The rest of GG is right where you left it.</p>
        <div className="mt-8 flex gap-3">
          <Link to="/" className="rounded-full bg-bone px-6 py-3.5 text-sm font-medium text-ink">Go home</Link>
          <Link to="/shop" className="rounded-full border border-white/15 px-6 py-3.5 text-sm">Visit the shop</Link>
        </div>
      </section>
    </Page>
  )
}
