"use client";

import Link from "next/link";

import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { cn } from "@/lib/utils";

// "kontak" ikut dipantau (tanpa link) agar menu terakhir tidak tetap aktif di section kontak.
const EXTRA_SECTIONS = ["kontak"];

export type NavItem = { id: string; href: string; label: string };

export function NavLinks({ items }: { items: NavItem[] }) {
  const active = useScrollSpy([...items.map((item) => item.id), ...EXTRA_SECTIONS]);

  return (
    <nav className="hidden gap-7 text-sm lg:flex">
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "after:bg-brand relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:transition-transform after:duration-300",
              isActive
                ? "text-brand after:scale-x-100"
                : "text-foreground/60 hover:text-brand after:scale-x-0 hover:after:scale-x-100",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
