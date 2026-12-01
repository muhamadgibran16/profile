"use client";

import { useEffect, useState } from "react";

// Mengembalikan id section yang sedang dibaca: section terakhir yang bagian atasnya sudah
// melewati garis `offset` (px dari atas viewport; default 35% tinggi viewport — cocok untuk
// section tinggi; untuk section pendek pakai nilai kecil tepat di bawah header). Saat scroll mentok di dasar halaman,
// section terakhir yang terlihat dianggap aktif agar section pendek di akhir tetap bisa aktif.
export function useScrollSpy(ids: readonly string[], offset?: number) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    const list = key.split(",");
    let frame = 0;

    function update() {
      frame = 0;
      const line = offset ?? window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: string | null = null;
      for (const id of list) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top === undefined) continue;
        if (top <= line || (atBottom && top < window.innerHeight)) current = id;
      }
      setActive(current);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key, offset]);

  return active;
}
