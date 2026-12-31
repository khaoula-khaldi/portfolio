import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

export const EASE_PLAYFUL = [0.22, 1, 0.36, 1]

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX, transformOrigin: 'left' }}
      className="fixed left-0 right-0 top-0 z-50 h-1 bg-gradient-to-r from-purple via-pink to-orange"
      aria-hidden="true"
    />
  )
}

export function Reveal({ children, className = '', delay = 0, y = 22 }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: EASE_PLAYFUL }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function LineReveal({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: EASE_PLAYFUL }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  )
}

export function MagneticButton({
  children,
  className = '',
  as = 'button',
  strength = 0.28,
  ...props
}) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18 })
  const springY = useSpring(y, { stiffness: 260, damping: 18 })

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !ref.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Component = as === 'a' ? motion.a : motion.button

  return (
    <Component
      ref={ref}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}

export function TiltCard({ children, className = '', maxTilt = 4.5 }) {
  const cardRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const glowX = useMotionValue(50)
  const glowY = useMotionValue(50)

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 24,
  })
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 24,
  })

  const glareBg = useMotionTemplate`radial-gradient(320px circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.28), transparent 65%)`

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    pointerX.set(px)
    pointerY.set(py)
    glowX.set(px * 100)
    glowY.set(py * 100)
  }

  const handleMouseLeave = () => {
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  return (
    <div style={{ perspective: '1200px' }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          shouldReduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className={`relative h-full ${className}`}
      >
        {!shouldReduceMotion && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glareBg }}
            aria-hidden="true"
          />
        )}
        {children}
      </motion.div>
    </div>
  )
}
