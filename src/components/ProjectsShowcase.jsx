import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Maximize2, X } from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { getPortfolioContent } from '../data/portfolioData'
import { EASE_PLAYFUL, MagneticButton, Reveal, TiltCard } from './MotionPrimitives'
import ProjectVisualPreview from './ProjectVisualPreview'

const CARD_THEMES = [
  'border-purple/25 bg-paper hover:border-purple',
  'border-pink/25 bg-paper hover:border-pink',
  'border-sky/30 bg-paper hover:border-sky',
  'border-orange/25 bg-paper hover:border-orange',
  'border-ink/15 bg-paper hover:border-purple',
  'border-mint/30 bg-paper hover:border-mint',
]

export default function ProjectsShowcase() {
  const { lang } = usePreferences()
  const { projects, ui } = getPortfolioContent(lang)

  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0)
  const [selectedProjectId, setSelectedProjectId] = useState(null)

  const activeCategory = ui.categories[activeCategoryIdx] || ui.categories[0]

  const visibleProjects = useMemo(() => {
    if (activeCategoryIdx === 0) return projects
    return projects.filter((project) => project.category === activeCategory)
  }, [activeCategoryIdx, activeCategory, projects])

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || null,
    [projects, selectedProjectId]
  )

  useEffect(() => {
    if (!selectedProject) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProjectId(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject])

  return (
    <section
      id="projets"
      className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <Reveal className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="inline-block rounded-full bg-purple-soft px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-purple">
            {ui.projectsEyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {ui.projectsTitle}
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-2 rounded-full border border-ink/10 bg-paper p-1.5 shadow-sm"
          role="group"
          aria-label="Filter projects"
        >
          {ui.categories.map((category, idx) => {
            const active = idx === activeCategoryIdx
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategoryIdx(idx)}
                aria-pressed={active}
                className={`relative rounded-full px-4 py-2 font-mono text-xs font-semibold tracking-wide transition-colors ${
                  active ? 'text-white' : 'text-muted hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="vibrantProjectFilter"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      <motion.div layout className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => {
            const isHeroSpan = idx === 0 && activeCategoryIdx === 0
            const themeClass = CARD_THEMES[idx % CARD_THEMES.length]

            return (
              <motion.div
                key={project.id}
                id={`project-${project.id}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.38, ease: EASE_PLAYFUL }}
                className={isHeroSpan ? 'lg:col-span-2' : ''}
              >
                <TiltCard
                  maxTilt={4.5}
                  className={`group rounded-3xl border-2 p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8 ${themeClass}`}
                >
                  <div
                    className={`grid grid-cols-1 gap-7 ${
                      isHeroSpan ? 'lg:grid-cols-12 lg:items-center' : ''
                    }`}
                  >
                    <div className={isHeroSpan ? 'lg:col-span-6' : ''}>
                      <ProjectVisualPreview project={project} />
                    </div>

                    <div className={isHeroSpan ? 'lg:col-span-6' : ''}>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span className="rounded-full bg-purple-soft px-3 py-1 font-bold text-purple">
                          {project.index} · {project.domain}
                        </span>
                        <span className="text-muted">
                          {project.category} · {project.year}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                        {project.name}
                      </h3>
                      <p className="mt-1 font-serif text-base italic text-pink">
                        {project.subtitle}
                      </p>

                      <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
                        {project.description}
                      </p>

                      <div className="mt-4 rounded-2xl border border-ink/10 bg-cream p-3.5 transition-colors group-hover:border-purple/30 group-hover:bg-purple-soft/35">
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-purple">
                          {ui.contributionLabel}
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-ink/85 sm:text-sm">
                          {project.contribution}
                        </p>
                      </div>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-ink/10 bg-paper px-3 py-1 font-mono text-[11px] font-semibold text-ink shadow-sm"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-5">
                        <MagneticButton
                          onClick={() => setSelectedProjectId(project.id)}
                          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-purple dark:bg-purple dark:text-white dark:hover:bg-pink"
                        >
                          <Maximize2 size={13} aria-hidden="true" />
                          <span>{ui.detailsBtn}</span>
                        </MagneticButton>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/15 bg-paper px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-pink hover:bg-pink-soft"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        )}

                        {project.secondaryUrl && (
                          <a
                            href={project.secondaryUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-purple underline-offset-4 hover:underline"
                          >
                            <span>{project.secondaryLabel}</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/70 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_PLAYFUL }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-2 border-ink/15 bg-cream p-6 text-ink shadow-2xl sm:p-9"
            >
              <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-5">
                <div>
                  <span className="inline-block rounded-full bg-purple-soft px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-purple">
                    {selectedProject.index} · {selectedProject.domain}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-3xl font-extrabold text-ink"
                  >
                    {selectedProject.name}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-pink">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label={ui.close}
                  className="rounded-full border border-ink/15 bg-paper p-2.5 text-ink transition-colors hover:bg-pink hover:text-white"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6">
                <ProjectVisualPreview project={selectedProject} />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-purple">
                    {ui.presentationLabel}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85 sm:text-base">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-pink">
                    {ui.contributionLabel}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85 sm:text-base">
                    {selectedProject.contribution}
                  </p>
                </div>

                {selectedProject.highlights && (
                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-orange">
                      {ui.highlightsLabel}
                    </h4>
                    <ul className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {selectedProject.highlights.map((point) => (
                        <li
                          key={point}
                          className="rounded-2xl border border-ink/10 bg-paper p-3.5 text-xs font-medium leading-relaxed text-ink/85 shadow-sm"
                        >
                          ✦ {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 border-t border-ink/10 pt-5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple to-pink px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-opacity hover:opacity-90"
                    >
                      <span>{ui.openGithub}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.secondaryUrl && (
                    <a
                      href={selectedProject.secondaryUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-paper px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-purple"
                    >
                      <span>{selectedProject.secondaryLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
