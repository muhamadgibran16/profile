import { revealDelay } from "@/lib/reveal";

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p
        data-reveal
        className="border-brand/25 bg-brand/5 text-brand inline-block rounded-full border px-3 py-1 font-mono text-xs tracking-[0.2em] uppercase"
      >
        {eyebrow}
      </p>
      <h2
        data-reveal
        style={revealDelay(1)}
        className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
      >
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p data-reveal style={revealDelay(2)} className="text-foreground/60 mt-4 text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}
