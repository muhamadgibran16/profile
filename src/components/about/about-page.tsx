import type { Metadata } from "next";
import Link from "next/link";

import { ACCENTS } from "@/components/landing/accents";
import { ContactCta } from "@/components/landing/contact-cta";
import { Icon } from "@/components/landing/icons";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { SectionHeading } from "@/components/landing/section-heading";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/layout/page-hero";
import { getPageMetadata } from "@/components/layout/page-metadata";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { ABOUT_DOMAINS, PRINCIPLES, TECH_STACK } from "@/constants/landing";
import { type Locale, PAGE_PATHS, pagePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

export function getAboutMetadata(locale: Locale): Metadata {
  return getPageMetadata("about", locale, getDictionary(locale).aboutPage.meta);
}

export function AboutPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.aboutPage;

  return (
    <div lang={locale} className="flex flex-1 flex-col">
      <Header locale={locale} dict={dict} alternates={PAGE_PATHS.about} />
      <main className="flex-1">
        <PageHero
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.intro[0]}
        >
          <p className="text-foreground/65 mt-4 max-w-2xl text-pretty">{t.intro[1]}</p>
          <p className="mt-6 text-sm font-medium">
            {siteConfig.owner}
            <span className="text-foreground/50 font-normal"> · {dict.role}</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={pagePath(locale, "portfolio")}
              className={buttonVariants({ variant: "brand", size: "lg" })}
            >
              {t.links.portfolio}
            </Link>
            <Link
              href={pagePath(locale, "services")}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {t.links.services}
            </Link>
          </div>
        </PageHero>

        <section className="mx-auto max-w-[96rem] px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.domains.eyebrow}
            title={t.domains.title}
            highlight={t.domains.highlight}
            description={t.domains.description}
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_DOMAINS.map((domain, i) => {
              const accent = ACCENTS[domain.accent];
              const item = t.domains.items[domain.id];
              return (
                <article
                  key={domain.id}
                  data-reveal="scale"
                  style={revealDelay(i % 4, 90)}
                  className={cn(
                    "group bg-surface/70 border-line relative overflow-hidden rounded-xl border p-6 transition-[border-color,translate] duration-300 hover:-translate-y-1",
                    accent.hover,
                  )}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute -top-14 -right-14 size-32 rounded-full opacity-40 blur-3xl transition-opacity group-hover:opacity-100",
                      accent.glow,
                    )}
                    aria-hidden="true"
                  />
                  <div
                    className={cn(
                      "flex size-11 items-center justify-center rounded-lg border",
                      accent.icon,
                    )}
                  >
                    <Icon name={domain.icon} className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="text-foreground/60 mt-2 text-sm text-pretty">{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-[96rem] px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.principles.eyebrow}
            title={t.principles.title}
            highlight={t.principles.highlight}
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {PRINCIPLES.map((principle, i) => {
              const accent = ACCENTS[principle.accent];
              const item = t.principles.items[principle.id];
              return (
                <article
                  key={principle.id}
                  data-reveal
                  style={revealDelay(i % 2, 100)}
                  className="bg-surface/70 border-line flex gap-4 rounded-xl border p-6"
                >
                  <div
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-lg border",
                      accent.icon,
                    )}
                  >
                    <Icon name={principle.icon} className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-foreground/60 mt-1.5 text-sm text-pretty">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-[96rem] px-4 pt-8 pb-24 sm:px-6 lg:px-8">
          <h2 className="text-foreground/40 text-center font-mono text-[11px] tracking-[0.2em] uppercase">
            {t.stack.title}
          </h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {TECH_STACK.map((tech) => (
              <li
                key={tech}
                className="text-foreground/75 border-line bg-muted rounded-md border px-3 py-1 font-mono text-xs"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <ContactCta locale={locale} dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} />
      <ScrollReveal />
    </div>
  );
}
