export const LOCALES = ["id", "en"] as const;
export const DEFAULT_LOCALE = "id";

export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  id: "ID",
  en: "EN",
};

// Nama bahasa ditulis dalam bahasanya sendiri, sama di semua halaman.
export const LOCALE_NAMES: Record<Locale, string> = {
  id: "Bahasa Indonesia",
  en: "English",
};

// Halaman terpisah (bukan anchor di beranda); slug tiap bahasa ditulis eksplisit.
export const PAGE_PATHS = {
  about: { id: "/tentang", en: "/en/about" },
  contact: { id: "/kontak", en: "/en/contact" },
  services: { id: "/layanan", en: "/en/services" },
  portfolio: { id: "/portofolio", en: "/en/portfolio" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof PAGE_PATHS;

export function pagePath(locale: Locale, page: PageKey, hash?: string) {
  const path = PAGE_PATHS[page][locale];
  return hash ? `${path}#${hash}` : path;
}

export const SERVICES_PATHS = PAGE_PATHS.services;

export function servicesPath(locale: Locale, hash?: string) {
  return pagePath(locale, "services", hash);
}

// Bahasa default tanpa prefix ("/"), bahasa lain memakai prefix ("/en").
export function localePath(locale: Locale, hash?: string) {
  const path = locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
  return hash ? `${path}#${hash}` : path;
}
