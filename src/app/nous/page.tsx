import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnTetePage from "@/components/EnTetePage";
import { poles } from "@/data/poles";
import { projetsVisibles } from "@/data/projects";
import { certifications, fondateur, mission, principes, vision } from "@/data/fondateur";
import { metadonneesPage } from "@/lib/seo";

export const metadata = metadonneesPage({
  titre: "Nous",
  description:
    "Vision Amah, structure technologique fondée fin 2025 à Conakry par Amadou Doumbouya : vision, mission, principes et architecture du groupe.",
  chemin: "/nous",
});

export default function NousPage() {
  return (
    <main id="main-content" className="bg-background">
      <Navbar />
      <EnTetePage libelle="Nous" titre="Transformer les besoins réels en technologies utiles" />

      <section aria-label="Vision et mission" className="bg-background py-16">
        <div data-reveal-stagger="" className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">Vision</h2>
            <p className="text-lg leading-relaxed text-white/80">{vision}</p>
          </div>
          <div>
            <h2 className="mb-3 text-xs font-medium uppercase tracking-widest-plus text-accent">Mission</h2>
            <p className="text-lg leading-relaxed text-white/80">{mission}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="principes-titre" className="border-t border-white/10 bg-background py-16">
        <div className="mx-auto max-w-5xl px-6">
          <h2 id="principes-titre" className="mb-8 text-2xl font-bold uppercase sm:text-3xl">
            Nos principes
          </h2>
          <ol data-reveal-stagger="" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {principes.map((p, i) => (
              <li key={p} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <p className="mt-2 font-medium leading-snug text-white">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="architecture-titre" className="border-t border-white/10 bg-background py-16">
        <div className="mx-auto max-w-5xl px-6">
          <h2 id="architecture-titre" className="mb-10 text-2xl font-bold uppercase sm:text-3xl">
            L&apos;architecture du groupe
          </h2>
          <div className="flex flex-col items-center">
            <p className="rounded-xl bg-accent px-6 py-3 font-bold uppercase tracking-widest text-white">Vision Amah</p>
            <span className="h-8 w-px bg-white/20" aria-hidden="true" />
          </div>
          <ul data-reveal-stagger="" className="grid gap-4 border-t border-white/20 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {poles.map((pole) => {
              const exemples = projetsVisibles.filter((p) => p.pole === pole.id && !p.avantVisionAmah).slice(0, 3);
              return (
                <li key={pole.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="font-semibold text-white">{pole.nom}</p>
                  <p className="mt-2 text-sm text-white/60">{exemples.map((p) => p.name).join(", ")}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="fondateur-titre" className="border-t border-white/10 bg-background py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div data-reveal="" className="grid gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 md:grid-cols-[200px_1fr]">
            <div className="relative mx-auto aspect-[4/5] w-48 overflow-hidden rounded-xl md:w-full">
              <Image src={fondateur.photo} alt={fondateur.nom} fill sizes="200px" className="object-cover" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest-plus text-accent">Fondateur</p>
              <h2 id="fondateur-titre" className="mt-2 text-3xl font-bold">
                {fondateur.nom}
              </h2>
              {fondateur.presentation.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-white/75">
                  {p}
                </p>
              ))}
              <h3 className="mb-3 mt-8 text-xs font-medium uppercase tracking-widest-plus text-white/50">Formations</h3>
              <ul className="space-y-2">
                {certifications.map((c) => (
                  <li key={c.titre} className="text-sm leading-relaxed text-white/75">
                    {c.lien ? (
                      <a href={c.lien} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                        {c.titre}
                      </a>
                    ) : (
                      c.titre
                    )}{" "}
                    <span className="text-white/50">
                      · {c.organisme} · {c.obtenue ? c.date : "en préparation"}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-4 text-sm">
                <a href={fondateur.github} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
                  GitHub <span aria-hidden="true">→</span>
                </a>
                <a href={`mailto:${fondateur.email}`} className="text-white/70 hover:text-white">
                  {fondateur.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Signature" className="border-t border-white/10 bg-background py-20 text-center">
        <p className="text-2xl font-light text-white/80 sm:text-3xl">Basé à Conakry, conçu pour l&apos;Afrique.</p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-widest-plus text-accent">Think Beyond. Build the Future.</p>
        <Link href="/contact" className="mt-10 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent/85">
          Travailler avec nous
        </Link>
      </section>

      <Footer />
    </main>
  );
}
