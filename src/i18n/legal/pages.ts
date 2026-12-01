import type { Locale } from "../config";

export type LegalPageKey = "privacy" | "terms";

export const LEGAL_PAGES: Record<LegalPageKey, Record<Locale, string>> = {
  privacy: { id: "/kebijakan-privasi", en: "/en/privacy-policy" },
  terms: { id: "/syarat-ketentuan", en: "/en/terms" },
};
