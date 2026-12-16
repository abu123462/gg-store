import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Img } from '../components/Img'
import { Magnetic } from '../components/Magnetic'
import { Page } from '../components/PageTransition'
import { Reveal, SplitWords } from '../components/Reveal'
import { useTitle } from '../lib/useTitle'

const chapters = [
  { img: 'story-2', title: 'Start with less', text: 'Every collection begins by deciding what not to make. We design a handful of objects a season, then spend the time we saved getting each one right.' },
  { img: 'atelier', title: 'Made by hand, nearby', text: 'Our pieces come from small workshops we visit in person: leather in Portugal, ceramics in Japan, lighting in northern Italy. We know them by name.' },
  { img: 'keys', title: 'Built to be opened', text: 'Screws instead of glue. Spare parts kept in stock. If something of ours breaks, we would rather fix it than sell you another.' },
]

export default function Story() {
  useTitle('Our story', 'GG makes fewer, better things: designed in-house, made by small workshops and repaired for life.')
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const s = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  return (
    <Page label="Story">
      <section ref={hero} className="relative h-[92svh] min-h-[560px] overflow-hidden">
        <motion.div style={{ y, scale: s }} className="absolute inset-0">
          <Img name="rack" alt="A rail of neutral garments in a bright studio" eager sizes="100vw" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-black/40 to-black/30" />
        <div className="container-lux relative flex h-full flex-col justify-end pb-16">
          <p className="mb-4 text-bone/70">Our story</p>
          <SplitWords as="h1" inView={false} delay={0.45} text="Fewer, better things." className="display max-w-5xl text-[clamp(3.2rem,11vw,10rem)]" />
        </div>
      </section>

      <section className="container-lux py-24 sm:py-36">
        <Reveal>
          <p className="max-w-4xl font-serif text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.15] text-bone/90">
            GG began with a simple frustration: beautiful things that did not last, and lasting things that were not beautiful. We set out to make objects that are both, and to sell them honestly.
          </p>
        </Reveal>
      </section>

      {chapters.map((c, i) => (
        <Chapter key={c.title} {...c} flip={i % 2 === 1} />
      ))}

      <section className="container-lux flex flex-col items-center py-28 text-center sm:py-40">
        <SplitWords as="h2" text="Find something to keep." className="display max-w-3xl text-[clamp(2.6rem,7vw,6rem)]" />
        <Reveal className="mt-10">
          <Magnetic>
            <Link to="/shop" className="group flex h-14 items-center gap-3 rounded-full bg-bone pl-7 pr-2 font-medium text-ink">
              Explore the collection
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-bone transition-transform duration-500 group-hover:rotate-[-45deg]"><ArrowRight size={18} /></span>
            </Link>
          </Magnetic>
        </Reveal>
      </section>
    </Page>
  )
}

function Chapter({ img, title, text, flip }: { img: string; title: string; text: string; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  return (
    <section className="container-lux grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-2 lg:gap-20">
      <div ref={ref} className={`relative aspect-[4/5] overflow-hidden rounded-[32px] bg-ash ${flip ? 'lg:order-2' : ''}`}>
        <motion.div style={{ y }} className="absolute inset-[-10%_0]">
          <Img name={img} alt="" sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover" />
        </motion.div>
      </div>
      <div>
        <SplitWords as="h2" text={title} className="display text-[clamp(2.4rem,5vw,4.5rem)]" />
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-bone/70">{text}</p>
        </Reveal>
      </div>
    </section>
  )
}
