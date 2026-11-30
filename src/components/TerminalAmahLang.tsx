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

function Ligne({ texte }: { texte: string }) {
  if (texte === "") return <div className="h-[1.6em]" />;
  // Coloration simple : mots-clés en accent, textes entre guillemets en vert.
  const morceaux = texte.split(/("[^"]*"|\b[A-Za-z_]+\b)/g);
  return (
    <div className="whitespace-pre">
      {morceaux.map((m, i) =>
        m.startsWith('"') ? (
          <span key={i} className="text-emerald-300">
            {m}
          </span>
        ) : MOTS_CLES.has(m) ? (
          <span key={i} className="text-accent">
            {m}
          </span>
        ) : (
          <span key={i}>{m}</span>
        ),
      )}
    </div>
  );
}

export default function TerminalAmahLang() {
  return (
    <div className="terminal-amahlang overflow-hidden rounded-xl border border-white/10 bg-[#04070e]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </span>
        <span className="font-mono text-[11px] text-white/50">exemple.amah</span>
      </div>
      <div className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.6] text-white/80 sm:text-[13px]">
        {LIGNES_AMAHLANG.map((ligne, i) => (
          <Ligne key={i} texte={ligne} />
        ))}
        <p className="mt-3 text-emerald-300">› {RESULTAT_LEXER}</p>
      </div>
    </div>
  );
}
