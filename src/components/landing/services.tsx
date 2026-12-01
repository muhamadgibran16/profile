import { SERVICES } from "@/constants/landing";
import type { Dictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { ACCENTS } from "./accents";
import { Icon } from "./icons";
import { SectionHeading } from "./section-heading";

export function Services({ dict }: { dict: Dictionary }) {
  const t = dict.services;

  return (
    <section id="layanan" className="mx-auto max-w-[96rem] scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        highlight={t.highlight}
        description={t.description}
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => {
          const accent = ACCENTS[service.accent];
          const item = t.items[service.id];
          return (
            <article
              key={service.id}
              data-reveal="scale"
              style={revealDelay(i % 3, 100)}
              className={cn(
                "group bg-surface/70 border-line relative overflow-hidden rounded-xl border p-6 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_var(--brand)]",
                accent.hover,
              )}
            >
              <div
                className={cn(
                  "absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent to-transparent",
                  accent.line,
                )}
                aria-hidden="true"
              />
              <div
                className={cn(
                  "pointer-events-none absolute -top-16 -right-16 size-40 rounded-full opacity-40 blur-3xl transition-opacity group-hover:opacity-100",
                  accent.glow,
                )}
                aria-hidden="true"
              />
              <div
                className={cn(
                  "flex size-11 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6",
                  accent.icon,
                )}
              >
                <Icon name={service.icon} className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="text-foreground/60 mt-2 text-sm">{item.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="text-foreground/70 border-line bg-muted rounded-md border px-2 py-1 font-mono text-[11px]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
