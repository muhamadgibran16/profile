import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { localePath, LOCALES, PAGE_PATHS, type PageKey, pagePath } from "@/i18n/config";
import { LEGAL_PAGES } from "@/i18n/legal/pages";

// Hanya halaman publik. Halaman dinamis (mis. blog/[slug]) bisa di-fetch lalu di-map di sini.
const PUBLIC_ROUTES = LOCALES.map((locale) => localePath(locale));

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const legal = Object.values(LEGAL_PAGES).flatMap((paths) =>
    LOCALES.map((locale) => ({
      url: absolute(paths[locale]),
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((item) => [item, absolute(paths[item])])),
      },
    })),
  );

  const home = PUBLIC_ROUTES.map((route) => ({
    url: absolute(route),
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
    alternates: {
      languages: Object.fromEntries(
        LOCALES.map((locale) => [locale, absolute(localePath(locale))]),
      ),
    },
  }));

  const pages = (Object.keys(PAGE_PATHS) as PageKey[]).flatMap((page) =>
    LOCALES.map((locale) => ({
      url: absolute(pagePath(locale, page)),
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((item) => [item, absolute(pagePath(item, page))]),
        ),
      },
    })),
  );

  return [...home, ...pages, ...legal];
}
