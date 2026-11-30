import { DELAIS } from "./solutions";

// Questions fréquentes : affichées par FAQ.tsx et reprises telles quelles dans
// le JSON-LD FAQPage. Ton « nous » (le « je » est réservé à la page /nous).
export const questionsFrequentes = [
  {
    q: "Combien de temps prend un projet ?",
    a: `Ça dépend du projet : un site vitrine prend ${DELAIS.siteVitrine}, une boutique en ligne ou une application sur mesure ${DELAIS.boutiqueOuApplication}. Vous recevez un délai précis dans votre devis, avant de commencer.`,
  },
  {
    q: "Comment se passe le paiement ?",
    a: "Un acompte de 50 % au démarrage du projet, puis le solde à la livraison. Aucun paiement caché, aucune surprise en cours de route.",
  },
  {
    q: "Puis-je modifier le site moi-même ensuite ?",
    a: "Oui. Selon le projet, vous repartez avec un accès simple pour modifier vos textes et vos images vous-même, ou avec une formation rapide si l'outil est plus technique. L'objectif : que vous ne dépendiez pas de nous pour chaque petit changement.",
  },
  {
    q: "Avec quels types d'entreprises travaillez-vous ?",
    a: "Petites et moyennes entreprises, commerces, indépendants, à Conakry comme ailleurs : restauration, mode, beauté, alimentation, BTP, services… Si vous avez besoin d'être visible en ligne ou de gagner du temps grâce à l'automatisation, on peut probablement travailler ensemble.",
  },
];
