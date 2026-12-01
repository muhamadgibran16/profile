import type { Metadata } from "next";
import Link from "next/link";

import { Icon } from "@/components/landing/icons";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { buttonVariants } from "@/components/ui/button";
import { legalConfig } from "@/config/legal";
import { siteConfig, whatsappLink } from "@/config/site";
import { type Locale, localePath, LOCALES } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { LEGAL_PAGES, type LegalPageKey } from "@/i18n/legal/pages";
import { privacy } from "@/i18n/legal/privacy";
import { terms } from "@/i18n/legal/terms";
import type { LegalListItem } from "@/i18n/legal/types";

import { LegalToc } from "./legal-toc";

const DOCUMENTS = { privacy, terms };

export function getLegalMetadata(page: LegalPageKey, locale: Locale): Metadata {
  const doc = DOCUMENTS[page][locale];
  const url = LEGAL_PAGES[page][locale];

  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((item) => [item, LEGAL_PAGES[page][item]])),
        "x-default": LEGAL_PAGES[page].id,
      },
    },
    openGraph: { type: "article", url, siteName: siteConfig.name, title: doc.title },
  };
}

function ListItem({ item }: { item: LegalListItem }) {
  if (typeof item === "string") return <li>{item}</li>;
  return (
    <li>
      <strong className="text-foreground font-semibold">{item[0]}</strong> {item[1]}
    </li>
  );
}

export function LegalPage({ page, locale }: { page: LegalPageKey; locale: Locale }) {
  const dict = getDictionary(locale);
  const doc = DOCUMENTS[page][locale];
  const otherPage: LegalPageKey = page === "privacy" ? "terms" : "privacy";

  return (
    <div lang={locale} className="flex flex-1 flex-col">
      <Header locale={locale} dict={dict} alternates={LEGAL_PAGES[page]} />
      <main className="relative isolate flex-1">
        <div
          className="bg-grid absolute inset-x-0 top-0 -z-10 h-72 opacity-70"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-[96rem] px-4 pt-16 pb-24 sm:px-6 lg:px-8">
          <header className="animate-enter max-w-3xl">
            <p className="border-brand/25 bg-brand/5 text-brand inline-block rounded-full border px-3 py-1 font-mono text-xs tracking-[0.2em] uppercase">
              {dict.legal.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{doc.title}</h1>
            <p className="text-foreground/50 mt-4 font-mono text-xs">
              {dict.legal.updated}: {legalConfig.updatedAt[locale]}
            </p>
            <div className="text-foreground/70 mt-6 space-y-4 text-pretty">
              {doc.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </header>

          <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr]">
            <LegalToc
              label={dict.legal.toc}
              items={doc.sections.map((section, i) => ({
                id: `bagian-${i + 1}`,
                heading: section.heading,
              }))}
            />

            <article className="max-w-3xl space-y-10">
              {doc.sections.map((section, i) => (
                <section key={section.heading} id={`bagian-${i + 1}`} className="scroll-mt-24">
                  <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
                    <span className="text-brand font-mono text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </h2>
                  <div className="text-foreground/70 mt-3 space-y-3 leading-relaxed">
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.list && (
                      <ul className="marker:text-brand list-disc space-y-2 pl-5">
                        {section.list.map((item) => (
                          <ListItem key={typeof item === "string" ? item : item[0]} item={item} />
                        ))}
                      </ul>
                    )}
                    {section.after?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.contact && (
                      <div className="flex flex-wrap gap-3 pt-2">
                        <a
                          href={siteConfig.links.email}
                          className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                          <Icon name="mail" className="size-4" />
                          {siteConfig.contact.email}
                        </a>
                        <a
                          href={whatsappLink(dict.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonVariants({ variant: "outline", size: "sm" })}
                        >
                          <Icon name="chat" className="size-4" />
                          WhatsApp
                        </a>
                      </div>
                    )}
                  </div>
                </section>
              ))}

              <div className="border-line flex flex-wrap items-center justify-between gap-4 border-t pt-8 text-sm">
                <Link
                  href={localePath(locale)}
                  className="text-foreground/60 hover:text-brand transition-colors"
                >
                  ← {dict.legal.backHome}
                </Link>
                <Link
                  href={LEGAL_PAGES[otherPage][locale]}
                  className="text-brand inline-flex items-center gap-1.5 font-medium hover:underline"
                >
                  {dict.legal.related}: {dict.legal[otherPage]}
                  <Icon name="arrowRight" className="size-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer locale={locale} dict={dict} />
    </div>
  );
}
