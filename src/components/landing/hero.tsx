import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/config/site";
import { type Locale, localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { CircuitBackground } from "./circuit-background";
import { CircuitChip } from "./circuit-chip";
import { Icon } from "./icons";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.hero;

  return (
    <section className="relative isolate overflow-hidden">
      <div className="bg-aurora absolute inset-0 -z-30" aria-hidden="true" />
      <div className="bg-grid bg-grid-hero absolute inset-0 -z-30" aria-hidden="true" />
      {/* < lg: hanya jalur sirkuit yang mengalir di belakang teks; ≥ lg: chip di sisi kanan. */}
      <CircuitBackground className="absolute inset-0 -z-20 size-full lg:hidden" />
      <CircuitChip className="pointer-events-none absolute top-1/2 left-[74%] -z-20 hidden w-[920px] max-w-none -translate-x-1/2 -translate-y-1/2 lg:block" />
      <div
        className="from-background absolute inset-x-0 bottom-0 -z-10 h-32 bg-linear-to-t to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto flex min-h-[min(calc(100svh-4rem),56rem)] max-w-[96rem] items-center px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="relative max-w-2xl">
          {/* Samarkan jalur sirkuit yang lewat di bawah teks agar tetap terbaca */}
          <div
            className="bg-background/70 lg:bg-background/60 absolute -inset-x-6 -inset-y-10 -z-10 rounded-[3rem] blur-2xl"
            aria-hidden="true"
          />
          <p
            style={revealDelay(0, 0, 100)}
            className="animate-enter border-brand/30 bg-brand/5 text-brand inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs"
          >
            <span className="relative flex size-2">
              <span className="bg-brand absolute inline-flex size-full animate-ping rounded-full opacity-75 motion-reduce:hidden" />
              <span className="bg-brand relative inline-flex size-2 rounded-full" />
            </span>
            {t.badge}
          </p>

          <h1
            style={revealDelay(1, 120, 100)}
            className="animate-enter mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {t.title} <span className="text-gradient">{t.highlight}</span>
          </h1>

          <p
            style={revealDelay(2, 120, 100)}
            className="animate-enter text-foreground/70 mt-6 text-lg text-pretty"
          >
            {t.intro(siteConfig.owner)}
          </p>

          <div style={revealDelay(3, 120, 100)} className="animate-enter mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(dict.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "brand", size: "lg" }), "group")}
            >
              {t.primaryCta}
              <Icon
                name="arrowRight"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <Link
              href={localePath(locale, "layanan")}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {t.secondaryCta}
            </Link>
          </div>

          <ul
            style={revealDelay(4, 120, 100)}
            className="animate-enter text-foreground/60 mt-10 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs"
          >
            {t.tags.map((tag) => (
              <li key={tag} className="flex items-center gap-1.5">
                <Icon name="check" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
