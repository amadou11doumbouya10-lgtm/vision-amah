import type { ElementType, ReactNode } from "react";

// Le composant d'apparition du site : la « mise au point » (flou → net), une
// seule fois, quand l'élément entre dans l'écran. Il ne pose que des attributs :
// un seul IntersectionObserver (MouvementVision.tsx) gère toute la page, et les
// transitions vivent dans globals.css.
// - stagger : les enfants directs apparaissent en cascade (60 ms, 6 au plus).
// - delai : retard en millisecondes avant l'apparition.
export default function Reveal({
  as: Balise = "div",
  stagger = false,
  delai,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  stagger?: boolean;
  delai?: number;
  className?: string;
  children: ReactNode;
  [attribut: string]: unknown;
}) {
  return (
    <Balise
      {...rest}
      {...(stagger ? { "data-reveal-stagger": "" } : { "data-reveal": "" })}
      className={className}
      style={delai ? ({ "--reveal-delai": `${delai}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Balise>
  );
}
