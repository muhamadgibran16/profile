import { AboutPage, getAboutMetadata } from "@/components/about/about-page";

export const metadata = getAboutMetadata("id");

export default function TentangPage() {
  return <AboutPage locale="id" />;
}
