"use client";

import { useSyncExternalStore } from "react";

import { Icon } from "@/components/landing/icons";
import { THEME_STORAGE_KEY } from "@/constants/theme";

// Tema aktif dibaca dari data-theme di <html> (dipasang init script sebelum render).
// Posisi knob & ikon digerakkan lewat varian CSS dark:, jadi tidak berkedip saat hydration;
// state hanya dipakai untuk aria-checked.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.dataset.theme !== "light";

export function ThemeToggle({ label }: { label: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => true);

  function toggleTheme() {
    const next = dark ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
    } else if (document.startViewTransition) {
      // Crossfade seluruh halaman agar semua elemen berganti warna bersamaan.
      document.startViewTransition(apply);
    } else {
      root.classList.add("theme-fade");
      apply();
      window.setTimeout(() => root.classList.remove("theme-fade"), 450);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // localStorage bisa diblokir (mode privat); tema tetap berganti untuk sesi ini.
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className="border-line bg-muted hover:border-brand/50 focus-visible:ring-brand/40 relative flex h-8 w-15 shrink-0 items-center rounded-full border p-1 transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <Icon name="sun" className="text-foreground/30 absolute left-2 size-3.5" />
      <Icon name="moon" className="text-foreground/30 absolute right-2 size-3.5" />
      <span className="bg-surface relative flex size-6 items-center justify-center rounded-full shadow-md ring-1 ring-black/5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] dark:translate-x-[26px] dark:ring-white/10">
        <Icon name="sun" className="size-3.5 text-amber-500 dark:hidden" />
        <Icon name="moon" className="text-brand hidden size-3.5 dark:block" />
      </span>
    </button>
  );
}
