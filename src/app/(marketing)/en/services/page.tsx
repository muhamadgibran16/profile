import { getServicesMetadata, ServicesPage } from "@/components/services/services-page";

export const metadata = getServicesMetadata("en");

export default function ServicesPageEn() {
  return <ServicesPage locale="en" />;
}
