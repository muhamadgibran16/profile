import { getLandingMetadata, LandingPage } from "@/components/landing/landing-page";

export const metadata = getLandingMetadata("id");

export default function HomePage() {
  return <LandingPage locale="id" />;
}
