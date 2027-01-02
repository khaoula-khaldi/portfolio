import { Download, FileText, Printer } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { getPortfolioContent } from '../data/portfolioData'
import { MagneticButton, Reveal } from './MotionPrimitives'

export default function CvSection() {
  const { lang } = usePreferences()
  const { about, education, internships, profile, projects, toolkit, ui } =
    getPortfolioContent(lang)

  return (
    <section
      id="cv"
      className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <Reveal className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end no-print">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-soft px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-purple">
            <FileText size={13} aria-hidden="true" />
            <span>{ui.cvEyebrow}</span>
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {ui.cvTitlePrefix}
            <span className="font-serif italic text-pink">{ui.cvTitleAccent}</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {ui.cvSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <MagneticButton
            as="a"
            href="/cv-khaoula-khaldi.pdf"
            download="CV-Khaoula-Khaldi.pdf"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple to-pink px-6 py-3.5 text-sm font-bold text-white shadow-md transition-shadow hover:shadow-lg"
          >
            <Download size={16} aria-hidden="true" />
            <span>{ui.downloadCvBtn}</span>
          </MagneticButton>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-paper px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-purple hover:bg-purple-soft"
          >
            <Printer size={15} aria-hidden="true" />
            <span>{ui.printBtn}</span>
          </button>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <article className="overflow-hidden rounded-[2rem] border-2 border-ink/12 bg-paper shadow-lg">
          <div className="border-b border-ink/10 bg-gradient-to-r from-purple-soft/75 via-paper to-pink-soft/75 p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <img
                  src="/photo-khaoula.jpg"
                  alt={profile.name}
                  width="88"
                  height="88"
                  loading="lazy"
                  className="h-20 w-20 rounded-2xl border-2 border-purple/30 object-cover object-top shadow-sm sm:h-24 sm:w-24"
                />
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                    {profile.name}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-pink sm:text-lg">
                    {profile.roleFr} — React.js · Node.js · Laravel
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-muted">
                    {profile.homeCity} · {profile.education}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 font-mono text-xs text-ink/85 md:text-end">
                <p>{profile.phone}</p>
                <p>{profile.email}</p>
                <p className="text-purple">github.com/khaoula-khaldi</p>
                <p className="text-pink">linkedin.com/in/khaoula-khaldi</p>
              </div>
            </div>

            <p className="mt-6 border-t border-ink/10 pt-5 text-sm leading-relaxed text-ink/85">
              {ui.cvSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-ink/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="space-y-8 p-7 sm:p-10 lg:col-span-7">
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-purple">
                  {ui.cvExpTitle}
                </h4>
                <div className="mt-4 space-y-5">
                  {internships.map((intern) => (
                    <div key={intern.company} className="rounded-2xl bg-cream p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-display text-base font-bold text-ink">
                          {intern.company} · {intern.location}
                        </p>
                        <span className="font-mono text-xs font-semibold text-pink">
                          {intern.period}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-purple">
                        {intern.role}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                        {intern.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-purple">
                  {ui.cvProjectsTitle}
                </h4>
                <ul className="mt-4 space-y-3">
                  {projects.slice(0, 5).map((project) => (
                    <li
                      key={project.id}
                      className="flex flex-col justify-between gap-1 border-b border-ink/8 pb-3 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <div>
                        <span className="font-display text-sm font-bold text-ink">
                          {project.name}
                        </span>{' '}
                        <span className="text-xs text-muted">— {project.subtitle}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-purple">
                        {project.technologies.slice(0, 3).join(' · ')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-8 bg-cream/45 p-7 sm:p-10 lg:col-span-5">
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-pink">
                  {ui.cvSkillsTitle}
                </h4>
                <div className="mt-4 space-y-3.5">
                  {toolkit.map((group) => (
                    <div key={group.id}>
                      <p className="font-mono text-xs font-bold text-ink">
                        {group.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-pink">
                  {ui.cvEduTitle}
                </h4>
                <div className="mt-3 space-y-3">
                  {education.map((edu) => (
                    <div key={edu.institution}>
                      <p className="text-sm font-bold text-ink">
                        {edu.institution} — {edu.location}
                      </p>
                      <p className="text-xs text-muted">
                        {edu.program} ({edu.period})
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-pink">
                  {ui.cvLangTitle}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {about.languages.map((l) => (
                    <span
                      key={l.name}
                      className="rounded-full border border-ink/10 bg-paper px-3 py-1 font-mono text-xs font-semibold text-ink"
                    >
                      {l.name} : {l.level}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  )
}
