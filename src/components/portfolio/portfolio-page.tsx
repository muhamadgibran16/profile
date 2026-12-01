import type { Metadata } from "next";
import Image from "next/image";

import { ACCENTS } from "@/components/landing/accents";
import { ContactCta } from "@/components/landing/contact-cta";
import { Icon } from "@/components/landing/icons";
import { ProjectMockup } from "@/components/landing/project-mockup";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/layout/page-hero";
import { getPageMetadata } from "@/components/layout/page-metadata";
import { PORTFOLIO, PORTFOLIO_KIND_STYLES } from "@/constants/landing";
import { type Locale, PAGE_PATHS } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

export function getPortfolioMetadata(locale: Locale): Metadata {
  return getPageMetadata("portfolio", locale, getDictionary(locale).portfolioPage.meta);
}

// Urutan kronologis (lama → baru) supaya terbaca sebagai perjalanan.
const JOURNEY = [...PORTFOLIO].sort((a, b) => a.year - b.year);

const NODE =
  "absolute top-1.5 -left-[calc(1.5rem+0.4375rem+0.5px)] size-3.5 rounded-full border-2 sm:-left-[calc(3rem+0.4375rem+0.5px)]";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.portfolioPage;
  const p = dict.portfolio;

  return (
    <div lang={locale} className="flex flex-1 flex-col">
      <Header locale={locale} dict={dict} alternates={PAGE_PATHS.portfolio} />
      <main className="flex-1">
        <PageHero
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        >
          <p className="text-foreground/50 mt-6 font-mono text-xs">
            {JOURNEY.length} {t.projectsLabel} · {JOURNEY[0].year} – {JOURNEY.at(-1)?.year}
          </p>
        </PageHero>

        <div className="mx-auto max-w-[96rem] px-4 pb-24 sm:px-6 lg:px-8">
          <ol className="border-line relative ml-2 space-y-14 border-l pl-6 sm:ml-3 sm:pl-12">
            <li className="relative">
              <span className={cn(NODE, "border-brand bg-background")} aria-hidden="true" />
              <p className="text-brand font-mono text-xs tracking-[0.2em] uppercase">
                {t.startLabel}
              </p>
            </li>

            {JOURNEY.map((project) => {
              const item = p.items[project.id];
              const accent = ACCENTS[project.accent];
              const kind = PORTFOLIO_KIND_STYLES[project.kind];

              return (
                <li key={project.id} className="relative" data-reveal>
                  <span
                    className={cn(NODE, "bg-background", accent.hover.replace("hover:", ""))}
                    aria-hidden="true"
                  >
                    <span className={cn("absolute inset-0.5 rounded-full", accent.solid)} />
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="font-mono text-2xl font-semibold tracking-tight">
                      {project.year}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
                        ACCENTS[kind.accent].icon,
                      )}
                    >
                      <Icon name={kind.icon} className="size-3.5" />
                      {p.kinds[project.kind]}
                    </span>
                    <span className="text-foreground/50 font-mono text-[11px] tracking-wider uppercase">
                      {p.filters[project.category]}
                    </span>
                  </div>

                  <article className="border-line bg-surface/60 mt-4 grid overflow-hidden rounded-2xl border lg:grid-cols-[5fr_6fr]">
                    <div className="border-line border-b lg:border-r lg:border-b-0">
                      {project.image ? (
                        <div className="relative aspect-[16/10] h-full min-h-56 w-full">
                          <Image
                            src={project.image}
                            alt={item.title}
                            fill
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <ProjectMockup variant={project.mockup} accent={project.accent} />
                      )}
                    </div>

                    <div className="p-5 sm:p-7">
                      <h2 className="text-xl font-semibold tracking-tight">{item.title}</h2>
                      <p className="text-foreground/50 mt-1 text-sm">{item.client}</p>
                      <p className="text-foreground/50 text-xs">{item.context}</p>

                      <dl className="mt-5 space-y-3 text-sm">
                        <div>
                          <dt className="text-foreground/40 font-mono text-[11px] uppercase">
                            {p.labels.problem}
                          </dt>
                          <dd className="text-foreground/70 mt-0.5">{item.problem}</dd>
                        </div>
                        <div>
                          <dt className="text-foreground/40 font-mono text-[11px] uppercase">
                            {p.labels.solution}
                          </dt>
                          <dd className="text-foreground/70 mt-0.5">{item.solution}</dd>
                        </div>
                        <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 px-3 py-2">
                          <dt className="font-mono text-[11px] text-emerald-700 uppercase dark:text-emerald-400">
                            {p.labels.result}
                          </dt>
                          <dd className="mt-0.5 font-medium">{item.result}</dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-foreground/70 border-line bg-muted rounded-md border px-2 py-0.5 font-mono text-[11px]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.href && (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand ml-auto inline-flex items-center gap-1 text-sm font-medium hover:underline"
                          >
                            {p.labels.demo}
                            <Icon name="externalLink" className="size-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}

            <li className="relative" data-reveal>
              <span
                className={cn(NODE, "border-brand bg-brand animate-pulse")}
                aria-hidden="true"
              />
              <p className="text-brand font-mono text-xs tracking-[0.2em] uppercase">
                {t.nextEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-balance">{t.nextTitle}</h2>
              <p className="text-foreground/65 mt-2 max-w-xl text-pretty">{t.nextDescription}</p>
            </li>
          </ol>
        </div>

        <ContactCta locale={locale} dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} />
      <ScrollReveal />
    </div>
  );
}
