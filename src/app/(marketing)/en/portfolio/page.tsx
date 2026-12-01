import { getPortfolioMetadata, PortfolioPage } from "@/components/portfolio/portfolio-page";

export const metadata = getPortfolioMetadata("en");

export default function PortfolioPageEn() {
  return <PortfolioPage locale="en" />;
}
