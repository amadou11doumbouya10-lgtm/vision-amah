# Vision Amah — documentation du site

## 1. Vue d'ensemble

Site de **Vision Amah**, structure technologique fondée fin 2025 à Conakry par Amadou Doumbouya. Depuis la refonte du 30/11/2026, le site présente Vision Amah comme une **maison mère** : quatre pôles, des produits et des projets clients, plutôt qu'un développeur indépendant. L'architecture vient du document stratégique interne « Corporate Vision & Strategic Master Plan 2026–2045 ».

**Règle d'or : on n'affiche que ce qui existe vraiment.** Pas de pôle vide, pas de faux chiffres, pas d'équipe inventée, pas de clients fictifs. Chaque statut de projet porte `// À VÉRIFIER` dans le code tant que Vision Amah ne l'a pas confirmé.

- **URL de production** : https://visionamah.com (`www.visionamah.com` et `vision-amah.vercel.app` y redirigent)
- **Contact** : contact@visionamah.com (entreprise) ; amadou@visionamah.com (fondateur)
- **Réseaux** : Instagram, Facebook, LinkedIn (`src/data/socials.ts`)
- **Langue** : français, ton « nous » partout ; le fondateur parle en « je » uniquement sur `/nous`.

### Les 4 pôles

| Pôle | Rôle | Projets |
|---|---|---|
| Amah Digital Services | Ce qu'on fait pour les clients | MECEF ET FILS, Les Slameurs de la Nation (et, avant Vision Amah : Vertex Shop, Transport Agency) |
| Amah Software | Logiciels et plateformes | MarchéPilot AI, CampusMarket Guinée, Theamah+, Plateforme Slameurs |
| Amah AI | Agents et outils d'IA | Amah Agent, Avatar Amah, Générateur de cours IA, Cyber Content Generator, Vision Amah Prospection (Diagnostic avicole IA : préparé, masqué) |
| Amah Labs | Recherche et open source | AmahLang, Données Guinée, Amah Core |

Amah Core n'est ni un pôle ni un produit : c'est le socle technique commun, en conception, présenté sur `/labo` par un schéma 3D marqué « Aperçu futur ».

### Routes

| Route | Contenu |
|---|---|
| `/` | Hero (vrais écrans, chiffres calculés), bandeau des outils (juste sous le hero, comme avant), 4 pôles, « Nos applications », « Nos réalisations », méthode, derniers articles, FAQ, appel final |
| `/solutions` | « Nos services » : 4 piliers avec ancres, photos, livrables, cas d'usage, délais |
| `/produits`, `/produits/[slug]` | Tous les produits filtrables par pôle ; une fiche par produit |
| `/realisations` | Projets clients, et « Avant Vision Amah » |
| `/labo` | AmahLang, Données Guinée, Amah Core (schéma 3D), notes techniques |
| `/ressources` | Les guides « Conseils », qui renvoient vers `/blog/...` |
| `/blog`, `/blog/[slug]` | Articles (adresses inchangées) |
| `/nous` | Vision, mission, principes, pôles, fondateur |
| `/contact` | Formulaire (avec créneau préféré), WhatsApp, email |
| `/liens` | Page « lien en bio » des réseaux sociaux |

Menu : **Services · Produits · Réalisations · Labo · Blog · Nous** + bouton « Audit gratuit ». Les noms Services, Réalisations et Blog ont été gardés pour les visiteurs habitués à l'ancien site.

### Redirections (aucune ancienne adresse ne renvoie une 404)

Dans `next.config.mjs` (`redirections()`, permanentes) :

| Ancienne adresse | Nouvelle adresse |
|---|---|
| `/services/automatisation-ia`, `/services/chatbots` | `/solutions#automatisation` |
| `/services/plateformes-web`, `/services/ecommerce` | `/solutions#sites-boutiques` |
| `/services/logiciels-metier`, `cybersecurite`, `maintenance-sites` | `/solutions#logiciels-metier` |
| `/services/infographie-design`, `marketing-digital` | `/solutions#design-visibilite` |
| `/projets/mecef-et-fils`, `slameurs-de-la-nation`, `vertex-shop`, `transport-agency` | `/realisations#[slug]` |
| `/projets/[produit]` | `/produits/[produit]` |
| `/projets/ticketing-platform` | `/produits/plateforme-slameurs` |
| `/portfolio` | `/nous` |
| toute autre adresse `/services/…` ou `/projets/…` | `/solutions` ou `/produits` |

**Attention** : ne jamais ranger de fichiers dans `public/services/` ou `public/projets/`, les filets de sécurité les redirigeraient. Les photos des services sont dans `public/photos/`.

## 2. Stack technique

Next.js 15 (App Router) + React 19, TypeScript, Tailwind CSS 3, polices Geist locales, `next/image` (AVIF/WebP), Vercel (déploiement, Analytics), Formspree (formulaire). Aucune bibliothèque d'animation : tout est en CSS, avec un peu de JavaScript (`MouvementVision.tsx`).

## 3. Données (sources uniques)

| Fichier | Contenu |
|---|---|
| `src/data/projects.ts` | Tous les projets : pôle, statut, type, accroche, problème résolu, description, visuels. Sélections exportées (`produits`, `projetsClients`, `vitrineAccueil`…) et chiffres de l'accueil calculés (`chiffres`). |
| `src/data/poles.ts` | Les 4 pôles |
| `src/data/solutions.ts` | Les 4 piliers de `/solutions` et les délais (`DELAIS`) |
| `src/data/clients.ts` | Clients réels, logos affichés avec leur accord, témoignage facultatif |
| `src/data/fondateur.ts` | Fondateur, certifications, principes, vision, mission |
| `src/data/faq.ts` | Questions fréquentes (aussi en JSON-LD `FAQPage`) |
| `src/data/blog.ts` | Articles (blocs typés), vignette `cover` avec image par défaut par catégorie |
| `src/data/socials.ts` | Email de contact et réseaux officiels |

**Statuts** : En ligne (vert), Opérationnel (vert : fonctionne et sert déjà, sans être un site en ligne), Bêta (bleu), Prototype (orange), En conception (gris).

## 4. Identité de mouvement : « la vision qui se précise »

- **Jetons** (seules valeurs du site) : `--motion-fast` 150 ms, `--motion-base` 320 ms, `--motion-slow` 650 ms, courbe `--ease-vision` = `cubic-bezier(0.22, 1, 0.36, 1)`, cascade de 60 ms plafonnée à 6 éléments. Dans `globals.css` et `tailwind.config.ts`.
- **Mise au point** : titres et cartes passent de flou et transparent à net (`data-reveal`, `data-reveal-stagger`, composant `Reveal`), une seule fois, grâce à un seul IntersectionObserver.
- **Trait de lumière** : reflet sur le bouton principal, lumière qui fait le tour des cartes de pôles, badges « En ligne » qui pulsent, ligne de la méthode dessinée au défilement.
- **Autres** : hero mot par mot et halo qui suit le curseur (ordinateur), écrans du hero qui flottent, compteurs, filtre de `/produits` en FLIP, terminal AmahLang qui s'écrit, schéma 3D d'Amah Core, barre de lecture des articles, en-tête flouté au défilement, coche à l'envoi du formulaire.
- **Règles** : seuls `transform`, `opacity` et `filter` sont animés ; contenu visible sans JavaScript ; titres h1 sans opacité (le LCP n'attend pas) ; pas de carrousel automatique ; tout est coupé avec « réduire les animations ».

## 5. SEO

- Chaque page a ses propres titre, description, canonical (= `og:url`), image de partage et balises Twitter (`src/lib/seo.ts`).
- JSON-LD : `WebSite` + `Organization` sur toutes les pages, `SoftwareApplication` sur les fiches produits, `FAQPage` sur l'accueil. Pas de balise `keywords`. Un seul h1 par page.
- `sitemap.xml` : uniquement les adresses actuelles.

## 6. Sécurité HTTP (`next.config.mjs`)

CSP limitée aux origines utilisées, HSTS, `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, sans en-tête `X-Powered-By`.

## 7. Modifier le contenu

| Ce que tu veux changer | Où |
|---|---|
| Ajouter un projet, changer un statut | `src/data/projects.ts` (+ visuel dans `public/projects/`) |
| Ajouter un client ou son témoignage | `src/data/clients.ts` (+ logo dans `public/clients/`, avec son accord) |
| Services, délais | `src/data/solutions.ts` (et la table des redirections si un service change de pilier) |
| Publier un article | `src/data/blog.ts` (+ illustration SVG et JPG dans `public/blog/`) |
| FAQ | `src/data/faq.ts` |
| Afficher ou masquer le schéma d'Amah Core | `SHOW_AMAH_CORE_SECTION` dans `src/components/AmahCoreSchema.tsx` |
| Afficher Diagnostic avicole IA | `visible: false` à retirer dans `projects.ts`, une fois la fiche complétée |
| Menu | `links` dans `src/components/Navbar.tsx` |

## 8. Commandes utiles

```bash
npm run dev          # serveur de développement (http://localhost:3000)
npm run build        # build de production (types + lint)
npx tsc --noEmit     # vérification des types seule
```

Ne jamais lancer `dev` et `build` en même temps : ils partagent le dossier `.next`.
