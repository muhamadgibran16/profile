import type { ReactNode } from "react";

// Kepala halaman sendiri (layanan, portofolio, tentang): latar grid, eyebrow, judul, deskripsi.
export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate">
      <div className="bg-grid absolute inset-x-0 top-0 -z-10 h-80 opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-[96rem] px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <header className="animate-enter max-w-3xl">
          <p className="border-brand/25 bg-brand/5 text-brand inline-block rounded-full border px-3 py-1 font-mono text-xs tracking-[0.2em] uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            {title} <span className="text-gradient">{highlight}</span>
          </h1>
          <p className="text-foreground/65 mt-5 max-w-2xl text-pretty">{description}</p>
        </header>
        {children}
      </div>
    </section>
  );
}
