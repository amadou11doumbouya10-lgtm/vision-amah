// /solutions : les 9 anciens services (src/data/services.ts, pages
// /services/[slug] redirigées ici) regroupés en 4 piliers, chacun avec son
// ancre. Délais cohérents partout sur le site : site vitrine 1 à 2 semaines,
// boutique ou application 2 à 4 semaines. Pas de promesse de paiement en ligne
// ni de paiement mobile tant que rien n'est construit.

export type Pilier = {
  id: "automatisation" | "sites-boutiques" | "logiciels-metier" | "design-visibilite";
  titre: string;
  probleme: string;
  livrables: string[];
  casUsage: string[];
  delai: string;
  /** Photo libre de droits (CC0, docs/CREDITS-PHOTOS.md), reprise des anciennes pages services. */
  image: string;
  /** Anciens services regroupés ici (pour les redirections). */
  anciensServices: string[];
  /** Produits ou projets qui illustrent le pilier. */
  exemples: string[];
};

export const DELAIS = {
  siteVitrine: "1 à 2 semaines",
  boutiqueOuApplication: "2 à 4 semaines",
};

export const piliers: Pilier[] = [
  {
    id: "automatisation",
    image: "/photos/automatisation.jpg",
    titre: "Automatisation et IA",
    probleme:
      "Les mêmes tâches reviennent chaque jour : répondre aux mêmes questions, recopier des chiffres, relancer des clients.",
    livrables: [
      "Un assistant IA qui lit vos documents et remplit vos fichiers (PDF, Excel)",
      "Un chatbot sur votre site ou vos réseaux, qui répond aux questions fréquentes et qualifie les demandes",
      "Des messages et des relances automatiques (emails, rappels)",
      "Une formation à l'utilisation, sans jargon technique",
    ],
    casUsage: [
      "Un commerce qui répond chaque jour sur WhatsApp aux mêmes questions (prix, horaires, livraison) : les réponses sont prêtes en un geste.",
      "Une PME qui recopie à la main ses ventes et ses paiements Orange Money dans Excel : le tableau se remplit tout seul.",
      "Une agence qui prend ses rendez-vous par téléphone : un chatbot les prend aussi le soir et le week-end.",
    ],
    delai: `${DELAIS.boutiqueOuApplication}, précisé après l'audit gratuit`,
    anciensServices: ["automatisation-ia", "chatbots"],
    exemples: ["amah-agent", "avatar-amah"],
  },
  {
    id: "sites-boutiques",
    image: "/photos/ecommerce.jpg",
    titre: "Sites et boutiques en ligne",
    probleme: "Vos clients vous cherchent en ligne et ne trouvent qu'une page Facebook, ou rien du tout.",
    livrables: [
      "Un site vitrine rapide et lisible sur téléphone, même avec une connexion lente",
      "Une boutique ou un catalogue en ligne, avec commande sur WhatsApp",
      "Une plateforme sur mesure : réservation, billetterie, abonnements",
      "Le référencement sur Google et la fiche Google Maps",
      "L'hébergement, un nom de domaine à votre nom et la mise en ligne",
    ],
    casUsage: [
      "Une entreprise de BTP qui veut montrer ses chantiers et recevoir des demandes de devis, comme MECEF ET FILS.",
      "Un commerce de quartier qui présente ses produits et prend les commandes sur WhatsApp.",
      "Un collectif ou une association qui annonce ses événements et cherche des partenaires, comme Les Slameurs de la Nation.",
    ],
    delai: `Site vitrine : ${DELAIS.siteVitrine}. Boutique ou plateforme : ${DELAIS.boutiqueOuApplication}.`,
    anciensServices: ["plateformes-web", "ecommerce"],
    exemples: ["mecef-et-fils", "slameurs-de-la-nation", "campusmarket"],
  },
  {
    id: "logiciels-metier",
    image: "/photos/logiciels-metier.jpg",
    titre: "Logiciels métier et maintenance",
    probleme:
      "Vos commandes, votre stock ou vos dossiers vivent dans des cahiers et des fichiers Excel qui se multiplient.",
    livrables: [
      "L'analyse de vos façons de travailler actuelles (papier, Excel)",
      "Un outil sur mesure : suivi des commandes, du stock, des clients ou des dossiers",
      "Des rapports et des statistiques générés automatiquement",
      "Un audit de sécurité de votre site ou de votre système, avec les corrections",
      "La maintenance après livraison : mises à jour, corrections, support",
    ],
    casUsage: [
      "Une entreprise qui répond aux appels d'offres et doit suivre ses pièces et ses dates limites : c'est le problème auquel s'attaque MarchéPilot AI.",
      "Une agence de transport qui suit ses colis de la réception jusqu'à la livraison.",
      "Un commerce qui veut savoir chaque soir ce qu'il a vendu et ce qu'il lui reste en stock.",
    ],
    delai: `Application : ${DELAIS.boutiqueOuApplication}. Maintenance : selon le contrat.`,
    anciensServices: ["logiciels-metier", "cybersecurite", "maintenance-sites"],
    exemples: ["marchepilot-ai", "plateforme-slameurs"],
  },
  {
    id: "design-visibilite",
    image: "/photos/infographie-design.jpg",
    titre: "Design et visibilité",
    probleme: "Sans identité claire ni présence sur Google, même un bon produit passe inaperçu.",
    livrables: [
      "Un logo et une identité visuelle",
      "Les maquettes de vos sites et applications",
      "Des visuels pour vos réseaux sociaux",
      "Le référencement naturel et la recherche locale (Conakry et environs)",
      "Les fichiers sources livrés, réutilisables de votre côté",
    ],
    casUsage: [
      "Un nouveau commerce qui a besoin d'un logo, d'une enseigne et de visuels cohérents.",
      "Une entreprise qui veut apparaître sur Google quand on cherche son métier à Conakry.",
      "Une marque qui publie chaque semaine sur Instagram et Facebook.",
    ],
    delai: "Précisé dans le devis, selon le nombre de supports.",
    anciensServices: ["infographie-design", "marketing-digital"],
    exemples: [],
  },
];

/** Ancre de /solutions pour chaque ancien slug de /services/[slug]. */
export const ancreParAncienService: Record<string, Pilier["id"]> = Object.fromEntries(
  piliers.flatMap((p) => p.anciensServices.map((s) => [s, p.id])),
);
