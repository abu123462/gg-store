import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Search, ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { categories } from '../lib/data'
import { Img } from './Img'
import { Logo } from './Logo'
import { Magnetic } from './Magnetic'
import { MobileMenu } from './MobileMenu'
import { SearchOverlay } from './SearchOverlay'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/story', label: 'Story' },
  { to: '/help', label: 'Help' },
]

export function Navbar() {
  const { count, setOpen, bump, flights } = useCart()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [mega, setMega] = useState(false)
  const [preview, setPreview] = useState(categories[0])
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 400 && y > prev && !menu && !mega)
  })

  useEffect(() => {
    if (flights.length) setHidden(false)
  }, [flights.length])

  useEffect(() => {
    document.documentElement.dataset.nav = hidden ? 'hidden' : 'shown'
  }, [hidden])

  useEffect(() => {
    setMenu(false)
    setMega(false)
    setSearch(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
        animate={{ y: hidden ? '-120%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        onMouseLeave={() => setMega(false)}
      >
        <nav
          aria-label="Main"
          className={`relative mx-auto flex h-14 max-w-[1440px] items-center justify-between rounded-full px-3 pl-5 transition-[background-color,backdrop-filter,border-color] duration-500 sm:h-16 sm:pl-6 ${
            scrolled || mega ? 'border border-white/10 bg-ink/70 backdrop-blur-xl' : 'border border-transparent'
          }`}
        >
          <Link to="/" aria-label="GG home" className="text-bone" data-cursor="Home">
            <Logo className="h-6 w-auto sm:h-7" />
          </Link>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            <li onMouseEnter={() => setMega(true)}>
              <button
                className={`block rounded-full px-4 py-2 text-sm transition-colors hover:text-bone ${mega ? 'text-bone' : 'text-bone/70'}`}
                aria-expanded={mega}
                aria-controls="mega"
                onClick={() => setMega((m) => !m)}
              >
                Collections
              </button>
            </li>
            {links.map((l) => (
              <li key={l.to} onMouseEnter={() => setMega(false)}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `relative block rounded-full px-4 py-2 text-sm transition-colors hover:text-bone ${isActive ? 'text-bone' : 'text-bone/70'}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                      )}
                      {l.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearch(true)}
              className="grid h-11 w-11 place-items-center rounded-full text-bone/80 transition hover:bg-white/10 hover:text-bone"
              aria-label="Search products"
            >
              <Search size={19} strokeWidth={1.6} />
            </button>
            <Magnetic strength={0.25}>
              <button
                id="cart-button"
                onClick={() => setOpen(true)}
                className="relative flex h-11 items-center gap-2 rounded-full bg-bone px-4 text-sm font-medium text-ink transition hover:bg-white"
                aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
              >
                <motion.span key={bump} animate={bump ? { rotate: [0, -14, 10, 0], scale: [1, 1.2, 1] } : {}} transition={{ duration: 0.5 }}>
                  <ShoppingBag size={17} strokeWidth={1.8} />
                </motion.span>
                <span className="hidden sm:inline">Bag</span>
                <span className="relative grid h-5 min-w-5 place-items-center overflow-hidden rounded-full bg-ink px-1 text-[11px] text-bone tabular-nums">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={count} initial={{ y: 14 }} animate={{ y: 0 }} exit={{ y: -14 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                      {count}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
            </Magnetic>
            <button
              onClick={() => setMenu((m) => !m)}
              className="relative ml-1 grid h-11 w-11 place-items-center rounded-full md:hidden"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
            >
              <motion.span className="absolute h-px w-5 bg-bone" animate={menu ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} />
              <motion.span className="absolute h-px w-5 bg-bone" animate={menu ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} />
            </button>
          </div>

          <AnimatePresence>
            {mega && (
              <motion.div
                id="mega"
                initial={{ opacity: 0, y: -8, clipPath: 'inset(0 0 100% 0 round 28px)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 28px)' }}
                exit={{ opacity: 0, y: -8, clipPath: 'inset(0 0 100% 0 round 28px)' }}
                transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-x-0 top-[calc(100%+10px)] hidden overflow-hidden rounded-[28px] border border-white/10 bg-coal p-3 shadow-2xl shadow-black/50 md:block"
              >
                <div className="grid grid-cols-[1fr_1.1fr] gap-3">
                  <ul className="flex flex-col justify-center p-6">
                    {categories.map((c, i) => (
                      <motion.li key={c.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.04 }}>
                        <Link
                          to={`/shop?category=${c.id}`}
                          onMouseEnter={() => setPreview(c)}
                          onFocus={() => setPreview(c)}
                          className="group flex items-baseline justify-between border-b border-white/5 py-3"
                        >
                          <span className="display text-3xl text-bone/50 transition-colors duration-300 group-hover:text-bone lg:text-4xl">{c.name}</span>
                          <span className="text-sm text-smoke opacity-0 transition-opacity group-hover:opacity-100">{c.blurb}</span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-ash">
                    <AnimatePresence mode="popLayout">
                      <motion.div
                        key={preview.id}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Img name={preview.image} alt="" className="h-full w-full object-cover" sizes="40vw" />
                      </motion.div>
                    </AnimatePresence>
                    <div className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-4 py-2 text-sm backdrop-blur">{preview.name}</div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} onSearch={() => { setMenu(false); setSearch(true) }} />
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  )
}
