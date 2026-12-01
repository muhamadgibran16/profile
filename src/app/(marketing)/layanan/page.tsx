import { getServicesMetadata, ServicesPage } from "@/components/services/services-page";

export const metadata = getServicesMetadata("id");

export default function LayananPage() {
  return <ServicesPage locale="id" />;
}
