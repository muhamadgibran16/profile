export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
} as const;

export const DASHBOARD_NAV_ITEMS = [{ label: "Overview", href: ROUTES.dashboard }] as const;
