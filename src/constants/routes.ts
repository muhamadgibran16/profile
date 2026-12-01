export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
} as const;

// Anchor section di landing page; label diambil dari kamus (header.nav).
export const NAV_ITEMS = [
  { key: "services", hash: "layanan" },
  { key: "portfolio", hash: "portofolio" },
  { key: "process", hash: "proses" },
  { key: "advantages", hash: "keunggulan" },
  { key: "faq", hash: "faq" },
] as const;

export const DASHBOARD_NAV_ITEMS = [{ label: "Overview", href: ROUTES.dashboard }] as const;
