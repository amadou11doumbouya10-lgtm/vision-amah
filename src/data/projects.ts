export type Project = {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  description: string;
  stack: string[];
  features?: string[];
  pages?: { name: string; description: string }[];
  architecture?: string;
  externalHref?: string;
  externalLabel?: string;
  repoHref?: string;
  image: string;
  video?: string;
  fit?: "contain" | "cover";
};

export const projects: Project[] = [
  // Projets clients en tête (bandeau « Ils nous font confiance » : src/data/clients.ts).
  {
    slug: "mecef-et-fils",
    name: "MECEF ET FILS",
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
    pages: [
      { name: "Accueil", description: "Carrousel de chantier, chiffres clés, pôles, réalisations, partenaires" },
      { name: "Nos pôles", description: "Quatre pages, une par pôle d'activité, avec leurs références" },
      { name: "Réalisations", description: "Chantiers de référence filtrables, galerie du Lot 10" },
      { name: "Matériel", description: "Parc d'engins et d'équipements" },
      { name: "Actualités", description: "Publications datées du chantier du Lot 10" },
      { name: "Contact", description: "Coordonnées et carte (Siguiri, Conakry)" },
    ],
    externalHref: "https://mecef-site.vercel.app",
    externalLabel: "Voir le site",
    image: "/projects/mecef-et-fils.jpg",
  },
  {
    slug: "slameurs-de-la-nation",
    name: "Les Slameurs de la Nation",
    tag: "Site et plateforme",
    summary:
      "Site du collectif de slam, de théâtre et de poésie de Tombolia (Conakry), en ligne pour la 2ᵉ édition de leur soirée. La plateforme complète (agenda, adhésion, billetterie, votes du public) est en développement, dans le cadre d'un partenariat.",
    description:
      "Les Slameurs de la Nation est une structure culturelle et artistique de Tombolia, à Conakry, qui rassemble quinze membres autour du slam, du théâtre, de la poésie, de l'éducation et des arts. Vision Amah est à la fois son prestataire et son partenaire technologique. Première étape, en ligne : un site de présentation mis en ligne avant la 2ᵉ édition de leur soirée, le 28 novembre 2026, avec la présentation du collectif, l'annonce de l'événement (réservation sur la billetterie Keevent) et un appel aux partenaires. Il est pensé pour le téléphone et les connexions lentes. La suite est en développement : une plateforme avec agenda des événements, fiches des slameurs, adhésion, billetterie avec paiement mobile money, votes du public, points et espace partenaires.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    features: [
      "Site de présentation en ligne : accueil avec l'annonce de la soirée, page du collectif, page « Nous soutenir » pour les partenaires",
      "Réservation renvoyée vers la billetterie en ligne Keevent, questions par WhatsApp",
      "Pensé pour le téléphone et les connexions lentes, avec une barre de navigation en bas de l'écran sur mobile",
      "En développement : agenda, fiches des slameurs, adhésion, billetterie avec paiement mobile money, votes du public, points et partenaires",
    ],
    pages: [
      { name: "Accueil", description: "Annonce de la soirée, activités du collectif, appel aux partenaires" },
      { name: "Le collectif", description: "Présentation des Slameurs de la Nation et de leurs membres" },
      { name: "Nous soutenir", description: "Besoins du collectif, contact et partenaires" },
    ],
    externalHref: "https://slameurs-de-la-nation.vercel.app",
    externalLabel: "Voir le site",
    image: "/projects/slameurs-de-la-nation-soutenir.jpg",
    fit: "contain",
  },
  {
    slug: "campusmarket",
    name: "CampusMarket Guinée",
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
    externalHref: "https://campusmarket-nu.vercel.app",
    externalLabel: "Voir le site (version de test)",
    image: "/projects/campusmarket-boutique-demo.jpg",
  },
  {
    slug: "theamah",
    name: "Theamah+",
    tag: "Streaming",
    summary:
      "Plateforme de streaming type Netflix, 100% côté client, avec l'API TMDB (600 000+ titres), sous-titres SRT/VTT et mode PWA.",
    description:
      "Theamah+ est une plateforme de streaming inspirée de Netflix, entièrement développée côté client en JavaScript vanilla — aucun backend, aucun build. Elle s'appuie sur l'API TMDB pour donner accès à un catalogue de plus de 600 000 films et séries, avec recherche, fiches détaillées, sous-titres SRT/VTT et lecture vidéo avec bascule automatique de source en cas d'indisponibilité. Comptes utilisateurs, favoris, historique de visionnage, notation et partage de lien direct complètent l'expérience. Installable en PWA, elle reste navigable hors-ligne et s'adapte à tous les écrans.",
    stack: ["JavaScript", "API TMDB", "PWA", "HTML/CSS"],
    features: [
      "Catalogue TMDB de 600 000+ films et séries, recherche et fiches détaillées",
      "Comptes utilisateurs (mots de passe hashés), mode invité, favoris et historique avec reprise de lecture",
      "Sous-titres SRT/VTT, raccourcis clavier, plein écran et picture-in-picture",
      "Lecture locale ou via lecteur embed avec bascule automatique en cas de source indisponible",
      "Partage direct d'un titre par lien, recommandations de titres similaires",
      "PWA installable, navigable hors-ligne, mode clair/sombre",
    ],
    pages: [
      { name: "Accueil", description: "Hero aléatoire, sections tendances et nouveautés" },
      { name: "Catalogue", description: "Recherche et filtres dans les 600 000+ titres TMDB" },
      { name: "Ma Bibliothèque", description: "Films/séries ajoutés, vue liste ou grille" },
      { name: "Favoris", description: "Titres favoris et à regarder plus tard" },
      { name: "Recherche", description: "Recherche avec historique des 5 dernières requêtes" },
    ],
    externalHref: "https://amadou11doumbouya10-lgtm.github.io/-theamah-streaming/",
    externalLabel: "Voir le site",
    repoHref: "https://github.com/amadou11doumbouya10-lgtm/-theamah-streaming",
    image: "/projects/theamah.png",
    video: "/video/projects/theamah.mp4",
  },
  {
    slug: "amah-agent",
    name: "Amah Agent",
    tag: "Intelligence artificielle",
    summary:
      "Dites « Amah, rédige cet email » — et c'est fait. Un assistant IA local qui automatise vos tâches Windows : fichiers, Excel, emails, navigateur, voix.",
    description:
      "Imaginez un collaborateur disponible 24h/24, qui lit vos PDF, remplit vos fichiers Excel, rédige vos emails Gmail et navigue sur le web pour vous — le tout à la voix ou au texte. Amah Agent s'installe sur votre PC Windows et fonctionne sans internet pour l'essentiel. Ses 101 outils couvrent tout ce que vous faites en journée : gestion de fichiers, documents, tableurs, agenda, vision par IA sur vos écrans. Il planifie des tâches en plusieurs étapes, se souvient de vos préférences entre les sessions, et répond au mot-clé « Amah » comme un vrai assistant. Résultat : 10 heures récupérées par semaine, sans recruter.",
    stack: ["Python", "Groq / Llama 3.3", "Gemini Live", "SQLite"],
    features: [
      "101 outils : fichiers, documents, Excel, email Gmail, navigateur, vision IA, automatisation système",
      "Interface vocale HUD avec mot de réveil « Amah » et Mode Live Gemini (conversation orale temps réel, touche F9)",
      "Navigateur Playwright avec profil persistant, navigation par texte visible sans sélecteur CSS",
      "Planification multi-étapes : génération et exécution automatique d'un plan, avec confirmation pour les actions sensibles",
      "Mémoire persistante SQLite (conversations, mémoire explicite, statistiques d'usage)",
      "Licence offline liée au matériel, packagé en exécutable Windows standalone",
    ],
    architecture:
      "gui.py                  → Interface graphique (chat + HUD)\nvoice_fullscreen.py     → Interface vocale HUD plein écran (+ Mode Live)\nagent.py                → Interface terminal\nconfig.py               → 101 définitions d'outils\ngroq_client.py          → Client Groq (rotation de clés, retry)\ngemini_client.py        → Session Gemini Live (pont audio temps réel)\ntools/                  → 30+ modules d'outils (fichiers, email, navigateur, Excel...)",
    externalHref: "https://github.com/amadou11doumbouya10-lgtm/amah-agent",
    externalLabel: "Voir le code",
    image: "/projects/amah-agent-hud.jpg",
  },
  {
    slug: "vertex-shop",
    name: "Vertex Shop",
    tag: "E-commerce",
    summary: "Boutique e-commerce de soins de luxe, sur Shopify avec thème Liquid personnalisé.",
    description:
      "Vertex Shop est une boutique e-commerce dédiée aux soins de la peau haut de gamme (sérums à la vitamine C), construite sur Shopify avec un thème Liquid personnalisé autour de l'identité de marque « Glow Different » — palette noir, or et orange. L'intervention couvre la fiche produit, le tunnel d'achat, le référencement et l'habillage visuel pour refléter le positionnement premium de la boutique.",
    stack: ["Shopify", "Liquid", "HTML/CSS"],
    features: [
      "SEO de la page d'accueil (titre, méta-description) et balises Open Graph",
      "Page produit enrichie : bénéfices, ingrédients actifs, mode d'emploi en bullet points",
      "Habillage visuel sur-mesure : palette noir/or/orange, typographie Cormorant Garamond",
      "Page d'accueil avec hero, argumentaire de marque et témoignages clients",
      "Optimisation des images pour un chargement rapide",
    ],
    pages: [
      { name: "Accueil", description: "Hero, argumentaire de marque, témoignages clients" },
      { name: "Page produit", description: "Bénéfices, ingrédients actifs, mode d'emploi" },
    ],
    image: "/projects/vertex-shop.jpeg",
    fit: "contain",
  },
  {
    slug: "transport-agency",
    name: "Transport Agency",
    tag: "Logistique",
    summary:
      "Plateforme de gestion de fret Allemagne → Afrique, en cours de développement avec Next.js, Prisma et PostgreSQL.",
    description:
      "Cette plateforme bilingue (français/allemand), en cours de développement, est conçue pour une agence de transport de fret entre l'Allemagne et l'Afrique de l'Ouest. Elle combine un site public (tarifs, suivi de colis, contact) et un dashboard administrateur protégé, avec génération automatique de bons de retrait PDF (QR code inclus) et notifications email à chaque changement de statut du colis. La base de données PostgreSQL centralise colis, expéditions et tarifs pour fiabiliser le suivi logistique de bout en bout.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth"],
    features: [
      "Site public bilingue FR/DE : accueil, calculateur de tarifs, suivi de colis par code, contact",
      "Dashboard administrateur protégé : KPIs, gestion des colis (CRUD), groupes d'expédition, tarifs",
      "Génération automatique de bons de retrait PDF avec QR code à l'arrivée au dépôt",
      "Notifications email automatiques à chaque changement de statut du colis",
      "Timeline de suivi : reçu → en groupage → expédié → en transit → arrivé au dépôt → livré",
      "Code colis généré automatiquement (format ATI-{année}-{5 chiffres})",
    ],
    pages: [
      { name: "Accueil", description: "Présentation de l'agence" },
      { name: "Tarifs", description: "Calculateur et tableau des tarifs par pays" },
      { name: "Suivi", description: "Timeline de suivi d'un colis par code" },
      { name: "Contact", description: "Formulaire et adresses des agences" },
      { name: "Dashboard admin", description: "KPIs et graphiques (Recharts)" },
      { name: "Gestion des colis", description: "CRUD colis, génération de bons de retrait PDF" },
    ],
    architecture:
      "app/(public)/    → site public (accueil, tarifs, suivi, contact)\napp/admin/       → dashboard protégé (KPIs, colis, expéditions)\napp/api/         → routes REST (colis, expéditions, tarifs, stats, auth)\nlib/             → auth, client Prisma, génération PDF, envoi email\nprisma/          → schéma (Colis, Expedition, Tarif, ColisCounter) + seed",
    image: "/projects/transport-agency.jpg",
  },
  {
    slug: "avatar-amah",
    name: "Avatar Amah",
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
    pages: [
      { name: "Chatbot public", description: "Interface conversationnelle pour les visiteurs (index.html), aussi chargée en bulle sur ce site" },
    ],
    architecture:
      "index.html              → Chatbot public (persona, interface, logique de conversation)\nnetlify/functions/\n  chat.js               → Proxy serverless vers l'API Groq (clé cachée, 30 requêtes/heure par IP)\nnetlify.toml            → Configuration de déploiement Netlify",
    externalHref: "https://legendary-selkie-d298b7.netlify.app",
    externalLabel: "Voir le site",
    repoHref: "https://github.com/amadou11doumbouya10-lgtm/amah-avatar",
    image: "/projects/avatar-amah-capture.jpg",
  },
  {
    slug: "ticketing-platform",
    name: "Ticketing Platform",
    tag: "Billetterie",
    summary:
      "Billetterie en ligne en cours de développement (TicketFlow) : la maquette interactive couvre déjà le catalogue d'événements, la réservation, les billets à QR code et le back-office.",
    description:
      "TicketFlow est une maquette interactive complète d'une billetterie en ligne, développée en une seule page sans rechargement. Elle couvre le parcours utilisateur de bout en bout : catalogue d'événements filtrable, réservation avec plan de salle et récapitulatif de commande en temps réel, billets personnels avec QR codes, et back-office avec indicateurs clés. Le projet est en cours de développement : le paiement en ligne et le backend restent à brancher avant une mise en production.",
    stack: ["HTML/CSS", "JavaScript", "QR Code"],
    features: [
      "Catalogue d'événements filtrable par catégorie (concerts, sport, cinéma, festivals)",
      "Réservation avec plan de salle et récapitulatif de commande recalculé en temps réel",
      "Billets personnels avec QR codes SVG",
      "Back-office avec indicateurs clés (KPIs) et tableau des dernières commandes",
      "Responsive mobile complet, modal connexion/inscription, notifications toast",
      "En développement : front-end en place, paiement en ligne et backend encore à brancher",
    ],
    pages: [
      { name: "Accueil", description: "Hero animé, grille d'événements avec filtres" },
      { name: "Réservation", description: "Plan de salle, sélection de billets, récapitulatif en temps réel" },
      { name: "Mes Billets", description: "Billets personnels avec QR codes SVG" },
      { name: "Back Office", description: "Dashboard KPIs et tableau des commandes" },
    ],
    image: "/projects/ticketing-platform.jpg",
  },
  {
    slug: "generateur-cours",
    name: "Générateur de Cours IA",
    tag: "IA & Machine Learning",
    summary:
      "Outil Python qui génère des cours complets en Markdown sur n'importe quel sujet : recherche Wikipedia FR/EN filtrée par un classifieur ML maison, rédaction par Llama 3.3 et programmes de formation multi-modules.",
    description:
      "Cet outil en ligne de commande transforme un simple sujet (« Docker », « Machine Learning »…) en cours structuré prêt à étudier. Il collecte d'abord le contexte sur Wikipedia en français et en anglais, puis un classifieur de pertinence entraîné maison (régression logistique + TF-IDF, scikit-learn) écarte automatiquement les extraits hors-sujet — par exemple les pages d'homonymie — avant que Llama 3.3 (via Groq) ne rédige un cours complet : définitions, cas d'usage, exemples de code commentés, exercices et erreurs courantes. L'outil suggère ensuite des sujets connexes, et peut concevoir un programme de formation entier découpé en modules progressifs, chacun généré et sauvegardé dans son propre fichier Markdown avec sommaire.",
    stack: ["Python", "Groq / Llama 3.3", "scikit-learn", "API Wikipedia"],
    features: [
      "Génération d'un cours complet en Markdown à partir d'un simple sujet (définitions, exemples de code, exercices, erreurs courantes)",
      "Recherche automatique du contexte sur Wikipedia FR + EN, avec résolution intelligente des titres approximatifs",
      "Classifieur ML de pertinence entraîné maison (régression logistique + TF-IDF) qui filtre les extraits hors-sujet",
      "Programmes de formation multi-modules : plan progressif conçu par IA puis chaque module généré individuellement",
      "Suggestions de sujets connexes en fin de cours pour continuer à apprendre",
      "Sauvegarde organisée : un fichier .md par cours, dossiers de programme avec sommaire automatique",
    ],
    architecture:
      "main.py                 → Menu interactif (cours simple / programme complet)\nchercheur.py            → Recherche Wikipedia FR/EN + filtre ML de pertinence\ngenerateur.py           → Génération Groq (cours, suggestions, plans de programme)\nentrainement/           → Dataset, entraînement du classifieur (scikit-learn),\n                          expérience réseau de neurones (PyTorch)\ncours_generes/          → Cours et programmes produits (Markdown)",
    image: "/projects/generateur-cours.jpg",
  },
  {
    slug: "cyber-content-generator",
    name: "Cyber Content Generator",
    tag: "Cybersécurité",
    summary:
      "Générateur de scripts de sensibilisation cybersécurité en français pour TikTok/Instagram, propulsé par l'API Anthropic.",
    description:
      "Cet outil génère des scripts de sensibilisation à la cybersécurité en français, calibrés pour des formats courts type TikTok ou Instagram Reels, avec deux tons distincts par sujet : fun/viral et sérieux/éducatif. Il s'appuie sur l'API Anthropic (Claude) en streaming pour générer de nouveaux sujets à la demande, et produit des plans de publication sur plusieurs jours avec hashtags stratégiques adaptés à chaque ton.",
    stack: ["API Anthropic", "Python"],
    features: [
      "Deux tons par sujet : fun/viral et sérieux/éducatif, avec accroche, points clés et CTA dédiés",
      "Génération de nouveaux sujets à la demande via l'API Anthropic (streaming, prompt caching)",
      "Plans de publication sur plusieurs jours (3 posts/jour) avec rotation automatique des sujets",
      "Stratégie de hashtags différenciée par ton (engagement vs niche technique)",
      "Export en fichiers individuels ou en plan structuré (JSON/texte)",
    ],
    architecture:
      "topics.py              → Sujets statiques + sujets générés par IA\nai_topic_generator.py  → Génération de nouveaux sujets (Claude, streaming)\nscript_generator.py    → Mise en forme du script (ton fun / sérieux)\nhashtags.py            → Stratégie de hashtags par ton\nbatch_export.py        → Génération de plans de publication multi-jours",
    image: "/projects/cyber-content-generator.jpg",
  },
  {
    slug: "prospection",
    name: "Vision Amah Prospection",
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
      "Mémoire des commerces déjà trouvés, relance hebdomadaire possible par tâche planifiée Windows",
      "Aucun envoi automatisé : les messages WhatsApp partent à la main",
    ],
    architecture:
      "prospect_finder.py      → recherche Overpass, nettoyage, secteurs, messages et pages de démo\nlancer_hebdo.bat        → relance hebdomadaire (tâche planifiée Windows)\nRésultats générés       → CSV, PDF, page de suivi prospects.html, une démo HTML par commerce",
    image: "/projects/prospection.svg",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
