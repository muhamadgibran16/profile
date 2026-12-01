import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { PORTFOLIO_KIND_STYLES, type PortfolioKind } from "@/constants/landing";
import { type Locale, pagePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { ACCENTS } from "./accents";
import { Icon } from "./icons";
import { PortfolioGrid } from "./portfolio-grid";
import { SectionHeading } from "./section-heading";

const KINDS = Object.keys(PORTFOLIO_KIND_STYLES) as PortfolioKind[];

export function Portfolio({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.portfolio;

  return (
    <section
      id="portofolio"
      className="mx-auto max-w-[96rem] scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        highlight={t.highlight}
        description={t.description}
      />

      <div
        data-reveal
        style={revealDelay(3)}
        className="text-foreground/50 mt-6 flex flex-wrap items-center justify-center gap-2 text-xs"
      >
        <span>{t.legendTitle}</span>
        {KINDS.map((kind) => (
          <span
            key={kind}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium",
              ACCENTS[PORTFOLIO_KIND_STYLES[kind].accent].icon,
            )}
          >
            <Icon name={PORTFOLIO_KIND_STYLES[kind].icon} className="size-3.5" />
            {t.kinds[kind]}
          </span>
        ))}
      </div>

      <div data-reveal style={revealDelay(4)} className="mt-10">
        <PortfolioGrid t={t} limit={3} />
      </div>

      <div data-reveal className="mt-10 flex justify-center">
        <Link
          href={pagePath(locale, "portfolio")}
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group")}
        >
          {t.cta}
          <Icon
            name="arrowRight"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
