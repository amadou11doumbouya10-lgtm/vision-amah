import { EMAIL_CONTACT, reseauxSociaux } from "@/data/socials";

export default function Footer() {
  return (
    // Les bulles WhatsApp et Avatar Amah restent fixées en bas à droite : marge
    // basse sur mobile (contenu centré, empilé) et marge droite au-delà de sm,
    // pour que l'adresse email ne passe jamais sous elles.
    <footer className="border-t border-white/10 bg-background pb-44 pt-10 sm:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-xs text-white/50 sm:flex-row sm:pr-28">
        <p>© {new Date().getFullYear()} Vision Amah. Tous droits réservés.</p>
        <nav aria-label="Vision Amah sur les réseaux sociaux">
          <ul className="flex items-center gap-3">
            {reseauxSociaux.map((reseau) => (
              <li key={reseau.nom}>
                <a
                  href={reseau.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vision Amah sur ${reseau.nom}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-accent/50 hover:text-white focus-visible:border-accent focus-visible:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                    <path d={reseau.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          <a
            href={`mailto:${EMAIL_CONTACT}`}
            className="underline-offset-4 transition hover:text-white hover:underline"
          >
            {EMAIL_CONTACT}
          </a>
          {" · "}Conakry, Guinée 🇬🇳
        </p>
      </div>
    </footer>
  );
}
