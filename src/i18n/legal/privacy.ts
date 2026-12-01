import { legalConfig as c } from "@/config/legal";
import { siteConfig } from "@/config/site";

import type { Locale } from "../config";
import type { LegalDocument } from "./types";

// Template umum, bukan nasihat hukum. Sesuaikan dengan praktik Anda yang sebenarnya.
export const privacy: Record<Locale, LegalDocument> = {
  id: {
    title: "Kebijakan Privasi",
    description: `Bagaimana ${siteConfig.owner} mengumpulkan, menggunakan, dan melindungi data pribadi Anda.`,
    intro: [
      `Kebijakan Privasi ini menjelaskan bagaimana ${siteConfig.owner} mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi Anda saat mengunjungi ${siteConfig.name} atau menggunakan jasa saya.`,
      "Kebijakan ini disusun dengan mengacu pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).",
    ],
    sections: [
      {
        heading: "Data yang saya kumpulkan",
        list: [
          [
            "Data yang Anda berikan langsung:",
            "nama, alamat email, nomor WhatsApp (opsional), jenis layanan, perkiraan anggaran, dan detail kebutuhan proyek yang Anda kirim melalui formulir kontak, WhatsApp, atau email.",
          ],
          [
            "Data proyek:",
            "materi, dokumen, akun, atau akses sistem yang Anda serahkan selama pengerjaan proyek.",
          ],
          [
            "Data teknis:",
            "alamat IP, jenis browser, dan waktu akses yang dicatat otomatis oleh server hosting untuk keamanan dan pemeliharaan.",
          ],
          [
            "Preferensi tampilan:",
            "pilihan tema terang/gelap disimpan di penyimpanan lokal browser Anda (localStorage) dan tidak dikirim ke server.",
          ],
        ],
        after: [
          "Website ini tidak menggunakan cookie pelacak, iklan, atau alat analitik pihak ketiga. Jika di kemudian hari ditambahkan, kebijakan ini akan diperbarui.",
        ],
      },
      {
        heading: "Penggunaan data",
        paragraphs: ["Data Anda hanya digunakan untuk:"],
        list: [
          "menanggapi pertanyaan dan menyusun penawaran;",
          "melaksanakan proyek sesuai kesepakatan;",
          "mengirim tagihan dan keperluan administrasi;",
          "memberikan dukungan dan garansi setelah proyek selesai;",
          "menjaga keamanan dan kinerja website.",
        ],
        after: ["Saya tidak menjual, menyewakan, atau memperdagangkan data pribadi Anda."],
      },
      {
        heading: "Dasar pemrosesan",
        list: [
          ["Persetujuan,", "yang Anda berikan saat menghubungi saya dan mengirimkan data."],
          ["Pelaksanaan perjanjian,", "untuk mengerjakan proyek yang telah disepakati."],
          ["Kewajiban hukum,", "misalnya pencatatan transaksi untuk keperluan perpajakan."],
          ["Kepentingan yang sah,", "misalnya menjaga keamanan website dari penyalahgunaan."],
        ],
      },
      {
        heading: "Berbagi data dengan pihak ketiga",
        paragraphs: ["Data Anda hanya dibagikan sejauh diperlukan kepada:"],
        list: [
          "penyedia layanan komunikasi (WhatsApp/Meta, penyedia email) saat Anda menghubungi saya melalui kanal tersebut, yang tunduk pada kebijakan privasi masing-masing;",
          "Resend, layanan pengiriman email yang meneruskan pesan dari formulir kontak ke kotak masuk saya. Server Resend dapat berada di luar Indonesia;",
          "penyedia hosting, server, dan layanan pihak ketiga yang digunakan dalam proyek Anda, dengan sepengetahuan Anda;",
          "otoritas yang berwenang apabila diwajibkan oleh peraturan perundang-undangan.",
        ],
      },
      {
        heading: "Penyimpanan dan keamanan",
        paragraphs: [
          `Data disimpan selama diperlukan untuk tujuan di atas. Percakapan yang tidak berlanjut menjadi proyek dihapus paling lambat ${c.inquiryRetentionMonths} bulan setelah kontak terakhir. Dokumen proyek dan keuangan disimpan selama diwajibkan oleh peraturan, termasuk ketentuan perpajakan.`,
          "Kredensial yang Anda berikan (misalnya kata sandi server atau akun) hanya digunakan selama pengerjaan. Setelah serah terima, saya sarankan Anda menggantinya.",
          "Saya menerapkan langkah keamanan yang wajar, seperti pembatasan akses, autentikasi dua faktor, dan koneksi terenkripsi. Tidak ada sistem yang sepenuhnya aman; jika terjadi kegagalan pelindungan data pribadi, saya akan memberi tahu Anda paling lambat 3 × 24 jam sebagaimana diatur dalam UU PDP.",
        ],
      },
      {
        heading: "Hak Anda",
        paragraphs: ["Sesuai UU PDP, Anda berhak untuk:"],
        list: [
          "mendapatkan informasi tentang tujuan dan cara data Anda diproses;",
          "mengakses dan memperoleh salinan data pribadi Anda;",
          "memperbaiki data yang tidak akurat atau tidak lengkap;",
          "meminta penghapusan atau pemusnahan data Anda;",
          "menarik kembali persetujuan pemrosesan data;",
          "menunda atau membatasi pemrosesan data Anda.",
        ],
        after: [
          "Kirim permintaan melalui kontak di bawah. Saya akan menanggapinya dalam jangka waktu sesuai ketentuan UU PDP. Beberapa data mungkin tetap disimpan bila diwajibkan oleh hukum.",
        ],
      },
      {
        heading: "Data anak",
        paragraphs: [
          "Jasa saya ditujukan untuk pelaku usaha dan individu dewasa. Saya tidak dengan sengaja mengumpulkan data pribadi anak di bawah 18 tahun.",
        ],
      },
      {
        heading: "Tautan ke situs lain",
        paragraphs: [
          "Website ini dapat memuat tautan ke situs pihak ketiga, misalnya demo proyek atau WhatsApp. Saya tidak bertanggung jawab atas praktik privasi situs tersebut.",
        ],
      },
      {
        heading: "Perubahan kebijakan",
        paragraphs: [
          "Kebijakan ini dapat diperbarui sewaktu-waktu. Tanggal pembaruan terakhir tercantum di bagian atas halaman ini.",
        ],
      },
      {
        heading: "Hubungi saya",
        paragraphs: [
          "Untuk pertanyaan atau permintaan terkait data pribadi Anda, silakan hubungi saya:",
        ],
        contact: true,
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    description: `How ${siteConfig.owner} collects, uses, and protects your personal data.`,
    intro: [
      `This Privacy Policy explains how ${siteConfig.owner} ("I", "me") collects, uses, stores, and protects your personal data when you visit ${siteConfig.name} or use my services.`,
      "It is written with reference to Indonesia's Law No. 27 of 2022 on Personal Data Protection (the PDP Law).",
    ],
    sections: [
      {
        heading: "Data I collect",
        list: [
          [
            "Data you provide directly:",
            "your name, email address, WhatsApp number (optional), service type, estimated budget, and project details you send through the contact form, WhatsApp, or email.",
          ],
          [
            "Project data:",
            "materials, documents, accounts, or system access you hand over during a project.",
          ],
          [
            "Technical data:",
            "IP address, browser type, and access time logged automatically by the hosting server for security and maintenance.",
          ],
          [
            "Display preferences:",
            "your light/dark theme choice is stored in your browser's local storage (localStorage) and is never sent to a server.",
          ],
        ],
        after: [
          "This website does not use tracking cookies, advertising, or third-party analytics. If that changes, this policy will be updated.",
        ],
      },
      {
        heading: "How I use your data",
        paragraphs: ["Your data is only used to:"],
        list: [
          "respond to inquiries and prepare quotes;",
          "deliver projects as agreed;",
          "send invoices and handle administration;",
          "provide support and warranty after a project is completed;",
          "keep the website secure and performing well.",
        ],
        after: ["I do not sell, rent, or trade your personal data."],
      },
      {
        heading: "Legal basis",
        list: [
          ["Consent,", "which you give when you contact me and share your data."],
          ["Performance of a contract,", "to deliver the project we agreed on."],
          ["Legal obligations,", "such as keeping transaction records for tax purposes."],
          ["Legitimate interests,", "such as protecting the website from abuse."],
        ],
      },
      {
        heading: "Sharing with third parties",
        paragraphs: ["Your data is only shared as needed with:"],
        list: [
          "communication providers (WhatsApp/Meta, email providers) when you contact me through those channels, subject to their own privacy policies;",
          "Resend, the email delivery service that forwards contact form messages to my inbox. Resend's servers may be located outside Indonesia;",
          "hosting, server, and third-party service providers used in your project, with your knowledge;",
          "competent authorities when required by law.",
        ],
      },
      {
        heading: "Storage and security",
        paragraphs: [
          `Data is kept only as long as needed for the purposes above. Conversations that don't turn into a project are deleted no later than ${c.inquiryRetentionMonths} months after the last contact. Project and financial records are kept as long as required by law, including tax regulations.`,
          "Credentials you provide (such as server or account passwords) are only used during the project. After handover, I recommend changing them.",
          "I apply reasonable security measures such as restricted access, two-factor authentication, and encrypted connections. No system is completely secure; if a personal data breach occurs, I will notify you within 3 × 24 hours as required by the PDP Law.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: ["Under the PDP Law, you have the right to:"],
        list: [
          "be informed about why and how your data is processed;",
          "access and obtain a copy of your personal data;",
          "correct inaccurate or incomplete data;",
          "request deletion or destruction of your data;",
          "withdraw your consent to processing;",
          "suspend or restrict the processing of your data.",
        ],
        after: [
          "Send your request using the contact details below. I will respond within the time frame set by the PDP Law. Some data may be retained where required by law.",
        ],
      },
      {
        heading: "Children's data",
        paragraphs: [
          "My services are intended for businesses and adults. I do not knowingly collect personal data from children under 18.",
        ],
      },
      {
        heading: "Links to other sites",
        paragraphs: [
          "This website may link to third-party sites, such as project demos or WhatsApp. I am not responsible for their privacy practices.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "This policy may be updated from time to time. The last updated date is shown at the top of this page.",
        ],
      },
      {
        heading: "Contact me",
        paragraphs: ["For questions or requests regarding your personal data, please contact me:"],
        contact: true,
      },
    ],
  },
};
