export const PROFILE = {
  name: 'Khaoula Khaldi',
  firstName: 'Khaoula',
  lastName: 'Khaldi',
  initials: 'KK.',
  role: 'Full-Stack JavaScript Developer',
  roleFr: 'Développeuse Web Full-Stack',
  location: 'Safi, Maroc',
  education: 'YouCode — UM6P',
  email: 'khaoula2417@gmail.com',
  phone: '+212 770745386',
  github: 'https://github.com/khaoula-khaldi/',
  linkedin: 'https://www.linkedin.com/in/khaoula-khaldi/',
  availability: 'Disponible · Poste Junior Full-Stack ou stage pré-embauche',
  heroIntro:
    "Je conçois des applications web complètes — de l'API REST sécurisée jusqu'à l'interface utilisateur — avec React, Next.js, Node.js, NestJS et TypeScript.",
  kineticWords: [
    'Architecture REST',
    'Interfaces React',
    'Bases MongoDB & SQL',
    'Clean Code',
  ],
}

export const CURRENTLY_LEARNING = [
  {
    title: 'Design Patterns en TypeScript',
    context: 'Exploration pratique via CodeBlueprint avec Next.js App Router.',
    tag: 'Architecture',
  },
  {
    title: 'APIs modulaires avec NestJS',
    context: 'Validation DTO, discriminators Mongoose et documentation OpenAPI (QuizCore).',
    tag: 'Backend',
  },
  {
    title: 'CI/CD & Conteneurisation',
    context: 'Docker, Docker Compose et pipelines automatisés GitHub Actions.',
    tag: 'Workflow',
  },
]

export const PROJECTS = [
  {
    id: 'geoassist',
    index: '01',
    featured: true,
    category: 'Full-Stack',
    domain: 'Géolocalisation & Maintenance',
    year: '2026',
    name: 'GeoAssist',
    subtitle: 'Interventions techniques de proximité',
    description:
      "Application web full-stack de gestion des interventions de maintenance industrielle avec géolocalisation, permettant aux clients de localiser leurs sites et signaler des pannes, et aux techniciens de rechercher et prendre en charge les demandes à proximité.",
    contribution:
      "Conception et développement de l'architecture Full-Stack : API REST en couches avec Express.js, authentification JWT par rôle (Client / Technicien), requêtes géospatiales MongoDB 2dsphere ($geoNear), carte interactive Leaflet et tableau de bord de suivi.",
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Leaflet',
      'JWT',
      'Tailwind CSS',
      'Swagger',
    ],
    highlights: [
      'Authentification par rôle (Client / Technicien) sécurisée par JWT',
      'Index MongoDB 2dsphere & recherche géospatiale $geoNear par rayon',
      'Cycle complet : À prendre en charge → Affectée → En cours → Terminée',
      'Validation des données avec Zod / Express Validator & documentation Swagger',
    ],
    previewType: 'image',
    imageSrc: '/geoassist-preview.png',
    imageAlt: "Interface réelle de connexion de l'application GeoAssist",
    githubUrl: 'https://github.com/khaoula-khaldi/GeoAssist',
  },
  {
    id: 'quizcore',
    index: '02',
    featured: true,
    category: 'Backend / API',
    domain: 'API REST · Éducation',
    year: '2026',
    name: 'QuizCore',
    subtitle: 'Plateforme REST NestJS pour évaluations pédagogiques',
    description:
      "API REST modulaire destinée aux plateformes éducatives permettant aux formateurs de créer des classes, envoyer des invitations internes et publier des quiz, et aux apprenants de soumettre leurs tentatives et consulter leurs résultats.",
    contribution:
      "Architecture complète sous NestJS et TypeScript : gestion des comptes et rôles (formateur / apprenant), discriminators Mongoose pour questions QCM et Explain, correction automatique des QCM, notation manuelle des réponses ouvertes, Swagger et tests unitaires Jest.",
    technologies: [
      'NestJS',
      'TypeScript',
      'MongoDB',
      'Mongoose',
      'JWT',
      'class-validator',
      'Swagger',
      'Jest',
    ],
    highlights: [
      'Modules NestJS découplés (Auth, Users, Classes, Invitations, Quizzes, Attempts)',
      'Discriminators Mongoose pour types de questions QCM et Explain',
      'Cycle de vie des quiz : brouillon → publié → clôturé',
      'Documentation interactive OpenAPI (/docs) et tests unitaires de correction',
    ],
    previewType: 'image',
    imageSrc: '/projects/quizcore-preview.jpg',
    imageAlt: 'Illustration éditoriale 3D de QuizCore — plateforme API REST NestJS pour évaluations pédagogiques',
    githubUrl: 'https://github.com/khaoula-khaldi/QuizCore',
  },
  {
    id: 'codeblueprint',
    index: '03',
    featured: true,
    category: 'Frontend',
    domain: 'Next.js · Pédagogie',
    year: '2026',
    name: 'CodeBlueprint',
    subtitle: 'Plateforme d’exploration des Design Patterns',
    description:
      "Plateforme éducative conçue avec Next.js et TypeScript pour apprendre et visualiser les Design Patterns logiciels à travers des cas concrets et des exemples structurés.",
    contribution:
      "Développement de l'interface interactive avec Next.js App Router, React, TypeScript, Tailwind CSS et Motion, structuration typée des catalogues de patrons de conception et mise en forme des exemples pratiques.",
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Motion'],
    highlights: [
      'Architecture Next.js App Router typée de bout en bout avec TypeScript',
      'Composants interactifs animés avec Motion',
      'Organisation claire par familles de patterns (Création, Structure, Comportement)',
      'Exemples de code concrets orientés cas réels',
    ],
    previewType: 'image',
    imageSrc: '/projects/codeblueprint-preview.svg',
    imageAlt: 'Illustration 3D isométrique de CodeBlueprint — architecture logicielle et Design Patterns avec Next.js et TypeScript',
    githubUrl: 'https://github.com/khaoula-khaldi/CodeBlueprint-',
  },
  {
    id: 'toolshare',
    index: '04',
    category: 'Full-Stack',
    domain: 'Réservation & Multi-rôles',
    year: '2026',
    name: 'ToolShare',
    subtitle: 'Gestion et réservation de matériel professionnel',
    description:
      "Application web et API REST de réservation de matériel dans différents magasins avec suivi des disponibilités, emprunts et retours selon le rôle : Client, Gestionnaire ou Administrateur.",
    contribution:
      "Développement du backend Express/MongoDB conteneurisé sous Docker avec tests Jest/Supertest et de l'interface React utilisant React Router et TanStack Query.",
    technologies: ['React', 'TanStack Query', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
    highlights: [
      'Espaces distincts Client, Gestionnaire de magasin et Administrateur',
      'Suivi d’état des réservations, emprunts et retours',
      'API documentée avec Swagger et testée avec Jest / Supertest',
    ],
    previewType: 'image',
    imageSrc: '/projects/toolshare-preview.jpg',
    imageAlt: 'Illustration 3D isométrique de ToolShare — gestion et réservation de matériel professionnel multi-magasins',
    githubUrl: 'https://github.com/khaoula-khaldi/ToolShare-frontend',
    secondaryUrl: 'https://github.com/khaoula-khaldi/ToolShare-',
    secondaryLabel: 'Dépôt API',
  },
  {
    id: 'factoryflow',
    index: '05',
    category: 'Full-Stack',
    domain: 'MERN Stack · Industrie',
    year: '2026',
    name: 'FactoryFlow',
    subtitle: 'Ordres de fabrication multi-produits et gestion des stocks',
    description:
      "Application Full-Stack de gestion de production industrielle : suivi des stocks, ordres de fabrication multi-produits et rôles Admin / Opérateur avec API REST sécurisée.",
    contribution:
      "Création de l'API Node.js/Express avec authentification JWT, rôles Admin / Opérateur, documentation Swagger, tests Jest/Supertest, interface React et orchestration Docker Compose.",
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Docker Compose', 'JWT', 'Jest'],
    highlights: [
      'Gestion des matières premières, stocks et ordres de fabrication multi-produits',
      'Rôles Admin et Opérateur sécurisés par JWT',
      'Suite de tests Jest / Supertest & Docker Compose',
    ],
    previewType: 'image',
    imageSrc: '/projects/factoryflow-preview.jpg',
    imageAlt: 'Illustration 3D isométrique de FactoryFlow — gestion des stocks et ordres de fabrication multi-produits',
    githubUrl: 'https://github.com/khaoula-khaldi/FactoryFlow-React-',
    secondaryUrl: 'https://github.com/khaoula-khaldi/FactoryFlow',
    secondaryLabel: 'Dépôt API',
  },
  {
    id: 'evolveai',
    index: '06',
    category: 'Backend / API',
    domain: 'Backend · Intégration IA',
    year: '2026',
    name: 'EvolveAI',
    subtitle: 'Analyse de profils et stratégies personnalisées via OpenAI',
    description:
      "Plateforme intégrant l’API OpenAI pour analyser des profils et générer automatiquement des stratégies de monétisation personnalisées.",
    contribution:
      "Développement backend en PHP et Laravel avec intégration de l'API OpenAI, structuration des endpoints et gestion de versions sous Git.",
    technologies: ['PHP', 'Laravel', 'OpenAI API', 'Git'],
    highlights: [
      "Intégration de l'API OpenAI pour l'analyse automatisée de profils",
      'Génération structurée de stratégies de monétisation personnalisées',
      'Backend MVC développé avec PHP et Laravel',
    ],
    previewType: 'image',
    imageSrc: '/projects/evolveai-preview.jpg',
    imageAlt: "Illustration 3D abstraite d'EvolveAI — analyse de profils et stratégies de monétisation via OpenAI API",
  },
  {
    id: 'hosbank',
    index: '07',
    category: 'Backend / API',
    domain: 'Architecture 3 couches · PostgreSQL',
    year: '2026',
    name: 'HosBank',
    subtitle: 'Application web bancaire multi-espaces',
    description:
      "Application bancaire en architecture trois couches (UI, Business, Persistence) permettant la gestion des comptes, virements, bénéficiaires, cartes virtuelles et réclamations.",
    contribution:
      "Implémentation côté serveur avec Node.js, Express.js et PostgreSQL, sécurité (Helmet, CSRF, Rate Limiting), vues EJS et espaces dédiés Clients, Chargés Client et Administrateurs.",
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'EJS', 'Tailwind CSS', 'Helmet', 'Jest'],
    highlights: [
      'Architecture en trois couches séparant UI, logique métier et persistance SQL',
      'Protection CSRF, limitation de requêtes et gestion de sessions PostgreSQL',
      'Trois espaces métiers : Client, Chargé Client et Administrateur',
    ],
    previewType: 'image',
    imageSrc: '/projects/hosbank-preview.svg',
    imageAlt: 'Illustration 3D financière de HosBank — application bancaire sécurisée en architecture 3 couches',
    githubUrl: 'https://github.com/khaoula-khaldi/HosBank',
  },
]

export const ABOUT_CONTENT = {
  eyebrow: 'À propos',
  title: 'Comprendre le besoin, structurer le système, soigner l’interface.',
  paragraphs: [
    "Étudiante en développement web à YouCode (Université Mohammed VI Polytechnique) à Safi, j'ai construit ma pratique autour de projets complets — de la modélisation des données et de l'algorithmique jusqu'aux applications Full-Stack JavaScript et TypeScript.",
    "Mes deux stages en équipe Agile/Scrum chez Oriental Group (Casablanca) et Quarantes (Lomé) m'ont permis de travailler sur des produits concrets avec React.js, TypeScript, JavaScript, PHP et SQL.",
    "Ce qui m'intéresse le plus dans un projet, c'est la cohérence d'ensemble : une API claire et testée, des règles métier lisibles et une interface fluide pour la personne qui l'utilise.",
  ],
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Français', level: 'A2' },
    { name: 'Anglais', level: 'Technique' },
  ],
}

export const TOOLKIT_GROUPS = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    caption: 'Interfaces typées, SSR/CSR, composants réutilisables et Axios',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'TypeScript (Génériques & Interfaces)',
      'React.js',
      'Next.js (SSR / CSR & API Routes)',
      'Vue.js',
      'Tailwind CSS',
      'Bootstrap',
      'EJS',
      'WordPress',
      'Axios',
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend',
    caption: 'APIs REST sécurisées, DTO, Guards, Pipes & Clean Code',
    items: [
      'Node.js',
      'Express.js (Middlewares & Validation)',
      'NestJS (DTO, Pipes, Guards, Interceptors)',
      'PHP',
      'Laravel',
      'C',
      'JWT Authentication',
      'Swagger / OpenAPI',
      'OpenAI API',
      'MVC & Clean Code',
    ],
  },
  {
    id: 'databases',
    index: '03',
    title: 'Bases de données',
    caption: 'Modélisation relationnelle, NoSQL et géospatiale',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL', 'SQL'],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Outils & Workflow',
    caption: 'Conteneurisation, CI/CD, tests et méthodologie Agile',
    items: [
      'Git & GitHub',
      'Docker & Docker Compose',
      'GitHub Actions & CI/CD',
      'Vercel',
      'Postman',
      'Jest & Supertest',
      'Figma',
      'UML',
      'Jira / Trello / GitHub Projects',
      'Scrum / Agile',
      'Linux',
    ],
  },
]

export const EDUCATION = [
  {
    period: '2025 — en cours',
    institution: 'YouCode (UM6P)',
    location: 'Safi, Maroc',
    program: 'Formation en Développement Web Full-Stack',
    details:
      'Pédagogie par projets : algorithmique, développement web Front-end & Back-end (React, Next.js, Node.js, NestJS, Laravel), bases de données SQL/NoSQL et DevOps.',
  },
  {
    period: '2024 — 2025',
    institution: 'Lycée Qualifiant Mohamed Belhcen El Ouazzani',
    location: 'Safi, Maroc',
    program: 'Baccalauréat Sciences Physiques — option français',
    details:
      'Formation scientifique et analytique préparant à la logique de programmation.',
  },
]

export const INTERNSHIPS = [
  {
    period: 'Juin — Août 2026',
    company: 'Quarantes',
    location: 'Lomé, Togo',
    role: 'Stagiaire Développeuse Web Front-end',
    summary:
      "Développement d'interfaces React pour les tableaux de bord arbitre et joueur, création de composants réutilisables avec React.js et TypeScript, et intégration d'API REST avec Axios.",
    stack: ['React.js', 'TypeScript', 'JavaScript', 'Axios'],
  },
  {
    period: 'Mai — Juillet 2026',
    company: 'Oriental Group',
    location: 'Casablanca, Maroc',
    role: 'Stagiaire Développeuse Full-Stack',
    summary:
      "Développement et personnalisation de pages web avec WordPress, HTML, CSS et JavaScript, implémentation de fonctionnalités backend PHP, gestion des données SQL et collaboration Agile/Scrum.",
    stack: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'PHP', 'SQL'],
  },
]
