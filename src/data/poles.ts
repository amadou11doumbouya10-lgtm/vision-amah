import type { Pole } from "./projects";

// Les 4 pôles de Vision Amah (architecture du groupe). Pas de pôle Hardware &
// Robotics tant qu'il n'a aucun projet concret. Amah Core n'est pas un pôle :
// c'est le socle commun, présenté dans /labo.

export type InfoPole = {
  id: Pole;
  nom: string;
  court: string;
  phrase: string;
  lien: { href: string; label: string };
  /** Illustration maison (public/poles), en tête de la carte sur l'accueil. */
  illustration: string;
};

export const poles: InfoPole[] = [
  {
    id: "digital-services",
    nom: "Amah Digital Services",
    court: "Digital Services",
    phrase: "Ce que nous faisons pour vous : sites, boutiques, automatisation, design et maintenance.",
    lien: { href: "/solutions", label: "Nos services" },
    illustration: "/poles/digital-services.svg",
  },
  {
    id: "software",
    nom: "Amah Software",
    court: "Software",
    phrase: "Nos logiciels et plateformes : MarchéPilot AI, CampusMarket, Theamah+.",
    lien: { href: "/produits#software", label: "Voir les logiciels" },
    illustration: "/poles/software.svg",
  },
  {
    id: "ai",
    nom: "Amah AI",
    court: "AI",
    phrase: "Nos agents et outils d'intelligence artificielle : Amah Agent, Avatar Amah, le Générateur de cours.",
    lien: { href: "/produits#ai", label: "Voir les outils IA" },
    illustration: "/poles/ai.svg",
  },
  {
    id: "labs",
    nom: "Amah Labs",
    court: "Labs",
    phrase: "Recherche et open source : AmahLang, Données Guinée, Amah Core.",
    lien: { href: "/labo", label: "Découvrir le labo" },
    illustration: "/poles/labs.svg",
  },
];

export function getPole(id: Pole) {
  return poles.find((p) => p.id === id)!;
}
