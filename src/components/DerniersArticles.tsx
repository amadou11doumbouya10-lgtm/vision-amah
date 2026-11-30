import Image from "next/image";
import Link from "next/link";
import { insecables, posts, couverture } from "@/data/blog";

export default function DerniersArticles() {
  const derniers = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);
  return (
    <section aria-labelledby="articles-titre" className="border-t border-white/10 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div data-reveal="">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">05 — Ressources</p>
            <h2 id="articles-titre" className="text-3xl font-bold uppercase sm:text-5xl">
              Derniers articles
            </h2>
          </div>
          <Link href="/blog" className="text-sm font-medium text-accent hover:underline">
            Tout le blog <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul data-reveal-stagger="" className="mt-12 grid gap-6 md:grid-cols-3">
          {derniers.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 transition-colors hover:border-accent/50"
              >
                <Image
                  src={couverture(post).cover}
                  alt=""
                  width={1200}
                  height={630}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="h-auto w-full border-b border-white/10"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-white/50">
                    {post.tag} ·{" "}
                    {new Date(post.publishedAt).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })} ·{" "}
                    {post.readingMinutes}&nbsp;min
                  </p>
                  <h3 className="mt-2 font-semibold leading-snug text-white transition-colors group-hover:text-accent">
                    {insecables(post.title)}
                  </h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
