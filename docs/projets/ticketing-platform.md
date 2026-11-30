# TicketFlow (Ticketing Platform) — retiré du site

> Retiré lors de la refonte du 30/11/2026 : remplacé par la Plateforme Slameurs (voir `plateforme-slameurs.md`). L'adresse `/projets/ticketing-platform` redirige vers `/produits/plateforme-slameurs`. Note conservée pour l'historique.

Maquette interactive complète d'une plateforme de billetterie en ligne, en une seule page HTML/CSS/JavaScript (sans rechargement, sans backend).

- **Statut** : en cours de développement (confirmé le 31/10/2026). La maquette front-end est en place ; le paiement en ligne (Stripe) et le backend restent à brancher. Ne pas présenter Stripe comme déjà intégré.

## Stack

- HTML/CSS/JavaScript (fichier unique)
- QR codes générés en SVG

## Pages / vues

| Page | Description |
|---|---|
| Accueil | Hero animé, ticker, grille d'événements avec filtres par catégorie (Concerts, Sport, Cinéma, Festivals) |
| Réservation | Détail de l'événement, plan de salle, sélection de billets, récapitulatif avec total recalculé en temps réel |
| Mes Billets | Billets avec QR codes SVG |
| Back Office | Dashboard KPIs + tableau des dernières commandes |

## Fonctionnalités

- Filtres d'événements fonctionnels par catégorie
- Recalcul dynamique du sous-total, des frais et du total
- Confirmation de paiement simulée (overlay animé avant redirection)
- Modal connexion / inscription avec bascule entre formulaires
- Responsive mobile complet (grilles adaptatives, menu hamburger)
- Notifications toast réutilisables

## État actuel et prochaines étapes

- Démonstration frontend uniquement : **aucune intégration de paiement réelle** (Stripe) ni backend pour le moment.
- Pistes : intégration Stripe réelle, tri des événements, back-office fonctionnel, recherche, accessibilité (focus, aria-labels).
