import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EASE_PLAYFUL } from './MotionPrimitives'

export default function IntroLoader() {
  const shouldReduceMotion = useReducedMotion()
  const [show, setShow] = useState(!shouldReduceMotion)

  useEffect(() => {
    if (shouldReduceMotion) {
      setShow(false)
      return undefined
    }
    const timer = setTimeout(() => setShow(false), 950)
    return () => clearTimeout(timer)
  }, [shouldReduceMotion])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: EASE_PLAYFUL }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink text-cream"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: EASE_PLAYFUL }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-4 flex items-center gap-3">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                className="text-2xl text-butter"
              >
                ✦
              </motion.span>
              <span className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Khaoula Khaldi
              </span>
              <motion.span
                animate={{ rotate: -360 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                className="text-2xl text-pink"
              >
                ✦
              </motion.span>
            </div>

            <div className="h-1.5 w-44 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: EASE_PLAYFUL }}
                className="h-full w-full rounded-full bg-gradient-to-r from-purple via-pink to-orange"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
