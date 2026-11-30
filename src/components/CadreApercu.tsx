import Image from "next/image";
import ProjectCardVideo from "./ProjectCardVideo";
import type { Project } from "@/data/projects";

// Vrai écran d'un produit dans un cadre : barre d'adresse (navigateur),
// fenêtre déjà titrée (capture d'application) ou fichier produit par l'outil.
export default function CadreApercu({ projet, priorite = false }: { projet: Project; priorite?: boolean }) {
  const apercu = projet.apercu ?? { cadre: "navigateur" as const };
  const contenu = apercu.fichier ? (
    <div className="h-full overflow-hidden p-5 font-mono text-[11px] leading-relaxed text-white/70 sm:p-7 sm:text-xs">
      {apercu.fichier.lignes.map((ligne, i) =>
        ligne === "" ? (
          <div key={i} className="h-3" />
        ) : (
          <p key={i} className={ligne.startsWith("#") ? "font-semibold text-accent" : undefined}>
            {ligne}
          </p>
        ),
      )}
    </div>
  ) : (
    <>
      {projet.image && (
        <Image
          src={projet.image}
          alt={`Écran de ${projet.name}`}
          fill
          priority={priorite}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className={projet.fit === "contain" ? "object-contain" : "object-cover object-top"}
        />
      )}
      {/* La vidéo se pose par-dessus la capture, seulement à l'approche de l'écran. */}
      {projet.video && (
        <div className="absolute inset-0">
          <ProjectCardVideo
            src={projet.video}
            alt={`Démonstration de ${projet.name}`}
            className="h-full w-full object-cover object-top"
          />
        </div>
      )}
    </>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-[0_40px_100px_-40px_rgba(2,107,222,0.5)]">
      {apercu.cadre !== "fenetre" && (
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </span>
          {(apercu.adresse ?? apercu.fichier?.chemin) && (
            <span className="mx-auto min-w-0 truncate rounded-full bg-white/5 px-4 py-1 font-mono text-[11px] text-white/60">
              {apercu.adresse ?? apercu.fichier?.chemin}
            </span>
          )}
        </div>
      )}
      <div className="relative aspect-video bg-background">{contenu}</div>
    </div>
  );
}
