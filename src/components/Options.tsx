import { motion } from 'motion/react'
import type { Product } from '../lib/data'

export function Options({ p, color, setColor, size, setSize, sizeError }: { p: Product; color?: string; setColor: (c: string) => void; size?: string; setSize: (s: string) => void; sizeError?: boolean }) {
  return (
    <div className="space-y-6">
      {p.colors && (
        <fieldset>
          <legend className="mb-3 text-sm text-smoke">
            Colour <span className="text-bone">{color}</span>
          </legend>
          <div className="flex gap-3">
            {p.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColor(c.name)}
                aria-pressed={color === c.name}
                aria-label={c.name}
                className="relative grid h-11 w-11 place-items-center rounded-full"
              >
                {color === c.name && <motion.span layoutId={`swatch-${p.slug}`} className="absolute inset-0 rounded-full border border-bone" transition={{ type: 'spring', stiffness: 500, damping: 34 }} />}
                <span className="h-8 w-8 rounded-full ring-1 ring-white/15" style={{ background: c.hex }} />
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {p.sizes && (
        <fieldset>
          <legend className={`mb-3 text-sm ${sizeError ? 'text-signal' : 'text-smoke'}`}>{sizeError ? 'Please choose a size' : 'Size'}</legend>
          <motion.div className="flex flex-wrap gap-2" animate={sizeError ? { x: [0, -8, 8, -5, 5, 0] } : {}} transition={{ duration: 0.4 }}>
            {p.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`relative h-11 min-w-12 rounded-full px-4 text-sm transition ${size === s ? 'text-ink' : 'border border-white/15 hover:border-white/40'}`}
              >
                {size === s && <motion.span layoutId={`size-${p.slug}`} className="absolute inset-0 -z-0 rounded-full bg-bone" transition={{ type: 'spring', stiffness: 500, damping: 34 }} />}
                <span className="relative">{s}</span>
              </button>
            ))}
          </motion.div>
        </fieldset>
      )}
    </div>
  )
}
