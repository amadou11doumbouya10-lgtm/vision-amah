import { metadonneesPage } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { EMAIL_CONTACT, reseauxSociaux } from "@/data/socials";

// Page « lien en bio » : l'adresse visionamah.com/liens se met dans la bio
// Instagram, Facebook et LinkedIn. Vercel Analytics compte ses visites, ce qui
// mesure ce que les réseaux apportent au site.

export const metadata = metadonneesPage({
  titre: "Liens",
  description: "WhatsApp, site, produits, réalisations, blog et réseaux sociaux de Vision Amah, réunis sur une seule page.",
  chemin: "/liens",
});

const WHATSAPP_HREF = `https://wa.me/224611768552?text=${encodeURIComponent(
  "Bonjour, je viens de vos réseaux sociaux et je souhaite réserver l'audit gratuit de 30 minutes avec Vision Amah.",
)}`;

const WHATSAPP_PATH =
  "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.71.45 3.38 1.3 4.85L2 22l5.36-1.4a9.9 9.9 0 0 0 4.68 1.19h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.13-2.9-7C17.17 3.03 14.69 2 12.04 2Zm5.78 14.14c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.12.11-1.8-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.8-4.16-4.94-4.35-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.5-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.44.29.14.46.12.63-.07.17-.19.72-.83.91-1.12.19-.29.38-.24.63-.14.26.1 1.63.77 1.91.91.29.14.48.21.55.33.07.12.07.68-.17 1.36Z";

const liens = [
  { href: "/", label: "Le site Vision Amah", detail: "Services, réalisations et contact" },
  { href: "/produits", label: "Nos produits", detail: "Logiciels et outils IA, avec leur statut réel" },
  { href: "/realisations", label: "Nos réalisations", detail: "Les projets livrés pour nos clients" },
  { href: "/blog", label: "Le blog", detail: "Conseils pour commerçants et notes techniques" },
  { href: "/nous", label: "Qui sommes-nous", detail: "Vision, principes et fondateur" },
];

function Fleche() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-white"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export default function LiensPage() {
  return (
    // pb-40 : la bulle WhatsApp et le widget Avatar Amah (coin bas droit, sur
    // toutes les pages) ne doivent pas recouvrir les derniers liens.
    <main id="main-content" className="relative min-h-screen overflow-hidden bg-background px-4 pb-40 pt-14 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/3 bg-[radial-gradient(closest-side,rgb(var(--accent)/0.16),transparent)]"
      />

      <div className="relative mx-auto flex max-w-md flex-col items-center text-center">
        <Image
          src="/icon-512.png"
          alt=""
          width={96}
          height={96}
          priority
          className="h-24 w-24 rounded-full border border-white/15"
        />
        <h1 className="mt-5 text-2xl font-black uppercase tracking-tight">Vision Amah</h1>
        <p className="mt-2 text-balance text-sm text-white/70">
          Solutions informatiques &amp; IA : sites, applications et automatisations, depuis Conakry.
        </p>

        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-accent px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-accent/85"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5 shrink-0">
            <path d={WHATSAPP_PATH} />
          </svg>
          Réserver l&apos;audit gratuit sur WhatsApp
        </a>
        <a
          href={`mailto:${EMAIL_CONTACT}`}
          className="mt-3 flex w-full items-center justify-center gap-3 rounded-2xl border border-white/20 px-6 py-4 text-sm font-semibold text-white transition hover:border-accent/50 hover:bg-white/[0.06]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-5 w-5 shrink-0"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          {EMAIL_CONTACT}
        </a>
        <p className="mt-3 text-xs text-white/60">Audit de 30 minutes, sans engagement · Réponse sous 24 h</p>

        <ul className="mt-8 flex w-full flex-col gap-3">
          {liens.map((lien) => (
            <li key={lien.href}>
              <Link
                href={lien.href}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left transition hover:border-accent/50 hover:bg-white/[0.06]"
              >
                <span>
                  <span className="block text-sm font-semibold text-white">{lien.label}</span>
                  <span className="mt-0.5 block text-xs text-white/60">{lien.detail}</span>
                </span>
                <Fleche />
              </Link>
            </li>
          ))}
        </ul>

        <nav aria-label="Vision Amah sur les réseaux sociaux" className="mt-10">
          <ul className="flex items-center gap-3">
            {reseauxSociaux.map((reseau) => (
              <li key={reseau.nom}>
                <a
                  href={reseau.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vision Amah sur ${reseau.nom}`}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-accent/50 hover:text-white focus-visible:border-accent focus-visible:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
                    <path d={reseau.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-10 text-xs text-white/50">visionamah.com · Conakry, Guinée</p>
      </div>
    </main>
  );
}
