import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Globe, MapPin, Sparkles } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { getPortfolioContent } from '../data/portfolioData'
import { EASE_PLAYFUL, LineReveal, MagneticButton, TiltCard } from './MotionPrimitives'

export default function Hero() {
  const { lang } = usePreferences()
  const { profile, ui } = getPortfolioContent(lang)

  const shouldReduceMotion = useReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)

  const floatX = useMotionValue(0)
  const floatY = useMotionValue(0)
  const smoothX = useSpring(floatX, { stiffness: 120, damping: 20 })
  const smoothY = useSpring(floatY, { stiffness: 120, damping: 20 })

  useEffect(() => {
    if (shouldReduceMotion) return undefined
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % profile.kineticWords.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [shouldReduceMotion, profile.kineticWords.length])

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    floatX.set(nx * 24)
    floatY.set(ny * 18)
  }

  return (
    <section
      id="accueil"
      onMouseMove={handleMouseMove}
      className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pb-24 lg:pt-16"
    >
      {/* Top status & city strip */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_PLAYFUL }}
        className="mb-8 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-purple/25 bg-purple-soft px-4 py-1.5 font-mono text-xs font-semibold text-purple">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            {!shouldReduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink opacity-75" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pink" />
          </span>
          <span>{profile.availability}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-1.5">
            <MapPin size={13} className="text-purple" aria-hidden="true" />
            <span>{profile.homeCity}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-1.5">
            <Globe size={13} className="text-pink" aria-hidden="true" />
            <span>{profile.education}</span>
          </span>
        </div>
      </motion.div>

      {/* Main Creative Hero Grid */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-butter-soft px-3.5 py-1 font-mono text-xs font-semibold tracking-wide text-ink">
            <Sparkles size={13} className="text-orange" aria-hidden="true" />
            <span>{profile.role}</span>
          </div>

          <h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-ink sm:text-7xl xl:text-[5.1rem]">
            <LineReveal delay={0.05}>
              <span className="block">{profile.firstName}</span>
            </LineReveal>
            <LineReveal delay={0.14}>
              <span className="block font-serif font-semibold italic text-purple">
                {profile.lastName}
                <span className="text-pink">.</span>
              </span>
            </LineReveal>
          </h1>

          {/* Kinetic rotating craft badge */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold text-muted">
              {ui.iBuild}
            </span>
            <div className="relative inline-flex h-9 min-w-[14rem] items-center overflow-hidden rounded-full border-2 border-pink/35 bg-pink-soft px-4 font-mono text-xs font-bold text-ink sm:text-sm">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${lang}-${profile.kineticWords[wordIndex]}`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { y: -14, opacity: 0 }}
                  transition={{ duration: 0.32, ease: EASE_PLAYFUL }}
                  className="whitespace-nowrap"
                >
                  ✦ {profile.kineticWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: EASE_PLAYFUL }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.heroIntro}
          </motion.p>

          {/* Animated Magnetic CTAs */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE_PLAYFUL }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              as="a"
              href="#projets"
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-cream shadow-md transition-colors hover:bg-purple dark:bg-purple dark:text-white dark:hover:bg-pink"
            >
              <span>{ui.exploreProjects}</span>
              <ArrowDown
                size={16}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#cv"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-purple/30 bg-purple-soft px-5 py-3.5 font-mono text-xs font-bold tracking-wide text-purple transition-colors hover:border-purple hover:bg-purple hover:text-white"
            >
              <span>{ui.viewDownloadCv}</span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-paper px-5 py-3.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-purple hover:bg-purple-soft"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-paper px-5 py-3.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-pink hover:bg-pink-soft"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right: 3D Interactive Profile Photo Card */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <motion.div
              style={shouldReduceMotion ? undefined : { x: smoothX, y: smoothY }}
              className="pointer-events-none absolute -left-5 top-8 z-20 hidden rounded-2xl border-2 border-ink/20 bg-butter px-3.5 py-2 font-mono text-xs font-bold text-[#0F172A] shadow-md sm:block"
              aria-hidden="true"
            >
              ✦ {profile.homeCity}
            </motion.div>

            <motion.div
              style={shouldReduceMotion ? undefined : { x: smoothY, y: smoothX }}
              className="pointer-events-none absolute -right-4 bottom-10 z-20 hidden rounded-2xl border-2 border-ink/20 bg-paper px-3.5 py-2 font-mono text-xs font-bold text-ink shadow-md sm:block"
              aria-hidden="true"
            >
              ⚡ React · Node · NestJS
            </motion.div>

            <div
              className="animate-slow-spin pointer-events-none absolute -inset-4 rounded-[2.5rem] border-2 border-dashed border-purple/30"
              aria-hidden="true"
            />

            <TiltCard maxTilt={8} className="group">
              <div
                style={{ transformStyle: 'preserve-3d' }}
                className="relative overflow-hidden rounded-[2rem] border-2 border-ink/15 bg-gradient-to-br from-purple-soft via-paper to-pink-soft p-4 shadow-2xl"
              >
                <div
                  style={{ transform: 'translateZ(14px)' }}
                  className="mb-3 flex items-center justify-between px-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted"
                >
                  <span>✦ Khaoula.dev</span>
                  <span className="text-pink">{profile.homeCity}</span>
                </div>

                <div
                  style={{ transform: 'translateZ(26px)' }}
                  className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] border border-ink/10 bg-[#0F172A] shadow-xl"
                >
                  <img
                    src="/photo-khaoula.jpg"
                    alt={profile.name}
                    width="640"
                    height="736"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F172A]/80 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    style={{ transform: 'translateZ(36px)' }}
                    className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-ink/10 bg-paper/95 px-3.5 py-2 text-xs font-semibold text-ink shadow-md"
                  >
                    <span>{profile.roleFr}</span>
                    <span className="text-purple">✦</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-14 flex items-center justify-center">
        <a
          href="#bento"
          className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper px-5 py-2 font-mono text-xs font-semibold text-ink shadow-sm transition-colors hover:border-purple hover:bg-purple-soft"
        >
          <span>{ui.discoverBento}</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-pink"
            aria-hidden="true"
          >
            ↓
          </motion.span>
        </a>
      </div>
    </section>
  )
}
