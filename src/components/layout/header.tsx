import Link from "next/link";

import { Icon } from "@/components/landing/icons";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { type Locale, localePath, pagePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { type NavItem, NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function Header({
  locale,
  dict,
  alternates,
}: {
  locale: Locale;
  dict: Dictionary;
  // URL halaman ini dalam bahasa lain (untuk dropdown bahasa); default ke beranda.
  alternates?: Record<Locale, string>;
}) {
  const t = dict.header;
  const navItems: NavItem[] = [
    { id: "home", href: localePath(locale), label: t.nav.home },
    { id: "services", href: pagePath(locale, "services"), label: t.nav.services },
    { id: "portfolio", href: pagePath(locale, "portfolio"), label: t.nav.portfolio },
    { id: "about", href: pagePath(locale, "about"), label: t.nav.about },
    { id: "contact", href: pagePath(locale, "contact"), label: t.nav.contact },
  ];

  return (
    <header className="bg-background/70 sticky top-0 z-50 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[96rem] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href={localePath(locale)} className="flex items-center gap-2 font-semibold">
          <Icon name="cpu" className="text-brand size-5" />
          <span className="text-gradient">{siteConfig.name}</span>
        </Link>
        <NavLinks items={navItems} />
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={t.languageSwitcher} alternates={alternates} />
          <ThemeToggle label={t.themeToggle} />
          <Link
            href={pagePath(locale, "contact")}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "hidden sm:inline-flex",
            )}
          >
            {t.contact}
          </Link>
          <MobileMenu
            items={navItems}
            cta={{ href: pagePath(locale, "contact"), label: t.contact }}
            labels={{ open: t.menuOpen, close: t.menuClose }}
          />
        </div>
      </div>
      <div
        className="via-brand/40 h-px bg-linear-to-r from-transparent to-transparent"
        aria-hidden="true"
      />
    </header>
  );
}
