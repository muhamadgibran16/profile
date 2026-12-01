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

// Bahasa default tanpa prefix ("/"), bahasa lain memakai prefix ("/en").
export function localePath(locale: Locale, hash?: string) {
  const path = locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
  return hash ? `${path}#${hash}` : path;
}
