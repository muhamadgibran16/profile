import { getLegalMetadata, LegalPage } from "@/components/legal/legal-page";

export const metadata = getLegalMetadata("privacy", "en");

export default function PrivacyPageEn() {
  return <LegalPage page="privacy" locale="en" />;
}
