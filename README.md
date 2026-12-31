# Portfolio — Khaoula Khaldi

Portfolio interactif de **Khaoula Khaldi**, Développeuse Web Full-Stack JavaScript (YouCode — UM6P, Safi, Maroc).

## Stack technique

- **React** (JavaScript)
- **Vite**
- **Tailwind CSS** (`tailwind.config.js`)
- **Framer Motion** (transitions, filtres animés, 3D tilt, boutons magnétiques)
- **GSAP + ScrollTrigger** (animations au défilement de la grille Bento)
- **Lenis** (défilement fluide, respecte `prefers-reduced-motion`)
- **Lucide React**

## Lancer le projet en local

```bash
npm install
npm run dev
```

Pour générer la version de production :

```bash
npm run build
npm run preview
```

## Architecture du projet

- `src/data/portfolioData.js` : données personnelles vérifiées, projets (`GeoAssist`, `QuizCore`, `CodeBlueprint`, `ToolShare`, `FactoryFlow`, `HosBank`), compétences, stages et formation.
- `src/components/Navbar.jsx` : navigation fixe avec suivi de section active et menu mobile.
- `src/components/Hero.jsx` : section d'accueil avec typographie cinétique, halo interactif au curseur et boutons magnétiques.
- `src/components/BentoGrid.jsx` : grille Bento asymétrique (profil, à propos, apprentissages actuels, stack, projets, formation/stages, contact rapide).
- `src/components/ProjectsShowcase.jsx` & `src/components/ProjectVisualPreview.jsx` : vitrine projets avec cartes 3D tilt, aperçus CSS architecturaux et modale de détails.
- `src/components/AboutSkills.jsx` : section éditoriale À propos, langues, compétences par catégorie et expériences.
- `src/components/Contact.jsx` & `src/components/Footer.jsx` : copie directe d'email, téléphone, GitHub, LinkedIn et compositeur `mailto:`.
