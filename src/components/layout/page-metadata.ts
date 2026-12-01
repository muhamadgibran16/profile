import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { type Locale, LOCALES, PAGE_PATHS, type PageKey, pagePath } from "@/i18n/config";

export function getPageMetadata(
  page: PageKey,
  locale: Locale,
  { title, description }: { title: string; description: string },
): Metadata {
  const url = pagePath(locale, page);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(LOCALES.map((item) => [item, pagePath(item, page)])),
        "x-default": PAGE_PATHS[page].id,
      },
    },
    openGraph: { type: "website", url, siteName: siteConfig.name, title, description },
  };
}
