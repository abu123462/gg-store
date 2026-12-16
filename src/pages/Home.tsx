import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Img } from '../components/Img'
import { Magnetic } from '../components/Magnetic'
import { Page } from '../components/PageTransition'
import { ProductCard } from '../components/ProductCard'
import { QuickView } from '../components/QuickView'
import { ease, Reveal, SplitWords } from '../components/Reveal'
import { categories, formatPrice, getProduct, products, PROMO, type Product } from '../lib/data'
import { useIntroDone } from '../lib/intro'
import { useTitle } from '../lib/useTitle'

export default function Home() {
  useTitle('')
  const [quick, setQuick] = useState<Product | null>(null)
  return (
    <Page label="GG">
      <Hero />
      <Marquee />
      <Featured onQuick={setQuick} />
      <Categories />
      <Trending onQuick={setQuick} />
      <Story />
      <Promo />
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </Page>
  )
}

/* ---------- Hero ---------- */

function Hero() {
  const ready = useIntroDone()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const hero = getProduct('halo-wireless-headphones')!

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink" aria-label="Introduction">
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: 'inset(18% 22% 18% 22% round 40px)' }}
        animate={ready ? { clipPath: 'inset(0% 0% 0% 0% round 0px)' } : {}}
        transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
      >
        <motion.div className="absolute inset-0" style={{ scale, y: imgY }}>
          <motion.div className="h-full w-full" initial={{ scale: 1.25 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}>
            <Img name="halo" alt="Halo Wireless headphones on a saturated yellow ground" eager sizes="100vw" className="h-full w-full object-cover object-[70%_50%]" />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      </motion.div>

      <motion.div style={{ y: textY, opacity: fade }} className="container-lux relative flex h-full flex-col justify-end pb-24 sm:pb-20 lg:justify-center lg:pb-0 lg:pt-16">
        <motion.p
          className="mb-5 flex items-center gap-3 text-sm text-bone/70"
          initial={{ opacity: 0, x: -20 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.9, duration: 1, ease }}
        >
          <span className="h-2 w-2 rounded-full bg-signal" /> The winter collection is here
        </motion.p>
        {ready ? (
          <SplitWords
            as="h1"
            inView={false}
            delay={0.75}
            stagger={0.08}
            text="DISCOVER YOUR NEXT FAVORITE."
            className="display max-w-[11ch] text-[clamp(3.2rem,10.5vw,10rem)] text-bone"
          />
        ) : (
          <h1 className="display max-w-[11ch] text-[clamp(3.2rem,10.5vw,10rem)] text-transparent">DISCOVER YOUR NEXT FAVORITE.</h1>
        )}
        <motion.div
          className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.3, duration: 1, ease }}
        >
          <div className="max-w-md">
            <p className="text-lg leading-relaxed text-bone/80">
              GG designs and curates modern objects for sound, wear, light and work. Made with restraint, <span className="font-serif text-xl italic text-bone">built to be kept.</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link to="/shop" className="group relative flex h-14 items-center gap-3 overflow-hidden rounded-full bg-bone pl-7 pr-2 font-medium text-ink">
                  <span className="relative z-10">Explore collection</span>
                  <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-ink text-bone transition-transform duration-500 group-hover:rotate-[-45deg]">
                    <ArrowRight size={18} />
                  </span>
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-y-100" />
                </Link>
              </Magnetic>
              <Link to="/story" className="h-14 rounded-full px-5 leading-[3.5rem] text-bone/80 transition hover:text-bone">
                Our story
              </Link>
            </div>
          </div>
          <Link
            to={`/product/${hero.slug}`}
            className="group hidden items-center gap-4 rounded-3xl border border-white/15 bg-black/30 p-3 pr-5 backdrop-blur-xl transition hover:border-white/35 md:flex"
            data-cursor="Shop"
          >
            <div className="h-16 w-16 overflow-hidden rounded-2xl">
              <Img name="halo-white" alt="" sizes="64px" className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="text-sm text-bone/60">In the frame</p>
              <p className="font-medium">
                {hero.name} · {formatPrice(hero.price)}
              </p>
            </div>
            <ArrowUpRight size={18} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-bone/50 lg:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2 }}
        aria-hidden
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-bone" animate={{ y: ['-100%', '200%'] }} transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }} />
        </span>
      </motion.div>
    </section>
  )
}

/* ---------- Marquee ---------- */

function Marquee() {
  const items = ['Free shipping over $250', '30-day returns', 'Two-year warranty', 'Repairs for life', 'Plastic-free packaging']
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ink py-5" aria-label="Store promises">
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex gap-12" aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i} className="flex items-center gap-12 text-sm text-bone/70">
                {t} <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Section heading ---------- */

function Heading({ kicker, title, link }: { kicker: string; title: string; link?: { to: string; label: string } }) {
  return (
    <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <Reveal y={16}>
          <p className="eyebrow mb-4 flex items-center gap-2">
            <span className="h-px w-8 bg-smoke" /> {kicker}
          </p>
        </Reveal>
        <SplitWords as="h2" text={title} className="display max-w-3xl text-[clamp(2.4rem,6vw,5.5rem)]" />
      </div>
      {link && (
        <Reveal y={16}>
          <Link to={link.to} className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm transition hover:border-white/40">
            {link.label} <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      )}
    </div>
  )
}

/* ---------- Featured ---------- */

function Featured({ onQuick }: { onQuick: (p: Product) => void }) {
  const list = products.filter((p) => p.featured).slice(0, 6)
  return (
    <section className="container-lux py-24 sm:py-36" aria-labelledby="featured">
      <span id="featured" className="sr-only">Featured products</span>
      <Heading kicker="Featured" title="Objects of the season" link={{ to: '/shop', label: 'Shop everything' }} />
      <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.1} className={i % 3 === 1 ? 'lg:translate-y-24' : ''}>
            <ProductCard p={p} onQuickView={onQuick} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Interactive category showcase ---------- */

function Categories() {
  const [active, setActive] = useState(0)
  const c = categories[active]
  const count = (id: string) => products.filter((p) => p.category === id).length
  return (
    <section className="relative bg-coal py-24 sm:py-36" aria-labelledby="cats">
      <div className="container-lux">
        <Heading kicker="Collections" title="Six worlds, one point of view" />
        <span id="cats" className="sr-only">Shop by category</span>

        {/* Desktop: hover list + morphing image */}
        <div className="hidden grid-cols-[1fr_1.05fr] gap-12 lg:grid">
          <ul onMouseLeave={() => undefined}>
            {categories.map((cat, i) => (
              <li key={cat.id}>
                <Link
                  to={`/shop?category=${cat.id}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center justify-between border-b border-white/10 py-6"
                  data-cursor="Open"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="w-6 text-sm tabular-nums text-smoke">{count(cat.id)}</span>
                    <motion.span className="display text-6xl xl:text-7xl" animate={{ x: active === i ? 16 : 0, color: active === i ? '#f3f1ec' : 'rgba(243,241,236,0.28)' }} transition={{ duration: 0.6, ease }}>
                      {cat.name}
                    </motion.span>
                  </span>
                  <motion.span animate={{ opacity: active === i ? 1 : 0, x: active === i ? 0 : -16 }} transition={{ duration: 0.5, ease }} className="flex items-center gap-3 text-bone/70">
                    {cat.blurb} <ArrowUpRight size={20} />
                  </motion.span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="sticky top-28 aspect-[4/5] max-h-[78vh] self-start overflow-hidden rounded-[32px] bg-ash">
            <AnimatePresence initial={false}>
              <motion.div
                key={c.id}
                className="absolute inset-0"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                exit={{ clipPath: 'inset(0 0 100% 0)' }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              >
                <motion.div className="h-full w-full" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease }}>
                  <Img name={c.image} alt={`${c.name} collection`} sizes="45vw" className="h-full w-full object-cover" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
              <AnimatePresence mode="wait">
                <motion.p key={c.id} className="display text-4xl" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.5, ease }}>
                  {c.name}
                </motion.p>
              </AnimatePresence>
              <span className="rounded-full bg-ink/70 px-4 py-2 text-sm backdrop-blur">{count(c.id)} objects</span>
            </div>
          </div>
        </div>

        {/* Mobile and tablet: swipeable cards */}
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-8 sm:px-8 lg:hidden">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/shop?category=${cat.id}`} className="relative aspect-[3/4] w-[72%] shrink-0 snap-start overflow-hidden rounded-[24px] bg-ash sm:w-[42%]">
              <Img name={cat.image} alt="" sizes="70vw" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="display text-3xl">{cat.name}</p>
                <p className="text-sm text-bone/70">{cat.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Trending carousel ---------- */

function Trending({ onQuick }: { onQuick: (p: Product) => void }) {
  const list = products.filter((p) => p.trending)
  const track = useRef<HTMLDivElement>(null)
  const { scrollXProgress } = useScroll({ container: track })
  const [edge, setEdge] = useState({ start: true, end: false })
  useMotionValueEvent(scrollXProgress, 'change', (v) => setEdge({ start: v < 0.02, end: v > 0.98 }))
  const step = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 24), behavior: 'smooth' })
  }
  return (
    <section className="py-24 sm:py-36" aria-labelledby="trending">
      <div className="container-lux">
        <div className="mb-12 flex items-end justify-between gap-6 sm:mb-16">
          <div>
            <Reveal y={16}>
              <p className="eyebrow mb-4 flex items-center gap-2">
                <span className="h-px w-8 bg-smoke" /> Trending
              </p>
            </Reveal>
            <SplitWords as="h2" text="Most wanted this week" className="display text-[clamp(2.4rem,6vw,5.5rem)]" />
            <span id="trending" className="sr-only">Trending products</span>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button onClick={() => step(-1)} disabled={edge.start} className="grid h-14 w-14 place-items-center rounded-full border border-white/15 transition hover:bg-bone hover:text-ink disabled:pointer-events-none disabled:opacity-30" aria-label="Previous products">
              <ArrowLeft size={20} />
            </button>
            <button onClick={() => step(1)} disabled={edge.end} className="grid h-14 w-14 place-items-center rounded-full border border-white/15 transition hover:bg-bone hover:text-ink disabled:pointer-events-none disabled:opacity-30" aria-label="Next products">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={track}
        tabIndex={0}
        aria-label="Trending products, scroll horizontally"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[clamp(1rem,4vw,3rem)] px-[clamp(1rem,4vw,3rem)] pb-4 focus-visible:outline-none 2xl:px-[calc((100vw-1440px)/2+3rem)]"
      >
        {list.map((p, i) => (
          <motion.div
            key={p.slug}
            data-card
            className="w-[70vw] shrink-0 snap-start sm:w-[42vw] lg:w-[28vw] xl:w-[22vw]"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.08, ease }}
          >
            <ProductCard p={p} onQuickView={onQuick} aspect="aspect-[3/4]" />
          </motion.div>
        ))}
      </div>
      <div className="container-lux mt-8">
        <div className="h-px bg-white/10">
          <motion.div className="h-px origin-left bg-bone" style={{ scaleX: scrollXProgress }} />
        </div>
      </div>
    </section>
  )
}

/* ---------- Brand story ---------- */

const manifesto =
  'We make fewer, better things. Every GG object is designed in our studio, made by small workshops we know by name, and built to be repaired rather than replaced.'

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  )
}

function Story() {
  const ref = useRef<HTMLElement>(null)
  const text = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const { scrollYProgress: textProg } = useScroll({ target: text, offset: ['start 85%', 'end 45%'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['10%', '-18%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])
  const words = manifesto.split(' ')
  const pillars = [
    { t: 'Designed in-house', d: 'Every object starts as a sketch in our studio and goes through dozens of prototypes.' },
    { t: 'Made by people we know', d: 'Small workshops in Portugal, Italy and Japan, visited in person, paid fairly.' },
    { t: 'Repaired for life', d: 'Send anything back for repair, for as long as you own it. Parts stay in stock.' },
  ]
  return (
    <section ref={ref} className="relative overflow-hidden rounded-[36px] bg-bone text-ink" aria-labelledby="story">
      <div className="container-lux grid gap-16 py-24 sm:py-36 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <p className="mb-6 flex items-center gap-2 text-sm text-ink/50">
            <span className="h-px w-8 bg-ink/40" /> <span id="story">Our story</span>
          </p>
          <p ref={text} className="display text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.02]">
            {words.map((w, i) => (
              <Word key={i} progress={textProg} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1} y={24}>
                <div className="mb-4 h-px bg-ink/15" />
                <h3 className="font-medium">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Link to="/story" className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-7 pr-2 font-medium text-bone">
              Read the story
              <span className="grid h-10 w-10 place-items-center rounded-full bg-bone text-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
                <ArrowRight size={18} />
              </span>
            </Link>
          </Reveal>
        </div>
        <div className="relative h-[520px] sm:h-[680px]">
          <motion.div style={{ y: y1 }} className="absolute right-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-[28px]">
            <Img name="story-1" alt="A model in a bright yellow two-piece outfit under an open sky" sizes="(min-width:1024px) 30vw, 70vw" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-0 left-0 h-[52%] w-[52%] overflow-hidden rounded-[28px] border-[6px] border-bone">
            <Img name="vessels" alt="Three matte stone vessels on a dark shelf" sizes="(min-width:1024px) 22vw, 50vw" className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Promotional banner ---------- */

function useCountdown() {
  const end = (() => {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime()
  })()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const s = Math.max(0, Math.floor((end - now) / 1000))
  return [
    { v: Math.floor(s / 86400), l: 'days' },
    { v: Math.floor((s % 86400) / 3600), l: 'hours' },
    { v: Math.floor((s % 3600) / 60), l: 'min' },
    { v: s % 60, l: 'sec' },
  ]
}

function Promo() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const time = useCountdown()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO.code)
    } catch {
      /* clipboard blocked: the code stays visible to type */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <section className="container-lux py-24 sm:py-36" aria-labelledby="promo">
      <div ref={ref} className="grain relative overflow-hidden rounded-[36px] bg-ash">
        <motion.div style={{ y }} className="absolute inset-[-12%_0]">
          <Img name="story-2" alt="" sizes="100vw" className="h-full w-full object-cover object-[50%_30%]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
        <div className="relative grid min-h-[560px] items-end gap-10 p-6 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:p-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-signal px-4 py-1.5 text-sm font-medium text-white">Members' week</p>
            <SplitWords as="h2" text="15% off your first order." className="display max-w-2xl text-[clamp(2.6rem,7vw,6.5rem)]" />
            <span id="promo" className="sr-only">Promotion</span>
            <p className="mt-5 max-w-md text-bone/75">Use the code at checkout. Applies to everything, including new arrivals. Ends with the month.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={copy} className="flex h-14 items-center gap-3 rounded-full border border-dashed border-white/40 px-6 font-medium tracking-wide transition hover:border-white" aria-label={`Copy code ${PROMO.code}`}>
                {PROMO.code}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={copied ? 'c' : 'n'} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
                    {copied ? <Check size={17} className="text-signal" /> : <Copy size={17} />}
                  </motion.span>
                </AnimatePresence>
              </button>
              <Magnetic>
                <Link to="/shop" className="flex h-14 items-center rounded-full bg-bone px-7 font-medium text-ink transition hover:bg-white">
                  Shop the offer
                </Link>
              </Magnetic>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 lg:justify-self-end">
            {time.map((t) => (
              <div key={t.l} className="min-w-[4.5rem] rounded-2xl border border-white/15 bg-black/30 p-3 text-center backdrop-blur-md sm:min-w-[5.5rem] sm:p-4">
                <div className="display text-3xl tabular-nums sm:text-4xl">{String(t.v).padStart(2, '0')}</div>
                <div className="mt-1 text-xs text-bone/60">{t.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
