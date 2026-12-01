import { getLegalMetadata, LegalPage } from "@/components/legal/legal-page";

export const metadata = getLegalMetadata("terms", "id");

export default function TermsPage() {
  return <LegalPage page="terms" locale="id" />;
}
