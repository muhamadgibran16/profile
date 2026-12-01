import { getLegalMetadata, LegalPage } from "@/components/legal/legal-page";

export const metadata = getLegalMetadata("terms", "en");

export default function TermsPageEn() {
  return <LegalPage page="terms" locale="en" />;
}
