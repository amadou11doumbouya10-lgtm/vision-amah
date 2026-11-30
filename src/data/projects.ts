// Source unique des projets de Vision Amah : accueil (produits phares, chiffres),
// /produits, /produits/[slug], /labo et /realisations la lisent. Aucun projet
// n'est codé en dur ailleurs. Règle d'or : on n'affiche que ce qui existe
// vraiment. Chaque statut porte « // À VÉRIFIER » tant que Vision Amah ne l'a
// pas confirmé.

export type Statut = "en-ligne" | "beta" | "prototype" | "en-conception";
export type Pole = "digital-services" | "software" | "ai" | "labs";
export type TypeProjet = "produit" | "client" | "outil-interne" | "open-source";

export const STATUTS: Record<Statut, string> = {
  "en-ligne": "En ligne",
  beta: "Bêta",
  prototype: "Prototype",
  "en-conception": "En conception",
};

export type Apercu = {
  // « navigateur » : barre d'adresse avec l'URL réelle ; « fenetre » : capture
  // qui a déjà sa barre de titre ; « document » : fichier produit par l'outil.
  cadre: "navigateur" | "fenetre" | "document";
  adresse?: string;
  fichier?: { chemin: string; lignes: string[] };
};

export type Project = {
  slug: string;
  name: string;
  pole: Pole;
  status: Statut;
  type: TypeProjet;
  /** Une phrase, affichée sur les cartes. */
  tagline: string;
  /** Le problème réel que le projet résout. */
  problem: string;
  description: string;
  url?: string;
  urlLabel?: string;
  repoHref?: string;
  /** Nom du client, pour un projet client. */
  client?: string;
  featured?: boolean;
  /** false : fiche préparée mais affichée nulle part. */
  visible?: boolean;
  /** Projet réalisé avant la création de Vision Amah (fin 2025), en binôme. */
  avantVisionAmah?: boolean;
  /** Carte seule, sans page /produits/[slug] (Amah Core). */
  sansFiche?: boolean;
  stack: string[];
  features?: string[];
  pages?: { name: string; description: string }[];
  architecture?: string;
  image?: string;
  video?: string;
  fit?: "contain" | "cover";
  apercu?: Apercu;
  // Anciens champs, lus par les pages remplacées pendant la refonte.
  tag: string;
  summary: string;
};

export const projects: Project[] = [
  // ── Amah Digital Services : projets clients ──────────────────────────────
  {
    slug: "mecef-et-fils",
    name: "MECEF ET FILS",
    pole: "digital-services",
    status: "en-ligne", // À VÉRIFIER
    type: "client",
    client: "MECEF ET FILS",
    tagline: "Le site vitrine d'une entreprise de BTP de Siguiri, avec sa vidéo de présentation.",
    problem:
      "MECEF ET FILS avait besoin d'un site pour présenter ses chantiers, son matériel et ses références aux institutions comme aux clients privés.",
    tag: "Site vitrine",
    summary:
      "Site vitrine de MECEF ET FILS, entreprise guinéenne de BTP basée à Siguiri : pôles d'activité, chantiers de référence, matériel et carte interactive. Projet client, en ligne, avec la vidéo de présentation de l'entreprise.",
    description:
      "MECEF ET FILS est une entreprise guinéenne de bâtiment et travaux publics, ancrée à Siguiri et active en Haute Guinée et à Conakry. Vision Amah a conçu et développé son site vitrine : présentation de l'entreprise, une page par pôle d'activité, chantiers de référence filtrables, parc de matériel, partenaires et actualités du chantier du Lot 10 (AGEROUTE, Siguiri). Le site reprend les couleurs du logo du client et montre ses vraies photos de chantier. Il est pensé pour le téléphone et pour le référencement local (Siguiri, Haute Guinée, Conakry). Vision Amah a aussi réalisé la vidéo de présentation de l'entreprise.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet", "Vercel"],
    features: [
      "Accueil avec carrousel des vraies photos de chantier et chiffres clés de l'entreprise",
      "Une page par pôle d'activité : construction et travaux publics, aménagement, équipements et fourniture, prestations diverses",
      "Réalisations filtrables par catégorie, avec la galerie photo du chantier du Lot 10 (AGEROUTE, Siguiri)",
      "Pages Matériel, Partenariats et Actualités du chantier",
      "Carte interactive Leaflet des implantations (Siguiri et Conakry), sans clé d'API",
      "Référencement local : titres par ville, plan du site, données structurées",
      "Vidéo de présentation de l'entreprise, réalisée par Vision Amah",
    ],
    url: "https://mecef-site.vercel.app",
    urlLabel: "Voir le site",
    image: "/projects/mecef-et-fils.jpg",
  },
  {
    slug: "slameurs-de-la-nation",
    name: "Les Slameurs de la Nation",
    pole: "digital-services",
    status: "en-ligne", // À VÉRIFIER
    type: "client",
    client: "Les Slameurs de la Nation",
    tagline: "Le site du collectif de slam, de théâtre et de poésie de Tombolia, à Conakry.",
    problem:
      "Le collectif avait besoin d'une adresse en ligne pour annoncer la 2ᵉ édition de sa soirée et trouver des partenaires.",
    tag: "Site et plateforme",
    summary:
      "Site du collectif de slam, de théâtre et de poésie de Tombolia (Conakry), en ligne depuis la 2ᵉ édition de leur soirée. La plateforme complète est en développement, dans le cadre d'un partenariat.",
    description:
      "Les Slameurs de la Nation est une structure culturelle et artistique de Tombolia, à Conakry, qui rassemble quinze membres autour du slam, du théâtre, de la poésie, de l'éducation et des arts. Vision Amah est à la fois son prestataire et son partenaire technologique. Première étape : un site de présentation, en ligne depuis le 17 novembre 2026, qui présente le collectif, ses activités et ses besoins, avec un appel aux partenaires. Il a annoncé la 2ᵉ édition de leur soirée, le 28 novembre 2026, et renvoie depuis vers les photos de l'événement. Il est pensé pour le téléphone et les connexions lentes. La plateforme complète est en développement (voir la fiche Plateforme Slameurs).",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    features: [
      "Site de présentation : accueil, page du collectif, page « Nous soutenir » pour les partenaires",
      "Avant la soirée : annonce de l'événement et réservation sur la billetterie Keevent ; depuis : lien vers les photos de la soirée",
      "Pensé pour le téléphone et les connexions lentes, avec une barre de navigation en bas de l'écran sur mobile",
    ],
    url: "https://slameurs-de-la-nation.vercel.app",
    urlLabel: "Voir le site",
    image: "/projects/slameurs-de-la-nation-soutenir.jpg",
    fit: "contain",
  },

  // ── Amah Software ────────────────────────────────────────────────────────
  {
    slug: "marchepilot-ai",
    name: "MarchéPilot AI",
    pole: "software",
    status: "prototype", // À VÉRIFIER
    type: "produit",
    featured: true,
    tagline: "L'assistant des PME guinéennes qui répondent aux marchés publics.",
    problem:
      "Un dossier d'appel d'offres peut être rejeté pour une seule pièce oubliée ou expirée : les PME ont du mal à lire les DAO, à repérer les exigences et à suivre les dates limites.",
    tag: "Marchés publics",
    summary:
      "Assistant des PME qui soumissionnent aux marchés publics guinéens : repérer les appels d'offres, comprendre chaque DAO et préparer les pièces. Prototype en développement.",
    description:
      "MarchéPilot AI aidera les PME qui soumissionnent aux marchés publics guinéens (BTP, fournitures, équipement, services) à repérer les appels d'offres qui les concernent, puis à transformer chaque dossier d'appel d'offres (DAO) en plan de travail concret, avec la page source de chaque exigence. Il ne remplace pas TELEMO, la plateforme officielle de dépôt des offres en Guinée : il aide à comprendre et à préparer avant le dépôt. Le prototype est en développement : la maquette des écrans est validée et la base est construite (comptes, entreprises, suivi des dossiers, envoi sécurisé des PDF). Le moteur d'analyse des DAO est la prochaine étape.",
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
    features: [
      "Maquette des écrans validée : veille des appels d'offres, analyse d'un DAO, soumissions, documents, bureau",
      "Comptes créés par Vision Amah ; une même personne peut suivre plusieurs entreprises",
      "Envoi privé des PDF de DAO, vérifiés côté serveur",
      "Données isolées entre entreprises (règles de sécurité dans Postgres)",
      "Prochaine étape : le moteur d'analyse des DAO, avec la page source de chaque exigence",
    ],
  },
  {
    slug: "campusmarket",
    name: "CampusMarket Guinée",
    pole: "software",
    status: "beta", // À VÉRIFIER
    type: "produit",
    featured: true,
    tagline: "La marketplace des étudiants et des petits vendeurs de Conakry.",
    problem:
      "Les étudiants et les petits vendeurs de Conakry n'ont pas d'endroit commun où montrer leurs produits et être contactés.",
    tag: "Marketplace",
    summary:
      "Marketplace des étudiants et des petits vendeurs de Conakry : catalogue sans compte, contact du vendeur sur WhatsApp, vendeurs vérifiés par l'équipe. En ligne en version de test.",
    description:
      "CampusMarket Guinée réunit au même endroit les produits des étudiants et des petits vendeurs de Conakry. L'acheteur consulte le catalogue sans créer de compte, puis contacte le vendeur directement sur WhatsApp, avec un message déjà prêt, ou par appel : le lieu de rencontre, la livraison et le paiement se décident entre eux, sans intermédiaire. Côté vendeurs, chaque candidature est vérifiée par l'équipe avant toute publication ; une fois approuvé, le vendeur gère ses produits et partage sa boutique. Toute écriture passe par le serveur, avec une validation Zod et des règles de sécurité Row Level Security dans Postgres. Le site est pensé pour le smartphone et les connexions lentes. Il est en ligne en version de test : les produits de démonstration y sont signalés par un badge « Démo ».",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Zod"],
    features: [
      "Catalogue consultable sans compte : recherche, filtres par catégorie, fiches produit et boutiques partageables",
      "Contact direct du vendeur sur WhatsApp (message pré-rempli avec le produit) ou par appel, sans paiement en ligne",
      "Candidature vendeur vérifiée par l'équipe avant toute publication",
      "Espace vendeur : gestion des produits, du logo et de la couverture de la boutique",
      "Espace administrateur : candidatures, vendeurs, produits signalés, mise en avant de boutiques, historique des actions",
      "Sécurité : écritures uniquement côté serveur (validation Zod), règles Row Level Security dans Postgres",
      "Pensé pour le smartphone et la 3G : catalogue affiché en 2,2 s en 3G rapide",
    ],
    pages: [
      { name: "Accueil", description: "Recherche, catégories, produits et boutiques mis en avant" },
      { name: "Catalogue", description: "Recherche et filtres par catégorie, pagination" },
      { name: "Fiche produit", description: "Photos, prix en GNF, boutons WhatsApp et appel, signalement" },
      { name: "Boutiques", description: "Annuaire des boutiques et page publique de chaque vendeur" },
      { name: "Devenir vendeur", description: "Formulaire de candidature, examiné par l'équipe" },
      { name: "Espaces vendeur et admin", description: "Gestion des produits ; validation des candidatures et modération" },
    ],
    architecture:
      "app/(public)/     → accueil, catalogue, fiches produit, boutiques, candidature vendeur\napp/vendeur/      → espace vendeur (compte connecté)\napp/admin/        → espace administrateur (rôle admin seulement)\nactions/          → Server Actions : validation Zod, contrôle des rôles, images\nsupabase/         → migrations : schéma Postgres, règles RLS, stockage",
    url: "https://campusmarket-nu.vercel.app",
    urlLabel: "Ouvrir l'application (version de test)",
    image: "/projects/campusmarket-boutique-demo.jpg",
    apercu: { cadre: "navigateur", adresse: "campusmarket-nu.vercel.app/boutique/campus-tech" },
  },
  {
    slug: "theamah",
    name: "Theamah+",
    pole: "software",
    status: "en-ligne", // À VÉRIFIER
    type: "produit",
    tagline: "Une plateforme de streaming installable sur le téléphone, avec plus de 600 000 films et séries.",
    problem:
      "Retrouver un film ou une série, avec sous-titres, favoris et reprise de lecture, sans jongler entre plusieurs applications.",
    tag: "Streaming",
    summary:
      "Plateforme de streaming type Netflix, 100% côté client, avec l'API TMDB (600 000+ titres), sous-titres SRT/VTT et mode PWA.",
    description:
      "Theamah+ est une plateforme de streaming inspirée de Netflix, entièrement développée côté client en JavaScript, sans serveur ni étape de compilation. Elle s'appuie sur l'API TMDB pour donner accès à un catalogue de plus de 600 000 films et séries, avec recherche, fiches détaillées, sous-titres SRT/VTT et lecture vidéo avec bascule automatique de source en cas d'indisponibilité. Comptes utilisateurs, favoris, historique de visionnage, notation et partage de lien direct complètent l'expérience. Installable en PWA, elle reste navigable hors ligne et s'adapte à tous les écrans.",
    stack: ["JavaScript", "API TMDB", "PWA", "HTML/CSS"],
    features: [
      "Catalogue TMDB de 600 000+ films et séries, recherche et fiches détaillées",
      "Comptes utilisateurs (mots de passe hashés), mode invité, favoris et historique avec reprise de lecture",
      "Sous-titres SRT/VTT, raccourcis clavier, plein écran et picture-in-picture",
      "Lecture locale ou via lecteur embed avec bascule automatique en cas de source indisponible",
      "Partage direct d'un titre par lien, recommandations de titres similaires",
      "PWA installable, navigable hors ligne, mode clair/sombre",
    ],
    pages: [
      { name: "Accueil", description: "Hero aléatoire, sections tendances et nouveautés" },
      { name: "Catalogue", description: "Recherche et filtres dans les 600 000+ titres TMDB" },
      { name: "Ma Bibliothèque", description: "Films/séries ajoutés, vue liste ou grille" },
      { name: "Favoris", description: "Titres favoris et à regarder plus tard" },
      { name: "Recherche", description: "Recherche avec historique des 5 dernières requêtes" },
    ],
    url: "https://amadou11doumbouya10-lgtm.github.io/-theamah-streaming/",
    urlLabel: "Ouvrir l'application",
    repoHref: "https://github.com/amadou11doumbouya10-lgtm/-theamah-streaming",
    image: "/projects/theamah.png",
    video: "/video/projects/theamah.mp4",
    apercu: { cadre: "navigateur", adresse: "amadou11doumbouya10-lgtm.github.io/-theamah-streaming" },
  },
  {
    slug: "plateforme-slameurs",
    name: "Plateforme Slameurs",
    pole: "software",
    status: "prototype", // À VÉRIFIER
    type: "produit",
    client: "Les Slameurs de la Nation",
    tagline: "Billetterie, votes du public et adhésion pour Les Slameurs de la Nation.",
    problem:
      "Le collectif gère ses billets, ses membres et les votes du public sans outil à lui : la billetterie de sa 2ᵉ édition est passée par un service extérieur.",
    tag: "Billetterie",
    summary:
      "La plateforme développée pour Les Slameurs de la Nation : agenda, fiches des slameurs, adhésion, billetterie et votes du public. Prototype en développement.",
    description:
      "Dans le cadre de leur partenariat, Vision Amah développe la plateforme des Slameurs de la Nation : agenda des événements, fiches des slameurs, adhésion, billetterie avec billets à QR code et scan à l'entrée, votes du public, points et espace partenaires. Le socle technique est en place (base de données, tests automatisés, intégration continue, déploiement) et la connexion par numéro de téléphone est en cours. Pour la 2ᵉ édition de leur soirée, la billetterie est passée par Keevent, en attendant.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    features: [
      "Socle en place : base PostgreSQL, tests automatisés, intégration continue, déploiement",
      "En cours : connexion par numéro de téléphone et code",
      "Prévu : agenda des événements, fiches des slameurs et adhésion",
      "Prévu : billetterie avec billets à QR code et scan à l'entrée",
      "Prévu : votes du public en direct, points et espace partenaires",
    ],
  },

  // ── Amah AI ──────────────────────────────────────────────────────────────
  {
    slug: "amah-agent",
    name: "Amah Agent",
    pole: "ai",
    status: "prototype", // À VÉRIFIER
    type: "produit",
    featured: true,
    tagline: "Un assistant IA pour Windows qui exécute de vraies tâches, à la voix ou au texte.",
    problem:
      "Classer des fichiers, remplir des tableurs, rédiger des emails : ces tâches répétitives mangent une bonne partie de la semaine.",
    tag: "Intelligence artificielle",
    summary:
      "Un assistant IA pour Windows qui automatise vos tâches : fichiers, Excel, emails, navigateur, voix. Prototype en développement, code public.",
    description:
      "Amah Agent est un assistant IA qui s'installe sur un PC Windows. À la voix ou au texte, il lit des PDF, remplit des fichiers Excel, rédige des emails Gmail et navigue sur le web. Ses 101 outils couvrent les fichiers, les documents, les tableurs, l'agenda et la vision par IA sur l'écran. Il planifie des tâches en plusieurs étapes, demande confirmation avant les actions sensibles, se souvient des préférences entre les sessions et répond au mot-clé « Amah ». Il est en développement, et son code est public sur GitHub.",
    stack: ["Python", "Groq", "Gemini Live", "SQLite", "Playwright"],
    features: [
      "101 outils : fichiers, documents, Excel, email Gmail, navigateur, vision IA, automatisation système",
      "Interface vocale HUD avec mot de réveil « Amah » et Mode Live Gemini (conversation orale en temps réel, touche F9)",
      "Navigateur Playwright avec profil persistant, navigation par texte visible sans sélecteur CSS",
      "Planification multi-étapes : génération et exécution automatique d'un plan, avec confirmation pour les actions sensibles",
      "Mémoire persistante SQLite (conversations, mémoire explicite, statistiques d'usage)",
      "Licence hors ligne liée au matériel, packagé en exécutable Windows autonome",
    ],
    architecture:
      "gui.py                  → Interface graphique (chat + HUD)\nvoice_fullscreen.py     → Interface vocale HUD plein écran (+ Mode Live)\nagent.py                → Interface terminal\nconfig.py               → 101 définitions d'outils\ngroq_client.py          → Client Groq (rotation de clés, retry)\ngemini_client.py        → Session Gemini Live (pont audio temps réel)\ntools/                  → 30+ modules d'outils (fichiers, email, navigateur, Excel...)",
    repoHref: "https://github.com/amadou11doumbouya10-lgtm/amah-agent",
    image: "/projects/amah-agent-voix.jpg",
    apercu: { cadre: "fenetre" },
  },
  {
    slug: "avatar-amah",
    name: "Avatar Amah",
    pole: "ai",
    status: "en-ligne", // À VÉRIFIER
    type: "produit",
    tagline: "Le chatbot IA qui répond dans la bulle de discussion de ce site.",
    problem: "Un visiteur qui pose une question le soir repart sans réponse si personne n'est là pour lui répondre.",
    tag: "Intelligence artificielle",
    summary:
      "Chatbot IA commercial de Vision Amah, à la persona élégante et minimaliste : il cerne le besoin du visiteur et l'oriente vers la bonne solution. C'est lui qui répond dans la bulle de ce site.",
    description:
      "Avatar Amah (« The Amah ») est le chatbot public de Vision Amah, propulsé par GPT-OSS 120B via l'API Groq. Il répond dans la bulle de discussion de ce site et dans Theamah+, où il est intégré en widget flottant. Sa persona est volontairement courte, dense et élégante — jamais de listes, jamais de formules de politesse — et son rôle est commercial : comprendre le besoin du visiteur, citer une réalisation de Vision Amah proche de ce besoin, puis lui proposer d'être recontacté. Une fonction serverless Netlify fait office de proxy pour ne jamais exposer la clé API côté client, avec une limite de 30 requêtes par heure et par adresse IP.",
    stack: ["JavaScript", "API Groq (GPT-OSS 120B)", "Netlify Functions", "HTML/CSS"],
    features: [
      "Persona « The Amah » : réponses courtes, élégantes, jamais de listes ni de salutations",
      "Rôle commercial : cerner le besoin, citer une réalisation similaire, proposer un contact",
      "Intégré en bulle de discussion sur ce site et en widget flottant dans Theamah+",
      "Clé API jamais exposée côté client — proxy via fonction serverless Netlify",
      "Limite de 30 requêtes par heure et par adresse IP (anti-abus)",
      "Effet machine à écrire, suggestions de démarrage, 20 messages par conversation, prénom du visiteur retenu",
    ],
    architecture:
      "index.html              → Chatbot public (persona, interface, logique de conversation)\nnetlify/functions/\n  chat.js               → Proxy serverless vers l'API Groq (clé cachée, 30 requêtes/heure par IP)\nnetlify.toml            → Configuration de déploiement Netlify",
    url: "https://legendary-selkie-d298b7.netlify.app",
    urlLabel: "Ouvrir le chatbot",
    repoHref: "https://github.com/amadou11doumbouya10-lgtm/amah-avatar",
    image: "/projects/avatar-amah-capture.jpg",
    apercu: { cadre: "navigateur", adresse: "legendary-selkie-d298b7.netlify.app" },
  },
  {
    slug: "generateur-cours",
    name: "Générateur de cours IA",
    pole: "ai",
    status: "prototype", // À VÉRIFIER
    type: "produit",
    tagline: "Un sujet en entrée, un cours complet en sortie.",
    problem: "Préparer un cours structuré sur un nouveau sujet demande des jours de recherche et de rédaction.",
    tag: "IA & Machine Learning",
    summary:
      "Outil Python qui génère des cours complets en Markdown sur n'importe quel sujet : recherche Wikipedia FR/EN filtrée par un classifieur maison, rédaction par IA et programmes de formation en plusieurs modules.",
    description:
      "Cet outil en ligne de commande transforme un simple sujet (« Docker », « Machine Learning »…) en cours structuré prêt à étudier. Il collecte d'abord le contexte sur Wikipedia en français et en anglais, puis un classifieur de pertinence entraîné maison (régression logistique + TF-IDF, scikit-learn) écarte automatiquement les extraits hors sujet — par exemple les pages d'homonymie — avant que le modèle de langage, via Groq, ne rédige un cours complet : définitions, cas d'usage, exemples de code commentés, exercices et erreurs courantes. L'outil suggère ensuite des sujets connexes et peut concevoir un programme de formation entier découpé en modules progressifs, chacun sauvegardé dans son propre fichier Markdown avec sommaire.",
    stack: ["Python", "Groq", "scikit-learn", "API Wikipedia"],
    features: [
      "Génération d'un cours complet en Markdown à partir d'un simple sujet (définitions, exemples de code, exercices, erreurs courantes)",
      "Recherche automatique du contexte sur Wikipedia FR + EN, avec résolution des titres approximatifs",
      "Classifieur de pertinence entraîné maison (régression logistique + TF-IDF) qui filtre les extraits hors sujet",
      "Programmes de formation en plusieurs modules : plan progressif conçu par IA, puis chaque module généré",
      "Suggestions de sujets connexes en fin de cours",
      "Sauvegarde organisée : un fichier .md par cours, dossiers de programme avec sommaire automatique",
    ],
    architecture:
      "main.py                 → Menu interactif (cours simple / programme complet)\nchercheur.py            → Recherche Wikipedia FR/EN + filtre ML de pertinence\ngenerateur.py           → Génération Groq (cours, suggestions, plans de programme)\nentrainement/           → Dataset, entraînement du classifieur (scikit-learn),\n                          expérience réseau de neurones (PyTorch)\ncours_generes/          → Cours et programmes produits (Markdown)",
    repoHref: "https://github.com/amadou11doumbouya10-lgtm/generateur-cours",
    image: "/projects/generateur-cours.jpg",
    apercu: {
      cadre: "document",
      // Sortie réelle de l'outil (dépôt generateur-cours, cours_generes/).
      fichier: {
        chemin: "cours_generes/programme_machine_learning/00_sommaire.md",
        lignes: [
          "# Programme complet : Formation complète en Machine Learning",
          "",
          "Programme généré automatiquement sur le sujet **Machine learning**.",
          "",
          "## Sommaire des modules",
          "",
          "1. **Introduction aux concepts de base** — Ce module présente les fondements du machine learning, notamment les types d'apprentissage et les algorithmes de base",
          "2. **Préparation et analyse des données** — Ce module couvre les méthodes de collecte, de nettoyage et de prétraitement des données pour le machine learning",
          "3. **Modèles de classification et de régression** — Ce module explore les algorithmes de classification et de régression, y compris les forêts aléatoires et les réseaux de neurones",
          "4. **Apprentissage non supervisé et clustering** — Ce module se concentre sur les techniques d'apprentissage non supervisé, notamment le clustering et la réduction de dimension",
          "5. **Réseaux de neurones profonds et deep learning** — Ce module plonge dans les réseaux de neurones profonds, y compris les convolutionnels et les récurrents",
          "6. **Déploiement et mise en production des modèles** — Ce module traite de la mise en production des modèles de machine learning, y compris la sélection des modèles et l'optimisation des performances",
        ],
      },
    },
  },
  {
    slug: "cyber-content-generator",
    name: "Cyber Content Generator",
    pole: "ai",
    status: "prototype", // À VÉRIFIER
    type: "produit",
    tagline: "Des scripts courts pour sensibiliser à la cybersécurité sur TikTok et Instagram.",
    problem: "Expliquer les arnaques en ligne en quelques secondes, en français, dans un format que les gens regardent vraiment.",
    tag: "Cybersécurité",
    summary:
      "Générateur de scripts de sensibilisation cybersécurité en français pour TikTok/Instagram, propulsé par l'API Anthropic.",
    description:
      "Cet outil génère des scripts de sensibilisation à la cybersécurité en français, calibrés pour des formats courts type TikTok ou Instagram Reels, avec deux tons distincts par sujet : fun/viral et sérieux/éducatif. Il s'appuie sur l'API Anthropic (Claude) en streaming pour générer de nouveaux sujets à la demande, et produit des plans de publication sur plusieurs jours avec des hashtags adaptés à chaque ton.",
    stack: ["API Anthropic", "Python"],
    features: [
      "Deux tons par sujet : fun/viral et sérieux/éducatif, avec accroche, points clés et appel à l'action dédiés",
      "Génération de nouveaux sujets à la demande via l'API Anthropic (streaming, prompt caching)",
      "Plans de publication sur plusieurs jours (3 posts par jour) avec rotation automatique des sujets",
      "Stratégie de hashtags différenciée par ton (engagement ou niche technique)",
      "Export en fichiers individuels ou en plan structuré (JSON/texte)",
    ],
    architecture:
      "topics.py              → Sujets statiques + sujets générés par IA\nai_topic_generator.py  → Génération de nouveaux sujets (Claude, streaming)\nscript_generator.py    → Mise en forme du script (ton fun / sérieux)\nhashtags.py            → Stratégie de hashtags par ton\nbatch_export.py        → Génération de plans de publication multi-jours",
    image: "/projects/cyber-content-generator.jpg",
  },
  {
    slug: "prospection",
    name: "Vision Amah Prospection",
    pole: "ai",
    status: "prototype", // À VÉRIFIER
    type: "outil-interne",
    tagline: "L'outil interne qui repère les commerces de Conakry sans site web.",
    problem: "Trouver un par un les commerces à démarcher prend des journées entières.",
    tag: "Automatisation",
    summary:
      "Script Python qui trouve sur OpenStreetMap les commerces de Conakry sans site web, puis prépare pour chacun un message WhatsApp et une page de démo personnalisés. L'envoi reste manuel.",
    description:
      "Cet outil interne automatise la recherche de clients pour la création de sites web. Il interroge OpenStreetMap (API Overpass) pour trouver les commerces de Conakry — ou de toute autre ville — qui ont un numéro de téléphone mais aucun site web, nettoie et dédoublonne les résultats, puis classe chaque commerce par secteur (restauration, beauté, mode, santé, hébergement, auto…). Pour chacun, il génère un message WhatsApp personnalisé et une page de démo qui montre à quoi pourrait ressembler son site, avec sa vraie photo ou son vrai menu quand OpenStreetMap en référence. Les résultats sont exportés en CSV, en PDF et dans une page de suivi interactive. Aucun envoi n'est automatisé : les messages partent à la main, car automatiser WhatsApp expose le numéro à un bannissement.",
    stack: ["Python", "API Overpass (OpenStreetMap)", "fpdf2", "openpyxl"],
    features: [
      "Recherche des commerces sans site web mais avec un numéro de téléphone, via l'API Overpass d'OpenStreetMap",
      "Nettoyage et dédoublonnage des résultats (numéros, établissements saisis plusieurs fois)",
      "Classement par secteur pour adapter le message et la mise en page de la démo",
      "Une page de démo personnalisée par commerce, avec sa vraie photo ou son vrai menu quand OpenStreetMap en référence",
      "Export CSV et PDF, page de suivi interactive (recherche, filtres, statuts, relances, statistiques)",
      "Aucun envoi automatisé : les messages WhatsApp partent à la main",
    ],
    architecture:
      "prospect_finder.py      → recherche Overpass, nettoyage, secteurs, messages et pages de démo\nlancer_hebdo.bat        → relance hebdomadaire (tâche planifiée Windows)\nRésultats générés       → CSV, PDF, page de suivi prospects.html, une démo HTML par commerce",
    image: "/projects/prospection.svg",
  },
  {
    slug: "diagnostic-avicole",
    name: "Diagnostic avicole IA",
    pole: "ai",
    status: "prototype", // À VÉRIFIER
    type: "produit",
    // Masqué : le code est sur un disque externe, la fiche sera complétée et
    // affichée quand Vision Amah l'aura fourni.
    visible: false,
    tagline: "Aide au repérage précoce des signes de maladie dans les élevages de volailles.",
    problem: "Une maladie repérée trop tard peut décimer un élevage de volailles.", // À VÉRIFIER
    tag: "Intelligence artificielle",
    summary: "Outil d'aide au diagnostic précoce en élevage de volailles, présenté au ministère.", // À VÉRIFIER
    description: "Fiche à compléter à partir du code et de la présentation au ministère.", // À VÉRIFIER
    stack: [],
  },

  // ── Amah Labs ────────────────────────────────────────────────────────────
  {
    slug: "amahlang",
    name: "AmahLang",
    pole: "labs",
    status: "en-conception", // À VÉRIFIER
    type: "open-source",
    tagline: "Un langage de programmation pensé pour les développeurs Python : accolades, types et intervalles.",
    problem:
      "Comprendre comment se construit un langage de programmation, et bâtir à terme une alternative généraliste, conçue depuis la Guinée.",
    tag: "Langage",
    summary:
      "Projet de langage de programmation généraliste fondé par Vision Amah. En conception : dossier technique écrit, premier lexer prototype testé.",
    description:
      "AmahLang est un projet de langage de programmation généraliste, fondé par Vision Amah. Le dossier de conception fixe la cible de la version 0.1 : un langage documenté, testé et installable, exécuté par un interpréteur et compilé en bytecode pour sa propre machine virtuelle, AmahVM. La licence envisagée est Apache 2.0 et le dépôt sera public. Premier essai réalisé : un lexer prototype en Python découpe un programme AmahLang d'exemple en 63 tokens, dont 9 mots-clés et 13 symboles. La syntaxe présentée ici est une proposition, encore à valider.",
    stack: ["Python"],
    features: [
      "Syntaxe proposée : let pour les variables, blocs entre accolades, types obligatoires dans les fonctions (def carre(x: Int) -> Int), intervalles 1..3 bornes incluses",
      "Premier test : un lexer prototype en Python reconnaît les 63 tokens du programme d'exemple (9 mots-clés, 13 symboles)",
      "Feuille de route de la version 0.1 en 6 étapes : fondations, lexer et parser, interpréteur, bytecode et AmahVM, outil en ligne de commande, publication",
      "Licence envisagée : Apache 2.0 ; dépôt public prévu",
    ],
  },
  {
    slug: "donnees-guinee",
    name: "Données Guinée",
    pole: "labs",
    status: "en-conception", // À VÉRIFIER
    type: "open-source",
    tagline: "Collecter et ouvrir des données sur toute la Guinée, avec les développeurs et les étudiants du pays.",
    problem: "Beaucoup de projets numériques en Guinée manquent de données ouvertes et fiables sur lesquelles s'appuyer.",
    tag: "Données ouvertes",
    summary: "Projet en conception : réunir et publier en open source des données utiles sur la Guinée.",
    description:
      "Données Guinée est un projet en conception : réunir et publier, en open source, des données utiles sur la Guinée, avec la participation des développeurs et des étudiants du pays. La recherche est en cours ; aucun jeu de données n'est encore publié.",
    stack: [],
  },
  {
    slug: "amah-core",
    name: "Amah Core",
    pole: "labs",
    status: "en-conception", // À VÉRIFIER
    type: "outil-interne",
    sansFiche: true,
    tagline: "Le socle technique commun qui reliera nos produits.",
    problem: "Chaque produit refait aujourd'hui sa propre connexion, ses propres données et ses propres agents.",
    tag: "Socle technique",
    summary: "Le socle technique commun qui reliera nos produits.",
    description:
      "Amah Core n'est ni un pôle ni un produit commercial : c'est le socle technique commun qui, à terme, sera partagé par les produits de Vision Amah (identité et connexion des utilisateurs, permissions, orchestration des agents IA, données, API).",
    stack: [],
  },

  // ── Avant Vision Amah : réalisés en binôme, avant la création (fin 2025) ──
  {
    slug: "vertex-shop",
    name: "Vertex Shop",
    pole: "digital-services",
    status: "prototype", // À VÉRIFIER
    type: "client",
    avantVisionAmah: true,
    tagline: "Une boutique Shopify de soins de la peau haut de gamme.",
    problem: "Une marque de soins haut de gamme avait besoin d'une boutique en ligne à la hauteur de son positionnement.",
    tag: "E-commerce",
    summary: "Boutique e-commerce de soins de luxe, sur Shopify avec thème Liquid personnalisé.",
    description:
      "Vertex Shop est une boutique e-commerce dédiée aux soins de la peau haut de gamme (sérums à la vitamine C), construite sur Shopify avec un thème Liquid personnalisé autour de l'identité de marque « Glow Different » — palette noir, or et orange. Le travail couvre la fiche produit, le tunnel d'achat, le référencement et l'habillage visuel. Réalisé en binôme, avant la création de Vision Amah.",
    stack: ["Shopify", "Liquid", "HTML/CSS"],
    features: [
      "SEO de la page d'accueil (titre, méta-description) et balises Open Graph",
      "Page produit enrichie : bénéfices, ingrédients actifs, mode d'emploi",
      "Habillage visuel sur mesure : palette noir/or/orange, typographie Cormorant Garamond",
      "Optimisation des images pour un chargement rapide",
    ],
    image: "/projects/vertex-shop.jpeg",
    fit: "contain",
  },
  {
    slug: "transport-agency",
    name: "Transport Agency",
    pole: "digital-services",
    status: "prototype", // À VÉRIFIER
    type: "client",
    avantVisionAmah: true,
    tagline: "Le suivi de colis d'une agence de fret entre l'Allemagne et l'Afrique de l'Ouest.",
    problem:
      "Une agence de fret entre l'Allemagne et l'Afrique de l'Ouest doit suivre ses colis et prévenir ses clients à chaque étape.",
    tag: "Logistique",
    summary:
      "Plateforme de gestion de fret Allemagne → Afrique, en cours de développement avec Next.js, Prisma et PostgreSQL.",
    description:
      "Cette plateforme bilingue (français/allemand), en cours de développement, est conçue pour une agence de transport de fret entre l'Allemagne et l'Afrique de l'Ouest. Elle combine un site public (tarifs, suivi de colis, contact) et un tableau de bord administrateur protégé, avec génération automatique de bons de retrait PDF (QR code inclus) et notifications par email à chaque changement de statut du colis. Commencée en binôme, avant la création de Vision Amah.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth"],
    features: [
      "Site public bilingue FR/DE : accueil, calculateur de tarifs, suivi de colis par code, contact",
      "Tableau de bord administrateur protégé : indicateurs, gestion des colis, groupes d'expédition, tarifs",
      "Génération automatique de bons de retrait PDF avec QR code à l'arrivée au dépôt",
      "Notifications par email à chaque changement de statut du colis",
    ],
    image: "/projects/transport-agency.jpg",
  },
];

// ── Sélections utilisées par les pages ─────────────────────────────────────

/** Tout ce qui peut s'afficher (les fiches masquées sont exclues partout). */
export const projetsVisibles = projects.filter((p) => p.visible !== false);

/** /produits : produits, outils internes et projets open source. */
export const produits = projetsVisibles.filter((p) => p.type !== "client");

/** /realisations : projets clients de Vision Amah. */
export const projetsClients = projetsVisibles.filter((p) => p.type === "client" && !p.avantVisionAmah);

/** /realisations, section « Avant Vision Amah ». */
export const projetsAvantVisionAmah = projetsVisibles.filter((p) => p.avantVisionAmah);

export const produitsPhares = projetsVisibles.filter((p) => p.featured);

export function getProject(slug: string) {
  return projetsVisibles.find((p) => p.slug === slug);
}

/** Adresse d'un projet : fiche produit, ou ancre de /realisations pour un projet client. */
export function lienProjet(p: Project) {
  if (p.type === "client") return `/realisations#${p.slug}`;
  return p.sansFiche ? "/labo" : `/produits/${p.slug}`;
}

/** Les produits qui ont une page /produits/[slug]. */
export const produitsAvecFiche = produits.filter((p) => !p.sansFiche);

/** Chiffres réels de l'accueil, calculés : jamais saisis à la main. */
export const chiffres = {
  projetsClientsLivres: projetsClients.filter((p) => p.status === "en-ligne").length,
  produitsEnLigne: produits.filter((p) => p.type === "produit" && (p.status === "en-ligne" || p.status === "beta")).length,
};
