import type { Dictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";

import { SectionHeading } from "./section-heading";

export function Process({ dict }: { dict: Dictionary }) {
  const t = dict.process;

  return (
    <section
      id="proses"
      className="border-line relative isolate scroll-mt-20 overflow-hidden border-y bg-linear-to-b from-violet-500/[0.06] via-transparent to-cyan-500/[0.06]"
    >
      <div className="mx-auto max-w-[96rem] px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        />

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.steps.map((step, i) => (
            <li key={step.title} data-reveal style={revealDelay(i, 150)} className="relative">
              {i < t.steps.length - 1 && (
                <div
                  data-reveal="line"
                  style={revealDelay(i, 150, 350)}
                  className="from-brand-2/60 via-brand/40 absolute top-5 left-12 hidden h-px w-[calc(100%-2.5rem)] bg-linear-to-r to-transparent lg:block"
                  aria-hidden="true"
                />
              )}
              <span className="from-brand to-brand-2 text-background flex size-10 items-center justify-center rounded-full bg-linear-to-br font-mono text-sm font-semibold shadow-[0_0_20px_-4px_var(--brand)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-semibold">{step.title}</h3>
              <p className="text-foreground/60 mt-2 text-sm">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
