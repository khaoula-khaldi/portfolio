import { motion, useReducedMotion } from 'framer-motion'
import { usePreferences } from '../context/PreferencesContext'
import { getPortfolioContent } from '../data/portfolioData'
import { EASE_PLAYFUL, Reveal, TiltCard } from './MotionPrimitives'

const SKILL_BOX_STYLES = [
  'border-purple/25 bg-purple-soft/65',
  'border-pink/25 bg-pink-soft/65',
  'border-sky/25 bg-sky-soft/65',
  'border-ink/12 bg-butter-soft',
]

export default function AboutSkills() {
  const { lang } = usePreferences()
  const { about, education, internships, toolkit, ui } = getPortfolioContent(lang)
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="apropos"
      className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Editorial Column with 3D Studio Visual */}
        <div className="space-y-6 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <TiltCard maxTilt={5} className="group">
            <Reveal className="overflow-hidden rounded-3xl border-2 border-ink/12 bg-paper p-3 shadow-lg">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/studio-3d.jpg"
                  alt={about.title}
                  width="1024"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </TiltCard>

          <Reveal className="rounded-3xl border-2 border-ink/10 bg-paper p-7 shadow-sm sm:p-9">
            <span className="inline-block rounded-full bg-orange-soft px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-orange">
              {ui.aboutSectionEyebrow}
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl">
              {about.title}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-[1.85] text-muted sm:text-base">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-ink/10 pt-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-purple">
                {ui.spokenLanguages}
              </span>
              <dl className="mt-3 grid grid-cols-3 gap-3">
                {about.languages.map((l) => (
                  <div key={l.name} className="rounded-2xl bg-cream p-3">
                    <dt className="text-sm font-bold text-ink">{l.name}</dt>
                    <dd className="mt-0.5 font-mono text-[10px] text-muted">
                      {l.level}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Right: Categorized Animated Skills + Stages & Education */}
        <div className="space-y-10 lg:col-span-7">
          <div>
            <Reveal className="mb-6 flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                {ui.skillsByDomain}
              </h3>
              <span className="rounded-full bg-paper px-3 py-1 font-mono text-xs font-semibold text-muted">
                {ui.fourPoles}
              </span>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {toolkit.map((group, groupIdx) => (
                <Reveal
                  key={group.id}
                  delay={groupIdx * 0.06}
                  className={`rounded-3xl border-2 p-6 shadow-sm transition-shadow hover:shadow-md ${
                    SKILL_BOX_STYLES[groupIdx % SKILL_BOX_STYLES.length]
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <h4 className="font-display text-lg font-extrabold text-ink sm:text-xl">
                      {group.title}
                    </h4>
                    <span className="font-mono text-xs font-bold text-purple">
                      {group.index}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-muted">{group.caption}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill, sIdx) => (
                      <motion.li
                        key={skill}
                        whileHover={
                          shouldReduceMotion
                            ? undefined
                            : { y: -3, rotate: sIdx % 2 === 0 ? -2 : 2 }
                        }
                        transition={{ duration: 0.18, ease: EASE_PLAYFUL }}
                        className="cursor-default rounded-full border border-ink/10 bg-paper px-3 py-1 font-mono text-xs font-semibold text-ink shadow-sm"
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Reveal className="rounded-3xl border-2 border-ink/10 bg-paper p-6 shadow-sm">
              <span className="inline-block rounded-full bg-pink-soft px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-pink">
                {ui.internshipsLabel}
              </span>
              <div className="mt-5 space-y-4">
                {internships.map((intern) => (
                  <article
                    key={intern.company}
                    className="rounded-2xl border border-ink/10 bg-cream p-4"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                      <span>{intern.period}</span>
                      <span>{intern.location}</span>
                    </div>
                    <h4 className="mt-1.5 font-display text-lg font-bold text-ink">
                      {intern.company}
                    </h4>
                    <p className="font-mono text-xs font-semibold text-pink">
                      {intern.role}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {intern.summary}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="rounded-3xl border-2 border-ink/10 bg-paper p-6 shadow-sm">
              <span className="inline-block rounded-full bg-purple-soft px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-purple">
                {ui.educationLabel}
              </span>
              <div className="mt-5 space-y-4">
                {education.map((edu) => (
                  <article
                    key={edu.institution}
                    className="rounded-2xl border border-ink/10 bg-cream p-4"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                      <span>{edu.period}</span>
                      <span>{edu.location}</span>
                    </div>
                    <h4 className="mt-1.5 font-display text-lg font-bold text-ink">
                      {edu.institution}
                    </h4>
                    <p className="font-mono text-xs font-semibold text-purple">
                      {edu.program}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {edu.details}
                    </p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
