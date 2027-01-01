export default function ProjectVisualPreview({ project }) {
  if (project.previewType === 'image' && project.imageSrc) {
    return (
      <div className="overflow-hidden rounded-2xl border-2 border-ink/10 bg-paper shadow-sm">
        <div className="flex items-center justify-between border-b border-ink/10 bg-mint-soft/60 px-4 py-2 font-mono text-[11px] font-semibold text-ink">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-mint" aria-hidden="true" />
            <span>{project.name} — Aperçu</span>
          </span>
          <span>{project.technologies.slice(0, 3).join(' · ')}</span>
        </div>
        <img
          src={project.imageSrc}
          alt={project.imageAlt}
          width="1280"
          height="800"
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    )
  }

  if (project.previewType === 'quizcore') {
    return (
      <div className="flex aspect-[16/10] flex-col justify-between rounded-2xl border-2 border-purple/25 bg-gradient-to-br from-purple-soft via-paper to-pink-soft p-5">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold text-purple">
          <span>✦ NESTJS MODULAR API</span>
          <span>/api · /docs (Swagger)</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {['AuthModule', 'ClassesModule', 'Invitations', 'QuizzesModule', 'QCM & Explain', 'Attempts & Grade'].map(
            (mod, idx) => (
              <div
                key={mod}
                className={`rounded-xl border border-ink/10 bg-paper px-3 py-2 font-mono text-[11px] font-semibold text-ink shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 ${
                  idx % 2 === 0 ? 'group-hover:border-purple' : 'group-hover:border-pink'
                }`}
              >
                {mod}
              </div>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-purple/15 pt-3 font-mono text-[11px] font-semibold text-muted">
          <span>Brouillon → Publié → Clôturé</span>
          <span className="text-purple">Mongoose Discriminators</span>
        </div>
      </div>
    )
  }

  if (project.previewType === 'codeblueprint') {
    return (
      <div className="flex aspect-[16/10] flex-col justify-between rounded-2xl border-2 border-sky/30 bg-gradient-to-br from-sky-soft via-paper to-butter-soft p-5">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold text-sky">
          <span>✦ NEXT.JS + TYPESCRIPT</span>
          <span>App Router · Motion</span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2.5">
          {[
            { group: 'Création', items: 'Factory · Singleton', badge: 'bg-purple-soft text-purple' },
            { group: 'Structure', items: 'Adapter · Decorator', badge: 'bg-pink-soft text-pink' },
            { group: 'Comportement', items: 'Strategy · Observer', badge: 'bg-butter-soft text-ink' },
          ].map((col) => (
            <div
              key={col.group}
              className="rounded-xl border border-ink/10 bg-paper p-3 shadow-sm transition-transform duration-300 group-hover:-translate-y-1"
            >
              <span className={`inline-block rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${col.badge}`}>
                {col.group}
              </span>
              <span className="mt-2 block text-xs font-semibold text-ink">
                {col.items}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-sky/20 pt-3 font-mono text-[11px] font-semibold text-muted">
          <span>Design Patterns Catalogue</span>
          <span className="text-ink">Exemples pratiques</span>
        </div>
      </div>
    )
  }

  if (project.previewType === 'toolshare') {
    return (
      <div className="flex aspect-[16/10] flex-col justify-between rounded-2xl border-2 border-orange/30 bg-gradient-to-br from-orange-soft via-paper to-butter-soft p-5">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold text-orange">
          <span>✦ ACCÈS MULTI-RÔLES</span>
          <span>Docker · REST API</span>
        </div>

        <div className="my-auto space-y-2">
          {[
            { role: 'Client', scope: 'Catalogue, réservations & emprunts', color: 'text-purple' },
            { role: 'Gestionnaire', scope: 'Validation des retours & stock magasin', color: 'text-pink' },
            { role: 'Administrateur', scope: 'Supervision des magasins', color: 'text-orange' },
          ].map((row) => (
            <div
              key={row.role}
              className="flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-paper px-3.5 py-2 shadow-sm"
            >
              <span className={`font-mono text-xs font-bold ${row.color}`}>{row.role}</span>
              <span className="truncate text-xs font-medium text-muted">{row.scope}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-orange/20 pt-3 font-mono text-[11px] font-semibold text-muted">
          <span>React Query + Express</span>
          <span>Jest / Supertest</span>
        </div>
      </div>
    )
  }

  if (project.previewType === 'factoryflow') {
    return (
      <div className="flex aspect-[16/10] flex-col justify-between rounded-2xl border-2 border-pink/30 bg-gradient-to-br from-pink-soft via-paper to-purple-soft p-5">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold text-pink">
          <span>✦ FLUX INDUSTRIEL MERN</span>
          <span>JWT · Swagger · Jest</span>
        </div>

        <div className="my-auto flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {['Matières premières', 'Gestion des stocks', 'Ordres de fabrication'].map(
            (step, idx) => (
              <div
                key={step}
                className="flex-1 rounded-xl border border-ink/10 bg-paper p-3 shadow-sm"
              >
                <span className="font-mono text-[10px] font-bold text-pink">0{idx + 1}</span>
                <p className="mt-1 text-xs font-bold text-ink">{step}</p>
              </div>
            )
          )}
        </div>

        <div className="flex items-center justify-between border-t border-pink/20 pt-3 font-mono text-[11px] font-semibold text-muted">
          <span>React + Node.js + MongoDB</span>
          <span>Docker Compose</span>
        </div>
      </div>
    )
  }

  if (project.previewType === 'evolveai') {
    return (
      <div className="flex aspect-[16/10] flex-col justify-between rounded-2xl border-2 border-purple/25 bg-gradient-to-br from-butter-soft via-paper to-purple-soft p-5">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold text-purple">
          <span>✦ LARAVEL + OPENAI API</span>
          <span>Backend · Monétisation</span>
        </div>

        <div className="my-auto flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {['Analyse du profil', 'Prompt & OpenAI API', 'Stratégie générée'].map(
            (step, idx) => (
              <div
                key={step}
                className="flex-1 rounded-xl border border-ink/10 bg-paper p-3 shadow-sm"
              >
                <span className="font-mono text-[10px] font-bold text-purple">0{idx + 1}</span>
                <p className="mt-1 text-xs font-bold text-ink">{step}</p>
              </div>
            )
          )}
        </div>

        <div className="flex items-center justify-between border-t border-purple/20 pt-3 font-mono text-[11px] font-semibold text-muted">
          <span>PHP · Laravel</span>
          <span>OpenAI Integration</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex aspect-[16/10] flex-col justify-between rounded-2xl border-2 border-mint/30 bg-gradient-to-br from-mint-soft via-paper to-sky-soft p-5">
      <div className="flex items-center justify-between font-mono text-[11px] font-bold text-mint">
        <span>✦ ARCHITECTURE 3 COUCHES</span>
        <span>Node.js · PostgreSQL</span>
      </div>

      <div className="my-auto space-y-2">
        {[
          { layer: '01 · UI Layer', desc: 'Vues EJS, Tailwind CSS, espaces métiers' },
          { layer: '02 · Business Layer', desc: 'Virements, cartes virtuelles, réclamations' },
          { layer: '03 · Persistence Layer', desc: 'PostgreSQL, sessions & intégrité SQL' },
        ].map((item) => (
          <div
            key={item.layer}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ink/10 bg-paper px-3.5 py-2 shadow-sm"
          >
            <span className="font-mono text-xs font-bold text-ink">{item.layer}</span>
            <span className="text-xs text-muted">{item.desc}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-mint/25 pt-3 font-mono text-[11px] font-semibold text-muted">
        <span>Helmet · CSRF · Rate Limit</span>
        <span>Multi-rôles</span>
      </div>
    </div>
  )
}
