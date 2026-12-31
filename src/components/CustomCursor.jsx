import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const ringX = useSpring(cursorX, { stiffness: 260, damping: 24 })
  const ringY = useSpring(cursorY, { stiffness: 260, damping: 24 })

  useEffect(() => {
    if (shouldReduceMotion) return undefined
    if (window.matchMedia('(pointer: coarse)').matches) return undefined

    const handleMove = (e) => {
      setVisible(true)
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)

      const interactive = e.target?.closest?.('a, button, input, textarea, [role="button"]')
      setHoveringInteractive(Boolean(interactive))
    }

    const handleLeave = () => setVisible(false)

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [cursorX, cursorY, shouldReduceMotion])

  if (shouldReduceMotion || !visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden md:block" aria-hidden="true">
      {/* Trailing soft ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: hoveringInteractive ? 1.55 : 1,
          borderColor: hoveringInteractive ? '#EC4899' : '#7C3AED',
        }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border-2 border-purple/60 bg-purple/5"
      />

      {/* Star following the cursor */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          rotate: hoveringInteractive ? 45 : 0,
          scale: hoveringInteractive ? 1.25 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 text-sm font-bold text-pink drop-shadow-sm"
      >
        ✦
      </motion.div>
    </div>
  )
}
