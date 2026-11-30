"use client";

import { useEffect, useRef } from "react";

// Barre d'accent en haut des articles : sa largeur suit la lecture (transform
// scaleX, une mise à jour par image au plus pendant le défilement).
export default function ProgressionLecture({ cible }: { cible: string }) {
  const barre = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const article = document.querySelector<HTMLElement>(cible);
    if (!article || !barre.current) return;
    let image = 0;
    const maj = () => {
      image = 0;
      const r = article.getBoundingClientRect();
      const parcours = r.height - window.innerHeight;
      const p = parcours > 0 ? Math.min(1, Math.max(0, -r.top / parcours)) : 1;
      barre.current!.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const surDefilement = () => {
      if (!image) image = requestAnimationFrame(maj);
    };
    maj();
    window.addEventListener("scroll", surDefilement, { passive: true });
    window.addEventListener("resize", surDefilement);
    return () => {
      window.removeEventListener("scroll", surDefilement);
      window.removeEventListener("resize", surDefilement);
      cancelAnimationFrame(image);
    };
  }, [cible]);

  return <div ref={barre} className="progression-lecture" aria-hidden="true" />;
}
