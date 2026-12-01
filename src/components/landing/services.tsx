import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SERVICES } from "@/constants/landing";
import { type Locale, servicesPath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { ACCENTS } from "./accents";
import { Icon } from "./icons";
import { SectionHeading } from "./section-heading";

// Teaser ringkas di beranda; detail lengkap ada di halaman layanan sendiri.
export function Services({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.services;

  return (
    <section id="layanan" className="mx-auto max-w-[96rem] scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        highlight={t.highlight}
        description={t.description}
      />

      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => {
          const accent = ACCENTS[service.accent];
          const item = t.items[service.id];
          return (
            <Link
              key={service.id}
              href={servicesPath(locale, `layanan-${service.id}`)}
              data-reveal="scale"
              style={revealDelay(i % 3, 100)}
              className={cn(
                "group bg-surface/70 border-line flex items-start gap-4 rounded-xl border p-4 transition-[border-color,background-color] duration-300",
                accent.hover,
              )}
            >
              <div
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-110",
                  accent.icon,
                )}
              >
                <Icon name={service.icon} className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-foreground/60 mt-1 text-sm">{item.description}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <div data-reveal className="mt-10 flex justify-center">
        <Link
          href={servicesPath(locale)}
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group")}
        >
          {t.cta}
          <Icon
            name="arrowRight"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
