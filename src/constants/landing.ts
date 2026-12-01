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

type AboutDomainId = keyof Dictionary["aboutPage"]["domains"]["items"];
type PrincipleId = keyof Dictionary["aboutPage"]["principles"]["items"];

export const ABOUT_DOMAINS: { id: AboutDomainId; icon: IconName; accent: Accent }[] = [
  { id: "erp", icon: "layers", accent: "emerald" },
  { id: "b2b", icon: "briefcase", accent: "sky" },
  { id: "mining", icon: "mountain", accent: "amber" },
  { id: "cms", icon: "file", accent: "violet" },
  { id: "crm", icon: "users", accent: "pink" },
  { id: "payments", icon: "card", accent: "cyan" },
  { id: "pos", icon: "receipt", accent: "amber" },
  { id: "more", icon: "sparkles", accent: "emerald" },
];

export const PRINCIPLES: { id: PrincipleId; icon: IconName; accent: Accent }[] = [
  { id: "understand", icon: "chat", accent: "cyan" },
  { id: "maintainable", icon: "wrench", accent: "emerald" },
  { id: "direct", icon: "briefcase", accent: "violet" },
  { id: "secure", icon: "shield", accent: "amber" },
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
  // Tahun pengerjaan (untuk urutan timeline di halaman portofolio).
  year: number;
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
    year: 2021,
    kind: "employment",
    category: "erp",
    accent: "emerald",
    tech: ["Laravel", "PostgreSQL", "Redis"],
    mockup: "dashboard",
  },
  {
    id: "posCoffee",
    year: 2024,
    kind: "freelance",
    category: "pos",
    accent: "amber",
    tech: ["Next.js", "Node.js", "SQLite"],
    mockup: "pos",
  },
  {
    id: "contractorProfile",
    year: 2022,
    kind: "freelance",
    category: "website",
    accent: "cyan",
    tech: ["Next.js", "Tailwind CSS", "CMS"],
    mockup: "website",
  },
  {
    id: "skincareLanding",
    year: 2023,
    kind: "freelance",
    category: "website",
    accent: "pink",
    tech: ["Next.js", "Meta Pixel", "GA4"],
    mockup: "website",
  },
  {
    id: "fleetDashboard",
    year: 2020,
    kind: "employment",
    category: "custom",
    accent: "sky",
    tech: ["React", "Node.js", "Mapbox"],
    mockup: "dashboard",
  },
  {
    id: "clinicBooking",
    year: 2025,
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
