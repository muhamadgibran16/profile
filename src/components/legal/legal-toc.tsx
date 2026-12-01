"use client";

import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { cn } from "@/lib/utils";

export function LegalToc({
  label,
  items,
}: {
  label: string;
  items: { id: string; heading: string }[];
}) {
  // Section legal pendek-pendek: aktif begitu judulnya sampai tepat di bawah header (scroll-mt-24).
  const active = useScrollSpy(
    items.map((item) => item.id),
    140,
  );

  return (
    <nav aria-label={label} className="lg:sticky lg:top-24 lg:self-start">
      <p className="text-foreground/40 font-mono text-[11px] tracking-[0.2em] uppercase">{label}</p>
      <ol className="border-line mt-3 space-y-0.5 border-l text-sm">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l py-1 pl-3 transition-colors duration-300",
                  isActive
                    ? "border-brand text-brand font-medium"
                    : "text-foreground/55 hover:text-brand hover:border-brand/50 border-transparent",
                )}
              >
                {item.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
