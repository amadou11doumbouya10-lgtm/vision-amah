import Image from "next/image";
import Link from "next/link";
import { EMAIL_CONTACT, reseauxSociaux } from "@/data/socials";
import { toolLogos } from "./toolLogos";
import { fondateur } from "@/data/fondateur";

const navigation = [
  { href: "/solutions", label: "Solutions" },
  { href: "/produits", label: "Produits" },
  { href: "/labo", label: "Labo" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/ressources", label: "Ressources" },
  { href: "/blog", label: "Blog" },
  { href: "/nous", label: "Nous" },
  { href: "/contact", label: "Contact" },
];

// Réseaux avec leur nom en clair (pas d'adresse brute), plus GitHub.
const reseaux = [
  ...reseauxSociaux.map((r) => ({ nom: r.nom, href: r.href, path: r.path })),
  { nom: "GitHub", href: fondateur.github, path: toolLogos["GitHub"] },
];

export default function Footer() {
  return (
    // Marge basse sur mobile : les bulles WhatsApp et Avatar Amah restent fixées
    // en bas à droite et ne doivent rien recouvrir.
    <footer className="border-t border-white/10 bg-background pb-44 pt-14 sm:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:pr-28">
        <div>
          <Image src="/logo.png" alt="Vision Amah" width={203} height={40} className="h-9 w-auto" />
          <p className="mt-4 text-sm text-white/60">Basé à Conakry, conçu pour l&apos;Afrique.</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest-plus text-accent">Think Beyond. Build the Future.</p>
        </div>
        <nav aria-label="Pied de page">
          <p className="mb-3 text-xs uppercase tracking-widest-plus text-white/50">Navigation</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {navigation.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/70 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest-plus text-white/50">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${EMAIL_CONTACT}`} className="text-white/70 hover:text-white">
                {EMAIL_CONTACT}
              </a>
            </li>
            <li>
              <a href="https://wa.me/224611768552" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white">
                WhatsApp : +224 611 76 85 52
              </a>
            </li>
            <li className="text-white/60">Conakry, Guinée</li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-widest-plus text-white/50">Réseaux</p>
          <ul className="space-y-2 text-sm">
            {reseaux.map((r) => (
              <li key={r.nom}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vision Amah sur ${r.nom}`}
                  className="inline-flex items-center gap-2.5 text-white/70 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 shrink-0">
                    <path d={r.path} />
                  </svg>
                  {r.nom}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-6 text-xs text-white/50">© {new Date().getFullYear()} Vision Amah. Tous droits réservés.</p>
    </footer>
  );
}
