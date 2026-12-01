import { ADVANTAGES, TECH_STACK } from "@/constants/landing";
import type { Dictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { ACCENTS } from "./accents";
import { Icon } from "./icons";
import { SectionHeading } from "./section-heading";

export function Advantages({ dict }: { dict: Dictionary }) {
  const t = dict.advantages;

  return (
    <section
      id="keunggulan"
      className="mx-auto max-w-[96rem] scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        highlight={t.highlight}
        description={t.description}
      />

      <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {ADVANTAGES.map((item, i) => (
          <div key={item.id} data-reveal style={revealDelay(i, 100)} className="group flex gap-4">
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-110",
                ACCENTS[item.accent].icon,
              )}
            >
              <Icon name={item.icon} className="size-5" />
            </div>
            <div>
              <h3 className="font-semibold">{t.items[item.id].title}</h3>
              <p className="text-foreground/60 mt-1 text-sm">{t.items[item.id].description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p data-reveal className="text-brand-2 font-mono text-xs tracking-[0.2em] uppercase">
          {t.techTitle}
        </p>
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {TECH_STACK.map((tech, i) => (
            <li
              key={tech}
              data-reveal="scale"
              style={revealDelay(i, 50, 100)}
              className="text-foreground/75 hover:border-brand/50 hover:bg-brand/10 hover:text-brand rounded-full border border-violet-500/20 bg-violet-500/5 px-3 py-1 text-sm transition-[color,background-color,border-color,translate] duration-200 hover:-translate-y-0.5"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
