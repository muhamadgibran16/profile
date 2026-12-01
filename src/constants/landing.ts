import type { Accent } from "@/components/landing/accents";
import type { IconName } from "@/components/landing/icons";
import type { Dictionary } from "@/i18n/get-dictionary";

// Teks tiap item ada di kamus (src/i18n/dictionaries); di sini hanya urutan, ikon, & warna.
type ServiceId = keyof Dictionary["services"]["items"];
type AdvantageId = keyof Dictionary["advantages"]["items"];

export const SERVICES: { id: ServiceId; icon: IconName; accent: Accent }[] = [
  { id: "website", icon: "globe", accent: "cyan" },
  { id: "landing", icon: "rocket", accent: "violet" },
  { id: "erp", icon: "layers", accent: "emerald" },
  { id: "pos", icon: "receipt", accent: "amber" },
  { id: "custom", icon: "code", accent: "pink" },
  { id: "digital", icon: "sparkles", accent: "sky" },
];

export const ADVANTAGES: { id: AdvantageId; icon: IconName; accent: Accent }[] = [
  { id: "direct", icon: "chat", accent: "cyan" },
  { id: "pricing", icon: "tag", accent: "emerald" },
  { id: "quality", icon: "shield", accent: "violet" },
  { id: "support", icon: "wrench", accent: "amber" },
];

export const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Laravel",
  "PostgreSQL",
  "MySQL",
  "Tailwind CSS",
  "Flutter",
  "Docker",
] as const;

export type PortfolioKind = "employment" | "freelance" | "personal";
export type PortfolioCategory = "website" | "erp" | "pos" | "custom";
export type MockupVariant = "dashboard" | "pos" | "website" | "mobile";
type PortfolioId = keyof Dictionary["portfolio"]["items"];

export type PortfolioProject = {
  id: PortfolioId;
  kind: PortfolioKind;
  category: PortfolioCategory;
  accent: Accent;
  tech: string[];
  // Ilustrasi pengganti selama belum ada screenshot asli.
  mockup: MockupVariant;
  // Screenshot asli (taruh di /public/portfolio/...), mis. "/portfolio/erp.png".
  image?: string;
  href?: string;
};

// DATA CONTOH — teks tiap proyek ada di kamus (portfolio.items).
export const PORTFOLIO: PortfolioProject[] = [
  {
    id: "erpDistribution",
    kind: "employment",
    category: "erp",
    accent: "emerald",
    tech: ["Laravel", "PostgreSQL", "Redis"],
    mockup: "dashboard",
  },
  {
    id: "posCoffee",
    kind: "freelance",
    category: "pos",
    accent: "amber",
    tech: ["Next.js", "Node.js", "SQLite"],
    mockup: "pos",
  },
  {
    id: "contractorProfile",
    kind: "freelance",
    category: "website",
    accent: "cyan",
    tech: ["Next.js", "Tailwind CSS", "CMS"],
    mockup: "website",
  },
  {
    id: "skincareLanding",
    kind: "freelance",
    category: "website",
    accent: "pink",
    tech: ["Next.js", "Meta Pixel", "GA4"],
    mockup: "website",
  },
  {
    id: "fleetDashboard",
    kind: "employment",
    category: "custom",
    accent: "sky",
    tech: ["React", "Node.js", "Mapbox"],
    mockup: "dashboard",
  },
  {
    id: "clinicBooking",
    kind: "personal",
    category: "custom",
    accent: "violet",
    tech: ["Flutter", "Laravel", "MySQL"],
    mockup: "mobile",
    href: "#",
  },
];

export const PORTFOLIO_KIND_STYLES: Record<PortfolioKind, { icon: IconName; accent: Accent }> = {
  employment: { icon: "building", accent: "sky" },
  freelance: { icon: "briefcase", accent: "emerald" },
  personal: { icon: "flask", accent: "violet" },
};
