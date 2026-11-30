# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the dev server (http://localhost:3000)
- `npm run build` — production build (also runs type-checking and linting)
- `npm run start` — serve the production build
- `npm run lint` — run ESLint (`next/core-web-vitals`, `next/typescript`)
- `npx tsc --noEmit` — type-check only, without a full build

There is no test suite in this project. Never run `next dev` and `next build` at the same time: they share `.next/` and break each other.

## Architecture

Marketing site of **Vision Amah**, a technology company founded in late 2025 in Conakry, Guinée, presented as a parent company with four poles and its own products (redesign of 30/11/2026, from the internal "Corporate Vision & Strategic Master Plan 2026–2045"). Next.js 15 (App Router, React 19), TypeScript, Tailwind CSS — no backend, no database, no CMS. Golden rule: **only show what really exists** — no empty pole, invented figure, team or client.

### Routes

- `/` — home (`src/app/page.tsx`), in order: `Navbar`, `Hero` (+ `HeroVisuel`: real screens; figures computed from `chiffres`), `ToolsMarquee` (kept right below the hero, where returning visitors know it), `Poles` (4 cards), `VitrineApplications` ("Nos applications", tabs, real screens/videos), `Clients` ("Nos réalisations"), `Methode`, `DerniersArticles` (3 latest posts), `FAQ`, `CtaAudit` (final call + form, anchor `#contact`), `Footer`.
- `/solutions` — "Nos services" (menu label "Services"): the 4 pillars of `src/data/solutions.ts`, each with an anchor (`#automatisation`, `#sites-boutiques`, `#logiciels-metier`, `#design-visibilite`), photo, icon, deliverables, SME use cases, consistent lead times and a quote CTA.
- `/produits` — every product (`produits` from `projects.ts`) with its real status, filterable by pole (`FiltreProduits`, the pole is read from / written to the URL hash, e.g. `/produits#ai`; FLIP animation).
- `/produits/[slug]` — product page (`produitsAvecFiche`): problem, description, features, real screen (`CadreApercu`), phone video when `videoTelephone` exists (CampusMarket tutorial), pages, architecture, stack, other products of the pole, JSON-LD `SoftwareApplication`.
- `/realisations` — client projects only (`projetsClients`, anchors `#mecef-et-fils`, `#slameurs-de-la-nation`), plus an "Avant Vision Amah" section (`projetsAvantVisionAmah`: Vertex Shop, Transport Agency, made in pairs before the company existed).
- `/labo` — Amah Labs: AmahLang (with `TerminalAmahLang`, the real example program and lexer result), Données Guinée, Amah Core, the 3D `AmahCoreSchema` ("Aperçu futur"), a GitHub follow call (no open-source repo is public yet, so no "contribute" call) and the technical notes (posts whose tag is not `Conseils`).
- `/ressources` — the `Conseils` guides; cards link to their `/blog/...` URL (no duplicated content).
- `/blog`, `/blog/[slug]` — unchanged URLs; articles have a reading progress bar (`ProgressionLecture`).
- `/nous` — vision, mission, 5 principles, the 4 poles, the founder (the only page where he speaks in "je"), certifications, signature.
- `/contact` — form (with a preferred time slot for the audit), WhatsApp ("Réserver un créneau" prefilled), email, social links.
- `/liens` — "link in bio" page for the social bios (standalone, no Navbar).
- Old URLs redirect permanently (`next.config.mjs`, `redirections()`): `/services/[slug]` → `/solutions#[pillar]`, `/projets/[slug]` → `/produits/[slug]` or `/realisations#[slug]`, `/projets/ticketing-platform` → `/produits/plateforme-slameurs`, `/portfolio` → `/nous`, plus catch-alls. **Never put files in `public/services/` or `public/projets/`: the catch-alls would redirect them** (service photos live in `public/photos/`).
- `/sitemap.xml` (`src/app/sitemap.ts`) lists only current URLs; `/robots.txt` (`robots.ts`); icons in `src/app/`; `/og-image.jpg`; `not-found.tsx`; `error.tsx`.

### Data (single sources — no project or service hard-coded in pages)

- `src/data/projects.ts` — every project: `slug`, `name`, `pole` (`digital-services` | `software` | `ai` | `labs`), `status` (`en-ligne` | `operationnel` | `beta` | `prototype` | `en-conception`, labels in `STATUTS`), `type` (`produit` | `client` | `outil-interne` | `open-source`), `tagline`, `problem`, `description`, optional `url`, `repoHref`, `client`, `featured`, `visible: false` (prepared but shown nowhere: Diagnostic avicole), `avantVisionAmah`, `sansFiche` (Amah Core), `image`, `video`, `videoTelephone`, `apercu` (frame type). Every status line carries `// À VÉRIFIER` until Vision Amah confirms it. Exports the selections (`produits`, `projetsClients`, `projetsAvantVisionAmah`, `produitsPhares`, `vitrineAccueil`, `produitsAvecFiche`), `lienProjet()` and `chiffres` (home figures, always computed).
- `src/data/poles.ts` — the 4 poles (no Hardware & Robotics pole until it has a real project; Amah Core is not a pole).
- `src/data/solutions.ts` — the 4 pillars and `DELAIS` (showcase site 1–2 weeks, shop or app 2–4 weeks: use these everywhere). `anciensServices` must stay aligned with the redirect table of `next.config.mjs`. No online/mobile payment promise.
- `src/data/clients.ts` — real clients only, logos shown with their consent; optional `temoignage` (nothing is displayed until a real one is provided).
- `src/data/fondateur.ts` — founder, certifications, principles, vision, mission.
- `src/data/faq.ts` — FAQ, also used for the `FAQPage` JSON-LD.
- `src/data/socials.ts` — `EMAIL_CONTACT` and official social accounts.
- `src/data/blog.ts` — articles (typed blocks, no Markdown); `cover` (+ `ogImage`) with a default per category via `couverture()`; `insecables()` for French punctuation.

### Motion identity ("la vision qui se précise")

- Tokens in `globals.css` `:root` (`--motion-fast` 150ms, `--motion-base` 320ms, `--motion-slow` 650ms, `--ease-vision`, `--stagger` 60ms, `--flou-mise-au-point`) and in `tailwind.config.ts` (`duration-fast|base|slow`, `ease-vision`); JS reads them through `src/lib/mouvement.ts`. No hard-coded duration or easing elsewhere.
- Signature move: blur → sharp ("mise au point"). Elements with `data-reveal` (or children of `data-reveal-stagger`, max 6 in cascade) are revealed once by the single IntersectionObserver of `MouvementVision.tsx` (mounted in `layout.tsx`, also drives counters, the method line and the hero halo). `Reveal.tsx` is the component form of the same attributes.
- Content is hidden only when the inline script has put `.js` on the `#vision` wrapper (not on `<html>`: React 19 rewrites `<html>` attributes at hydration). If the engine hasn't started after 4 s, `.js` is removed and everything shows.
- `<h1>` titles use `mise-au-point-titre` / `titre-hero .mot` (blur only, no opacity): painted on first frame, LCP unaffected.
- Only `transform`, `opacity` and `filter` are animated. No auto-advancing carousel. Everything decorative stops with `prefers-reduced-motion`. No animation library (framer-motion was removed).

### Components (main ones)

- `Navbar.tsx` — menu with familiar labels: Services (`/solutions`), Produits, Réalisations, Labo, Blog (active on `/ressources` too), Nous, button "Audit gratuit"; sliding accent underline; blurred and shorter on scroll (`.entete::before`).
- `ProduitCard.tsx` / `StatusBadge.tsx` — product card (image, pole, status, tagline, stretched link) and status badge (`suffixeType()` adds "outil interne" / "open source prévu").
- `CadreApercu.tsx` — real screen in a browser bar, a window, or a file view; `ProjectCardVideo.tsx` adds a lazy video on top.
- `CampusMarketMockup.tsx` — HTML phone of CampusMarket with demo products only ("Démo" badges); filters match the products' categories. Shown on the CampusMarket product page.
- `AmahCoreSchema.tsx` — 3D layered schema (CSS 3D), `SHOW_AMAH_CORE_SECTION`.
- `ContactForm.tsx` — Formspree (`NEXT_PUBLIC_FORMSPREE_ID`), honeypot `_gotcha`, optional time slot, animated check on success.
- `WhatsAppFloat.tsx`, `AvatarAmahWidget.tsx` — floating widgets mounted in `layout.tsx`.

### Visual language

Dark navy theme (`--background` #060a14, RGB channels for Tailwind opacity), uppercase tracked headings, single accent `--accent` #026bde (logo) used as light; `text-accent` = `--accent-text` #3489e5 for ≥4.5:1 contrast. Status colors: green (En ligne / Opérationnel), accent blue (Bêta), amber (Prototype), grey (En conception). Fonts: local Geist. Keep the identity: no new palette or typeface.

### Static assets

- `public/projects/` — real screenshots and in-house SVG illustrations (16:9) for projects without a screen; `marchepilot-maquette.jpg` is the real mockup (demo data labelled as such).
- `public/photos/` — 4 CC0 photos for the service pillars (from the old service pages).
- `public/video/projects/` — `theamah.mp4`, `campusmarket-tutoriel.mp4` (demo shop only; the CampusMarket ad is not used: it shows real vendors' products).
- `public/clients/`, `public/blog/` (SVG + 1200×630 JPG for `og:image`), `public/campusmarket/`, `public/about/`, `public/certifications/`.
- Every stock photo's source is in `docs/CREDITS-PHOTOS.md`; any new image must be free for commercial use and listed there.

### Metadata and SEO

- `src/lib/seo.ts` — `metadonneesPage()` gives each page its own title, description, canonical = `og:url`, `og:image`, `twitter:*`. The root layout declares no canonical (it would be inherited).
- `layout.tsx` — JSON-LD `WebSite` + `Organization` (email, WhatsApp, Conakry, social accounts, GitHub); no `keywords` meta. Product pages add `SoftwareApplication`, the home FAQ adds `FAQPage`. One `<h1>` per page.
- `siteUrl` = `https://visionamah.com`.

### Security (`next.config.mjs`)

CSP restricted to the origins used (self, Formspree, Avatar Amah, Vercel Analytics; `'unsafe-eval'` only in development), HSTS, `X-Frame-Options: DENY` + `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`.

### Environment variables (Vercel)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form ID — activates the contact form |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console token |

### Other notes

- Next.js 15: dynamic route `params` is a Promise (`await params`).
- Path alias `@/*` → `src/*`. AVIF/WebP image optimization enabled.
- See `docs/PROJET.md` for the French write-up and `docs/projets/` for one note per project.
