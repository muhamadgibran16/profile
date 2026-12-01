import { AboutPage, getAboutMetadata } from "@/components/about/about-page";

export const metadata = getAboutMetadata("en");

export default function AboutPageEn() {
  return <AboutPage locale="en" />;
}
