"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

import { Icon } from "@/components/landing/icons";
import { type Locale, LOCALE_LABELS, LOCALE_NAMES, localePath, LOCALES } from "@/i18n/config";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  locale,
  label,
  alternates,
}: {
  locale: Locale;
  label: string;
  alternates?: Record<Locale, string>;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const items = () =>
      Array.from(rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    items()
      .find((item) => item.getAttribute("aria-current"))
      ?.focus();

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const list = items();
      const current = list.indexOf(document.activeElement as HTMLElement);
      const step = event.key === "ArrowDown" ? 1 : -1;
      list[(current + step + list.length) % list.length]?.focus();
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "border-line text-foreground/70 hover:border-brand/50 hover:text-brand flex h-8 items-center gap-1.5 rounded-md border px-2 font-mono text-xs transition-colors",
          open && "border-brand/50 text-brand",
        )}
      >
        <Icon name="globe" className="size-3.5" />
        {LOCALE_LABELS[locale]}
        <Icon
          name="chevronDown"
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className="animate-pop bg-surface border-line absolute top-full right-0 z-50 mt-2 w-max min-w-48 overflow-hidden rounded-lg border p-1 shadow-xl shadow-black/20"
        >
          {LOCALES.map((item) => {
            const active = item === locale;
            return (
              <Link
                key={item}
                href={alternates?.[item] ?? localePath(item)}
                hrefLang={item}
                lang={item}
                role="menuitem"
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors outline-none",
                  active
                    ? "bg-brand/10 text-brand"
                    : "text-foreground/75 hover:bg-muted hover:text-foreground focus-visible:bg-muted",
                )}
              >
                <span className="text-foreground/40 w-5 font-mono text-[11px]">
                  {LOCALE_LABELS[item]}
                </span>
                <span className="flex-1 whitespace-nowrap">{LOCALE_NAMES[item]}</span>
                {active && <Icon name="check" className="size-4" />}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
