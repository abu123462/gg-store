import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

export const ease = [0.16, 1, 0.3, 1] as const

export function Reveal({ children, delay = 0, y = 40, className, ...rest }: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Splits a line into words that rise out of a mask, one after another. */
export function SplitWords({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  inView = true,
  as: Tag = 'span',
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  inView?: boolean
  as?: 'span' | 'h1' | 'h2' | 'p'
}) {
  const words = text.split(' ')
  const anim = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -8% 0px' } }
    : { initial: 'hidden', animate: 'show' }
  const M = motion[Tag]
  return (
    <M className={className} aria-label={text} {...anim} transition={{ staggerChildren: stagger, delayChildren: delay }}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0 } }}
            transition={{ duration: 1, ease }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </M>
  )
}
