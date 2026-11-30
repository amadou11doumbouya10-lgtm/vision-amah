export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  tag: string;
  publishedAt: string;
  readingMinutes: number;
  // Vignette : illustration originale (SVG, public/blog/) affichée sur /blog,
  // /ressources et en tête d'article ; ogImage est sa version JPG 1200×630
  // pour les aperçus de partage (les réseaux ne lisent pas le SVG). Sans
  // vignette, couverture() prend l'image par défaut de la catégorie.
  cover?: string;
  ogImage?: string;
  content: BlogBlock[];
};

// Du plus récent au plus ancien : /blog affiche les articles dans cet ordre.
// Règle : aucun chiffre ni témoignage inventé ; les exemples restent génériques.
export const posts: BlogPost[] = [
  {
    slug: "whatsapp-business-7-reglages",
    title: "WhatsApp Business : 7 réglages gratuits pour mieux vendre",
    summary:
      "Vos clients vous écrivent déjà sur WhatsApp. Sept réglages de l'application WhatsApp Business, gratuits et à faire une fois pour toutes, pour répondre plus vite et vendre plus.",
    tag: "Conseils",
    publishedAt: "2026-11-28",
    readingMinutes: 3,
    cover: "/blog/whatsapp-business-7-reglages.svg",
    ogImage: "/blog/whatsapp-business-7-reglages.jpg",
    content: [
      {
        type: "paragraph",
        text: "À Conakry, beaucoup de ventes commencent par un message WhatsApp : le client voit un produit, écrit, demande le prix, négocie, puis passe récupérer sa commande ou se fait livrer. Si vous utilisez encore le WhatsApp normal pour votre commerce, vous passez à côté d'outils gratuits qui font gagner du temps à chaque conversation.",
      },
      { type: "heading", text: "Avant tout : passer à WhatsApp Business" },
      {
        type: "paragraph",
        text: "WhatsApp Business est une application gratuite, distincte de WhatsApp, faite pour les commerçants. Vous pouvez y transférer votre numéro actuel et garder vos conversations : vos clients continuent de vous écrire au même numéro. Seule limite : un même numéro ne peut pas être actif en même temps sur WhatsApp et sur WhatsApp Business.",
      },
      { type: "heading", text: "1. Un profil professionnel complet" },
      {
        type: "paragraph",
        text: "Nom du commerce, catégorie, description courte, adresse, horaires d'ouverture, email, site web : tout ce que le client vous demande d'habitude s'affiche sur votre profil. Une photo nette, votre logo ou votre devanture, rassure aussi : on voit tout de suite qu'on écrit à un vrai commerce.",
      },
      { type: "heading", text: "2. Le catalogue" },
      {
        type: "paragraph",
        text: "Ajoutez vos produits avec une photo, un prix et une courte description. Le client parcourt le catalogue sans quitter la conversation, et vous lui envoyez un produit précis en un geste au lieu de chercher la photo dans votre galerie. Pensez à retirer les produits épuisés et à tenir les prix à jour.",
      },
      { type: "heading", text: "3. Le message d'accueil" },
      {
        type: "paragraph",
        text: "Il part automatiquement quand un client vous écrit pour la première fois, ou après 14 jours sans échange. Par exemple : « Bonjour et bienvenue chez [nom de votre boutique] ! Voici notre catalogue. Dites-nous ce que vous cherchez, on vous répond très vite. »",
      },
      { type: "heading", text: "4. Le message d'absence" },
      {
        type: "paragraph",
        text: "Le soir, le dimanche ou pendant les fêtes, un message part tout seul pour dire quand vous serez de retour. Le client sait qu'il n'est pas ignoré, et il a moins de raisons d'aller voir ailleurs en attendant.",
      },
      { type: "heading", text: "5. Les réponses rapides" },
      {
        type: "paragraph",
        text: "Les mêmes questions reviennent tous les jours. Enregistrez une réponse pour chacune, avec un raccourci : en tapant « / » dans la conversation, vous choisissez la réponse au lieu de tout réécrire. Par exemple :",
      },
      {
        type: "list",
        items: [
          "/livraison : les quartiers desservis, le prix et le délai.",
          "/paiement : espèces, Orange Money, MTN Mobile Money…",
          "/adresse : le quartier, un point de repère et le lien Google Maps de la boutique.",
        ],
      },
      { type: "heading", text: "6. Les étiquettes" },
      {
        type: "paragraph",
        text: "Classez les conversations avec des étiquettes de couleur : « Nouveau client », « Commande en cours », « Payé », « À relancer ». En fin de journée, vous voyez d'un coup d'œil qui attend une réponse et qui doit encore payer.",
      },
      { type: "heading", text: "7. Un lien et un code QR pour qu'on vous écrive" },
      {
        type: "paragraph",
        text: "Votre lien WhatsApp a la forme wa.me/224 suivi de votre numéro, sans espaces. Mettez-le sur votre page Facebook, dans votre bio Instagram et sur vos cartes de visite : un clic, et la conversation s'ouvre. Le code QR, dans les réglages à côté de votre nom, s'imprime et se colle sur le comptoir ou sur vos sacs.",
      },
      { type: "heading", text: "Et ensuite ?" },
      {
        type: "paragraph",
        text: "Ces réglages se font une fois et servent à chaque client. Quand les messages deviennent trop nombreux pour être traités à la main, c'est le moment de penser à l'étape suivante : un catalogue en ligne relié à WhatsApp, comme CampusMarket, la marketplace que nous avons développée pour les étudiants et les petits vendeurs de Conakry, ou un chatbot qui répond aux questions simples à votre place.",
      },
    ],
  },
  {
    slug: "commerce-google-maps-guide",
    title: "Mettre votre commerce sur Google Maps : le guide pas à pas",
    summary:
      "La fiche d'établissement Google est gratuite et montre votre commerce dans Google Maps et dans la recherche. Comment la créer, la faire valider et la rendre vraiment utile.",
    tag: "Conseils",
    publishedAt: "2026-11-28",
    readingMinutes: 3,
    cover: "/blog/commerce-google-maps-guide.svg",
    ogImage: "/blog/commerce-google-maps-guide.jpg",
    content: [
      {
        type: "paragraph",
        text: "Quand quelqu'un cherche « pharmacie Kipé » ou « réparation téléphone Madina » sur son téléphone, Google affiche une carte et quelques commerces, avec leurs horaires, leurs photos et un bouton pour appeler. Ces commerces ont une fiche d'établissement Google. Elle est gratuite et se crée depuis un simple téléphone.",
      },
      { type: "heading", text: "Créer la fiche" },
      {
        type: "list",
        items: [
          "Allez sur google.com/business avec un compte Google (une adresse Gmail suffit) et suivez les étapes.",
          "Indiquez le nom exact de votre commerce, tel qu'il est écrit sur l'enseigne. N'y ajoutez pas de mots-clés comme « meilleur prix Conakry » : Google l'interdit et peut suspendre la fiche.",
          "Choisissez la catégorie la plus précise possible : magasin de téléphones plutôt que simple magasin.",
          "Placez le repère sur la carte. Si votre rue n'a ni nom ni numéro, ce n'est pas un problème : déplacez le repère à l'endroit exact de la boutique et ajoutez un point de repère dans l'adresse.",
          "Si vous livrez sans recevoir de clients sur place, indiquez plutôt une zone desservie : votre adresse ne sera pas affichée.",
          "Ajoutez votre numéro de téléphone (celui de WhatsApp, si vos clients préfèrent écrire) et vos horaires d'ouverture.",
        ],
      },
      { type: "heading", text: "La validation" },
      {
        type: "paragraph",
        text: "Avant d'apparaître sur Google Maps, la fiche doit être validée : Google veut s'assurer que c'est bien vous qui gérez ce commerce. Il choisit la méthode selon le pays et le type d'activité : appel ou SMS, email, ou courte vidéo.",
      },
      {
        type: "paragraph",
        text: "Pour la vidéo, filmez en une seule prise l'extérieur (l'enseigne, la rue, les commerces voisins), puis l'intérieur (vos produits, votre matériel), puis une preuve que vous gérez le lieu : les clés qui ouvrent la porte, la caisse, l'accès à la réserve. La réponse peut prendre quelques jours.",
      },
      { type: "heading", text: "Ce qui rend une fiche utile" },
      {
        type: "list",
        items: [
          "Des photos : la devanture, pour qu'on vous reconnaisse depuis la rue, l'intérieur et vos produits phares. Google indique lui-même que les fiches avec photos reçoivent davantage de demandes d'itinéraire et de clics.",
          "Des horaires toujours justes, y compris les jours fériés et pendant le ramadan. Un client qui trouve porte close à cause d'horaires faux revient rarement.",
          "Des avis clients. Demandez-les simplement aux clients contents, par exemple en leur envoyant le lien de votre fiche sur WhatsApp après un achat. N'achetez jamais de faux avis : Google l'interdit et les supprime.",
          "Une réponse à chaque avis, même aux mauvais. Une réponse calme et polie à une critique montre aux futurs clients que vous prenez leurs remarques au sérieux.",
          "Des publications de temps en temps : nouveaux produits, arrivages, promotions.",
        ],
      },
      { type: "heading", text: "Combien de temps ça prend ?" },
      {
        type: "paragraph",
        text: "Comptez une heure pour créer la fiche et prendre les photos, puis quelques minutes par semaine pour répondre aux avis et tenir les horaires à jour. Pour un commerce de quartier, c'est l'un des meilleurs investissements possibles : la fiche ne coûte rien et continue de vous faire connaître quand la boutique est fermée.",
      },
    ],
  },
  {
    slug: "prix-site-web-questions-avant-de-payer",
    title: "Combien coûte un site web ? Ce qui fait le prix, et 6 questions à poser avant de payer",
    summary:
      "Pourquoi deux devis pour « un site » peuvent être très différents, ce que vous payez vraiment chaque année, et les questions qui évitent les mauvaises surprises.",
    tag: "Conseils",
    publishedAt: "2026-11-28",
    readingMinutes: 3,
    cover: "/blog/prix-site-web-questions-avant-de-payer.svg",
    ogImage: "/blog/prix-site-web-questions-avant-de-payer.jpg",
    content: [
      {
        type: "paragraph",
        text: "« Combien pour un site ? » Il n'y a pas de prix unique, parce qu'il n'y a pas de site unique. Une page qui présente votre boutique n'a rien à voir avec une boutique en ligne qui gère les stocks et les paiements. Voici ce qui fait le prix, pour comparer les devis en connaissance de cause.",
      },
      { type: "heading", text: "Ce que vous payez une seule fois" },
      {
        type: "list",
        items: [
          "La conception et le développement : le nombre de pages, le design et surtout les fonctionnalités. Un site vitrine (présentation, photos, contact WhatsApp) est la formule la plus simple. Un catalogue de produits demande plus de travail. Les comptes clients, la réservation ou le paiement en ligne (Orange Money, MTN Mobile Money, carte bancaire) font nettement monter le prix.",
          "Le contenu : les textes, les photos des produits, le logo. Si vous les fournissez, le prix baisse. S'il faut les écrire, les photographier ou les créer, c'est du travail en plus.",
        ],
      },
      { type: "heading", text: "Ce que vous payez chaque année" },
      {
        type: "list",
        items: [
          "Le nom de domaine (votreboutique.com) : il se loue à l'année, et son prix dépend de l'extension (.com, .gn…) et du bureau d'enregistrement.",
          "L'hébergement : pour un petit site vitrine, il peut coûter très peu. Un site avec base de données, comptes clients ou paiements demande un hébergement plus solide, donc plus cher.",
          "L'adresse email professionnelle (contact@votreboutique.com) : certaines offres sont gratuites pour quelques adresses, d'autres sont payantes.",
          "La maintenance : mises à jour, sauvegardes, petites modifications. Certains prestataires l'incluent, d'autres la facturent à part ou à chaque intervention.",
        ],
      },
      { type: "heading", text: "6 questions à poser avant de payer" },
      {
        type: "list",
        items: [
          "Le nom de domaine sera-t-il enregistré à mon nom ? S'il est au nom du prestataire, vous risquez de le perdre en cas de désaccord, et avec lui votre adresse web et vos emails.",
          "Combien coûtera le renouvellement chaque année ? Le prix de la première année est parfois réduit, pas celui des suivantes.",
          "Pourrai-je modifier moi-même les prix, les photos et les textes ? Sinon, combien coûte chaque modification ?",
          "Le site sera-t-il rapide et lisible sur un téléphone, même avec une connexion lente ? C'est sur leur téléphone que la plupart de vos clients le verront.",
          "À qui appartiendront le site et les accès si on arrête de travailler ensemble ? Demandez à recevoir les accès (domaine, hébergement, code) à la livraison.",
          "Qu'est-ce qui est inclus exactement ? Nombre de pages, nombre de corrections, délai de livraison, formation : tout doit figurer sur un devis écrit.",
        ],
      },
      { type: "heading", text: "Avez-vous vraiment besoin d'un site ?" },
      {
        type: "paragraph",
        text: "Pas toujours, et pas tout de suite. Pour un commerce de quartier, une fiche Google Maps bien remplie et un WhatsApp Business bien réglé suffisent souvent pour commencer, et ils sont gratuits. Le site devient utile quand vous voulez présenter beaucoup de produits, être trouvé par des clients qui ne vous connaissent pas encore, ou inspirer confiance à des entreprises et à des partenaires.",
      },
      {
        type: "paragraph",
        text: "Si vous hésitez, c'est justement l'objet de notre audit gratuit de 30 minutes : on regarde votre activité ensemble et on vous dit franchement ce qui vaut la peine d'être fait, site ou pas.",
      },
    ],
  },
  {
    slug: "llama-3-3-70b-avatar-amah",
    title: "Llama 3.3 70B : le modèle qui faisait tourner Avatar Amah, et pourquoi on vient d'en changer",
    summary:
      "Le modèle qui propulsait notre chatbot Avatar Amah vient d'être déprécié par Groq. Ce qu'était Llama 3.3 70B, pourquoi on l'avait choisi, et vers quoi on migre.",
    tag: "Intelligence artificielle",
    publishedAt: "2026-08-16",
    readingMinutes: 4,
    cover: "/blog/llama-3-3-70b-avatar-amah.svg",
    ogImage: "/blog/llama-3-3-70b-avatar-amah.jpg",
    content: [
      {
        type: "paragraph",
        text: "Avatar Amah, le chatbot public de Vision Amah, tournait depuis son lancement sur Llama 3.3 70B, servi par l'infrastructure Groq. Ce modèle vient d'être déprécié — l'occasion d'expliquer ce qu'il était, pourquoi on l'avait choisi, et ce qui le remplace.",
      },
      { type: "heading", text: "Ce qu'était Llama 3.3 70B" },
      {
        type: "paragraph",
        text: "Publié par Meta en décembre 2024, Llama 3.3 70B est un modèle dense — ses 70 milliards de paramètres s'activent tous à chaque requête, contrairement aux architectures « mixture of experts ». Malgré sa taille modeste face aux modèles plus récents, ses résultats de référence rivalisaient avec des modèles bien plus grands comme Llama 3.1 405B — un rapport performance/taille qui en faisait un choix pragmatique pour un usage en production. Fenêtre de contexte : 128 000 tokens, avec un support multilingue officiel incluant le français.",
      },
      { type: "heading", text: "Pourquoi ce choix pour Avatar Amah" },
      {
        type: "list",
        items: [
          "Latence : servi sur l'infrastructure Groq (LPU, pas GPU classique), les réponses arrivent quasi instantanément — important pour un chatbot public où chaque seconde d'attente coûte de l'engagement.",
          "Coût : le tarif par token sur Groq restait largement inférieur aux modèles propriétaires équivalents, un critère décisif pour un service gratuit et illimité en usage normal.",
          "Qualité du français : un niveau de fluidité suffisant pour la persona « The Amah » — volontairement courte, dense, jamais de liste ni de formule de politesse.",
        ],
      },
      { type: "heading", text: "La dépréciation, et ce qui change" },
      {
        type: "paragraph",
        text: "Le 17 juin 2026, Groq a annoncé la dépréciation de llama-3.3-70b-versatile (ainsi que de llama-3.1-8b-instant). Leur remplacement recommandé pour un usage généraliste : gpt-oss-120b, un modèle ouvert publié par OpenAI en août 2025 sous licence Apache 2.0.",
      },
      {
        type: "paragraph",
        text: "Contrairement à Llama 3.3 70B, gpt-oss-120b utilise une architecture « mixture of experts » : sur ses 117 milliards de paramètres au total, seuls 5,1 milliards s'activent réellement à chaque requête (128 experts par couche, 4 actifs par token) — un compromis qui lui permet de tourner sur un seul GPU 80 Go tout en visant des résultats proches d'o4-mini sur les benchmarks de raisonnement. Sa fenêtre de contexte grimpe à 131 000 tokens.",
      },
      {
        type: "paragraph",
        text: "Avatar Amah tourne désormais sur ce nouveau modèle, toujours via Groq, sans changement visible pour les visiteurs du site — c'est exactement l'objectif d'une migration de ce type.",
      },
      { type: "heading", text: "Ce que ça dit de notre approche" },
      {
        type: "paragraph",
        text: "Les modèles d'IA évoluent vite, et des dépréciations comme celle-ci sont normales. Ce qui compte, c'est de suivre ces changements avant qu'ils ne cassent quelque chose en production — pas après. Si un outil IA tourne sur un modèle qui pourrait être retiré du jour au lendemain, c'est exactement le genre de vérification qu'on fait lors d'un audit.",
      },
    ],
  },
];

// Typographie française : espace insécable avant « : ; ! ? » et à l'intérieur
// des guillemets, pour qu'un signe ne se retrouve jamais seul en début de ligne.
export function insecables(texte: string) {
  return texte.replace(/ ([:;!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
}

// Image par défaut de chaque catégorie, si un article n'a pas sa vignette.
const COUVERTURE_PAR_CATEGORIE: Record<string, { cover: string; ogImage: string }> = {
  Conseils: { cover: "/blog/prix-site-web-questions-avant-de-payer.svg", ogImage: "/blog/prix-site-web-questions-avant-de-payer.jpg" },
  "Intelligence artificielle": { cover: "/blog/llama-3-3-70b-avatar-amah.svg", ogImage: "/blog/llama-3-3-70b-avatar-amah.jpg" },
};
const COUVERTURE_DU_SITE = { cover: "/og-image.jpg", ogImage: "/og-image.jpg" };

export function couverture(post: BlogPost) {
  const defaut = COUVERTURE_PAR_CATEGORIE[post.tag] ?? COUVERTURE_DU_SITE;
  return { cover: post.cover ?? defaut.cover, ogImage: post.ogImage ?? defaut.ogImage };
}

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
