"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

import { Icon } from "@/components/landing/icons";
import { buttonVariants } from "@/components/ui/button";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { cn } from "@/lib/utils";

import type { NavItem } from "./nav-links";

// Menu untuk layar < lg. Panel diposisikan relatif ke <header> (sticky), tepat di bawahnya.
export function MobileMenu({
  items,
  cta,
  labels,
}: {
  items: NavItem[];
  cta: { href: string; label: string };
  labels: { open: string; close: string };
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const active = useScrollSpy([...items.map((item) => item.id), "kontak"]);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }

    // Tutup bila layar dilebarkan ke ukuran desktop.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? labels.close : labels.open}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "border-line text-foreground/70 hover:border-brand/50 hover:text-brand flex size-8 items-center justify-center rounded-md border transition-colors",
          open && "border-brand/50 text-brand",
        )}
      >
        <Icon name={open ? "close" : "menu"} className="size-4" />
      </button>

      {open && (
        <>
          <div
            className="animate-pop absolute inset-x-0 top-full h-dvh bg-black/40 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            id={panelId}
            className="animate-slide-down bg-background border-line absolute inset-x-0 top-full border-b shadow-2xl shadow-black/20"
          >
            <nav className="mx-auto max-w-[96rem] px-4 py-4 sm:px-6 lg:px-8">
              <ul className="space-y-1">
                {items.map((item) => {
                  const isActive = item.id === active;
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3 py-3 text-base transition-colors outline-none",
                          isActive
                            ? "bg-brand/10 text-brand font-medium"
                            : "text-foreground/75 hover:bg-muted hover:text-foreground focus-visible:bg-muted",
                        )}
                      >
                        {item.label}
                        <Icon
                          name="arrowRight"
                          className={cn("size-4", isActive ? "opacity-100" : "opacity-30")}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href={cta.href}
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ variant: "brand", size: "lg" }), "mt-4 w-full")}
              >
                {cta.label}
              </Link>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
