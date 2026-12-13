import type {
  ArticleItem,
  FaqEntry,
  OfferItem,
  ProjectItem,
  ServiceItem,
  TimelineEntry,
} from '../types/portfolio';

export const HERO_PORTRAIT_IMG = '/assets/aistudio/image1_portfolio_69ad2402.png';
export const WORKSPACE_IMG = '/src/assets/images/about_carlos_workspace_1796889881646.jpg';
export const FUNNEL_COACH_IMG =
  '/assets/aistudio/ma_premiere_cr_ation_de_tunnel_de_vente_01c1e59c.png';
export const FUNNEL_VALENTIN_IMG =
  '/assets/aistudio/M003T1402_C_Long_Scroll_Extended_MacBook_Screen_Mockup_15Mar25_079b66a1.png';
export const ISGG_SITE_IMG = '/assets/aistudio/scren_site_isgg2_74c62310.png';
export const FUNNEL_IMG = FUNNEL_COACH_IMG;
export const ECOMMERCE_IMG = '/src/assets/images/project_ecommerce_web_1796889881601.jpg';
export const DESIGN_AI_IMG = '/src/assets/images/project_ai_design_1796889880426.jpg';
export const MAINTENANCE_IMG = '/src/assets/images/project_maintenance_it_1796889880674.jpg';

export const OWNER_PROFILE = {
  name: 'Carlos Kouye',
  email: 'kouyecarlos@gmail.com',
  whatsappDisplay: '+229 01 57 11 40 87',
  whatsappUrl: 'https://wa.me/2290157114087',
  location: 'Cotonou, Bénin',
  availability: 'Lun – Sam, 8h – 20h (GMT+1)',
  roleLine: 'Développeur web · Créateur de tunnels · Designer Graphique & IA',
};

export interface TechSkillItem {
  name: string;
  iconUrl?: string;
  fallbackKey?: string;
}

export const TECH_STACK_MARQUEE: TechSkillItem[] = [
  { name: 'HTML5', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', fallbackKey: 'code' },
  { name: 'CSS3', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', fallbackKey: 'code' },
  { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', fallbackKey: 'code' },
  { name: 'React', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', fallbackKey: 'code' },
  { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', fallbackKey: 'code' },
  { name: 'PHP', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', fallbackKey: 'code' },
  { name: 'MySQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', fallbackKey: 'database' },
  { name: 'Tailwind CSS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', fallbackKey: 'design' },
  { name: 'Figma', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', fallbackKey: 'design' },
  { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', fallbackKey: 'code' },
  { name: 'WordPress', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg', fallbackKey: 'web' },
  { name: 'Canva', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg', fallbackKey: 'design' },
  { name: 'Firebase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg', fallbackKey: 'database' },
  { name: 'Systeme.io', fallbackKey: 'funnel' },
];

export const SKILL_GROUPS: {
  title: string;
  icon: 'code' | 'layers' | 'paintbrush';
  items: TechSkillItem[];
}[] = [
  {
    title: 'Langages',
    icon: 'code',
    items: [
      { name: 'HTML5', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', fallbackKey: 'code' },
      { name: 'CSS3', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', fallbackKey: 'code' },
      { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', fallbackKey: 'code' },
      { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', fallbackKey: 'code' },
      { name: 'PHP', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', fallbackKey: 'code' },
      { name: 'MySQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', fallbackKey: 'database' },
      { name: 'C#', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg', fallbackKey: 'code' },
    ],
  },
  {
    title: 'Frameworks & Plateformes',
    icon: 'layers',
    items: [
      { name: 'React', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', fallbackKey: 'stack' },
      { name: 'Tailwind CSS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', fallbackKey: 'stack' },
      { name: 'WordPress', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg', fallbackKey: 'web' },
      { name: 'Bootstrap', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg', fallbackKey: 'stack' },
      { name: 'Systeme.io', fallbackKey: 'funnel' },
      { name: 'Firebase', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg', fallbackKey: 'database' },
      { name: 'XAMPP', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xampp/xampp-original.svg', fallbackKey: 'database' },
    ],
  },
  {
    title: 'Design, outils & systèmes',
    icon: 'paintbrush',
    items: [
      { name: 'Figma', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', fallbackKey: 'design' },
      { name: 'Photoshop', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg', fallbackKey: 'design' },
      { name: 'Canva', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg', fallbackKey: 'design' },
      { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', fallbackKey: 'code' },
      { name: 'VS Code', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', fallbackKey: 'code' },
      { name: 'Windows', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg', fallbackKey: 'system' },
      { name: 'Linux', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', fallbackKey: 'system' },
      { name: 'Réseaux', fallbackKey: 'network' },
    ],
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'svc-dev-web',
    order: 1,
    slug: 'developpement-web',
    title: 'Développement web',
    shortDesc:
      'Sites vitrines, portfolios et applications web modernes, rapides et responsive. Code propre, optimisé et livré dans les délais.',
    fullDesc:
      'Je conçois et développe des sites web professionnels, rapides et responsive. Chaque site est pensé pour offrir une expérience utilisateur optimale et convertir vos visiteurs en clients.',
    icon: 'code',
    features: [
      'Sites vitrines professionnels',
      'Portfolios créatifs sur mesure',
      'Sites e-commerce performants',
      'Applications web React & modernes',
      'Intégration WordPress',
      'Optimisation SEO technique',
    ],
    technologies: ['HTML / CSS', 'JavaScript', 'React', 'PHP / MySQL', 'WordPress'],
    visible: true,
  },
  {
    id: 'svc-mobile',
    order: 2,
    slug: 'applications-mobiles',
    title: 'Applications Mobiles',
    shortDesc:
      'Applications mobiles Android & iOS rapides et intuitives (React Native, Flutter, PWA), pensées pour fidéliser vos utilisateurs.',
    fullDesc:
      "Conception et développement d'applications mobiles ergonomiques sur Android et iOS : réservation en ligne, suivi client, notifications push, paiement Mobile Money et synchronisation temps réel avec votre tableau de bord.",
    icon: 'smartphone',
    features: [
      'Applications Android & iOS (React Native / Flutter)',
      'Applications web progressives (PWA installables)',
      'Interfaces mobiles ergonomiques UI/UX',
      'Authentification & espace client sécurisé',
      'Notifications push & synchronisation cloud',
      'Publication & maintenance applicative',
    ],
    technologies: ['React Native', 'Flutter', 'TypeScript', 'Firebase / Supabase'],
    visible: true,
  },
  {
    id: 'svc-funnel',
    order: 3,
    slug: 'funnel-building',
    title: 'Funnel Building & automatisation',
    shortDesc:
      "Pages de vente, pages de capture et webinaires qui convertissent, avec des séquences d'emails automatisées sur Systeme.io.",
    fullDesc:
      "Je crée des tunnels de vente optimisés pour transformer vos visiteurs en clients. Copywriting vendeur, structure persuasive et séquences email automatisées — votre business travaille 24h/24.",
    icon: 'funnel',
    features: [
      'Pages de vente complètes',
      'Pages de capture (lead magnet)',
      'Pages webinaire & formation',
      'Séquences de bienvenue & nurturing',
      'Relance panier & campagnes de vente',
      'Configuration Systeme.io complète',
    ],
    technologies: ['Systeme.io', 'Copywriting', 'Email Marketing', 'Automatisation'],
    visible: true,
  },
  {
    id: 'svc-design-ia',
    order: 4,
    slug: 'design-ia',
    title: 'Design & IA',
    shortDesc:
      'Logos & branding de marque, habillage complet de profils réseaux sociaux (photo de profil + bannière), affiches publicitaires et shooting photo IA.',
    fullDesc:
      "J'associe direction artistique, branding et IA générative pour créer votre logo et identité de marque, habiller vos comptes réseaux sociaux (photo de profil et bannière sur mesure), concevoir vos affiches et réaliser des shootings IA de studio.",
    icon: 'sparkles',
    features: [
      'Logos & Branding d’identité de marque',
      'Habillage de profils réseaux (photo de profil + bannière)',
      'Affiches publicitaires & flyers promotionnels',
      'Shooting Photo IA (portraits pro & produits)',
      'Maquettes UI/UX web & mobile sur Figma',
      'Visuels social media & campagnes Meta Ads',
    ],
    technologies: ['Figma', 'Photoshop', 'Canva', 'Shooting IA'],
    visible: true,
  },
  {
    id: 'svc-seo',
    order: 5,
    slug: 'seo-referencement',
    title: 'SEO & Référencement',
    shortDesc:
      'Audit SEO, optimisation technique des pages, vitesse mobile et indexation Google (Search Console, Sitemap, OpenGraph) pour attirer un trafic qualifié durable.',
    fullDesc:
      "J'optimise la structure, la rapidité et la visibilité de vos sites web sur Google et les réseaux sociaux : recherche de mots-clés stratégiques, hiérarchie HTML, balises méta, cartes de partage OpenGraph, compression des médias et suivi d'indexation via Google Search Console.",
    icon: 'globe',
    features: [
      'Audit SEO technique & sémantique complet',
      'Optimisation des balises Title, Meta & structure H1–H3',
      'Fichiers sitemap.xml, robots.txt & données structurées',
      'Configuration Google Search Console & suivi d’indexation',
      'Cartes d’aperçu réseaux sociaux (OpenGraph & Twitter)',
      'Optimisation vitesse mobile & compression des images',
    ],
    technologies: ['SEO Technique', 'Search Console', 'OpenGraph', 'Performance Web'],
    visible: true,
  },
  {
    id: 'svc-maintenance',
    order: 6,
    slug: 'maintenance',
    title: 'Maintenance & support informatique',
    shortDesc:
      "Dépannage, installation et optimisation de vos ordinateurs, réseau et logiciels, pour que votre activité ne s'arrête jamais.",
    fullDesc:
      'Diagnostic matériel et logiciel complet, réinstallation système propre, sécurisation réseau et récupération de données pour les professionnels et particuliers à Cotonou et à distance.',
    icon: 'wrench',
    features: [
      'Diagnostic matériel et logiciel',
      'Installation & optimisation Windows / Linux',
      'Récupération et sauvegarde de données',
      'Configuration réseau & sécurité de base',
      'Nettoyage thermique & accélération PC',
      'Support technique réactif',
    ],
    technologies: ['Windows', 'Linux', 'Réseau', 'Diagnostic PC'],
    visible: true,
  },
];

export const DESIGN_SUBCATEGORIES = [
  'Logos & Branding de marque',
  'Profils Réseaux & Bannières',
  'Affiches publicitaires & promo',
  'Shooting Photo IA',
  'UI/UX Design',
] as const;

export const SERVICE_SUBCATEGORIES_MAP: Record<string, readonly string[]> = {
  'developpement-web': [
    'Sites vitrines',
    'Sites e-commerce',
    'Portfolios & Landing pages',
    'Applications web',
  ],
  'applications-mobiles': [
    'Application Android & iOS',
    'PWA & Web App Mobile',
    'Tableaux de bord mobiles',
  ],
  'funnel-building': ['Tunnel webinaire', 'Page de vente', 'Page de capture'],
  'design-ia': DESIGN_SUBCATEGORIES,
  'seo-referencement': [
    'SEO Technique & Vitesse',
    'Audit & Indexation Google',
    'OpenGraph & Partage',
  ],
  maintenance: ['Diagnostic & Remise à neuf', 'Réseaux & Sécurité', 'Support & Sauvegarde'],
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-tunnel-coach',
    serviceSlug: 'funnel-building',
    serviceLabel: 'Funnel Building & automatisation',
    subCategory: 'Tunnel webinaire',
    title: 'Tunnel webinaire — Coach sportif',
    summary:
      "Page d'inscription optimisée avec copywriting vendeur pour maximiser les inscriptions au webinaire d'un coach sportif.",
    description:
      "Conception complète d'un tunnel d'inscription à un webinaire gratuit pour un coach sportif francophone. Travail approfondi sur la proposition de valeur, les preuves sociales et une séquence de 5 e-mails automatisés sur Systeme.io.",
    client: 'Coach sportif indépendant',
    date: 'Mars 2024',
    duration: '5 jours',
    technologies: ['Systeme.io', 'Copywriting', 'Design', 'Emailing'],
    challenges: [
      {
        challenge: 'Faible notoriété initiale face à une audience froide issue des publicités.',
        solution:
          'Mise en avant des transformations clients dès la ligne de flottaison et section preuves sociales structurée.',
      },
      {
        challenge: "Taux d'abandon élevé sur les formulaires longs sur mobile.",
        solution:
          'Formulaire épuré en 2 champs (prénom + e-mail) et copywriting axé sur les bénéfices immédiats.',
      },
    ],
    results: [
      { value: '45%', label: 'Taux de conversion' },
      { value: '150+', label: 'Inscriptions générées' },
      { value: '5 jours', label: 'Délai de livraison' },
    ],
    imageUrl: FUNNEL_COACH_IMG,
    liveUrl: 'https://carlfunnel.vercel.app/',
    featured: true,
  },
  {
    id: 'proj-tunnel-valentin',
    serviceSlug: 'funnel-building',
    serviceLabel: 'Funnel Building & automatisation',
    subCategory: 'Page de vente',
    title: 'Tunnel événementiel Saint-Valentin',
    summary:
      "Tunnel promotionnel à durée limitée avec compte à rebours dynamique, offre irrésistible et relance automatisée.",
    description:
      "Création d'un tunnel de vente saisonnier conçu pour générer des ventes rapides sur une période de 72h grâce à une structure de page fluide et une séquence de relance ciblée.",
    client: 'Boutique cadeau & e-commerce',
    date: 'Février 2025',
    duration: '4 jours',
    technologies: ['Systeme.io', 'Copywriting', 'UI Design'],
    challenges: [
      {
        challenge: 'Créer un sentiment d’urgence crédible sans paraître agressif.',
        solution:
          'Compte à rebours synchronisé avec la date limite de livraison garantie et packs cadeaux clairs.',
      },
    ],
    results: [
      { value: '3.2x', label: 'Retour sur campagne' },
      { value: '38%', label: 'Taux de clic e-mail' },
      { value: '4 jours', label: 'Livraison express' },
    ],
    imageUrl: FUNNEL_VALENTIN_IMG,
    liveUrl: 'https://carlfunnel.vercel.app/',
    featured: true,
  },
  {
    id: 'proj-site-universitaire',
    serviceSlug: 'developpement-web',
    serviceLabel: 'Développement web',
    subCategory: 'Sites vitrines',
    title: 'Portail web institutionnel — ISGG',
    summary:
      "Site officiel de l'Institut Supérieur de Génie Civil et de Gestion : navigation claire, espace étudiants & professeurs et inscriptions en ligne.",
    description:
      "Développement d'un portail web structuré permettant aux étudiants de consulter les filières, bourses, actualités et démarches administratives depuis mobile comme desktop avec un temps de chargement optimal.",
    client: 'ISGG · Institution académique',
    date: 'Décembre 2024',
    duration: '12 jours',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    challenges: [
      {
        challenge: "Grand volume d'informations académiques souvent difficile à naviguer sur smartphone.",
        solution:
          'Menus hiérarchisés par profil utilisateur (Inscription, Vie Estudiantine, Espace Étudiants, Professeurs) et fiches programmes synthétiques.',
      },
    ],
    results: [
      { value: '98/100', label: 'Score Performance' },
      { value: '< 1.2s', label: 'Chargement initial' },
      { value: '100%', label: 'Responsive mobile' },
    ],
    imageUrl: ISGG_SITE_IMG,
    liveUrl: 'https://carlfunnel.vercel.app/',
    featured: true,
  },
  {
    id: 'proj-site-ecommerce',
    serviceSlug: 'developpement-web',
    serviceLabel: 'Développement web',
    subCategory: 'Sites e-commerce',
    title: 'Boutique en ligne & catalogue produits',
    summary:
      "Pages produits optimisées, parcours de commande simplifié et interface rassurante adaptée au paiement local.",
    description:
      "Création d'une vitrine e-commerce complète avec filtres dynamiques par catégorie, fiches produits détaillées et intégration de commande directe par WhatsApp et Mobile Money.",
    client: 'Commerçant Cotonou',
    date: 'Janvier 2025',
    duration: '14 jours',
    technologies: ['React', 'TypeScript', 'PHP / MySQL', 'Tailwind CSS'],
    challenges: [
      {
        challenge: 'Réduire les frictions au moment du paiement pour les clients locaux.',
        solution:
          'Ajout d’un tunnel de commande rapide compatible Mobile Money et confirmation instantanée WhatsApp.',
      },
    ],
    results: [
      { value: '+64%', label: 'Paniers finalisés' },
      { value: '14 jours', label: 'Mise en ligne' },
      { value: '24/7', label: 'Catalogue disponible' },
    ],
    imageUrl: ECOMMERCE_IMG,
    featured: false,
  },
  {
    id: 'proj-branding-logos',
    serviceSlug: 'design-ia',
    serviceLabel: 'Design & IA',
    subCategory: 'Logos & Branding de marque',
    title: 'Logos & Branding d’identité de marque',
    summary:
      'Conception de logos mémorables, déclinaisons vectorielles et mini-charte graphique (couleurs, typographies) pour poser une image de marque crédible.',
    description:
      'Création complète de votre identité de marque : recherche de concept, dessin du logo principal et de ses variantes (icône, version claire/sombre), définition de la palette de couleurs, choix typographique et livrables prêts pour le web comme pour l’impression.',
    client: 'Entreprises & Marques personnelles',
    date: '2025',
    duration: '5 jours',
    technologies: ['Figma', 'Photoshop', 'Branding', 'Charte graphique'],
    challenges: [
      {
        challenge: 'Créer un logo simple et distinctif qui reste lisible en tout petit (avatar mobile) comme en grand format.',
        solution:
          'Système de logo principal + symbole simplifié avec contrastes nets et déclinaisons sur fond clair et sombre.',
      },
    ],
    results: [
      { value: 'Logo + Variantes', label: 'Formats vectoriel & PNG' },
      { value: 'Charte PDF', label: 'Couleurs & typographies' },
      { value: 'Print & Web', label: 'Prêt tous supports' },
    ],
    imageUrl: DESIGN_AI_IMG,
    gallery: [DESIGN_AI_IMG, WORKSPACE_IMG],
    featured: true,
  },
  {
    id: 'proj-social-identite',
    serviceSlug: 'design-ia',
    serviceLabel: 'Design & IA',
    subCategory: 'Profils Réseaux & Bannières',
    title: 'Habillage Profils Réseaux & Bannières (Social Media Branding)',
    summary:
      'Création professionnelle de photo de profil et bannière assortie pour crédibiliser vos comptes LinkedIn, Facebook, YouTube, Instagram et WhatsApp Business.',
    description:
      'Refonte et optimisation visuelle complète de vos profils sur les réseaux sociaux : portrait ou photo de profil harmonisée, bannière d’en-tête sur mesure mettant en avant votre promesse et appel à l’action, plus cohérence graphique entre tous vos comptes.',
    client: 'Entrepreneurs, Coachs & Créateurs',
    date: '2025',
    duration: '3 jours',
    technologies: ['Photoshop', 'Canva', 'Figma', 'Social Media Branding'],
    challenges: [
      {
        challenge: 'Donner une image professionnelle immédiate dès la première seconde sur LinkedIn, Facebook ou YouTube.',
        solution:
          'Habillage coordonné photo de profil + bannière lisible sur mobile comme sur ordinateur avec message clair.',
      },
    ],
    results: [
      { value: 'Profil + Bannière', label: 'Habillage complet coordonné' },
      { value: 'Multi-formats', label: 'LinkedIn · Facebook · YouTube' },
      { value: 'Mobile & PC', label: 'Zones de sécurité respectées' },
    ],
    imageUrl: WORKSPACE_IMG,
    gallery: [WORKSPACE_IMG, DESIGN_AI_IMG],
    featured: true,
  },
  {
    id: 'proj-affiches-promo',
    serviceSlug: 'design-ia',
    serviceLabel: 'Design & IA',
    subCategory: 'Affiches publicitaires & promo',
    title: 'Affiches publicitaires & campagnes promotionnelles',
    summary:
      'Création d’affiches commerciales, flyers événementiels et visuels promotionnels haute lisibilité pour convertir sur WhatsApp et Meta Ads.',
    description:
      'Conception d’affiches publicitaires et promotionnelles avec hiérarchie typographique claire, mise en valeur de l’offre et déclinaison aux formats WhatsApp Status, Instagram, Facebook et impression.',
    client: 'Commerces, Formateurs & Événements',
    date: '2025',
    duration: '48h',
    technologies: ['Photoshop', 'Canva', 'Direction artistique'],
    challenges: [
      {
        challenge: 'Rendre une offre dense lisible en moins de 3 secondes sur un fil d’actualité mobile.',
        solution:
          'Contraste typographique fort, point focal unique et appel à l’action direct.',
      },
    ],
    results: [
      { value: 'Print & Web', label: 'Formats Ads & WhatsApp' },
      { value: '48h', label: 'Délai moyen de création' },
      { value: 'Haute lisibilité', label: 'Hiérarchie orientée clic' },
    ],
    imageUrl: DESIGN_AI_IMG,
    gallery: [DESIGN_AI_IMG, FUNNEL_COACH_IMG],
    featured: true,
  },
  {
    id: 'proj-affiches-ia',
    serviceSlug: 'design-ia',
    serviceLabel: 'Design & IA',
    subCategory: 'Shooting Photo IA',
    title: 'Shooting Photo IA & portraits professionnels',
    summary:
      'Photos professionnelles de dirigeants, créateurs et packshots produits générés par IA et retouchés avec rendu studio réaliste.',
    description:
      'Production de shootings photo professionnels assistés par IA générative puis finalisés sous Photoshop : éclairage studio maîtrisé, respect fidèle des traits du visage et mise en scène produit premium.',
    client: 'Dirigeants, Coachs & Boutiques en ligne',
    date: '2025',
    duration: '3 jours',
    technologies: ['IA Générative', 'Photoshop', 'Retouche Studio'],
    challenges: [
      {
        challenge: 'Obtenir des photos corporate dignes d’un studio photo sans logistique lourde.',
        solution:
          'Pipeline IA calibré avec préservation de l’identité réelle et étalonnage colorimétrique manuel.',
      },
    ],
    results: [
      { value: 'Rendu Studio', label: 'Portraits & packshots HD' },
      { value: 'Fidélité', label: 'Respect des traits réels' },
      { value: '72h', label: 'Livraison retouchée' },
    ],
    imageUrl: DESIGN_AI_IMG,
    gallery: [DESIGN_AI_IMG, HERO_PORTRAIT_IMG],
    featured: true,
  },
  {
    id: 'proj-ui-mobile',
    serviceSlug: 'design-ia',
    serviceLabel: 'Design & IA',
    subCategory: 'UI/UX Design',
    title: 'Interface UI/UX web & application mobile',
    summary:
      "Maquettage complet d'interfaces web et mobiles ergonomiques sur Figma avec système de composants réutilisables.",
    description:
      "Design d'interface centré sur la clarté des parcours utilisateurs : onboarding fluide, tableau de bord personnel et écrans d'action optimisés pour la navigation mobile et desktop.",
    client: 'Porteurs de projets & Entreprises',
    date: '2025',
    duration: '7 jours',
    technologies: ['Figma', 'UI/UX', 'Design System'],
    challenges: [
      {
        challenge: 'Simplifier un parcours métier complexe sur un petit écran mobile.',
        solution:
          'Découpage en étapes progressives claires avec indicateur visuel et validation immédiate.',
      },
    ],
    results: [
      { value: 'UI / UX', label: 'Maquette interactive Figma' },
      { value: 'Design System', label: 'Composants réutilisables' },
      { value: 'Prêt à coder', label: 'Handoff développeur propre' },
    ],
    imageUrl: WORKSPACE_IMG,
    gallery: [WORKSPACE_IMG, ECOMMERCE_IMG],
    featured: false,
  },
  {
    id: 'proj-maintenance-parc',
    serviceSlug: 'maintenance',
    serviceLabel: 'Maintenance & support informatique',
    title: 'Diagnostic, remise à neuf & sécurisation PC',
    summary:
      "Remise en état complète de postes professionnels : diagnostic matériel, sauvegarde, réinstallation propre et réseau.",
    description:
      "Intervention complète sur plusieurs ordinateurs portables professionnels ralentis : sauvegarde sécurisée des données, nettoyage interne, optimisation SSD/RAM, installation système propre et sécurisation des accès.",
    client: 'Cabinet & Indépendants — Cotonou',
    date: 'Janvier 2025',
    duration: '48h',
    technologies: ['Windows', 'Linux', 'Réseaux', 'Récupération données'],
    challenges: [
      {
        challenge: 'Postes bloqués avec risque de perte de fichiers comptables critiques.',
        solution:
          'Extraction secteur par secteur des données avant remise à zéro système et mise en place de sauvegardes.',
      },
    ],
    results: [
      { value: '100%', label: 'Données préservées' },
      { value: '3x', label: 'Rapidité au démarrage' },
      { value: '48h', label: 'Intervention bouclée' },
    ],
    imageUrl: MAINTENANCE_IMG,
    featured: true,
  },
  {
    id: 'proj-app-mobile',
    serviceSlug: 'applications-mobiles',
    serviceLabel: 'Applications Mobiles',
    subCategory: 'Application Android & iOS',
    title: 'Application mobile de réservation & suivi client',
    summary:
      'Application mobile fluide permettant aux clients de réserver un service, suivre leurs commandes en direct et recevoir des notifications instantanées.',
    description:
      "Développement d'une application mobile multiplateforme avec authentification rapide, prise de rendez-vous en 3 clics, tableau de bord prestataire et notifications de rappel automatisées.",
    client: 'Entreprise de services — Cotonou',
    date: 'Mars 2025',
    duration: '18 jours',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'UI Mobile'],
    challenges: [
      {
        challenge: 'Garantir une navigation fluide même sur des smartphones d’entrée de gamme et connexion 3G.',
        solution:
          'Mise en cache locale des données clés, images compressées et écrans épurés sans chargement bloquant.',
      },
    ],
    results: [
      { value: '< 1s', label: 'Ouverture écran' },
      { value: 'Android & iOS', label: 'Base unique' },
      { value: '100%', label: 'Sync temps réel' },
    ],
    imageUrl: WORKSPACE_IMG,
    featured: true,
  },
  {
    id: 'proj-seo',
    serviceSlug: 'seo-referencement',
    serviceLabel: 'SEO & Référencement',
    subCategory: 'SEO Technique & Vitesse',
    title: 'Audit SEO, indexation Google & accélération mobile',
    summary:
      'Optimisation complète d’un site vitrine et portfolio : balisage sémantique, sitemap XML, aperçus OpenGraph 1200×630 et réduction du poids des médias de plus de 90%.',
    description:
      "Intervention complète sur l'architecture SEO et la performance mobile : structuration des balises Title/Meta uniques par page, génération du sitemap.xml et du robots.txt, ajout des données structurées Schema.org, création de visuels OpenGraph pour WhatsApp/LinkedIn et compression avancée des images sans perte de netteté.",
    client: 'Entreprises & créateurs francophones',
    date: 'Mars 2025',
    duration: '4 jours',
    technologies: ['SEO Technique', 'Search Console', 'Schema.org', 'OpenGraph'],
    challenges: [
      {
        challenge:
          'Site invisible sur Google, aperçus cassés lors du partage sur WhatsApp et chargement lent sur mobile 3G/4G.',
        solution:
          'Déploiement d’un sitemap XML indexable, balises OpenGraph dédiées, compression d’images x20 et préchargement du héros.',
      },
    ],
    results: [
      { value: '-92%', label: 'Poids des images' },
      { value: '100%', label: 'Pages indexables' },
      { value: '4 jours', label: 'Optimisation livrée' },
    ],
    imageUrl: ECOMMERCE_IMG,
    featured: true,
  },
];

export const DEFAULT_OFFERS: OfferItem[] = [
  // Développement web
  {
    id: 'off-web-starter',
    category: 'web',
    tier: 'Starter',
    title: 'Site vitrine',
    price: '100 000',
    currency: 'FCFA',
    description: 'Idéal pour démarrer votre présence en ligne avec un site simple et professionnel.',
    features: [
      { label: '3 à 5 pages structurées', included: true },
      { label: 'Design responsive mobile & desktop', included: true },
      { label: 'Formulaire de contact fonctionnel', included: true },
      { label: 'Optimisation SEO basique', included: true },
      { label: 'Délai : 7 jours · 2 révisions', included: true },
      { label: 'Animations avancées', included: false },
      { label: 'Blog intégré', included: false },
    ],
    popular: false,
    order: 1,
  },
  {
    id: 'off-web-pro',
    category: 'web',
    tier: 'Pro',
    title: 'Site complet',
    price: '200 000',
    currency: 'FCFA',
    description: 'Un site web complet et performant avec toutes les fonctionnalités pour votre business.',
    features: [
      { label: '5 à 10 pages sur mesure', included: true },
      { label: 'Design premium responsive', included: true },
      { label: 'Animations fluides & mode clair/sombre', included: true },
      { label: 'SEO optimisé pour Google', included: true },
      { label: 'Délai : 14 jours · 5 révisions', included: true },
      { label: "Formation à l'utilisation incluse", included: true },
    ],
    popular: true,
    order: 2,
  },
  {
    id: 'off-web-premium',
    category: 'web',
    tier: 'Premium',
    title: 'Site sur mesure',
    price: 'Sur devis',
    currency: '',
    description: 'Solution complète avec base de données, espace membre et tableau de bord administrateur.',
    features: [
      { label: 'Pages illimitées & architecture évolutive', included: true },
      { label: 'Design 100% personnalisé', included: true },
      { label: 'Base de données & Espace membre', included: true },
      { label: 'Tableau de bord admin complet', included: true },
      { label: 'Révisions illimitées', included: true },
      { label: 'Maintenance incluse 1 mois', included: true },
    ],
    popular: false,
    order: 3,
  },
  // Tunnels de vente
  {
    id: 'off-tunnel-starter',
    category: 'tunnel',
    tier: 'Starter',
    title: 'Page de capture',
    price: '50 000',
    currency: 'FCFA',
    description: 'Une page de capture ciblée pour collecter des leads qualifiés et bâtir votre liste e-mail.',
    features: [
      { label: '1 page de capture optimisée', included: true },
      { label: 'Formulaire opt-in connecté', included: true },
      { label: 'Design responsive', included: true },
      { label: 'Délai : 3 jours · 2 révisions', included: true },
      { label: 'Copywriting vendeur inclus', included: false },
      { label: 'Page de remerciement', included: false },
    ],
    popular: false,
    order: 1,
  },
  {
    id: 'off-tunnel-pro',
    category: 'tunnel',
    tier: 'Pro',
    title: 'Tunnel complet',
    price: '150 000',
    currency: 'FCFA',
    description: 'Tunnel de vente complet optimisé pour convertir vos visiteurs en clients payants.',
    features: [
      { label: 'Page de vente + Capture + Remerciement', included: true },
      { label: 'Copywriting orienté conversion inclus', included: true },
      { label: 'Intégration paiement', included: true },
      { label: 'Délai : 7 jours · 5 révisions', included: true },
      { label: 'Prise en main Systeme.io', included: true },
    ],
    popular: true,
    order: 2,
  },
  {
    id: 'off-tunnel-premium',
    category: 'tunnel',
    tier: 'Premium',
    title: 'Tunnel webinaire',
    price: '250 000',
    currency: 'FCFA',
    description: 'Tunnel webinaire ou lancement de formation complet avec séquences e-mail automatisées.',
    features: [
      { label: "Page d'inscription webinaire + Vente", included: true },
      { label: 'Séquence de 5 e-mails automatisés', included: true },
      { label: 'Page de confirmation dédiée', included: true },
      { label: 'Copywriting complet', included: true },
      { label: 'Délai : 14 jours · Suivi 30 jours', included: true },
    ],
    popular: false,
    order: 3,
  },
  // Design + IA
  {
    id: 'off-design-starter',
    category: 'design',
    tier: 'Starter',
    title: 'Pack Réseaux & Affiches',
    price: '30 000',
    currency: 'FCFA',
    description: 'Habillage de profil réseaux sociaux (photo de profil + bannière) ou pack d’affiches promo prêtes à publier.',
    features: [
      { label: 'Habillage profil (photo de profil + bannière) ou 5 affiches', included: true },
      { label: 'Formats adaptés LinkedIn, Facebook & Instagram', included: true },
      { label: 'Délai : 2 à 3 jours · 2 révisions', included: true },
      { label: 'Shooting IA inclus', included: false },
      { label: 'Logo & identité visuelle complète', included: false },
    ],
    popular: false,
    order: 1,
  },
  {
    id: 'off-design-pro',
    category: 'design',
    tier: 'Pro',
    title: 'Shooting IA Pro',
    price: '60 000',
    currency: 'FCFA',
    description: 'Photos et portraits professionnels générés par IA pour valoriser votre image de marque.',
    features: [
      { label: '10 photos IA haute définition', included: true },
      { label: 'Portraits professionnels & produits', included: true },
      { label: 'Arrière-plans personnalisés', included: true },
      { label: 'Délai : 3 jours · 5 révisions', included: true },
      { label: "Droits d'utilisation inclus", included: true },
    ],
    popular: true,
    order: 2,
  },
  {
    id: 'off-design-premium',
    category: 'design',
    tier: 'Premium',
    title: 'Branding & Identité complète',
    price: '100 000',
    currency: 'FCFA',
    description: 'Logo sur mesure, charte graphique, habillage profils réseaux sociaux et visuels IA.',
    features: [
      { label: 'Logo principal + variantes vectorielles', included: true },
      { label: 'Palette de couleurs & typographie', included: true },
      { label: 'Habillage profils réseaux (photo de profil + bannière)', included: true },
      { label: 'Visuels réseaux + Shooting IA inclus', included: true },
      { label: 'Guide de marque PDF · Révisions incluses', included: true },
    ],
    popular: false,
    order: 3,
  },
  // Formations & Produits
  {
    id: 'off-form-pack',
    category: 'formations',
    tier: 'Ebook',
    title: 'Start Business Pack',
    price: '5 000',
    currency: 'FCFA',
    description: "Le guide complet pour lancer et développer votre business en ligne depuis l'Afrique.",
    features: [
      { label: 'Stratégie business complète', included: true },
      { label: "Plan d'action étape par étape", included: true },
      { label: 'Outils et ressources sélectionnés', included: true },
      { label: 'Accès immédiat PDF · Mises à jour offertes', included: true },
    ],
    popular: true,
    order: 1,
  },
  {
    id: 'off-form-funnel',
    category: 'formations',
    tier: 'Ebook',
    title: 'Guide du Funnel Builder',
    price: 'Bientôt',
    currency: '',
    description: 'Apprenez à bâtir des tunnels de vente qui convertissent sur Systeme.io.',
    features: [
      { label: '50+ pages de méthodologie', included: true },
      { label: 'Exemples concrets & templates inclus', included: true },
      { label: 'Accès immédiat PDF', included: true },
    ],
    popular: false,
    order: 2,
  },
  {
    id: 'off-form-dev',
    category: 'formations',
    tier: 'Formation',
    title: 'Formation Dev Web Débutant',
    price: 'Bientôt',
    currency: '',
    description: 'Formation pratique pour apprendre le développement web de zéro jusqu’au déploiement.',
    features: [
      { label: 'HTML, CSS, JavaScript & projets réels', included: true },
      { label: 'Accès à vie & communauté privée', included: true },
      { label: 'Certificat de fin de parcours', included: true },
    ],
    popular: false,
    order: 3,
  },
];

export const DEFAULT_ARTICLES: ArticleItem[] = [
  {
    id: 'art-tunnel-2025',
    title: 'Comment créer un tunnel de vente qui convertit en 2025',
    category: 'Marketing',
    excerpt:
      "Découvrez les éléments essentiels d'un tunnel de vente performant adapté au marché africain. De la page de capture à la page de vente, étape par étape.",
    content: `Un tunnel de vente (ou funnel) est un parcours structuré qui guide votre visiteur depuis sa première découverte jusqu'à l'achat. C'est un système automatisé qui travaille pour vous 24h/24.

Sur le marché africain francophone, beaucoup d'entrepreneurs négligent cet outil puissant. Pourtant, un bon tunnel peut multiplier vos ventes par 3 ou 4 sans augmenter votre budget publicitaire.

## Les 4 étapes essentielles

1. **La page de capture (opt-in)** : C'est la première page que voit votre visiteur. Son seul objectif est de collecter l'adresse email en échange d'un contenu gratuit (ebook, checklist, webinaire). Une bonne page de capture vise 30% à 50% de conversion.

2. **La page de remerciement** : Souvent négligée, c'est une opportunité directe pour proposer une offre d'entrée à prix doux ou rediriger vers votre canal WhatsApp.

3. **La page de vente** : Le cœur de votre tunnel. Elle identifie clairement le problème de votre cible, présente votre solution, aligne des preuves sociales concrètes, pose une urgence sincère et répète un appel à l'action clair.

4. **La séquence email automatisée** : Prévoyez 5 à 7 messages sur 7 jours pour installer la confiance, répondre aux objections et déclencher la décision d'achat.

## Les erreurs à éviter

- Un message trop vague : votre promesse doit être ultra-spécifique.
- Trop d'étapes inutiles : chaque clic supplémentaire fait perdre des prospects.
- Pas de suivi : la majorité des ventes interviennent après le 5e point de contact.

Pour démarrer rapidement, Systeme.io permet de combiner pages de capture, pages de vente et séquences automatisées au même endroit.`,
    date: '15 Jan 2025',
    readTime: '5 min',
    imageUrl: FUNNEL_IMG,
    featured: true,
    published: true,
  },
  {
    id: 'art-erreurs-site-web',
    title: '5 erreurs à éviter lors de la création de votre site web',
    category: 'Dev web',
    excerpt:
      'Les erreurs les plus fréquentes qui font fuir vos visiteurs dès les premières secondes et comment les corriger simplement.',
    content: `Votre site web est souvent le premier point de contact entre votre entreprise et un futur client. Quelques erreurs courantes suffisent pourtant à freiner vos demandes de devis.

## 1. Ignorer la vitesse sur mobile
Plus de 80% du trafic francophone passe par smartphone sur des connexions parfois variables. Compressez vos images et limitez les scripts inutiles.

## 2. Une promesse floue au-dessus de la ligne de flottaison
En moins de 5 secondes, le visiteur doit comprendre ce que vous faites, pour qui, et quel bouton cliquer.

## 3. Cacher les moyens de contact
Proposez toujours un formulaire simple couplé à un accès WhatsApp direct et une adresse e-mail visible.

## 4. Négliger le contraste et la lisibilité
Évitez les polices minuscules ou les textes gris clair sur fond blanc : privilégiez une hiérarchie typographique nette.

## 5. Ne pas mesurer les visites
Sans suivi analytique minimal, impossible de savoir quelles pages attirent réellement vos clients.`,
    date: '22 Jan 2025',
    readTime: '7 min',
    imageUrl: ECOMMERCE_IMG,
    featured: false,
    published: true,
  },
  {
    id: 'art-figma-debutants',
    title: 'Figma pour débutants : créer sa première interface en 1h',
    category: 'Design',
    excerpt:
      'Guide pratique pour prendre en main Figma, poser une grille propre et prototyper votre première maquette web.',
    content: `Figma s'est imposé comme l'outil de référence pour concevoir des interfaces web et mobiles avant de passer au code.

## Poser de bonnes bases dès le départ
Commencez par créer une Frame Desktop (1440px) et une grille de 12 colonnes avec des marges latérales généreuses.

## Utiliser l'Auto Layout
L'Auto Layout fonctionne comme Flexbox en CSS : il garantit des espacements réguliers lorsque vos textes s'allongent ou se réduisent.

## Créer des styles réutilisables
Définissez vos 2 polices principales et votre règle 60-30-10 pour les couleurs dès la première page afin de garder une cohérence irréprochable.`,
    date: '5 Fév 2025',
    readTime: '6 min',
    imageUrl: WORKSPACE_IMG,
    featured: false,
    published: true,
  },
  {
    id: 'art-maintenance-pc-lent',
    title: 'Ordinateur lent ? Les vérifications avant d’appeler un technicien',
    category: 'Maintenance',
    excerpt:
      'Les réflexes simples pour diagnostiquer une lenteur matérielle ou logicielle et protéger vos données critiques.',
    content: `Avant de formater votre machine ou d'investir dans un nouvel ordinateur, quelques vérifications rapides permettent souvent d'identifier l'origine exacte du ralentissement.

## 1. Vérifier l'espace disque disponible
Un disque SSD rempli à plus de 90% perd fortement en réactivité. Gardez toujours au moins 15 à 20 Go libres.

## 2. Contrôler les programmes au démarrage
Dans le Gestionnaire des tâches, désactivez les applications inutiles qui monopolisent la RAM dès l'allumage.

## 3. Surveiller la température et le disque dur mécanique
Si votre PC chauffe anormalement ou utilise encore un ancien disque dur HDD, le passage à un SSD et un nettoyage thermique transforment littéralement ses performances.`,
    date: '10 Fév 2025',
    readTime: '4 min',
    imageUrl: MAINTENANCE_IMG,
    featured: false,
    published: true,
  },
  {
    id: 'art-clients-freelance',
    title: 'Comment trouver ses premiers clients en freelance en Afrique',
    category: 'Business',
    excerpt:
      'Stratégies concrètes et éthiques pour décrocher vos premières missions web ou design et fidéliser vos clients.',
    content: `Décrocher ses premiers contrats en freelance repose moins sur la chance que sur la clarté de votre offre et la régularité de votre démarche.

## Soigner 3 études de cas concrètes
Un client achète un résultat, pas uniquement une liste de langages. Montrez le problème initial, votre solution et l'impact obtenu.

## Rendre la prise de contact sans friction
Proposez un premier échange gratuit de 15 minutes et annoncez des fourchettes tarifaires transparentes pour rassurer vos prospects.`,
    date: '12 Fév 2025',
    readTime: '5 min',
    imageUrl: DESIGN_AI_IMG,
    featured: false,
    published: true,
  },
];

export const DEFAULT_TIMELINE: TimelineEntry[] = [
  {
    period: '2023 – Aujourd’hui',
    title: 'Développement web, Funnels & Design IA',
    institution: 'Pratique & Projets clients · Freelance',
    description:
      'Création de sites web modernes, tunnels de vente Systeme.io à forte conversion, identités graphiques et visuels IA pour entreprises, formateurs et coachs.',
  },
  {
    period: '2024',
    title: 'Certificat Réseau & Sécurité',
    institution: 'ADE Technology · Formation technique',
    description:
      'Fondamentaux des réseaux informatiques, diagnostic matériel/logiciel, maintenance avancée et bonnes pratiques de cybersécurité.',
  },
  {
    period: '2023 – Aujourd’hui',
    title: 'Faculté FLASH — Département Anglais',
    institution: 'Université · Études supérieures',
    description:
      'Formation universitaire enrichissant ma communication internationale bilingue, ma rédaction technique et ma veille technologique continue.',
  },
  {
    period: '2020 – 2023',
    title: 'Baccalauréat Scientifique',
    institution: 'CEG Les Cocotiers · Série scientifique',
    description:
      'Formation scientifique solide, base de la rigueur analytique, des mathématiques appliquées et de la résolution de problèmes.',
  },
];

export const DEFAULT_FAQ: FaqEntry[] = [
  {
    question: 'Combien de temps faut-il pour créer un tunnel de vente ?',
    answer:
      'En moyenne, 5 à 10 jours selon la complexité et le nombre de séquences e-mails. Nous établissons un calendrier précis dès notre premier échange.',
  },
  {
    question: 'Faites-vous aussi la rédaction des textes (copywriting) ?',
    answer:
      'Oui. Je vous accompagne sur la structuration persuasive et la rédaction des textes, ou j’optimise vos contenus existants pour maximiser la conversion.',
  },
  {
    question: 'Quels sont vos tarifs ?',
    answer:
      'Les tarifs sont adaptés aux entrepreneurs francophones : pages de capture dès 50 000 FCFA, sites vitrines dès 100 000 FCFA et tunnels complets dès 150 000 FCFA.',
  },
  {
    question: 'Puis-je modifier mon site ou mes projets après livraison ?',
    answer:
      'Absolument. Vous disposez d’une interface Admin dédiée pour mettre à jour vos projets, offres et articles sans toucher au code, avec une formation prise en main incluse.',
  },
  {
    question: 'Comment se déroule le paiement ?',
    answer:
      '50% à la commande et 50% à la livraison finale, par Mobile Money, Wave ou virement bancaire selon votre préférence.',
  },
];
