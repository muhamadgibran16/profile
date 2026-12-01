import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { siteConfig } from "@/config/site";
import { type Locale, localePath, LOCALES } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

import { Advantages } from "./advantages";
import { ContactCta } from "./contact-cta";
import { Faq } from "./faq";
import { Hero } from "./hero";
import { Portfolio } from "./portfolio";
import { Process } from "./process";
import { ScrollReveal } from "./scroll-reveal";
import { Services } from "./services";

export function getLandingMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  const title = `${siteConfig.name} — ${meta.title}`;
  const url = localePath(locale);

  return {
    title: { absolute: title },
    description: meta.description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((item) => [item, localePath(item)])),
        "x-default": localePath("id"),
      },
    },
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      url,
      siteName: siteConfig.name,
      title,
      description: meta.description,
    },
    twitter: { card: "summary_large_image", title, description: meta.description },
  };
}

// <html lang> diset di root layout (id); atribut lang di wrapper ini menandai bahasa konten.
export function LandingPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <div lang={locale} className="flex flex-1 flex-col">
      <Header locale={locale} dict={dict} />
      <main className="flex-1">
        <Hero locale={locale} dict={dict} />
        <Services locale={locale} dict={dict} />
        <Portfolio locale={locale} dict={dict} />
        <Process dict={dict} />
        <Advantages dict={dict} />
        <Faq dict={dict} />
        <ContactCta locale={locale} dict={dict} />
      </main>
      <Footer locale={locale} dict={dict} />
      <ScrollReveal />
    </div>
  );
}
