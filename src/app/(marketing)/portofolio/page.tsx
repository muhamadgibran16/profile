import { getPortfolioMetadata, PortfolioPage } from "@/components/portfolio/portfolio-page";

export const metadata = getPortfolioMetadata("id");

export default function PortofolioPage() {
  return <PortfolioPage locale="id" />;
}
