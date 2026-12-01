import React, { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const CustomCursor: React.FC = () => {
  const cursorX  = useMotionValue(-100)
  const cursorY  = useMotionValue(-100)
  const trailX   = useMotionValue(-100)
  const trailY   = useMotionValue(-100)

  const springX  = useSpring(trailX,  { stiffness: 120, damping: 18, mass: 0.6 })
  const springY  = useSpring(trailY,  { stiffness: 120, damping: 18, mass: 0.6 })

  const [hovered,  setHovered]  = useState(false)
  const [clicking, setClicking] = useState(false)
  const [hidden,   setHidden]   = useState(true)

  const rafRef = useRef<number | null>(null)
  const posRef = useRef({ x: -100, y: -100 })

  useEffect(() => {
    // Hide default cursor
    document.documentElement.style.cursor = 'none'

    const move = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setHidden(false)

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        trailX.set(posRef.current.x)
        trailY.set(posRef.current.y)
      })
    }

    const leave  = () => setHidden(true)
    const enter  = () => setHidden(false)
    const down   = () => setClicking(true)
    const up     = () => setClicking(false)

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setHovered(
        !!target.closest('a, button, [role="button"], input, textarea, select, label')
      )
    }

    document.addEventListener('mousemove',   move,       { passive: true })
    document.addEventListener('mousemove',   checkHover, { passive: true })
    document.addEventListener('mouseleave',  leave)
    document.addEventListener('mouseenter',  enter)
    document.addEventListener('mousedown',   down)
    document.addEventListener('mouseup',     up)

    return () => {
      document.documentElement.style.cursor = ''
      document.removeEventListener('mousemove',  move)
      document.removeEventListener('mousemove',  checkHover)
      document.removeEventListener('mouseleave', leave)
      document.removeEventListener('mouseenter', enter)
      document.removeEventListener('mousedown',  down)
      document.removeEventListener('mouseup',    up)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [cursorX, cursorY, trailX, trailY])

  return (
    <>
      {/* ── Outer ring (spring-lagged) ── */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale:   clicking ? 0.75 : hovered ? 1.6 : 1,
          opacity: hidden   ? 0    : 1,
        }}
        transition={{ scale: { duration: 0.18 }, opacity: { duration: 0.15 } }}
      >
        <div
          className="rounded-full border transition-colors duration-200"
          style={{
            width:       hovered ? '36px' : '28px',
            height:      hovered ? '36px' : '28px',
            borderColor: hovered ? '#C9ADA7' : '#4A4E69',
            borderWidth:  '1.5px',
            transition:  'width 0.2s, height 0.2s, border-color 0.2s',
          }}
        />
      </motion.div>

      {/* ── Inner dot (direct, no lag) ── */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          scale:   clicking ? 0.5  : hovered ? 0  : 1,
          opacity: hidden   ? 0    : 1,
        }}
        transition={{ scale: { duration: 0.12 }, opacity: { duration: 0.1 } }}
      >
        <div
          className="rounded-full"
          style={{
            width:           '6px',
            height:          '6px',
            backgroundColor: '#4A4E69',
          }}
        />
      </motion.div>
    </>
  )
}

export default CustomCursor
