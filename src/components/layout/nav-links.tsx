"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

export type NavItem = { id: string; href: string; label: string };

// Menu aktif mengikuti halaman yang sedang dibuka.
export function isNavItemActive(item: NavItem, pathname: string) {
  return pathname === item.href;
}

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="hidden gap-7 text-sm lg:flex">
      {items.map((item) => {
        const isActive = isNavItemActive(item, pathname);
        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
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
