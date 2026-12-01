import { cacheLife } from "next/cache";
import Link from "next/link";

import { Icon } from "@/components/landing/icons";
import { formatWhatsapp, siteConfig, whatsappLink } from "@/config/site";
import { SERVICES } from "@/constants/landing";
import { type Locale, localePath, pagePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LEGAL_PAGES } from "@/i18n/legal/pages";

// cacheComponents tidak mengizinkan new Date() tanpa cache; tahun cukup diperbarui sehari sekali.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "text-foreground/60 hover:text-brand transition-colors";

export async function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.footer;
  const year = await getCurrentYear();

  return (
    <footer className="bg-surface/40 relative">
      <div
        className="via-brand/40 h-px bg-linear-to-r from-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-[96rem] gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16 lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href={localePath(locale)} className="inline-flex items-center gap-2 font-semibold">
            <Icon name="cpu" className="text-brand size-5" />
            <span className="text-gradient">{siteConfig.name}</span>
          </Link>
          <p className="mt-3 text-sm font-medium">
            {siteConfig.owner}
            <span className="text-foreground/50 font-normal"> · {dict.role}</span>
          </p>
          <p className="text-foreground/55 mt-3 max-w-sm text-sm leading-relaxed">{t.tagline}</p>
        </div>

        <div>
          <h2 className="text-foreground/40 font-mono text-[11px] tracking-[0.2em] uppercase">
            {t.services}
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  href={pagePath(locale, "services", `layanan-${service.id}`)}
                  className={linkClass}
                >
                  {dict.services.items[service.id].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-foreground/40 font-mono text-[11px] tracking-[0.2em] uppercase">
            {t.contact}
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={siteConfig.links.email}
                className={`${linkClass} inline-flex items-center gap-2.5`}
              >
                <Icon name="mail" className="size-4 shrink-0" />
                {siteConfig.contact.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(dict.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-2.5`}
              >
                <Icon name="chat" className="size-4 shrink-0" />
                {formatWhatsapp()}
              </a>
            </li>
          </ul>
          <p className="text-foreground/40 mt-4 text-xs">{t.responseTime}</p>
          <Link
            href={pagePath(locale, "contact")}
            className="text-brand mt-4 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            {t.cta}
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </div>
      </div>

      <div className="border-line border-t">
        <div className="text-foreground/50 mx-auto flex max-w-[96rem] flex-col gap-3 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. {t.rights}
          </p>
          <nav className="flex gap-5">
            <Link href={LEGAL_PAGES.privacy[locale]} className="hover:text-brand transition-colors">
              {dict.legal.privacy}
            </Link>
            <Link href={LEGAL_PAGES.terms[locale]} className="hover:text-brand transition-colors">
              {dict.legal.terms}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
