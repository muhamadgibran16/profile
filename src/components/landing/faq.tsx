import type { Dictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";

import { Icon } from "./icons";
import { SectionHeading } from "./section-heading";

export function Faq({ dict }: { dict: Dictionary }) {
  const t = dict.faq;

  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} />

      <div
        data-reveal
        style={revealDelay(1, 100, 100)}
        className="bg-surface/60 divide-line border-line mt-12 divide-y rounded-xl border"
      >
        {t.items.map((faq) => (
          <details
            key={faq.question}
            className="faq-item group open:bg-brand/[0.04] px-5 py-4 transition-colors duration-300 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="hover:text-brand flex cursor-pointer list-none items-center justify-between gap-4 font-medium transition-colors">
              {faq.question}
              <Icon
                name="arrowRight"
                className="text-brand size-4 shrink-0 transition-transform duration-300 group-open:rotate-90"
              />
            </summary>
            <p className="text-foreground/60 pt-3 text-sm">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
