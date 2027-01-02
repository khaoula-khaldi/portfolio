import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react'
import { usePreferences } from '../context/PreferencesContext'
import { getPortfolioContent } from '../data/portfolioData'
import { EASE_PLAYFUL, MagneticButton, TiltCard } from './MotionPrimitives'

const Interactive3DOrb = lazy(() => import('./Interactive3DOrb'))

gsap.registerPlugin(ScrollTrigger)

export default function BentoGrid() {
  const { lang } = usePreferences()
  const {
    profile,
    ui,
    currentlyLearning,
    projects,
    toolkit,
    education,
    internships,
  } = getPortfolioContent(lang)

  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [activeSkillGroup, setActiveSkillGroup] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.from('.bento-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="bento"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full bg-pink-soft px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-pink">
            {ui.bentoEyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {ui.bentoTitle}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
          {ui.bentoSubtitle}
        </p>
      </div>

      {/* 12-Column Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-6 lg:grid-cols-12">
        {/* 1. MAIN INTRO + INTERACTIVE 3D OBJECT CARD */}
        <div className="bento-card md:col-span-6 lg:col-span-5">
          <TiltCard maxTilt={4} className="group">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-2 border-purple/25 bg-purple-soft p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-paper px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-purple">
                  ✦ 3D Playground
                </span>
                <span className="font-mono text-[11px] font-semibold text-purple">
                  {ui.drag3d}
                </span>
              </div>

              <div className="my-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <h3 className="font-display text-xl font-extrabold leading-tight text-ink sm:text-2xl">
                    {profile.roleFr}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                    {profile.mobility}
                  </p>
                </div>

                <div className="flex justify-center sm:col-span-5">
                  <Suspense fallback={<div className="h-40 w-40" aria-hidden="true" />}>
                    <Interactive3DOrb className="h-40 w-40" />
                  </Suspense>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-purple/20 pt-4 font-mono text-xs font-semibold text-ink">
                <span>{profile.homeCity}</span>
                <span className="rounded-full bg-butter px-3 py-1 text-[#0F172A]">
                  YouCode — Safi
                </span>
              </div>
            </article>
          </TiltCard>
        </div>

        {/* 2. ABOUT ME CARD */}
        <div className="bento-card md:col-span-3 lg:col-span-4">
          <TiltCard maxTilt={4} className="group">
            <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-pink/30 bg-paper p-7 shadow-sm transition-all duration-300 hover:border-pink hover:shadow-xl">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-pink-soft px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-pink">
                  {ui.aboutEyebrow}
                </span>
                <Sparkles size={18} className="text-pink" aria-hidden="true" />
              </div>

              <div className="my-5">
                <h3 className="font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                  {lang === 'ar'
                    ? 'فهم المشكلة قبل كتابة الكود.'
                    : 'Comprendre avant de coder.'}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {lang === 'ar'
                    ? 'تكوين في YouCode آسفي يجمع بين قوة الخادم (Node.js, NestJS, Laravel) وإبداع الواجهات (React, Next.js).'
                    : "Formée à YouCode (Safi), j'allie logique backend (Node.js, NestJS, Laravel) et créativité frontend (React, Next.js)."}
                </p>
              </div>

              <a
                href="#apropos"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-pink transition-transform group-hover:translate-x-1"
              >
                <span>{ui.readStory}</span>
                <span aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span>
              </a>
            </article>
          </TiltCard>
        </div>

        {/* 3. CURRENTLY LEARNING CARD */}
        <div className="bento-card md:col-span-3 lg:col-span-3">
          <TiltCard maxTilt={4} className="group">
            <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-ink/10 bg-purple p-7 text-white shadow-sm transition-shadow duration-300 hover:shadow-xl dark:bg-[#1E1B4B]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-butter">
                  {ui.currentlyTitle}
                </span>
                <BookOpen size={17} className="text-butter" aria-hidden="true" />
              </div>

              <ul className="my-5 space-y-3">
                {currentlyLearning.map((item) => (
                  <li key={item.title} className="rounded-2xl bg-white/10 p-3">
                    <p className="text-xs font-bold text-white">{item.title}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-white/80">
                      {item.context}
                    </p>
                  </li>
                ))}
              </ul>

              <span className="font-mono text-[11px] text-butter">
                {ui.continuousLearning}
              </span>
            </article>
          </TiltCard>
        </div>

        {/* 4. INTERACTIVE SKILLS VISUALIZER CARD */}
        <div className="bento-card md:col-span-6 lg:col-span-6">
          <TiltCard maxTilt={3} className="group">
            <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-sky/30 bg-sky-soft p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-paper px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-sky">
                  {ui.interactiveStack}
                </span>

                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={ui.skillsByDomain}>
                  {toolkit.map((group, idx) => {
                    const active = idx === activeSkillGroup
                    return (
                      <button
                        key={group.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveSkillGroup(idx)}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-ink text-cream dark:bg-purple dark:text-white'
                            : 'bg-paper/80 text-ink hover:bg-paper'
                        }`}
                      >
                        {group.title.split(' (')[0]}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="my-6">
                <p className="mb-3 font-mono text-xs font-medium text-ink/75">
                  {toolkit[activeSkillGroup].caption}
                </p>
                <div className="flex flex-wrap gap-2">
                  {toolkit[activeSkillGroup].items.map((skill, idx) => (
                    <motion.span
                      key={`${lang}-${activeSkillGroup}-${skill}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: idx * 0.025, ease: EASE_PLAYFUL }}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : { y: -3, rotate: idx % 2 === 0 ? -1.5 : 1.5 }
                      }
                      className="cursor-default rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 font-mono text-xs font-semibold text-ink shadow-sm"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              <a
                href="#apropos"
                className="font-mono text-xs font-bold text-ink hover:text-purple"
              >
                {ui.exploreCategories}
              </a>
            </article>
          </TiltCard>
        </div>

        {/* 5. SELECTED PROJECTS CARD */}
        <div className="bento-card md:col-span-6 lg:col-span-6">
          <TiltCard maxTilt={3.5} className="group">
            <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-ink/12 bg-butter-soft p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-paper px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                  {ui.featuredProjects}
                </span>
                <Layers size={18} className="text-orange" aria-hidden="true" />
              </div>

              <ul className="my-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {projects.slice(0, 4).map((project) => (
                  <li key={project.id}>
                    <a
                      href={`#project-${project.id}`}
                      className="group/item flex items-center justify-between rounded-2xl border border-ink/10 bg-paper p-3.5 transition-all hover:-translate-y-0.5 hover:border-orange"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-bold text-orange">
                          {project.index} · {project.category}
                        </span>
                        <p className="font-display text-base font-bold text-ink">
                          {project.name}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="text-muted transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-orange"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href="#projets"
                className="font-mono text-xs font-bold uppercase tracking-wider text-ink hover:text-orange"
              >
                {ui.seeAllProjects}
              </a>
            </article>
          </TiltCard>
        </div>

        {/* 6. EDUCATION (SAFI) & INTERNSHIPS CARD */}
        <div className="bento-card md:col-span-6 lg:col-span-7">
          <TiltCard maxTilt={3} className="group">
            <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-orange/30 bg-orange-soft p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-paper px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-orange">
                  {ui.educationAndInternships}
                </span>
                <GraduationCap size={18} className="text-orange" aria-hidden="true" />
              </div>

              <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-paper/90 p-4">
                  <span className="font-mono text-[11px] font-bold uppercase text-purple">
                    {ui.educationLabel}
                  </span>
                  <div className="mt-2.5 space-y-2.5">
                    {education.map((edu) => (
                      <div key={edu.institution}>
                        <p className="font-mono text-[10px] text-muted">{edu.period}</p>
                        <p className="text-sm font-bold text-ink">{edu.institution}</p>
                        <p className="text-xs text-muted">{edu.program}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-paper/90 p-4">
                  <span className="font-mono text-[11px] font-bold uppercase text-pink">
                    {ui.internshipsLabel}
                  </span>
                  <div className="mt-2.5 space-y-2.5">
                    {internships.map((intern) => (
                      <div key={intern.company}>
                        <p className="font-mono text-[10px] text-muted">{intern.period}</p>
                        <p className="text-sm font-bold text-ink">{intern.company}</p>
                        <p className="text-xs text-muted">{intern.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <span className="font-mono text-xs text-ink/75">
                {ui.agileNote}
              </span>
            </article>
          </TiltCard>
        </div>

        {/* 7. GLOBAL MOBILITY & CONTACT CARD */}
        <div className="bento-card md:col-span-6 lg:col-span-5">
          <TiltCard maxTilt={4} className="group">
            <article className="flex h-full flex-col justify-between rounded-3xl border-2 border-ink/10 bg-pink p-7 text-white shadow-sm transition-shadow duration-300 hover:shadow-xl dark:bg-[#0F766E]">
              <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-white/90">
                <span>{ui.quickContact}</span>
                <span>{profile.homeCity}</span>
              </div>

              <div className="my-5">
                <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                  {ui.readyToWork}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono text-sm font-semibold underline underline-offset-4"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 font-mono text-[11px] font-bold uppercase transition-colors hover:bg-white hover:text-[#0F172A]"
                  >
                    {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                    <span>{copied ? ui.copied : ui.copy}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/25 pt-4">
                <div className="flex items-center gap-4 font-mono text-xs font-bold uppercase">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:underline"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:underline"
                  >
                    LinkedIn ↗
                  </a>
                </div>

                <MagneticButton
                  as="a"
                  href="#contact"
                  className="rounded-full bg-butter px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0F172A] shadow-sm transition-colors hover:bg-white"
                >
                  {ui.writeMessage}
                </MagneticButton>
              </div>
            </article>
          </TiltCard>
        </div>
      </div>
    </section>
  )
}
