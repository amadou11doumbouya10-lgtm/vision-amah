import Reveal from "./Reveal";

// Schéma « Notre technologie, en couches ». Préparé mais pas affiché : Amah
// Core n'est montré en schéma que lorsqu'au moins deux produits partageront
// réellement ses briques. Passer le drapeau à true ce jour-là.
export const SHOW_AMAH_CORE_SECTION = false;

const PILIERS = ["Digital Services", "Software", "AI"];
const BRIQUES = ["identité", "agents IA", "données", "API", "paiement mobile"];

export default function AmahCoreSchema() {
  if (!SHOW_AMAH_CORE_SECTION) return null;
  return (
    <section aria-labelledby="technologie-titre" className="border-t border-white/10 bg-background py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 id="technologie-titre" className="mb-12 text-3xl font-bold uppercase sm:text-4xl">
          Notre technologie, en couches
        </h2>
        {/* Les couches s'empilent en cascade, puis des points de lumière circulent. */}
        <Reveal stagger className="schema-core grid gap-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {PILIERS.map((p) => (
              <div key={p} className="couche rounded-xl border border-white/10 bg-white/[0.03] py-4 text-center font-semibold">
                {p}
              </div>
            ))}
          </div>
          <div className="couche couche-core relative rounded-2xl border border-accent/50 bg-accent/10 p-6 text-center">
            {[20, 50, 80].map((x, i) => (
              <span
                key={x}
                aria-hidden="true"
                className="point-lumiere absolute -top-6 h-1.5 w-1.5 rounded-full bg-accent"
                style={{ left: `${x}%`, animationDelay: `${i * 0.6}s` }}
              />
            ))}
            <p className="text-xl font-bold uppercase tracking-widest">Amah Core</p>
            <p className="mt-2 font-mono text-xs text-white/60">{BRIQUES.join(" · ")}</p>
          </div>
          <div className="couche rounded-xl border border-white/10 bg-white/[0.03] py-4 text-center text-white/70">
            Amah Labs : recherche, AmahLang
          </div>
        </Reveal>
      </div>
    </section>
  );
}
