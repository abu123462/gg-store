import { AnimatePresence, motion } from 'motion/react'
import { useCart } from '../lib/cart'
import { img } from '../lib/data'

/** Product thumbnails that arc from where you tapped "Add" into the bag button. */
export function FlyLayer() {
  const { flights, land } = useCart()
  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden>
      <AnimatePresence>
        {flights.map((f) => {
          const target = document.getElementById('cart-button')?.getBoundingClientRect()
          const tx = target ? target.left + target.width / 2 : window.innerWidth - 60
          const ty = target ? target.top + target.height / 2 : 40
          const size = 84
          const sx = f.from.left + f.from.width / 2 - size / 2
          const sy = f.from.top + f.from.height / 2 - size / 2
          return (
            <motion.img
              key={f.id}
              src={img(f.src, true)}
              alt=""
              className="absolute left-0 top-0 rounded-2xl object-cover shadow-2xl"
              style={{ width: size, height: size }}
              initial={{ x: sx, y: sy, scale: 1, opacity: 1, rotate: 0 }}
              animate={{
                x: [sx, (sx + tx) / 2, tx - size / 2],
                y: [sy, Math.min(sy, ty) - 120, ty - size / 2],
                scale: [1, 0.8, 0.15],
                rotate: [0, -12, 0],
                opacity: [1, 1, 0.6],
              }}
              transition={{ duration: 0.9, ease: [0.5, 0, 0.2, 1] }}
              onAnimationComplete={() => land(f.id)}
            />
          )
        })}
      </AnimatePresence>
    </div>
  )
}
