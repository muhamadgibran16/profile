import { ContactPage, getContactMetadata } from "@/components/contact/contact-page";

export const metadata = getContactMetadata("id");

export default function KontakPage() {
  return <ContactPage locale="id" />;
}
