import { getLandingMetadata, LandingPage } from "@/components/landing/landing-page";

export const metadata = getLandingMetadata("en");

export default function HomePageEn() {
  return <LandingPage locale="en" />;
}
