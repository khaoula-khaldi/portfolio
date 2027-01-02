import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Globe, Mail, Sparkles } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { getPortfolioContent } from '../data/portfolioData'
import { MagneticButton, Reveal } from './MotionPrimitives'

export default function Contact() {
  const { lang } = usePreferences()
  const { profile, ui } = getPortfolioContent(lang)

  const [copied, setCopied] = useState(false)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject.trim() || 'Portfolio — Contact Khaoula Khaldi'
  )}&body=${encodeURIComponent(message.trim())}`

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="overflow-hidden rounded-[2.25rem] border-2 border-ink/15 bg-gradient-to-br from-purple-soft via-paper to-pink-soft p-7 shadow-lg sm:p-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-butter px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              <Sparkles size={13} className="text-[#4338CA]" aria-hidden="true" />
              <span>{ui.contactEyebrow}</span>
            </span>

            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl">
              {ui.contactTitlePrefix}
              <span className="font-serif italic text-purple">
                {ui.contactTitleAccent}
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              {ui.contactSubtitle}
            </p>

            {/* Mobility Highlight Badge */}
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-xs font-semibold text-ink shadow-sm">
              <Globe size={16} className="shrink-0 text-pink" aria-hidden="true" />
              <span>
                <strong className="text-purple">{ui.mobilityLabel} :</strong>{' '}
                {ui.mobilityValue}
              </span>
            </div>

            <div className="mt-8 space-y-5 border-t border-ink/10 pt-7">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                  {ui.emailLabel}
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-display text-xl font-extrabold text-ink underline decoration-pink decoration-2 underline-offset-4 transition-colors hover:text-purple sm:text-2xl"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 font-mono text-xs font-bold text-ink shadow-sm transition-colors hover:bg-ink hover:text-cream"
                  >
                    {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    <span>{copied ? ui.copied : ui.copy}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-2">
                <div>
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                    {ui.phoneLabel}
                  </span>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="mt-1 inline-flex items-center font-mono text-sm font-semibold text-ink hover:text-purple"
                  >
                    {profile.phone}
                  </a>
                </div>

                <div>
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                    GitHub
                  </span>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-1 inline-flex items-center gap-1 font-mono text-sm font-semibold text-ink hover:text-purple"
                  >
                    <span>khaoula-khaldi</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                    LinkedIn
                  </span>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-1 inline-flex items-center gap-1 font-mono text-sm font-semibold text-ink hover:text-pink"
                  >
                    <span>khaoula-khaldi</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Senior-inspired Postcard / Stamp Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="relative rounded-3xl border-2 border-ink/12 bg-paper p-6 shadow-md sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
                <div>
                  <span className="font-serif text-lg italic text-purple">
                    {ui.postcardGreeting}
                  </span>
                  <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Par avion · {ui.postcardStamp}
                  </p>
                </div>

                {/* Postage Stamp Badge */}
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-dashed border-pink/50 bg-pink-soft text-pink">
                  <Mail size={18} aria-hidden="true" />
                  <span className="mt-0.5 font-mono text-[9px] font-bold uppercase">MA</span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-ink"
                  >
                    {ui.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={ui.subjectPlaceholder}
                    className="mt-2 w-full rounded-2xl border-2 border-ink/10 bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-ink"
                  >
                    {ui.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={ui.messagePlaceholder}
                    className="mt-2 w-full resize-y rounded-2xl border-2 border-ink/10 bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>

                <MagneticButton
                  as="a"
                  href={mailtoHref}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-purple via-pink to-orange px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-shadow hover:shadow-lg"
                >
                  <span>{ui.sendEmailBtn}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
