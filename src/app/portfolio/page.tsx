import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import ProjectCardVideo from "@/components/ProjectCardVideo";
import ToolsMarquee from "@/components/ToolsMarquee";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio — Amadou Doumbouya",
  description:
    "Développeur web & IA autodidacte basé à Conakry, Guinée. Créateur de Theamah+, Amah Agent, Vision Amah. Spécialisé Next.js, Python, cybersécurité et IA.",
  // Sans cette ligne, la page hérite de l'URL canonique « / » du layout et
  // Google la considère comme une copie de l'accueil.
  alternates: { canonical: "/portfolio" },
};

const skills = [
  {
    category: "Front-end",
    icon: "◈",
    items: ["HTML5", "CSS3", "JavaScript ES6+", "TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "PWA"],
  },
  {
    category: "Back-end & BDD",
    icon: "◉",
    items: ["Node.js", "Python", "Tkinter", "Prisma ORM", "PostgreSQL", "SQLite", "REST API", "Netlify Functions"],
  },
  {
    category: "IA & Agents",
    icon: "◎",
    items: ["Anthropic API", "Groq API", "Llama 3.3 70B", "Gemini Live", "Playwright", "PyInstaller", "TMDB API"],
  },
  {
    category: "Machine Learning & Data",
    icon: "◍",
    items: [
      "Régression linéaire & logistique",
      "Descente de gradient",
      "Régularisation",
      "Feature engineering",
      "NumPy (vectorisation)",
      "scikit-learn (LogisticRegression, TF-IDF)",
      "Matplotlib",
      "PyTorch (réseaux de neurones, dropout)",
    ],
  },
  {
    category: "E-Commerce",
    icon: "◇",
    items: ["Shopify", "Liquid", "Stripe"],
  },
  {
    category: "Outils & Déploiement",
    icon: "◆",
    items: ["Git / GitHub", "Vercel", "GitHub Pages", "Claude Code", "VS Code", "Service Workers"],
  },
  {
    category: "Cybersécurité",
    icon: "◈",
    items: ["Kali Linux", "Nmap", "Metasploit", "Wireshark", "OSINT", "Pentesting", "XSS / CSP"],
  },
];

const timeline = [
  {
    date: "2026",
    title: "Fondateur — Vision Amah",
    place: "Conakry, Guinée · Solutions IA & Web · Next.js / TypeScript / Claude",
    desc: "Création de Vision Amah, une agence spécialisée en IA, chatbots conversationnels, développement web et cybersécurité. Conception et déploiement du site complet (Next.js 15, Tailwind, Framer Motion) avec PWA, SEO avancé, Vercel Analytics et formulaire de contact Formspree.",
  },
  {
    date: "2026",
    title: "Développeur Full-Stack — Projets clients",
    place: "MECEF ET FILS · Les Slameurs de la Nation · Next.js / TypeScript",
    desc: "Site vitrine et vidéo de présentation de MECEF ET FILS, entreprise de BTP de Siguiri (en ligne). Site du collectif Les Slameurs de la Nation, en ligne pour la 2ᵉ édition de leur soirée, et plateforme en développement (agenda, adhésion, billetterie mobile money, votes du public), dans le cadre d'un partenariat.",
  },
  {
    date: "2026",
    title: "Créateur — Amah Agent",
    place: "Projet commercial · Windows AI Agent · Python / Groq / PyInstaller",
    desc: "Assistant IA local pour Windows avec 101 outils intégrés (fichiers, email, navigateur, Excel, voix…), mémoire SQLite persistante, interface HUD, mode live Gemini, système de licence offline, packaging .exe standalone.",
  },
  {
    date: "2026",
    title: "Créateur — Theamah+ Streaming",
    place: "Projet personnel · Déployé sur GitHub Pages",
    desc: "Application Netflix-style 100% côté client — 600 000+ titres via TMDB API, sous-titres SRT/VTT, système de comptes SHA-256, mode admin, PWA installable. Sans backend ni dépendances npm.",
  },
  {
    date: "2025–2026",
    title: "Développeur Full-Stack — Projets personnels",
    place: "Next.js · Prisma · PostgreSQL · Shopify · JavaScript",
    desc: "Plateforme de billetterie TicketFlow (en développement : maquette interactive en place, paiement et backend à venir), application de gestion de fret Allemagne → Afrique (en développement, Next.js + Prisma + PostgreSQL), boutique Shopify Vertex Shop, générateur de contenu cybersécurité (Python + Anthropic API).",
  },
  {
    date: "2025",
    title: "Auto-formation — Cybersécurité & IA",
    place: "Kali Linux · Nmap · Metasploit · API Anthropic / Groq",
    desc: "Approfondissement en cybersécurité offensive et défensive (pentesting, OSINT, analyse réseau) et premiers développements avec des APIs d'intelligence artificielle.",
  },
  {
    date: "2024",
    title: "Auto-formation — Développement Web",
    place: "HTML · CSS · JavaScript · React · Next.js · Node.js · Git",
    desc: "Apprentissage autonome des fondamentaux du web et des frameworks modernes. Développeur autodidacte basé à Conakry, Guinée 🇬🇳.",
  },
];

const certifications = [
  {
    title: "Getting Started with Generative AI",
    issuer: "IBM SkillsBuild",
    date: "16 juillet 2026",
    note: "Fondamentaux, éthique de l'IA, LLM et modèles IBM Granite",
    href: "https://www.credly.com/badges/1a6c872c-f34c-41fd-b145-bb9dc463046d/public_url",
    image: "/certifications/cert-ibm-genai.png",
    pdf: null,
    obtained: true,
  },
  {
    title: "Fondamentaux de l'IA Générative",
    issuer: "IBM SkillsBuild",
    date: "2026",
    note: "Module de la certification Getting Started with Generative AI",
    href: null,
    image: "/certifications/cert-fondamentaux-ia.jpg",
    pdf: "/certifications/cert-fondamentaux-ia.pdf",
    obtained: true,
  },
  {
    title: "Introduction aux LLMs",
    issuer: "IBM SkillsBuild",
    date: "2026",
    note: "Module de la certification Getting Started with Generative AI",
    href: null,
    image: "/certifications/cert-introduction-llm.jpg",
    pdf: "/certifications/cert-introduction-llm.pdf",
    obtained: true,
  },
  {
    title: "Éthique de l'IA Générative",
    issuer: "IBM SkillsBuild",
    date: "2026",
    note: "Module de la certification Getting Started with Generative AI",
    href: null,
    image: "/certifications/cert-ethique-ia.jpg",
    pdf: "/certifications/cert-ethique-ia.pdf",
    obtained: true,
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI / Stanford Online",
    date: "Juillet 2026",
    note: "Cours 1 de la Machine Learning Specialization",
    href: null,
    image: null,
    pdf: null,
    obtained: true,
  },
  {
    title: "Web Development Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "2026",
    note: null,
    href: "https://www.credly.com/badges/56c12464-2aa6-4a56-95b9-62ca2a5cf4c0/public_url",
    image: null,
    pdf: null,
    obtained: true,
  },
  {
    title: "Microsoft Azure AI Engineer Associate (AI-102)",
    issuer: "Microsoft",
    date: "En préparation",
    note: null,
    href: null,
    image: null,
    pdf: null,
    obtained: false,
  },
  {
    title: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    date: "En préparation",
    note: null,
    href: null,
    image: null,
    pdf: null,
    obtained: false,
  },
];

const stats = [
  // Calculé depuis projects.ts : le chiffre suit les ajouts. « Conçus » et non
  // « déployés » : certains projets sont en développement ou des maquettes.
  { num: String(projects.length), label: "Projets conçus" },
  { num: "101", label: "Outils — Amah Agent" },
  { num: "600K+", label: "Titres — Theamah+" },
  { num: "3", label: "Ventures actives" },
];

export default function PortfolioPage() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-background pt-24">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgb(var(--accent)/0.12)_0%,transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgb(var(--accent)/0.06)_0%,transparent_50%)]" />
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-16 px-6 py-20 md:grid-cols-2 md:items-center">
          {/* text */}
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-widest-plus text-accent">
              Disponible pour de nouveaux projets
            </p>
            <h1 className="mb-3 text-balance text-5xl font-black uppercase leading-tight tracking-tight sm:text-7xl">
              Amadou
              <br />
              <span className="text-accent">Doumbouya</span>
            </h1>
            <p className="mb-6 text-lg text-white/60">
              Développeur <span className="text-white font-semibold">Web & IA</span>
            </p>
            <p className="mb-8 max-w-md text-balance text-sm leading-relaxed text-white/50">
              Développeur autodidacte basé à Conakry, Guinée 🇬🇳. Je crée des applications web modernes, des agents IA locaux et j&apos;aide les entreprises à rester sécurisées — du e-commerce aux outils IA Windows, tout construit avec précision.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projets"
                className="rounded-full bg-accent px-8 py-3 text-sm font-semibold uppercase tracking-widest-plus text-white transition hover:bg-accent/85"
              >
                Voir mes projets
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/30 px-8 py-3 text-sm font-semibold uppercase tracking-widest-plus text-white transition hover:bg-white/10"
              >
                Me contacter
              </a>
              <a
                href="https://github.com/amadou11doumbouya10-lgtm"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 px-8 py-3 text-sm font-semibold uppercase tracking-widest-plus text-white transition hover:bg-white/10"
              >
                GitHub →
              </a>
            </div>
          </div>

          {/* avatar */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-[-16px] animate-pulse rounded-full border border-accent/30" />
              <div className="absolute inset-[-32px] rounded-full border border-accent/10" />
              <div className="relative z-10 h-64 w-64 overflow-hidden rounded-full border-2 border-accent/40 shadow-[0_0_60px_rgb(var(--accent)/0.2)]">
                <Image
                  src="/about/amadou-doumbouya.jpg"
                  alt="Amadou Doumbouya"
                  fill
                  priority
                  className="object-cover"
                  sizes="256px"
                />
              </div>
              <span className="absolute bottom-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-green-500 text-xs text-white">✓</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="border-t border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-8 text-center ${i > 0 ? "border-l border-white/10" : ""}`}
            >
              <p className="text-4xl font-black text-accent">{s.num}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-widest-plus text-white/50">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── OUTILS ── */}
      <ToolsMarquee titre="Les outils avec lesquels je construis" bordures="border-b" />

      {/* ── PROJETS ── */}
      <section id="projets" className="border-t border-white/10 bg-background py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
            Réalisations
          </p>
          <h2 className="mb-3 text-4xl font-bold uppercase sm:text-5xl">Mes Projets</h2>
          <p className="mb-16 max-w-xl text-sm leading-relaxed text-white/50">
            Des projets que j&apos;ai conçus et développés de A à Z, du prototype à la mise en ligne.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projets/${project.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 transition hover:border-accent/50 hover:bg-white/[0.03]"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-white/5">
                  {/* Mêmes composants que la grille de l'accueil : la vidéo ne se
                      charge qu'à l'approche de l'écran, et l'image passe par
                      l'optimiseur (AVIF/WebP à la bonne taille) au lieu d'envoyer
                      la photo d'origine — décisif sur une connexion lente. */}
                  {project.video ? (
                    <ProjectCardVideo
                      src={project.video}
                      alt={project.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <Image
                      src={project.image ?? "/og-image.jpg"}
                      alt={project.name}
                      fill
                      className={`transition duration-300 group-hover:scale-105 ${
                        project.fit === "contain" ? "object-contain p-6" : "object-cover"
                      }`}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  )}
                </div>
                <div className="flex flex-col gap-2 p-6">
                  <p className="text-xs font-medium uppercase tracking-widest-plus text-accent">
                    {project.tag}
                  </p>
                  <h3 className="font-semibold">{project.name}</h3>
                  <p className="text-sm leading-relaxed text-white/50">{project.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPÉTENCES ── */}
      <section id="competences" className="border-t border-white/10 bg-white/[0.02] py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
            Savoir-faire
          </p>
          <h2 className="mb-3 text-4xl font-bold uppercase sm:text-5xl">Compétences</h2>
          <p className="mb-16 max-w-xl text-sm leading-relaxed text-white/50">
            Les technologies et outils que j&apos;utilise pour construire des produits de qualité.
          </p>
          {/* Colonnes CSS (masonry) plutôt qu'une grille : chaque carte prend la hauteur
              de son contenu, sinon les catégories courtes héritent de la hauteur de la
              plus longue et laissent un grand vide. */}
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {skills.map((group) => (
              <div
                key={group.category}
                className="mb-5 break-inside-avoid rounded-2xl border border-white/10 bg-background p-6"
              >
                <p className="mb-4 text-xs font-bold uppercase tracking-widest-plus text-accent">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARCOURS ── */}
      <section id="parcours" className="border-t border-white/10 bg-background py-28">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
            Expérience
          </p>
          <h2 className="mb-3 text-4xl font-bold uppercase sm:text-5xl">Parcours</h2>
          <p className="mb-16 max-w-xl text-sm leading-relaxed text-white/50">
            Mon évolution dans le développement web et l&apos;intelligence artificielle.
          </p>

          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => (
              <div key={i} className="grid grid-cols-[80px_1fr] gap-8 sm:grid-cols-[120px_1fr]">
                <p className="pt-1 text-right text-xs font-bold text-white/50">{item.date}</p>
                <div className="relative border-l border-accent/20 pl-8">
                  <span className="absolute -left-[5px] top-[6px] h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent)/0.6)]" />
                  <p className="mb-1 font-semibold text-white">{item.title}</p>
                  <p className="mb-2 text-xs font-medium text-accent">{item.place}</p>
                  <p className="text-sm leading-relaxed text-white/50">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications" className="border-t border-white/10 bg-white/[0.02] py-28">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
            Certifications
          </p>
          <h2 className="mb-3 text-4xl font-bold uppercase sm:text-5xl">Mes Certifications</h2>
          <p className="mb-16 max-w-xl text-sm leading-relaxed text-white/50">
            Formation continue en IA, machine learning, développement web et cybersécurité.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className={`flex flex-col rounded-2xl border transition ${
                  cert.obtained
                    ? "border-white/10 bg-background hover:border-accent/40"
                    : "border-dashed border-white/15 bg-background/50"
                }`}
              >
                {/* L'aperçu ouvre le document d'origine (PDF) quand il existe,
                    sinon l'image elle-même. */}
                {cert.image && (
                  <a
                    href={cert.pdf ?? cert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[1.414] w-full overflow-hidden rounded-t-2xl border-b border-white/10"
                  >
                    <Image
                      src={cert.image}
                      alt={`Certificat ${cert.title}`}
                      fill
                      className="object-cover transition duration-300 hover:scale-105"
                      sizes="(min-width: 640px) 350px, 100vw"
                    />
                  </a>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest-plus ${
                          cert.obtained
                            ? "bg-accent/15 text-accent"
                            : "bg-white/5 text-white/60"
                        }`}
                      >
                        {cert.obtained ? "Obtenu" : "En cours"}
                      </span>
                      <span className="text-xs text-white/50">{cert.date}</span>
                    </div>
                    <p className="mb-1 font-semibold leading-snug text-white">{cert.title}</p>
                    <p className="text-xs font-medium text-accent">{cert.issuer}</p>
                    {cert.note && (
                      <p className="mt-2 text-xs leading-relaxed text-white/50">{cert.note}</p>
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-4">
                    {cert.href && (
                      <a
                        href={cert.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold uppercase tracking-widest-plus text-accent underline underline-offset-4 hover:text-white"
                      >
                        Vérifier sur Credly →
                      </a>
                    )}
                    {cert.pdf && (
                      <a
                        href={cert.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold uppercase tracking-widest-plus text-accent underline underline-offset-4 hover:text-white"
                      >
                        Voir le certificat →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="border-t border-white/10 bg-background py-28">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">
            Contact
          </p>
          <h2 className="mb-3 text-4xl font-bold uppercase sm:text-5xl">Me Contacter</h2>
          <p className="mb-16 max-w-xl text-sm leading-relaxed text-white/50">
            Vous avez un projet en tête ? Je lis tous mes messages.
          </p>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              {[
                { icon: "✉", label: "Email", value: "amadou@visionamah.com", href: "mailto:amadou@visionamah.com" },
                { icon: "◉", label: "GitHub", value: "amadou11doumbouya10-lgtm", href: "https://github.com/amadou11doumbouya10-lgtm" },
                { icon: "◎", label: "WhatsApp", value: "+224 611 76 85 52", href: "https://wa.me/224611768552" },
                { icon: "◈", label: "Localisation", value: "Conakry, Guinée — disponible à distance", href: null },
              ].map((item) => {
                const El = item.href ? "a" : "div";
                return (
                  <El
                    key={item.label}
                    {...(item.href
                      ? { href: item.href, target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-background p-5 transition hover:border-accent/40"
                  >
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-accent/30 text-accent">
                      {item.icon}
                    </span>
                    <div>
                      <p className="mb-0.5 text-xs font-bold uppercase tracking-widest-plus text-white/50">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold text-white">{item.value}</p>
                    </div>
                  </El>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-background p-8">
              <p className="mb-6 text-sm font-semibold text-white/60">
                Envoyez-moi un message — je lis tout personnellement.
              </p>
              <ContactForm />
              <p className="mb-4 mt-8 text-center text-xs uppercase tracking-widest-plus text-white/50">
                ou directement
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href="https://wa.me/224611768552?text=Bonjour%20Amadou%2C%20j%27ai%20vu%20votre%20portfolio%20et%20j%27aimerais%20discuter%20d%27un%20projet."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-widest-plus text-white transition hover:bg-accent/85"
                >
                  Écrire sur WhatsApp
                </a>
                <a
                  href="mailto:amadou@visionamah.com?subject=Prise%20de%20contact%20%E2%80%94%20Portfolio&body=Bonjour%20Amadou%2C%0A%0AJ%27ai%20vu%20votre%20portfolio%20et%20j%27aimerais%20discuter%20d%27un%20projet.%0A%0A"
                  className="flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold uppercase tracking-widest-plus text-white transition hover:bg-white/10"
                >
                  Envoyer un email
                </a>
                <p className="text-center text-xs text-white/50">
                  Ou réservez un audit IA gratuit sur{" "}
                  <Link href="/#contact" className="text-accent underline underline-offset-4">
                    Vision Amah →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
