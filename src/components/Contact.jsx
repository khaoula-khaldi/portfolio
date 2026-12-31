import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { MagneticButton, Reveal } from './MotionPrimitives'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || 'Prise de contact depuis votre portfolio'
  )}&body=${encodeURIComponent(message.trim())}`

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="overflow-hidden rounded-[2.25rem] border-2 border-ink/15 bg-gradient-to-br from-purple-soft via-paper to-pink-soft p-7 shadow-lg sm:p-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-butter px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
              <Sparkles size={13} className="text-orange" aria-hidden="true" />
              <span>04 — Contact</span>
            </span>

            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-ink sm:text-5xl">
              Et si on créait quelque chose{' '}
              <span className="font-serif italic text-purple">ensemble ?</span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              Je recherche un stage pré-embauche ou un poste junior en développement web
              Full-Stack. Écrivez-moi pour discuter d'un projet ou d'une opportunité.
            </p>

            <div className="mt-8 space-y-5 border-t border-ink/10 pt-7">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                  Adresse email
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-display text-xl font-extrabold text-ink underline decoration-pink decoration-2 underline-offset-4 transition-colors hover:text-purple sm:text-2xl"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 font-mono text-xs font-bold text-ink shadow-sm transition-colors hover:bg-ink hover:text-cream"
                  >
                    {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                    <span>{copied ? 'Copié !' : 'Copier'}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-2">
                <div>
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                    Téléphone
                  </span>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="mt-1 inline-flex items-center font-mono text-sm font-semibold text-ink hover:text-purple"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div>
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                    GitHub
                  </span>
                  <a
                    href={PROFILE.github}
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
                    href={PROFILE.linkedin}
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

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-3xl border-2 border-ink/10 bg-paper p-6 shadow-md sm:p-8">
              <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-purple">
                    Préparer un message
                  </span>
                  <p className="mt-1 text-xs text-muted">
                    Ouvre directement votre application mail avec les champs pré-remplis.
                  </p>
                </div>
                <Mail size={18} className="text-pink" aria-hidden="true" />
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-ink"
                  >
                    Objet
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Ex. Stage pré-embauche / Poste Full-Stack"
                    className="mt-2 w-full rounded-2xl border-2 border-ink/10 bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-bold uppercase tracking-wider text-ink"
                  >
                    Votre message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Bonjour Khaoula, je vous contacte à propos de..."
                    className="mt-2 w-full resize-y rounded-2xl border-2 border-ink/10 bg-cream px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>

                <MagneticButton
                  as="a"
                  href={mailtoHref}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-purple via-pink to-orange px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-shadow hover:shadow-lg"
                >
                  <span>Envoyer par email</span>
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
