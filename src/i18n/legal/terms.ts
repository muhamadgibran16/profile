import { legalConfig as c } from "@/config/legal";
import { siteConfig } from "@/config/site";

import type { Locale } from "../config";
import type { LegalDocument } from "./types";

// Template umum, bukan nasihat hukum. Sesuaikan dengan praktik Anda yang sebenarnya.
export const terms: Record<Locale, LegalDocument> = {
  id: {
    title: "Syarat & Ketentuan Layanan",
    description: `Ketentuan kerja sama jasa pembuatan website, aplikasi, dan software bersama ${siteConfig.owner}.`,
    intro: [
      `Syarat & Ketentuan ini berlaku untuk semua jasa yang disediakan oleh ${siteConfig.owner}, termasuk pembuatan website, landing page, aplikasi ERP, POS, software custom, dan produk digital lainnya, kepada Klien.`,
      "Dengan menyetujui penawaran atau melakukan pembayaran, Klien dianggap telah membaca dan menyetujui ketentuan ini. Jika terdapat perjanjian tertulis terpisah untuk suatu proyek, perjanjian tersebut yang berlaku apabila ada perbedaan.",
    ],
    sections: [
      {
        heading: "Ruang lingkup pekerjaan",
        paragraphs: [
          "Ruang lingkup setiap proyek (fitur, tahapan, timeline, dan biaya) ditetapkan dalam penawaran atau dokumen scope yang disetujui Klien. Pekerjaan di luar dokumen tersebut dianggap sebagai permintaan perubahan.",
        ],
      },
      {
        heading: "Penawaran dan harga",
        list: [
          `Penawaran berlaku selama ${c.quoteValidDays} hari sejak tanggal diterbitkan.`,
          "Harga belum termasuk biaya pihak ketiga seperti domain, hosting/server, lisensi software, payment gateway, API berbayar, atau gateway SMS/WhatsApp, kecuali disebutkan secara tertulis.",
          "Biaya pihak ketiga ditanggung Klien dan, bila memungkinkan, didaftarkan atas nama Klien.",
        ],
      },
      {
        heading: "Pembayaran",
        list: [
          `Uang muka (DP) sebesar ${c.downPaymentPercent}% dibayarkan sebelum pekerjaan dimulai.`,
          "Sisa pembayaran mengikuti termin pada penawaran dan wajib dilunasi sebelum serah terima akhir atau go-live.",
          `Jika pembayaran terlambat lebih dari ${c.latePaymentDays} hari, pengerjaan dapat dihentikan sementara dan timeline disesuaikan.`,
          "Setiap pembayaran disertai invoice resmi.",
        ],
      },
      {
        heading: "Timeline dan kewajiban Klien",
        list: [
          "Timeline merupakan estimasi yang dihitung sejak DP diterima dan materi awal lengkap.",
          "Klien menyediakan materi yang dibutuhkan (teks, logo, gambar, data, akses akun) sesuai jadwal.",
          `Klien memberikan masukan atau persetujuan paling lambat ${c.feedbackDays} hari kerja setelah diminta.`,
          "Keterlambatan materi atau masukan dari Klien dapat menggeser timeline proyek.",
        ],
      },
      {
        heading: "Revisi dan permintaan perubahan",
        paragraphs: [
          `Setiap tahap desain dan development mencakup hingga ${c.revisionRounds} putaran revisi dalam ruang lingkup yang disepakati. Revisi tambahan atau perubahan di luar ruang lingkup akan diajukan sebagai penawaran tambahan, termasuk dampaknya terhadap biaya dan timeline.`,
        ],
      },
      {
        heading: "Pengujian dan serah terima",
        paragraphs: [
          `Setelah pekerjaan diserahkan untuk pengujian, Klien memiliki waktu ${c.acceptanceDays} hari kerja untuk melaporkan kesalahan. Jika tidak ada laporan dalam jangka waktu tersebut, atau sistem sudah digunakan untuk operasional, pekerjaan dianggap diterima.`,
        ],
      },
      {
        heading: "Hak kekayaan intelektual",
        list: [
          "Setelah pelunasan, hak atas source code dan desain yang dibuat khusus untuk proyek dialihkan kepada Klien.",
          "Sebelum pelunasan, seluruh hak atas hasil pekerjaan tetap berada pada saya.",
          "Library dan framework open source tetap tunduk pada lisensinya masing-masing.",
          "Komponen atau alat internal milik saya yang digunakan kembali dalam proyek tetap menjadi milik saya; Klien mendapat lisensi penggunaan permanen dan non-eksklusif untuk proyek tersebut.",
          "Aset pihak ketiga (font, ikon, foto berlisensi) mengikuti ketentuan lisensinya.",
        ],
      },
      {
        heading: "Portofolio",
        paragraphs: [
          "Saya dapat menampilkan nama proyek, deskripsi umum, dan tangkapan layar (tanpa data sensitif) sebagai portofolio, kecuali Klien meminta untuk tidak ditampilkan atau terdapat perjanjian kerahasiaan (NDA).",
        ],
      },
      {
        heading: "Kerahasiaan",
        paragraphs: [
          "Saya menjaga kerahasiaan informasi bisnis, data, dan kredensial milik Klien yang diperoleh selama kerja sama. Kewajiban ini tetap berlaku setelah proyek selesai.",
        ],
      },
      {
        heading: "Garansi dan pemeliharaan",
        paragraphs: [
          `Saya memberikan garansi perbaikan bug selama ${c.warrantyDays} hari sejak serah terima untuk fitur yang termasuk dalam ruang lingkup. Garansi tidak mencakup:`,
        ],
        list: [
          "penambahan fitur atau perubahan desain;",
          "masalah akibat perubahan oleh pihak lain;",
          "gangguan server, hosting, atau layanan pihak ketiga;",
          "perubahan kebijakan atau API dari platform pihak ketiga.",
        ],
        after: ["Setelah masa garansi, dukungan tersedia melalui paket pemeliharaan terpisah."],
      },
      {
        heading: "Batasan tanggung jawab",
        list: [
          "Saya tidak bertanggung jawab atas kerugian tidak langsung, seperti kehilangan keuntungan, kehilangan data, atau gangguan usaha.",
          "Total tanggung jawab saya atas suatu proyek paling banyak sebesar biaya yang telah dibayarkan Klien untuk proyek tersebut.",
          "Klien bertanggung jawab atas konten yang dipublikasikan, kepatuhan usaha terhadap hukum, dan pencadangan (backup) data operasional.",
        ],
      },
      {
        heading: "Pembatalan dan pengakhiran",
        list: [
          "Klien dapat membatalkan proyek dengan pemberitahuan tertulis. Pekerjaan yang sudah dikerjakan ditagihkan secara proporsional, dan DP tidak dapat dikembalikan.",
          "Saya dapat mengakhiri kerja sama apabila Klien melanggar ketentuan ini, misalnya tidak melakukan pembayaran atau meminta pembuatan konten yang melanggar hukum.",
        ],
      },
      {
        heading: "Keadaan kahar",
        paragraphs: [
          "Para pihak tidak bertanggung jawab atas keterlambatan atau kegagalan yang disebabkan oleh keadaan di luar kendali wajar, seperti bencana alam, gangguan listrik atau internet berskala luas, atau kebijakan pemerintah.",
        ],
      },
      {
        heading: "Hukum yang berlaku dan penyelesaian sengketa",
        paragraphs: [
          `Ketentuan ini tunduk pada hukum Republik Indonesia. Sengketa diselesaikan terlebih dahulu secara musyawarah dalam ${c.disputeNegotiationDays} hari. Jika tidak tercapai kesepakatan, sengketa diselesaikan melalui Pengadilan Negeri ${c.city.id}.`,
        ],
      },
      {
        heading: "Perubahan ketentuan",
        paragraphs: [
          "Ketentuan ini dapat diperbarui sewaktu-waktu. Proyek yang sedang berjalan tetap mengikuti versi yang berlaku saat penawaran disetujui.",
        ],
      },
      {
        heading: "Kontak",
        paragraphs: ["Pertanyaan tentang ketentuan ini dapat disampaikan melalui:"],
        contact: true,
      },
    ],
  },
  en: {
    title: "Terms of Service",
    description: `Terms for website, app, and software development services provided by ${siteConfig.owner}.`,
    intro: [
      `These Terms of Service apply to all services provided by ${siteConfig.owner} ("I", "me"), including websites, landing pages, ERP and POS systems, custom software, and other digital products, to you (the "Client").`,
      "By approving a quote or making a payment, the Client confirms having read and agreed to these terms. If a separate written agreement exists for a project, that agreement prevails where the two differ.",
    ],
    sections: [
      {
        heading: "Scope of work",
        paragraphs: [
          "The scope of each project (features, phases, timeline, and cost) is defined in the quote or scope document approved by the Client. Work outside that document is treated as a change request.",
        ],
      },
      {
        heading: "Quotes and pricing",
        list: [
          `Quotes are valid for ${c.quoteValidDays} days from the date issued.`,
          "Prices exclude third-party costs such as domains, hosting/servers, software licenses, payment gateways, paid APIs, or SMS/WhatsApp gateways, unless stated in writing.",
          "Third-party costs are borne by the Client and, where possible, registered in the Client's name.",
        ],
      },
      {
        heading: "Payment",
        list: [
          `A ${c.downPaymentPercent}% down payment is due before work begins.`,
          "The remaining balance follows the schedule in the quote and must be paid in full before final handover or go-live.",
          `If a payment is more than ${c.latePaymentDays} days late, work may be paused and the timeline adjusted.`,
          "Every payment is accompanied by an official invoice.",
        ],
      },
      {
        heading: "Timeline and Client responsibilities",
        list: [
          "Timelines are estimates, counted from receipt of the down payment and complete initial materials.",
          "The Client provides the required materials (copy, logos, images, data, account access) on schedule.",
          `The Client gives feedback or approval within ${c.feedbackDays} business days of being asked.`,
          "Delays in materials or feedback from the Client may shift the project timeline.",
        ],
      },
      {
        heading: "Revisions and change requests",
        paragraphs: [
          `Each design and development phase includes up to ${c.revisionRounds} rounds of revisions within the agreed scope. Additional revisions or out-of-scope changes will be quoted separately, including their impact on cost and timeline.`,
        ],
      },
      {
        heading: "Testing and acceptance",
        paragraphs: [
          `Once work is delivered for testing, the Client has ${c.acceptanceDays} business days to report defects. If nothing is reported within that period, or the system is already used in production, the work is deemed accepted.`,
        ],
      },
      {
        heading: "Intellectual property",
        list: [
          "Upon full payment, rights to the source code and designs created specifically for the project are transferred to the Client.",
          "Until full payment, all rights to the work remain with me.",
          "Open-source libraries and frameworks remain subject to their own licenses.",
          "My own reusable components or internal tools remain mine; the Client receives a perpetual, non-exclusive license to use them within the project.",
          "Third-party assets (fonts, icons, licensed photos) follow their respective licenses.",
        ],
      },
      {
        heading: "Portfolio",
        paragraphs: [
          "I may show the project name, a general description, and screenshots (without sensitive data) in my portfolio, unless the Client asks me not to or a non-disclosure agreement (NDA) applies.",
        ],
      },
      {
        heading: "Confidentiality",
        paragraphs: [
          "I keep the Client's business information, data, and credentials obtained during our work confidential. This obligation continues after the project ends.",
        ],
      },
      {
        heading: "Warranty and maintenance",
        paragraphs: [
          `I provide a ${c.warrantyDays}-day bug-fix warranty from handover for features within the agreed scope. The warranty does not cover:`,
        ],
        list: [
          "new features or design changes;",
          "issues caused by changes made by others;",
          "server, hosting, or third-party service outages;",
          "policy or API changes by third-party platforms.",
        ],
        after: [
          "After the warranty period, support is available through a separate maintenance plan.",
        ],
      },
      {
        heading: "Limitation of liability",
        list: [
          "I am not liable for indirect losses such as lost profits, data loss, or business interruption.",
          "My total liability for a project is limited to the fees the Client has paid for that project.",
          "The Client is responsible for published content, the business's legal compliance, and backups of operational data.",
        ],
      },
      {
        heading: "Cancellation and termination",
        list: [
          "The Client may cancel a project with written notice. Work completed is billed proportionally, and the down payment is non-refundable.",
          "I may terminate the engagement if the Client breaches these terms, for example by not paying or requesting unlawful content.",
        ],
      },
      {
        heading: "Force majeure",
        paragraphs: [
          "Neither party is liable for delays or failures caused by circumstances beyond reasonable control, such as natural disasters, widespread power or internet outages, or government policies.",
        ],
      },
      {
        heading: "Governing law and disputes",
        paragraphs: [
          `These terms are governed by the laws of the Republic of Indonesia. Disputes will first be resolved amicably within ${c.disputeNegotiationDays} days. If no agreement is reached, disputes will be settled at the District Court of ${c.city.en}.`,
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "These terms may be updated from time to time. Ongoing projects follow the version in effect when the quote was approved.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: ["Questions about these terms can be sent to:"],
        contact: true,
      },
    ],
  },
};
