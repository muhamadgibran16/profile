import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { type Dictionary, id } from "./dictionaries/id";

const DICTIONARIES: Record<Locale, Dictionary> = { id, en };

export function getDictionary(locale: Locale) {
  return DICTIONARIES[locale];
}

export type { Dictionary };
