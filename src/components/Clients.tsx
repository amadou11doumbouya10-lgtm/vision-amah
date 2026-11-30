import Image from "next/image";
import Link from "next/link";
import { clients } from "@/data/clients";
import { getProject } from "@/data/projects";

// « Ils nous font confiance » : les vrais clients, logo sur pastille blanche
// (le logo MECEF est noir). Un témoignage ne s'affiche que s'il a été fourni :
// jamais de bloc vide ni de texte de remplissage.
export default function Clients() {
  const temoignages = clients.filter((c) => c.temoignage);
  return (
    <section aria-labelledby="clients-titre" className="border-t border-white/10 bg-white/[0.02] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p data-reveal="" className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">03 — Ils nous font confiance</p>
        <h2 data-reveal="" id="clients-titre" className="text-3xl font-bold uppercase sm:text-5xl">
          Nos réalisations
        </h2>
        <ul data-reveal-stagger="" className="mt-12 grid gap-4 sm:grid-cols-2">
          {clients.map((client) => (
            <li key={client.projet}>
              <Link
                href={`/realisations#${client.projet}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-accent/50"
              >
                {/* Capture du vrai site livré au client. */}
                {getProject(client.projet)?.image && (
                  <span className="relative block aspect-video overflow-hidden border-b border-white/10 bg-[#0b1220]">
                    <Image
                      src={getProject(client.projet)!.image!}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 45vw, 100vw"
                      className={`transition-transform duration-slow ease-vision group-hover:scale-[1.03] ${
                        getProject(client.projet)!.fit === "contain" ? "object-contain" : "object-cover object-top"
                      }`}
                    />
                  </span>
                )}
                <span className="flex flex-1 items-center gap-5 p-5">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                    {/* Nom du client écrit juste à côté : le logo est décoratif ici. */}
                    <Image src={client.logo} alt="" width={128} height={128} className="h-full w-full object-contain" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-white">{client.nom}</span>
                    <span className="mt-0.5 block text-sm text-white/60">{client.activite}</span>
                    <span className="mt-2 block text-sm text-white/80">{client.travail}</span>
                    <span className="mt-3 inline-flex rounded-full border border-accent/40 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                      {client.relation}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-white">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {temoignages.length > 0 && (
          <ul className="temoignages mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible">
            {temoignages.map((c) => (
              <li key={c.projet} className="w-[85%] shrink-0 snap-start md:w-auto">
                <figure className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <blockquote className="text-lg leading-relaxed text-white">« {c.temoignage!.texte} »</blockquote>
                  <figcaption className="mt-3 text-sm text-white/60">
                    {c.temoignage!.nom}, {c.temoignage!.role}, {c.nom}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
