// Lecture des jetons de mouvement définis dans globals.css (:root), pour les
// animations pilotées en JavaScript : aucune durée ni courbe en dur ailleurs.

export function jeton(nom: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(nom).trim();
}

/** Durée d'un jeton (« 320ms » ou « 0.32s ») en millisecondes. */
export function dureeMs(nom: string) {
  const valeur = jeton(nom);
  const n = parseFloat(valeur);
  if (!Number.isFinite(n)) return 0;
  return valeur.endsWith("ms") ? n : n * 1000;
}

export function mouvementReduit() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
