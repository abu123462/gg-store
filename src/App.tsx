import { AnimatePresence } from 'motion/react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { CartDrawer } from './components/CartDrawer'
import { Cursor } from './components/Cursor'
import { FlyLayer } from './components/FlyLayer'
import { Footer } from './components/Footer'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { SmoothScroll, useLenis } from './components/SmoothScroll'
import { CartProvider } from './lib/cart'
import { IntroCtx } from './lib/intro'
import Home from './pages/Home'

const Shop = lazy(() => import('./pages/Shop'))
const ProductPage = lazy(() => import('./pages/Product'))
const CartPage = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Story = lazy(() => import('./pages/Story'))
const Help = lazy(() => import('./pages/Help'))
const NotFound = lazy(() => import('./pages/NotFound'))

const ARTIFACT = import.meta.env.MODE === 'artifact'

function AnimatedRoutes() {
  const location = useLocation()
  const lenis = useLenis()
  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
        else window.scrollTo(0, 0)
      }}
    >
      <Suspense fallback={<div className="min-h-dvh" />} key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/story" element={<Story />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

/** Preview hosting only allows plain #name hashes, so mirror the in-memory route into one. */
function HashBridge() {
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    const go = () => {
      const h = window.location.hash.slice(1)
      if (!h) return
      let to = '/' + h
      if (h.startsWith('product-')) to = '/product/' + h.slice(8)
      else if (h.startsWith('shop-')) to = '/shop?category=' + h.slice(5)
      if (to !== location.pathname + location.search) navigate(to)
    }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    const { pathname, search } = location
    const cat = new URLSearchParams(search).get('category')
    let name = pathname.slice(1)
    if (pathname.startsWith('/product/')) name = 'product-' + pathname.slice(9)
    else if (pathname === '/shop' && cat) name = 'shop-' + cat
    const next = name ? '#' + name : window.location.pathname + window.location.search
    try {
      history.replaceState(null, '', next)
    } catch {
      /* ignore */
    }
  }, [location])
  return null
}

function Shell() {
  const [introDone, setIntroDone] = useState(false)
  return (
    <IntroCtx.Provider value={introDone}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Loader onDone={() => setIntroDone(true)} />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <CartDrawer />
      <FlyLayer />
      <Cursor />
      {ARTIFACT && <HashBridge />}
    </IntroCtx.Provider>
  )
}

export default function App() {
  const Router = ARTIFACT ? MemoryRouter : BrowserRouter
  return (
    <Router>
      <SmoothScroll>
        <CartProvider>
          <Shell />
        </CartProvider>
      </SmoothScroll>
    </Router>
  )
}
