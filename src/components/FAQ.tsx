import JsonLd from "./JsonLd";
import { questionsFrequentes } from "@/data/faq";

// <details>/<summary> : les réponses sont dans le HTML servi (lisibles par
// Google et sans JavaScript), le navigateur gère l'ouverture et le clavier.
export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-titre" className="border-t border-white/10 bg-white/[0.02] py-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questionsFrequentes.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <div className="mx-auto max-w-3xl px-6">
        <h2 data-reveal="" id="faq-titre" className="mb-12 text-3xl font-bold uppercase sm:text-5xl">
          Questions fréquentes
        </h2>
        <div data-reveal="" className="divide-y divide-white/10 border-y border-white/10">
          {questionsFrequentes.map((item, i) => (
            <details key={item.q} className="faq-item group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left [&::-webkit-details-marker]:hidden">
                <span className="text-base font-semibold text-white sm:text-lg">{item.q}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl text-accent transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 text-sm leading-relaxed text-white/70">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
