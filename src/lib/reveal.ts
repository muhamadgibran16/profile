import type { CSSProperties } from "react";

// Jeda bertahap untuk elemen data-reveal / animate-enter (lihat globals.css).
export function revealDelay(index: number, step = 90, base = 0) {
  return { "--reveal-delay": `${base + index * step}ms` } as CSSProperties;
}
