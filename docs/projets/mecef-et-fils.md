# MECEF ET FILS

Premier client de Vision Amah : entreprise guinéenne de bâtiment et travaux publics, basée à Siguiri, active en Haute Guinée et à Conakry.

- **Site en ligne** : https://mecef-site.vercel.app (le domaine `mecefetfils.com` cité dans le README du projet n'est pas enregistré au 28/11/2026)
- **Repo GitHub** : `amadou11doumbouya10-lgtm/mecef-site` (public ; pas de bouton « Voir le code » sur la fiche, c'est un projet client)
- **Relation** : client. Logo affiché avec son accord (confirmé le 28/11/2026).

## Ce que Vision Amah a réalisé

- Le site vitrine (conception et développement)
- La vidéo de présentation de l'entreprise (livrée ; le fichier n'est pas dans ce dépôt, donc pas montrée sur le site)

## Stack du site

- Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- Leaflet (carte OpenStreetMap, sans clé d'API)
- Hébergement Vercel

## Fonctionnalités clés

- Accueil avec carrousel des vraies photos de chantier et chiffres clés
- Une page par pôle d'activité (construction et travaux publics, aménagement, équipements et fourniture, prestations diverses)
- Réalisations filtrables, galerie du chantier du Lot 10 (AGEROUTE, Siguiri)
- Pages Matériel, Partenariats, Actualités
- Carte interactive (Siguiri, Conakry), référencement local, données structurées

## Point d'attention

Le formulaire de contact passe par Resend ; d'après la documentation du projet, la clé `RESEND_API_KEY` n'était pas définie en production. Tant que c'est le cas, le formulaire affiche une erreur au lieu d'envoyer le message : la fiche Vision Amah ne le présente donc pas comme une fonctionnalité.

## Sur le site Vision Amah

- Bandeau « Ils nous font confiance » de l'accueil (`src/data/clients.ts`, logo `public/clients/mecef-et-fils.png`)
- Fiche `/projets/mecef-et-fils` (`src/data/projects.ts`, capture `public/projects/mecef-et-fils.jpg`, prise sur le site en ligne le 28/11/2026, sans la barre de contact du haut)
- Parcours du portfolio, étape « Projets clients »
