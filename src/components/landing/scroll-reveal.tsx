"use client";

import { useEffect } from "react";

// Menandai elemen [data-reveal] dengan .is-revealed saat masuk viewport (sekali saja).
export function ScrollReveal() {
  useEffect(() => {
    document.documentElement.dataset.reveal = "ready";
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
