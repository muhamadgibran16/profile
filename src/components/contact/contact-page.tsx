import type { Metadata } from "next";

import { ContactCta } from "@/components/landing/contact-cta";
import { Faq } from "@/components/landing/faq";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageHero } from "@/components/layout/page-hero";
import { getPageMetadata } from "@/components/layout/page-metadata";
import { type Locale, PAGE_PATHS } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export function getContactMetadata(locale: Locale): Metadata {
  return getPageMetadata("contact", locale, getDictionary(locale).contactPage.meta);
}

export function ContactPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.contactPage;

  return (
    <div lang={locale} className="flex flex-1 flex-col">
      <Header locale={locale} dict={dict} alternates={PAGE_PATHS.contact} />
      <main className="flex-1">
        <PageHero
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          description={t.description}
        />
        <ContactCta locale={locale} dict={dict} />
        <Faq dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} />
      <ScrollReveal />
    </div>
  );
}
