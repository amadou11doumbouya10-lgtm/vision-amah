// Clients et partenaires montrés dans le bandeau « Ils nous font confiance »
// de l'accueil. Uniquement des clients réels, qui ont donné leur accord pour
// l'affichage de leur logo (confirmé par Vision Amah le 28/11/2026). Chaque
// entrée renvoie à sa section de /realisations (src/data/projects.ts).

export type Client = {
  nom: string;
  activite: string;
  travail: string;
  relation: "Client" | "Client et partenaire";
  logo: string;
  projet: string;
  /** Vrai témoignage du client. Tant qu'il n'est pas fourni, aucun bloc ne s'affiche. */
  temoignage?: { texte: string; nom: string; role: string };
};

export const clients: Client[] = [
  {
    nom: "MECEF ET FILS",
    activite: "Bâtiment et travaux publics · Siguiri",
    travail: "Site vitrine et vidéo de présentation",
    relation: "Client",
    logo: "/clients/mecef-et-fils.png",
    projet: "mecef-et-fils",
    // temoignage: { texte: "…", nom: "…", role: "…" }, // À VÉRIFIER : à fournir par MECEF ET FILS
  },
  {
    nom: "Les Slameurs de la Nation",
    activite: "Collectif de slam et de poésie · Conakry",
    travail: "Site en ligne, plateforme en développement",
    relation: "Client et partenaire",
    logo: "/clients/slameurs-de-la-nation.png",
    projet: "slameurs-de-la-nation",
    // temoignage: { texte: "…", nom: "…", role: "…" }, // À VÉRIFIER : à fournir par le collectif
  },
];
