import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface Props {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
}

const AnimatedSection: React.FC<Props> = ({
  children,
  className = '',
  delay    = 0,
  direction = 'up',
}) => {
  const ref     = useRef(null)
  const inView  = useInView(ref, { once: true, margin: '-64px' })

  const initial = {
    opacity: 0,
    y: direction === 'up'   ?  28
     : direction === 'down' ? -28 : 0,
    x: direction === 'left'  ? -28
     : direction === 'right' ?  28 : 0,
  }

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : initial}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 0.61, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default AnimatedSection
