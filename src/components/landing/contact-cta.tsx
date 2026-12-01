import { buttonVariants } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/config/site";
import { SERVICES } from "@/constants/landing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LEGAL_PAGES } from "@/i18n/legal/pages";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { ContactForm } from "./contact-form";
import { Icon } from "./icons";

export function ContactCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.contact;
  const services = [
    ...SERVICES.map((service) => ({
      value: service.id,
      label: dict.services.items[service.id].title,
    })),
    { value: "other", label: t.form.other },
  ];

  return (
    <section id="kontak" className="mx-auto max-w-[96rem] scroll-mt-20 px-4 pb-24 sm:px-6 lg:px-8">
      <div
        data-reveal="scale"
        className="border-gradient relative isolate overflow-hidden rounded-2xl border border-transparent"
      >
        <div className="bg-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
        <div
          className="bg-brand/25 absolute -top-24 -left-16 -z-10 size-72 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div
          className="bg-brand-3/20 absolute -right-10 -bottom-24 -z-10 size-72 rounded-full blur-3xl"
          aria-hidden="true"
        />

        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14 lg:p-14">
          <div className="flex flex-col">
            <h2
              data-reveal
              style={revealDelay(1, 120, 150)}
              className="text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            >
              {t.title} <span className="text-gradient">{t.highlight}</span>
            </h2>
            <p
              data-reveal
              style={revealDelay(2, 120, 150)}
              className="text-foreground/60 mt-4 text-pretty"
            >
              {t.description}
            </p>
            <ul data-reveal style={revealDelay(3, 120, 150)} className="mt-6 space-y-3 text-sm">
              {t.perks.map((perk) => (
                <li key={perk} className="flex items-center gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>

            <div data-reveal style={revealDelay(4, 120, 150)} className="mt-10 lg:mt-auto lg:pt-10">
              <p className="text-foreground/40 font-mono text-[11px] tracking-[0.2em] uppercase">
                {t.direct}
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(dict.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }), "group")}
                >
                  <Icon
                    name="chat"
                    className="size-4 transition-transform duration-300 group-hover:-rotate-12"
                  />
                  {t.whatsapp}
                </a>
                <a href={siteConfig.links.email} className={buttonVariants({ variant: "outline" })}>
                  <Icon name="mail" className="size-4" />
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>

          <div
            data-reveal
            style={revealDelay(2, 120, 150)}
            className="bg-surface/80 border-line rounded-xl border p-5 shadow-xl shadow-black/10 backdrop-blur-sm sm:p-7"
          >
            <ContactForm
              t={t.form}
              locale={locale}
              services={services}
              privacyHref={LEGAL_PAGES.privacy[locale]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
