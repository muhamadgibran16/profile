// Item daftar: teks biasa, atau [label tebal, penjelasan].
export type LegalListItem = string | [string, string];

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: LegalListItem[];
  after?: string[];
  // Tampilkan tombol email & WhatsApp di akhir bagian.
  contact?: boolean;
};

export type LegalDocument = {
  title: string;
  description: string;
  intro: string[];
  sections: LegalSection[];
};
