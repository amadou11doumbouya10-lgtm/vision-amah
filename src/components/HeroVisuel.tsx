import Image from "next/image";

// Visuel du hero : de vrais écrans, pas de maquette inventée. Le site d'un
// client (MECEF ET FILS), la maquette réelle de MarchéPilot AI (données de
// démonstration affichées comme telles) et le tutoriel CampusMarket sur la
// boutique de démonstration. Sur mobile, seul l'écran principal s'affiche.
function Barre({ adresse }: { adresse: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 bg-[#0d1526] px-3 py-2">
      <span className="flex gap-1" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </span>
      <span className="mx-auto truncate rounded-full bg-white/5 px-3 py-0.5 font-mono text-[10px] text-white/60">{adresse}</span>
    </div>
  );
}

export default function HeroVisuel() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none" aria-label="Exemples de réalisations Vision Amah" role="group">
      {/* Écran principal : le site client MECEF ET FILS */}
      <figure className="flottant relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-[0_40px_100px_-30px_rgba(2,107,222,0.55)]">
        <Barre adresse="mecef-site.vercel.app" />
        <div className="relative aspect-video">
          <Image
            src="/projects/mecef-et-fils.jpg"
            alt="Site vitrine de MECEF ET FILS, réalisé par Vision Amah"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="object-cover object-top"
          />
        </div>
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-background/85 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
          Projet client · MECEF ET FILS
        </figcaption>
      </figure>

      {/* Deuxième écran : MarchéPilot AI, en retrait (ordinateur seulement) */}
      <figure className="flottant-lent absolute -bottom-16 -left-10 z-0 hidden w-[62%] overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] opacity-90 shadow-2xl lg:block">
        <div className="relative aspect-video">
          <Image src="/projects/marchepilot-maquette.jpg" alt="Maquette de MarchéPilot AI" fill sizes="25vw" className="object-cover object-top" />
        </div>
        <figcaption className="absolute bottom-2 left-2 rounded-full bg-background/85 px-2.5 py-0.5 text-[10px] font-medium text-amber-300">
          Prototype · MarchéPilot AI
        </figcaption>
      </figure>

      {/* Téléphone : tutoriel CampusMarket (ordinateur seulement) */}
      <figure className="flottant absolute -bottom-20 -right-4 z-20 hidden w-[30%] overflow-hidden rounded-[1.6rem] border-4 border-[#0b1220] bg-[#0b1220] shadow-2xl ring-1 ring-white/10 lg:block">
        <div className="relative aspect-[9/16]">
          <Image src="/projects/campusmarket-tutoriel-affiche.jpg" alt="CampusMarket sur téléphone" fill sizes="15vw" className="object-cover" />
        </div>
        <figcaption className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-background/85 px-2.5 py-0.5 text-[10px] font-medium text-accent">
          Bêta · CampusMarket
        </figcaption>
      </figure>
    </div>
  );
}
