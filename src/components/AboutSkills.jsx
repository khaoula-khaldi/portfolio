import { motion, useReducedMotion } from 'framer-motion'
import {
  ABOUT_CONTENT,
  EDUCATION,
  INTERNSHIPS,
  TOOLKIT_GROUPS,
} from '../data/portfolioData'
import { EASE_PLAYFUL, Reveal } from './MotionPrimitives'

const SKILL_BOX_STYLES = [
  'border-purple/25 bg-purple-soft/65',
  'border-pink/25 bg-pink-soft/65',
  'border-sky/25 bg-sky-soft/65',
  'border-butter bg-butter-soft/75',
]

export default function AboutSkills() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="apropos"
      className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Editorial Column */}
        <div className="space-y-6 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal className="overflow-hidden rounded-3xl border-2 border-ink/10 bg-paper p-3 shadow-sm">
            <img
              src="/studio-3d.jpg"
              alt="Illustration 3D colorée d'un espace de travail créatif de développeuse web"
              width="1024"
              height="1024"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
          </Reveal>

          <Reveal className="rounded-3xl border-2 border-ink/10 bg-paper p-7 shadow-sm sm:p-9">
            <span className="inline-block rounded-full bg-orange-soft px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-orange">
              ✦ 03 — {ABOUT_CONTENT.eyebrow}
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl">
              {ABOUT_CONTENT.title}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-[1.8] text-muted sm:text-base">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-ink/10 pt-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-purple">
                Langues parlées
              </span>
              <dl className="mt-3 grid grid-cols-3 gap-3">
                {ABOUT_CONTENT.languages.map((lang) => (
                  <div key={lang.name} className="rounded-2xl bg-cream p-3">
                    <dt className="text-sm font-bold text-ink">{lang.name}</dt>
                    <dd className="mt-0.5 font-mono text-[10px] text-muted">
                      {lang.level}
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
                Compétences par domaine
              </h3>
              <span className="rounded-full bg-paper px-3 py-1 font-mono text-xs font-semibold text-muted">
                4 pôles
              </span>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {TOOLKIT_GROUPS.map((group, groupIdx) => (
                <Reveal
                  key={group.id}
                  delay={groupIdx * 0.06}
                  className={`rounded-3xl border-2 p-6 shadow-sm transition-shadow hover:shadow-md ${
                    SKILL_BOX_STYLES[groupIdx % SKILL_BOX_STYLES.length]
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <h4 className="font-display text-xl font-extrabold text-ink">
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

          {/* Verified Stages & Education */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Reveal className="rounded-3xl border-2 border-ink/10 bg-paper p-6 shadow-sm">
              <span className="inline-block rounded-full bg-pink-soft px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-pink">
                Expériences en stage
              </span>
              <div className="mt-5 space-y-4">
                {INTERNSHIPS.map((intern) => (
                  <article
                    key={intern.company}
                    className="rounded-2xl border border-ink/10 bg-cream p-4"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                      <span>{intern.period}</span>
                      <span>{intern.location.split(' (')[0]}</span>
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
                Formation
              </span>
              <div className="mt-5 space-y-4">
                {EDUCATION.map((edu) => (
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
