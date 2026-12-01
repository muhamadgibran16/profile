import { getLegalMetadata, LegalPage } from "@/components/legal/legal-page";

export const metadata = getLegalMetadata("privacy", "id");

export default function PrivacyPage() {
  return <LegalPage page="privacy" locale="id" />;
}
