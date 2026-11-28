import Image from "next/image";
import Link from "next/link";
import { clients } from "@/data/clients";

// Bandeau « Ils nous font confiance » : les vrais clients de Vision Amah, avec
// leur logo sur une pastille blanche (le logo MECEF est noir, invisible sur le
// fond sombre). Chaque carte mène à la fiche du projet réalisé.
export default function Clients() {
  return (
    <section aria-labelledby="clients-titre" className="border-b border-white/10 bg-background py-14">
      <div className="mx-auto max-w-5xl px-6">
        <h2
          id="clients-titre"
          className="text-center text-xs font-medium uppercase tracking-widest-plus text-white/60"
        >
          Ils nous font confiance
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {clients.map((client) => (
            <li key={client.projet}>
              <Link
                href={`/projets/${client.projet}`}
                className="group flex h-full items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-accent/50 hover:bg-white/[0.06]"
              >
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-white p-2">
                  {/* Nom du client écrit juste à côté : le logo est décoratif ici. */}
                  <Image
                    src={client.logo}
                    alt=""
                    width={160}
                    height={160}
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-white">{client.nom}</span>
                  <span className="mt-0.5 block text-sm text-white/60">{client.activite}</span>
                  <span className="mt-2 block text-sm text-white/80">{client.travail}</span>
                  <span className="mt-3 inline-flex rounded-full border border-accent/40 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                    {client.relation}
                  </span>
                </span>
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
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
