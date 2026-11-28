# Les Slameurs de la Nation

Collectif culturel et artistique de Tombolia (Conakry) : quinze membres autour du slam, du théâtre, de la poésie, de l'éducation et des arts.

- **Site en ligne** : https://slameurs-de-la-nation.vercel.app (vitrine en ligne depuis le 17/11/2026, avant la 2ᵉ édition de leur soirée, le 28/11/2026)
- **Repo GitHub** : `amadou11doumbouya10-lgtm/plateforme-slam` (privé)
- **Relation** : client et partenaire. Vision Amah est cité comme partenaire technologique sur leur page « Nous soutenir ». Logo affiché avec leur accord (confirmé le 28/11/2026).

## État

- **En ligne** : le site de présentation (accueil avec l'annonce de la soirée, « Le collectif », « Nous soutenir »). La réservation de la soirée renvoie à la billetterie Keevent, gérée par le collectif.
- **En développement** : la plateforme complète (agenda, fiches des slameurs, adhésion, billetterie avec paiement mobile money, votes du public, points, espace partenaires). L'avancement est suivi dans le dossier `dev/` du dépôt.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4
- PostgreSQL (Neon) avec Prisma 7, Zod, Vitest
- Hébergement Vercel

## Sur le site Vision Amah

- Bandeau « Ils nous font confiance » de l'accueil (`src/data/clients.ts`, logo `public/clients/slameurs-de-la-nation.png`, version à fond transparent du logo fourni par le collectif)
- Fiche `/projets/slameurs-de-la-nation` (`src/data/projects.ts`). La capture `public/projects/slameurs-de-la-nation-soutenir.jpg` montre le haut de la page « Nous soutenir » avec l'affiche publique de la soirée : pas de badge daté ni de photo de groupe en grand format. Elle est affichée en entier (`fit: "contain"`), son fond clair gênant la lecture du titre en plein écran.
- Parcours du portfolio, étape « Projets clients »

Quand la plateforme sera en ligne, mettre à jour la fiche (résumé, fonctionnalités) et la carte du bandeau (`travail`).
