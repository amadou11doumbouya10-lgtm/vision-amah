"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/solutions", label: "Solutions" },
  { href: "/produits", label: "Produits" },
  { href: "/labo", label: "Labo" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/ressources", label: "Ressources" },
  { href: "/nous", label: "Nous" },
];

// Un article de blog relève des Ressources dans le menu.
function estActif(pathname: string, href: string) {
  if (href === "/ressources" && pathname.startsWith("/blog")) return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      data-scrolled={scrolled || menuOpen ? "true" : "false"}
      className={`entete fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Navigation principale" className="entete-barre mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="block shrink-0" aria-label="Vision Amah, accueil">
          <Image src="/logo.png" alt="Vision Amah" width={203} height={40} priority className="h-9 w-auto sm:h-10" />
        </Link>
        {/* Six liens + logo + bouton : à partir de xl seulement ; en dessous,
            ils passent dans le menu plutôt que de se tasser. */}
        <ul className="liens-menu relative hidden gap-8 whitespace-nowrap text-xs font-medium uppercase tracking-widest-plus text-white/70 xl:flex">
          {links.map((link) => {
            const actif = estActif(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={actif ? "page" : undefined}
                  className={`lien-menu relative block py-1 transition-colors hover:text-white ${actif ? "text-white" : ""}`}
                >
                  {link.label}
                  {actif && <span aria-hidden="true" className="trait-actif absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="bouton-lumiere hidden whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-widest-plus text-white transition-colors hover:bg-accent/85 sm:block"
          >
            Audit gratuit
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white xl:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="menu-mobile" className="border-t border-white/10 bg-background/95 backdrop-blur-md xl:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4 text-sm font-medium uppercase tracking-widest-plus text-white/70">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={estActif(pathname, link.href) ? "page" : undefined}
                  className={`block py-3 transition-colors hover:text-white ${estActif(pathname, link.href) ? "text-accent" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block rounded-full bg-accent px-4 py-3 text-center text-white transition-colors hover:bg-accent/85"
              >
                Audit gratuit
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
