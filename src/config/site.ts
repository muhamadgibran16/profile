import { clientEnv } from "@/env/client";

// Ganti nilai di bawah dengan data Anda.
const contact = {
  whatsapp: "6285842902744",
  email: "muhamadgibran751@@gmail.com",
} as const;

export const siteConfig = {
  name: "mgd", // OSS (Optima/Orion System Studio) Orion Core Solutions
  owner: "Muhamad Gibran",
  // Deskripsi default (bahasa Indonesia) untuk manifest & OG image; teks halaman ada di src/i18n.
  description:
    "Jasa pembuatan website, landing page, aplikasi ERP, POS, dan software custom untuk bisnis Anda — dikerjakan langsung oleh developer.",
  url: clientEnv.NEXT_PUBLIC_APP_URL,
  locale: "id_ID",
  keywords: [
    "jasa pembuatan website",
    "jasa landing page",
    "aplikasi ERP",
    "aplikasi POS",
    "software custom",
    "freelance developer",
  ],
  contact,
  links: {
    email: `mailto:${contact.email}`,
  },
} as const;

// "6281234567890" → "+62 812-3456-7890"
export function formatWhatsapp(number: string = contact.whatsapp) {
  return `+${number.slice(0, 2)} ${number.slice(2, 5)}-${number.slice(5, 9)}-${number.slice(9)}`;
}

export function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
