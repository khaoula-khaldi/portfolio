import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Languages, Menu, Moon, Sparkles, Sun, X } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { getPortfolioContent } from '../data/portfolioData'
import { EASE_PLAYFUL, MagneticButton } from './MotionPrimitives'

export default function Navbar() {
  const { lang, toggleLang, theme, toggleTheme } = usePreferences()
  const { nav, profile, ui } = getPortfolioContent(lang)

  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('accueil')

  useEffect(() => {
    const sectionIds = ['accueil', 'bento', 'projets', 'apropos', 'cv', 'contact']
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target?.id) setActiveId(visible.target.id)
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-3 z-40 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 no-print">
      <div className="flex items-center justify-between rounded-full border-2 border-ink/10 bg-paper/90 px-4 py-2.5 shadow-sm backdrop-blur-md sm:px-6">
        <a
          href="#accueil"
          className="group flex items-center gap-2 text-ink"
          aria-label={profile.name}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple text-sm font-bold text-white transition-transform duration-300 group-hover:rotate-12 group-hover:bg-pink">
            ✦
          </span>
          <span className="font-display text-base font-extrabold tracking-tight sm:text-lg">
            {profile.firstName}
            <span className="text-pink">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation">
          {nav.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="vibrantNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-ink dark:bg-purple"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language Switcher FR / AR */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'fr' ? 'Passer en arabe' : 'Switch to French'}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream px-3 py-1.5 font-mono text-xs font-bold text-ink transition-colors hover:border-purple hover:bg-purple-soft"
          >
            <Languages size={14} className="text-purple" aria-hidden="true" />
            <span>{lang === 'fr' ? 'العربية' : 'FR'}</span>
          </button>

          {/* Theme Switcher Light / Dark */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-cream text-ink transition-colors hover:border-purple hover:bg-purple-soft"
          >
            {theme === 'light' ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
          </button>

          <MagneticButton
            as="a"
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-purple to-pink px-4 py-2 font-mono text-xs font-semibold text-white shadow-sm transition-shadow hover:shadow-md sm:inline-flex"
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>{ui.collaborate}</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? ui.close : ui.menu}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-purple-soft px-3 py-1.5 font-mono text-xs font-semibold text-ink lg:hidden"
          >
            {menuOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
            <span>{menuOpen ? ui.close : ui.menu}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_PLAYFUL }}
            className="overflow-hidden rounded-3xl border-2 border-ink/10 bg-paper p-4 shadow-lg lg:hidden"
            aria-label="Navigation mobile"
          >
            <div className="flex flex-col gap-1">
              {nav.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold text-ink transition-colors hover:bg-purple-soft"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-purple">0{idx + 1}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
