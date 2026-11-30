"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { dureeMs } from "@/lib/mouvement";

// Le moteur de mouvement du site, monté une fois dans layout.tsx :
// 1. apparitions (Reveal) : un seul IntersectionObserver, une seule fois ;
// 2. chiffres réels : comptage de 0 à la valeur à leur apparition ;
// 3. méthode : la ligne se dessine selon le défilement, les étapes s'allument ;
// 4. hero : halo qui suit le curseur, sur ordinateur seulement.
// Tout est coupé avec « réduire les animations ».

function compter(el: HTMLElement) {
  const duree = dureeMs("--motion-slow");
  const fin = Number(el.dataset.valeur);
  if (!Number.isFinite(fin) || el.dataset.compte) return;
  el.dataset.compte = "1";
  const debut = performance.now();
  let affiche = 0;
  const pas = (t: number) => {
    const p = duree > 0 ? Math.min(1, (t - debut) / duree) : 1;
    // Courbe proche de --ease-vision : rapide au départ, douce à l'arrivée.
    const v = Math.round(fin * (1 - Math.pow(1 - p, 3)));
    // Le texte n'est réécrit que si le chiffre change : chaque réécriture
    // oblige le navigateur à recalculer la mise en page.
    if (v !== affiche) {
      affiche = v;
      el.textContent = String(v);
    }
    if (p < 1) requestAnimationFrame(pas);
  };
  el.textContent = "0";
  requestAnimationFrame(pas);
}

export default function MouvementVision() {
  const pathname = usePathname();

  useEffect(() => {
    const racine = document.getElementById("vision");
    if (racine) racine.dataset.mouvement = "pret";

    // Animations décoratives en continu : après le chargement, au premier
    // moment où le navigateur est libre (globals.css, #vision[data-decor]).
    const lancerDecor = () => {
      const go = () => racine && (racine.dataset.decor = "actif");
      if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 3000 });
      else setTimeout(go, 1500);
    };
    if (document.readyState === "complete") lancerDecor();
    else window.addEventListener("load", lancerDecor, { once: true });
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nettoyages: (() => void)[] = [];

    // 1 et 2. Apparitions et compteurs.
    const cibles = document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-stagger]");
    const compteurs = document.querySelectorAll<HTMLElement>(".compteur");
    const io = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("est-visible");
          if (el.classList.contains("compteur") && !reduit) compter(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    cibles.forEach((el) => io.observe(el));
    compteurs.forEach((el) => io.observe(el));
    nettoyages.push(() => io.disconnect());

    // 3. Méthode : progression de la ligne liée au défilement.
    const methode = document.querySelector<HTMLElement>(".methode");
    if (methode && !reduit) {
      const etapes = methode.querySelectorAll<HTMLElement>(".methode-etape");
      let visible = false;
      let image = 0;
      const maj = () => {
        image = 0;
        const r = methode.getBoundingClientRect();
        const h = window.innerHeight;
        // 0 quand le haut de la liste atteint 80 % de l'écran, 1 quand son bas atteint 45 %.
        const p = Math.min(1, Math.max(0, (h * 0.8 - r.top) / (r.height + h * 0.35)));
        methode.style.setProperty("--progression", p.toFixed(3));
        etapes.forEach((etape, i) => {
          const seuil = etapes.length > 1 ? i / (etapes.length - 1) : 0;
          if (p >= seuil - 0.02) etape.dataset.allumee = "";
          else delete etape.dataset.allumee;
        });
      };
      const surDefilement = () => {
        if (visible && !image) image = requestAnimationFrame(maj);
      };
      const ioMethode = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible) surDefilement();
      });
      ioMethode.observe(methode);
      window.addEventListener("scroll", surDefilement, { passive: true });
      maj();
      nettoyages.push(() => {
        ioMethode.disconnect();
        window.removeEventListener("scroll", surDefilement);
        cancelAnimationFrame(image);
      });
    } else if (methode) {
      methode.querySelectorAll<HTMLElement>(".methode-etape").forEach((e) => (e.dataset.allumee = ""));
    }

    // 4. Halo du hero : ordinateur avec souris uniquement, pas sur mobile.
    const hero = document.querySelector<HTMLElement>(".hero");
    const halo = hero?.querySelector<HTMLElement>(".hero-halo");
    const souris = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    if (hero && halo && souris && !reduit) {
      let image = 0;
      let x = 0;
      let y = 0;
      const deplacer = () => {
        image = 0;
        halo.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      };
      const surMouvement = (ev: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        // Suivi « léger » : le halo ne parcourt que 40 % du trajet du curseur.
        x = r.width * 0.6 + (ev.clientX - r.left - r.width * 0.6) * 0.4;
        y = r.height * 0.35 + (ev.clientY - r.top - r.height * 0.35) * 0.4;
        halo.classList.add("actif");
        if (!image) image = requestAnimationFrame(deplacer);
      };
      const surSortie = () => halo.classList.remove("actif");
      hero.addEventListener("pointermove", surMouvement, { passive: true });
      hero.addEventListener("pointerleave", surSortie);
      nettoyages.push(() => {
        hero.removeEventListener("pointermove", surMouvement);
        hero.removeEventListener("pointerleave", surSortie);
        cancelAnimationFrame(image);
      });
    }

    return () => nettoyages.forEach((n) => n());
  }, [pathname]);

  return null;
}
