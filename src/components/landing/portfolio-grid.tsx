"use client";

import { useState } from "react";
import Image from "next/image";

import {
  PORTFOLIO,
  PORTFOLIO_KIND_STYLES,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/constants/landing";
import type { Dictionary } from "@/i18n/get-dictionary";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

import { ACCENTS } from "./accents";
import { Icon } from "./icons";
import { ProjectMockup } from "./project-mockup";

type Filter = "all" | PortfolioCategory;
type PortfolioText = Dictionary["portfolio"];

const FILTERS: Filter[] = ["all", "website", "erp", "pos", "custom"];

export function PortfolioGrid({ t, limit }: { t: PortfolioText; limit?: number }) {
  const [filter, setFilter] = useState<Filter>("all");
  // Animasi masuk per kartu hanya setelah filter diganti; tampilan awal ditangani scroll reveal.
  const [hasFiltered, setHasFiltered] = useState(false);

  const filtered =
    filter === "all" ? PORTFOLIO : PORTFOLIO.filter((project) => project.category === filter);
  // Dengan `limit` (teaser di beranda) filter disembunyikan dan hanya sebagian proyek tampil.
  const projects = limit ? PORTFOLIO.slice(0, limit) : filtered;

  return (
    <>
      <div
        role="group"
        aria-label={t.labels.filter}
        hidden={Boolean(limit)}
        className="flex flex-wrap justify-center gap-2"
      >
        {FILTERS.map((item) => {
          const count =
            item === "all" ? PORTFOLIO.length : PORTFOLIO.filter((p) => p.category === item).length;
          const active = item === filter;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(item);
                setHasFiltered(true);
              }}
              className={cn(
                "flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-[color,background-color,border-color,box-shadow] duration-300 active:scale-[0.97]",
                active
                  ? "border-brand/50 bg-brand/10 text-brand shadow-[0_0_20px_-8px_var(--brand)]"
                  : "border-line text-foreground/60 hover:border-brand/30 hover:text-foreground",
              )}
            >
              {t.filters[item]}
              <span className="font-mono text-[11px] opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div
        key={filter}
        className={cn(limit ? "mt-0" : "mt-10", "grid gap-5 sm:grid-cols-2 lg:grid-cols-3")}
      >
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            t={t}
            className={hasFiltered ? "animate-enter" : undefined}
            style={hasFiltered ? revealDelay(i, 70) : undefined}
          />
        ))}
      </div>
    </>
  );
}

function ProjectCard({
  project,
  t,
  className,
  style,
}: {
  project: PortfolioProject;
  t: PortfolioText;
  className?: string;
  style?: React.CSSProperties;
}) {
  const item = t.items[project.id];
  const kind = PORTFOLIO_KIND_STYLES[project.kind];

  return (
    <article
      style={style}
      className={cn(
        "group bg-surface/70 border-line flex flex-col overflow-hidden rounded-xl border transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_var(--brand)]",
        ACCENTS[project.accent].hover,
        className,
      )}
    >
      <div className="border-line relative overflow-hidden border-b">
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          {project.image ? (
            <div className="relative aspect-[16/10]">
              <Image
                src={project.image}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <ProjectMockup variant={project.mockup} accent={project.accent} />
          )}
        </div>
        <span
          className={cn(
            "absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md",
            ACCENTS[kind.accent].icon,
          )}
        >
          <Icon name={kind.icon} className="size-3.5" />
          {t.kinds[project.kind]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-foreground/50 font-mono text-[11px] tracking-wider uppercase">
          {t.filters[project.category]} · {item.client}
        </p>
        <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
        <p className="text-foreground/50 mt-1 text-xs">{item.context}</p>

        <dl className="mt-4 space-y-3 text-sm">
          <div>
            <dt className="text-foreground/40 font-mono text-[11px] uppercase">
              {t.labels.problem}
            </dt>
            <dd className="text-foreground/70 mt-0.5">{item.problem}</dd>
          </div>
          <div>
            <dt className="text-foreground/40 font-mono text-[11px] uppercase">
              {t.labels.solution}
            </dt>
            <dd className="text-foreground/70 mt-0.5">{item.solution}</dd>
          </div>
          <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 px-3 py-2">
            <dt className="font-mono text-[11px] text-emerald-700 uppercase dark:text-emerald-400">
              {t.labels.result}
            </dt>
            <dd className="mt-0.5 font-medium">{item.result}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-foreground/70 border-line bg-muted rounded-md border px-2 py-0.5 font-mono text-[11px]"
            >
              {tech}
            </span>
          ))}
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand ml-auto inline-flex items-center gap-1 text-sm font-medium hover:underline"
            >
              {t.labels.demo}
              <Icon name="externalLink" className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
