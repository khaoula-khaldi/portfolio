import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { getPortfolioContent } from '../data/portfolioData'
import { MagneticButton } from './MotionPrimitives'

export default function Footer() {
  const { lang } = usePreferences()
  const { profile, ui } = getPortfolioContent(lang)
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-ink/10 bg-[#0F172A] text-[#F8FAFC] no-print">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {profile.name}
              <span className="text-[#2DD4BF]">.</span>
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">
              {ui.footerTagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-semibold uppercase tracking-wider">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-white transition-colors hover:border-butter hover:text-butter"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-white transition-colors hover:border-[#2DD4BF] hover:text-[#2DD4BF]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <MagneticButton
              as="a"
              href="#accueil"
              className="inline-flex items-center gap-1.5 rounded-full bg-butter px-4 py-2 font-bold text-[#0F172A] transition-colors hover:bg-white"
            >
              <span>{ui.topBtn}</span>
              <ArrowUp size={13} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-white/65">
          <span>
            © {year} {profile.name} · {profile.homeCity}
          </span>
          <span>✦ {profile.education}</span>
        </div>
      </div>
    </footer>
  )
}
