'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  /** Entrance delay in milliseconds. */
  delay?: number
  className?: string
}

/**
 * Subtle fade-up on scroll into view, powered by `motion`. Honours
 * `prefers-reduced-motion`: when set, children render immediately with no
 * animation.
 */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: delay / 1000, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
