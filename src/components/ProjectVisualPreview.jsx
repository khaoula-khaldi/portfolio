export default function ProjectVisualPreview({ project }) {
  return (
    <div
      style={{ transformStyle: 'preserve-3d' }}
      className="relative rounded-2xl border-2 border-ink/12 bg-gradient-to-br from-purple-soft/65 via-paper to-pink-soft/65 p-2.5 shadow-lg transition-all duration-300 group-hover:border-purple/40"
    >
      {/* 3D Top Bar */}
      <div
        style={{ transform: 'translateZ(14px)' }}
        className="mb-2 flex items-center justify-between rounded-xl border border-ink/10 bg-paper/90 px-3.5 py-2 font-mono text-[11px] font-semibold text-ink shadow-sm"
      >
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-mint" aria-hidden="true" />
          <span>{project.name}</span>
        </span>
        <span className="text-muted">{project.technologies.slice(0, 3).join(' · ')}</span>
      </div>

      {/* 3D Elevated Image Frame */}
      <div
        style={{ transform: 'translateZ(26px)' }}
        className="relative overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-xl"
      >
        <img
          src={project.imageSrc}
          alt={project.imageAlt}
          width="1280"
          height="800"
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
    </div>
  )
}
