// Le fondateur, présenté sur /nous (seule page où il parle en « je »).
// Certifications reprises de l'ancienne page /portfolio, redirigée vers /nous.

export const fondateur = {
  nom: "Amadou Doumbouya",
  photo: "/about/amadou-doumbouya.jpg",
  github: "https://github.com/amadou11doumbouya10-lgtm",
  email: "amadou@visionamah.com",
  presentation: [
    "J'ai créé Vision Amah fin 2025 à Conakry pour construire des outils qui répondent aux vrais problèmes des entreprises d'ici.",
    "Développeur autodidacte, je travaille sur le web, l'intelligence artificielle et l'automatisation. Avant Vision Amah, j'ai réalisé mes premiers projets en binôme avec un ami : une boutique Shopify et une plateforme de suivi de colis.",
  ],
};

export type Certification = {
  titre: string;
  organisme: string;
  date: string;
  obtenue: boolean;
  lien?: string;
};

export const certifications: Certification[] = [
  {
    titre: "Supervised Machine Learning: Regression and Classification",
    organisme: "DeepLearning.AI / Stanford Online",
    date: "Juillet 2026",
    obtenue: true,
  },
  {
    titre: "Getting Started with Generative AI",
    organisme: "IBM SkillsBuild",
    date: "16 juillet 2026",
    obtenue: true,
    lien: "https://www.credly.com/badges/1a6c872c-f34c-41fd-b145-bb9dc463046d/public_url",
  },
  {
    titre: "Web Development Fundamentals",
    organisme: "IBM SkillsBuild",
    date: "2026",
    obtenue: true,
    lien: "https://www.credly.com/badges/56c12464-2aa6-4a56-95b9-62ca2a5cf4c0/public_url",
  },
  { titre: "Microsoft Azure AI Engineer Associate (AI-102)", organisme: "Microsoft", date: "En préparation", obtenue: false },
  { titre: "Certified in Cybersecurity (CC)", organisme: "ISC2", date: "En préparation", obtenue: false },
];

export const principes = [
  "Construire avant de multiplier",
  "Valider avant d'investir",
  "Commercialiser avant de complexifier",
  "Protéger nos technologies",
  "Mesurer avec des données réelles",
];

export const vision =
  "Devenir une entreprise technologique africaine reconnue pour ses propres produits et technologies, en commençant par la Guinée.";

export const mission =
  "Concevoir des outils accessibles et fiables qui font gagner du temps aux entreprises, aux institutions et à la population.";
