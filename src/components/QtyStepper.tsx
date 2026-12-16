import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus } from 'lucide-react'

export function QtyStepper({ value, onChange, max, size = 'md', label = 'Quantity' }: { value: number; onChange: (n: number) => void; max: number; size?: 'sm' | 'md'; label?: string }) {
  const h = size === 'sm' ? 'h-9' : 'h-12'
  const w = size === 'sm' ? 'w-9' : 'w-12'
  return (
    <div className={`inline-flex ${h} items-center rounded-full border border-white/15`} role="group" aria-label={label}>
      <button type="button" className={`grid ${h} ${w} place-items-center rounded-full transition hover:bg-white/10 disabled:opacity-30`} onClick={() => onChange(value - 1)} aria-label="Decrease quantity" disabled={size === 'md' && value <= 1}>
        <Minus size={14} />
      </button>
      <span className="relative w-7 overflow-hidden text-center text-sm tabular-nums" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={value} className="block" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.25 }}>
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <button type="button" className={`grid ${h} ${w} place-items-center rounded-full transition hover:bg-white/10 disabled:opacity-30`} onClick={() => onChange(value + 1)} aria-label="Increase quantity" disabled={value >= max}>
        <Plus size={14} />
      </button>
    </div>
  )
}
