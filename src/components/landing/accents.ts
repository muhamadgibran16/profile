// Kelas Tailwind per warna aksen. Ditulis lengkap agar terdeteksi oleh Tailwind.
export const ACCENTS = {
  cyan: {
    icon: "border-cyan-400/30 bg-cyan-400/10 text-cyan-700 dark:text-cyan-300",
    glow: "bg-cyan-400/20 dark:bg-cyan-400/25",
    hover: "hover:border-cyan-400/50",
    line: "via-cyan-400/70",
    solid: "bg-cyan-400",
    soft: "bg-cyan-400/15",
  },
  violet: {
    icon: "border-violet-400/30 bg-violet-400/10 text-violet-700 dark:text-violet-300",
    glow: "bg-violet-400/20 dark:bg-violet-400/25",
    hover: "hover:border-violet-400/50",
    line: "via-violet-400/70",
    solid: "bg-violet-400",
    soft: "bg-violet-400/15",
  },
  emerald: {
    icon: "border-emerald-400/30 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300",
    glow: "bg-emerald-400/20 dark:bg-emerald-400/25",
    hover: "hover:border-emerald-400/50",
    line: "via-emerald-400/70",
    solid: "bg-emerald-400",
    soft: "bg-emerald-400/15",
  },
  amber: {
    icon: "border-amber-400/30 bg-amber-400/10 text-amber-700 dark:text-amber-300",
    glow: "bg-amber-400/20 dark:bg-amber-400/25",
    hover: "hover:border-amber-400/50",
    line: "via-amber-400/70",
    solid: "bg-amber-400",
    soft: "bg-amber-400/15",
  },
  pink: {
    icon: "border-pink-400/30 bg-pink-400/10 text-pink-700 dark:text-pink-300",
    glow: "bg-pink-400/20 dark:bg-pink-400/25",
    hover: "hover:border-pink-400/50",
    line: "via-pink-400/70",
    solid: "bg-pink-400",
    soft: "bg-pink-400/15",
  },
  sky: {
    icon: "border-sky-400/30 bg-sky-400/10 text-sky-700 dark:text-sky-300",
    glow: "bg-sky-400/20 dark:bg-sky-400/25",
    hover: "hover:border-sky-400/50",
    line: "via-sky-400/70",
    solid: "bg-sky-400",
    soft: "bg-sky-400/15",
  },
} as const;

export type Accent = keyof typeof ACCENTS;
