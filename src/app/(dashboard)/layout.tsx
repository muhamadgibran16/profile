import { DashboardNav } from "@/components/layout/dashboard-nav";
import { Header } from "@/components/layout/header";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header locale={DEFAULT_LOCALE} dict={getDictionary(DEFAULT_LOCALE)} />
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-6 sm:flex-row sm:gap-8 sm:px-6 sm:py-8 lg:px-8">
        <DashboardNav />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </>
  );
}
