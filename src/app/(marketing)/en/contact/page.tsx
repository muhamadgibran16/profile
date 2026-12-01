import { ContactPage, getContactMetadata } from "@/components/contact/contact-page";

export const metadata = getContactMetadata("en");

export default function ContactPageEn() {
  return <ContactPage locale="en" />;
}
