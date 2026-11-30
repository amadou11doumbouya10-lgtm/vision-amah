"use client";

import { useEffect, useRef, useState } from "react";
import { mouvementReduit } from "@/lib/mouvement";

// Extrait du vrai programme d'exemple d'AmahLang (Desktop/Amahlang/
// Teste_amah_lang.py) et vrai résultat de son lexer prototype : 63 tokens,
// 9 mots-clés, 13 symboles. Ne pas inventer de sortie d'exécution : ce
// prototype découpe le code, il ne l'exécute pas encore.
export const LIGNES_AMAHLANG = [
  'let nom = "Awa"',
  "let age = 20",
  "",
  "if age >= 18 {",
  '    print("Majeure")',
  "}",
  "",
  "def carre(x: Int) -> Int {",
  "    return x * x",
  "}",
];

export const RESULTAT_LEXER = "lexer prototype : 63 tokens · 9 mots-clés · 13 symboles";

const MOTS_CLES = new Set(["let", "if", "else", "def", "return", "for", "in", "print", "Int"]);
const TOTAL = LIGNES_AMAHLANG.reduce((n, l) => n + l.length, 0);
const VITESSE_MS = 22; // un caractère toutes les 22 ms : environ 3 s pour tout l'extrait

// Coloration simple (mots-clés en accent, textes en vert), coupée après
// `visibles` caractères pendant l'écriture.
function Ligne({ texte, visibles }: { texte: string; visibles: number }) {
  if (texte === "") return <div className="h-[1.6em]" />;
  const morceaux = texte.split(/("[^"]*"|\b[A-Za-z_]+\b)/g);
  let reste = visibles;
  return (
    <div className="whitespace-pre">
      {morceaux.map((m, i) => {
        if (reste <= 0) return null;
        const part = m.slice(0, reste);
        reste -= m.length;
        const classe = m.startsWith('"') ? "text-emerald-300" : MOTS_CLES.has(m) ? "text-accent" : undefined;
        return (
          <span key={i} className={classe}>
            {part}
          </span>
        );
      })}
    </div>
  );
}

// S'écrit comme dans un terminal, une seule fois, à son apparition. Sans
// JavaScript ou avec « réduire les animations », tout est affiché d'emblée.
export default function TerminalAmahLang() {
  const ref = useRef<HTMLDivElement>(null);
  const [ecrits, setEcrits] = useState(TOTAL);
  const [etat, setEtat] = useState<"attente" | "en-cours" | "fini">("attente");

  useEffect(() => {
    const el = ref.current;
    if (!el || mouvementReduit()) {
      setEtat("fini");
      return;
    }
    let minuterie = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setEcrits(0);
        setEtat("en-cours");
        let n = 0;
        minuterie = window.setInterval(() => {
          n += 1;
          setEcrits(n);
          if (n >= TOTAL) {
            window.clearInterval(minuterie);
            setEtat("fini");
          }
        }, VITESSE_MS);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(minuterie);
    };
  }, []);

  // Budget de caractères réparti sur les lignes, dans l'ordre.
  let budget = ecrits;
  const ligneCurseur = etat === "en-cours" ? LIGNES_AMAHLANG.findIndex((_, i) => {
    const avant = LIGNES_AMAHLANG.slice(0, i + 1).reduce((s, l) => s + l.length, 0);
    return avant >= ecrits;
  }) : -1;

  return (
    <div ref={ref} className="terminal-amahlang overflow-hidden rounded-xl border border-white/10 bg-[#04070e]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </span>
        <span className="font-mono text-[11px] text-white/50">exemple.amah</span>
      </div>
      {/* Texte complet pour les lecteurs d'écran, sans attendre l'écriture. */}
      <p className="sr-only">
        Programme AmahLang d&apos;exemple : {LIGNES_AMAHLANG.filter(Boolean).join(" ; ")}. Résultat : {RESULTAT_LEXER}.
      </p>
      <div
        aria-hidden="true"
        data-ecriture={etat}
        className="terminal-code overflow-x-auto p-4 font-mono text-[12px] leading-[1.6] text-white/80 sm:text-[13px]"
      >
        {LIGNES_AMAHLANG.map((ligne, i) => {
          const visibles = Math.max(0, Math.min(ligne.length, budget));
          budget -= ligne.length;
          return (
            <div key={i} className="relative">
              <Ligne texte={ligne} visibles={visibles} />
              {i === ligneCurseur && <span className="curseur-terminal absolute top-[0.25em]" style={{ left: `${visibles}ch` }} />}
            </div>
          );
        })}
        <p className="resultat-lexer mt-3 text-emerald-300">› {RESULTAT_LEXER}</p>
      </div>
    </div>
  );
}
