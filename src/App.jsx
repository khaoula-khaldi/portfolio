import { Suspense, lazy, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { PreferencesProvider, usePreferences } from './context/PreferencesContext'
import { getPortfolioContent } from './data/portfolioData'
import { ScrollProgressBar } from './components/MotionPrimitives'
import IntroLoader from './components/IntroLoader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const CosmicPlaygroundBg = lazy(() => import('./components/CosmicPlaygroundBg'))
const CustomCursor = lazy(() => import('./components/CustomCursor'))
const BentoGrid = lazy(() => import('./components/BentoGrid'))
const ProjectsShowcase = lazy(() => import('./components/ProjectsShowcase'))
const AboutSkills = lazy(() => import('./components/AboutSkills'))
const CvSection = lazy(() => import('./components/CvSection'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

gsap.registerPlugin(ScrollTrigger)

function PortfolioShell() {
  const { lang } = usePreferences()
  const { ui } = getPortfolioContent(lang)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return
      const target = document.querySelector(hash)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: -84 })
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-cream text-ink">
        <IntroLoader />

        <Suspense fallback={null}>
          <CosmicPlaygroundBg />
          <CustomCursor />
        </Suspense>

        <ScrollProgressBar />

        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-purple focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          {ui.skipToContent}
        </a>

        <Navbar />

        <main id="contenu">
          <Hero />
          <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
            <BentoGrid />
            <ProjectsShowcase />
            <AboutSkills />
            <CvSection />
            <Contact />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <PreferencesProvider>
      <PortfolioShell />
    </PreferencesProvider>
  )
}
