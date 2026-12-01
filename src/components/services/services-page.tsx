import type { Metadata } from "next";
import Link from "next/link";

import { ACCENTS } from "@/components/landing/accents";
import { ContactCta } from "@/components/landing/contact-cta";
import { Icon } from "@/components/landing/icons";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/layout/page-hero";
import { getPageMetadata } from "@/components/layout/page-metadata";
import { buttonVariants } from "@/components/ui/button";
import { SERVICES } from "@/constants/landing";
import { type Locale, PAGE_PATHS } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

export function getServicesMetadata(locale: Locale): Metadata {
  return getPageMetadata("services", locale, getDictionary(locale).servicesPage.meta);
}

export function ServicesPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.servicesPage;

  return (
    <div lang={locale} className="flex flex-1 flex-col">
      <Header locale={locale} dict={dict} alternates={PAGE_PATHS.services} />
      <main className="flex-1">
        <PageHero
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        >
          <nav aria-label={t.jumpLabel} className="mt-8 flex flex-wrap gap-2">
            {SERVICES.map((service) => {
              const accent = ACCENTS[service.accent];
              return (
                <a
                  key={service.id}
                  href={`#layanan-${service.id}`}
                  className={cn(
                    "border-line bg-surface/60 text-foreground/75 hover:text-foreground flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                    accent.hover,
                  )}
                >
                  <span className={cn("size-1.5 rounded-full", accent.solid)} aria-hidden="true" />
                  {dict.services.items[service.id].title}
                </a>
              );
            })}
          </nav>
        </PageHero>

        <div className="mx-auto max-w-[96rem] space-y-6 px-4 pb-24 sm:px-6 lg:space-y-10 lg:px-8">
          {SERVICES.map((service, i) => {
            const accent = ACCENTS[service.accent];
            const base = dict.services.items[service.id];
            const detail = t.items[service.id];
            const flip = i % 2 === 1;

            return (
              <article
                key={service.id}
                id={`layanan-${service.id}`}
                className="border-line bg-surface/50 relative grid scroll-mt-24 gap-8 overflow-hidden rounded-2xl border p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-12"
              >
                <div data-reveal className={cn(flip && "lg:order-2")}>
                  <p className="text-foreground/40 font-mono text-xs tracking-[0.2em]">
                    {String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl">
                    {base.title}
                  </h2>
                  <p className="text-foreground/65 mt-4 text-pretty">{detail.intro}</p>

                  <h3 className="text-foreground/40 mt-7 font-mono text-[11px] tracking-[0.2em] uppercase">
                    {t.featuresLabel}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {detail.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Icon
                          name="check"
                          className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="#kontak"
                    className={cn(buttonVariants({ variant: "outline", size: "md" }), "group mt-8")}
                  >
                    {t.cta}
                    <Icon
                      name="arrowRight"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>

                <div
                  data-reveal="scale"
                  style={revealDelay(1)}
                  className={cn(
                    "border-line bg-background/60 relative isolate overflow-hidden rounded-xl border p-6 sm:p-8",
                    flip && "lg:order-1",
                  )}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute -top-20 -right-20 -z-10 size-64 rounded-full blur-3xl",
                      accent.glow,
                    )}
                    aria-hidden="true"
                  />
                  <div
                    className={cn(
                      "absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent to-transparent",
                      accent.line,
                    )}
                    aria-hidden="true"
                  />
                  <div
                    className={cn(
                      "flex size-16 items-center justify-center rounded-2xl border",
                      accent.icon,
                    )}
                  >
                    <Icon name={service.icon} className="size-8" />
                  </div>

                  <p className="text-foreground/40 mt-8 font-mono text-[11px] tracking-[0.2em] uppercase">
                    {t.stackLabel}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {base.points.map((point) => (
                      <li
                        key={point}
                        className="text-foreground/75 border-line bg-muted rounded-md border px-2.5 py-1 font-mono text-xs"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>

                  <p className="text-foreground/40 mt-8 font-mono text-[11px] tracking-[0.2em] uppercase">
                    {t.idealLabel}
                  </p>
                  <p className="text-foreground/75 mt-2 text-sm text-pretty">{detail.ideal}</p>
                </div>
              </article>
            );
          })}
        </div>

        <ContactCta locale={locale} dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} />
      <ScrollReveal />
    </div>
  );
}
