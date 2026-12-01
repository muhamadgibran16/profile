export const id = {
  meta: {
    title: "Jasa Website, ERP, POS & Software Custom",
    description:
      "Jasa pembuatan website, landing page, aplikasi ERP, POS, dan software custom untuk bisnis Anda — dikerjakan langsung oleh developer.",
    ogLocale: "id_ID",
  },
  role: "Software Developer",
  whatsappMessage: "Halo, saya ingin berdiskusi tentang pembuatan aplikasi/website.",
  header: {
    nav: {
      services: "Layanan",
      portfolio: "Portofolio",
      process: "Proses",
      advantages: "Keunggulan",
      faq: "FAQ",
    },
    contact: "Hubungi Saya",
    themeToggle: "Ganti tema terang/gelap",
    languageSwitcher: "Pilih bahasa",
    menuOpen: "Buka menu",
    menuClose: "Tutup menu",
  },
  hero: {
    badge: "Pintu menuju dunia digital",
    title: "Wujudkan ide digital Anda jadi",
    highlight: "software yang bekerja.",
    intro: (owner: string) =>
      `Halo, saya ${owner} — software developer yang membantu bisnis membangun website, landing page, sistem ERP, aplikasi POS, hingga software custom. Dikerjakan langsung, rapi, dan siap berkembang.`,
    primaryCta: "Diskusikan Proyek",
    secondaryCta: "Lihat Layanan",
    tags: ["Website", "Landing Page", "ERP", "POS", "Software Custom"],
  },
  services: {
    eyebrow: "Layanan",
    title: "Solusi digital",
    highlight: "dari ujung ke ujung",
    description:
      "Dari halaman promosi sederhana sampai sistem operasional yang kompleks — semuanya dibangun sesuai kebutuhan bisnis Anda.",
    items: {
      website: {
        title: "Website & Company Profile",
        description: "Website profesional yang cepat, SEO-friendly, dan mudah dikelola.",
        points: ["Responsive", "SEO dasar", "CMS opsional"],
      },
      landing: {
        title: "Landing Page",
        description:
          "Halaman promosi yang fokus konversi untuk produk, event, atau campaign iklan.",
        points: ["Copy & layout konversi", "Integrasi WhatsApp", "Pixel & analytics"],
      },
      erp: {
        title: "Aplikasi ERP",
        description: "Satukan stok, pembelian, penjualan, keuangan, dan SDM dalam satu sistem.",
        points: ["Multi cabang & role", "Laporan real-time", "Modul sesuai alur bisnis"],
      },
      pos: {
        title: "Aplikasi POS / Kasir",
        description: "Kasir modern untuk retail, F&B, dan jasa — online maupun offline.",
        points: ["Manajemen stok", "Cetak struk", "Laporan shift & omzet"],
      },
      custom: {
        title: "Software Custom",
        description:
          "Aplikasi web atau mobile yang dibangun khusus untuk masalah unik bisnis Anda.",
        points: ["Dashboard & admin panel", "Integrasi API", "Otomasi proses"],
      },
      digital: {
        title: "Produk Digital Lainnya",
        description: "Template, plugin, sistem membership, booking, hingga MVP untuk startup.",
        points: ["MVP cepat", "Payment gateway", "Siap scale"],
      },
    },
  },
  portfolio: {
    eyebrow: "Portofolio",
    title: "Proyek yang",
    highlight: "sudah berjalan",
    description:
      "Studi kasus singkat: masalahnya apa, solusinya bagaimana, dan hasilnya seperti apa.",
    legendTitle: "Label proyek:",
    filters: {
      all: "Semua",
      website: "Website",
      erp: "ERP",
      pos: "POS",
      custom: "Custom",
    },
    kinds: {
      employment: "Proyek Kantor",
      freelance: "Proyek Klien",
      personal: "Proyek Pribadi",
    },
    labels: {
      problem: "Masalah",
      solution: "Solusi",
      result: "Hasil",
      demo: "Lihat demo",
      filter: "Filter kategori proyek",
    },
    // DATA CONTOH — ganti dengan proyek Anda sendiri sebelum dipublikasikan.
    items: {
      erpDistribution: {
        title: "ERP Distribusi Multi-Gudang",
        client: "Perusahaan distribusi FMCG",
        context: "Saat bekerja di PT Contoh Teknologi · Backend Developer (tim 5 orang)",
        problem:
          "Stok 4 gudang dicatat di Excel terpisah sehingga sering selisih saat stock opname.",
        solution:
          "Modul inventory & transfer antar gudang dengan stok real-time dan approval berjenjang.",
        result: "Selisih stok turun ±80% dan stock opname selesai 2× lebih cepat.",
      },
      posCoffee: {
        title: "POS Kedai Kopi Multi-Cabang",
        client: "Kedai kopi, 3 cabang",
        context: "Dikerjakan penuh: analisis, desain, development, hingga deploy",
        problem: "Kasir manual, laporan tiap cabang baru terkumpul akhir bulan.",
        solution: "Aplikasi POS offline-first dengan sinkronisasi otomatis dan dashboard owner.",
        result: "Tutup kasir dari ±1 jam menjadi 10 menit; omzet semua cabang terpantau harian.",
      },
      contractorProfile: {
        title: "Company Profile Kontraktor",
        client: "Kontraktor sipil & interior",
        context: "Desain UI, development, dan SEO dasar",
        problem: "Belum punya website; calon klien sulit menilai pengalaman perusahaan.",
        solution: "Website company profile dengan galeri proyek, CMS, dan tombol WhatsApp.",
        result: "Pertanyaan masuk lewat WhatsApp naik 2× dalam 3 bulan.",
      },
      skincareLanding: {
        title: "Landing Page Peluncuran Produk",
        client: "Brand skincare lokal",
        context: "Copywriting bersama klien, desain, dan integrasi pixel iklan",
        problem: "Iklan berjalan, tapi traffic diarahkan ke marketplace dan sulit diukur.",
        solution:
          "Landing page cepat dengan tracking pixel, A/B test headline, dan checkout via WhatsApp.",
        result: "Conversion rate 4,8% di minggu pertama kampanye.",
      },
      fleetDashboard: {
        title: "Dashboard Monitoring Armada",
        client: "Perusahaan logistik",
        context: "Saat bekerja di PT Contoh Logistik · Fullstack Developer",
        problem: "Posisi dan status pengiriman hanya bisa dicek lewat telepon ke sopir.",
        solution: "Dashboard peta real-time, status pengiriman, dan notifikasi keterlambatan.",
        result:
          "Telepon cek status ke sopir berkurang drastis; keterlambatan terdeteksi lebih awal.",
      },
      clinicBooking: {
        title: "Sistem Booking Klinik",
        client: "Produk demo",
        context: "Dibangun sendiri sebagai produk siap pakai untuk klinik & praktik",
        problem: "Antrean pasien menumpuk dan jadwal dokter sering bentrok.",
        solution:
          "Booking online, jadwal dokter, pengingat WhatsApp, dan rekam kunjungan sederhana.",
        result: "Bisa dicoba langsung lewat live demo dan dikustomisasi per klinik.",
      },
    },
  },
  process: {
    eyebrow: "Alur Kerja",
    title: "Proses yang jelas,",
    highlight: "tanpa kejutan",
    description: "Anda selalu tahu proyek sedang di tahap apa dan apa langkah berikutnya.",
    steps: [
      {
        title: "Konsultasi",
        description: "Kita bahas kebutuhan, tujuan, dan anggaran. Gratis, tanpa komitmen.",
      },
      {
        title: "Perencanaan & Desain",
        description:
          "Saya susun scope, timeline, dan desain UI agar hasil akhirnya jelas sejak awal.",
      },
      {
        title: "Development",
        description:
          "Pengerjaan bertahap dengan update progres rutin dan demo yang bisa Anda coba.",
      },
      {
        title: "Launch & Support",
        description:
          "Deploy ke server, serah terima, dan dukungan perbaikan setelah aplikasi live.",
      },
    ],
  },
  advantages: {
    eyebrow: "Kenapa Saya",
    title: "Kualitas agensi,",
    highlight: "kedekatan freelancer",
    description:
      "Anda mendapat hasil yang profesional dengan komunikasi yang personal dan responsif.",
    items: {
      direct: {
        title: "Langsung dengan developer",
        description: "Tanpa perantara. Diskusi lebih cepat, keputusan teknis lebih tepat.",
      },
      pricing: {
        title: "Harga transparan",
        description: "Penawaran rinci per fitur, tanpa biaya tersembunyi.",
      },
      quality: {
        title: "Kode rapi & aman",
        description: "Dibangun dengan standar modern sehingga mudah dikembangkan ke depannya.",
      },
      support: {
        title: "Support setelah launch",
        description: "Garansi perbaikan bug dan opsi maintenance bulanan.",
      },
    },
    techTitle: "Teknologi yang saya gunakan",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Pertanyaan yang",
    highlight: "sering diajukan",
    items: [
      {
        question: "Berapa lama proses pembuatan?",
        answer:
          "Landing page biasanya 3–7 hari kerja, website company profile 1–3 minggu, sedangkan ERP, POS, atau software custom bergantung pada jumlah modul — estimasinya saya berikan setelah konsultasi.",
      },
      {
        question: "Berapa biayanya?",
        answer:
          "Harga disesuaikan dengan kebutuhan. Setelah konsultasi, Anda mendapat penawaran tertulis yang merinci fitur, timeline, dan biaya.",
      },
      {
        question: "Apakah source code menjadi milik saya?",
        answer:
          "Ya. Setelah pelunasan, source code dan akses server/domain diserahkan sepenuhnya kepada Anda.",
      },
      {
        question: "Bagaimana jika ada perubahan atau bug setelah launch?",
        answer:
          "Setiap proyek mendapat masa garansi perbaikan bug. Untuk pengembangan fitur baru atau maintenance rutin tersedia paket terpisah.",
      },
    ],
  },
  footer: {
    tagline:
      "Membangun website, sistem ERP, aplikasi POS, dan software custom yang rapi, aman, dan siap berkembang bersama bisnis Anda.",
    services: "Layanan",
    contact: "Kontak",
    responseTime: "Dibalas maksimal 1×24 jam kerja",
    cta: "Diskusikan proyek",
    rights: "Hak cipta dilindungi.",
  },
  legal: {
    privacy: "Kebijakan Privasi",
    terms: "Syarat & Ketentuan",
    eyebrow: "Legal",
    updated: "Terakhir diperbarui",
    toc: "Daftar isi",
    related: "Baca juga",
    backHome: "Kembali ke beranda",
  },
  contact: {
    title: "Punya ide atau",
    highlight: "kebutuhan sistem?",
    description:
      "Ceritakan kebutuhan Anda lewat formulir atau chat langsung. Konsultasi gratis, dan Anda akan mendapat estimasi waktu serta biaya yang jelas.",
    whatsapp: "Chat via WhatsApp",
    perks: [
      "Konsultasi gratis, tanpa komitmen",
      "Dibalas maksimal 1×24 jam kerja",
      "Data Anda dijaga sesuai Kebijakan Privasi",
    ],
    direct: "Atau hubungi langsung",
    form: {
      name: "Nama",
      namePlaceholder: "Nama lengkap Anda",
      email: "Email",
      emailPlaceholder: "nama@perusahaan.com",
      whatsapp: "No. WhatsApp",
      whatsappPlaceholder: "08xx-xxxx-xxxx",
      optional: "opsional",
      service: "Layanan yang dibutuhkan",
      servicePlaceholder: "Pilih layanan",
      other: "Lainnya",
      budget: "Perkiraan anggaran",
      budgetPlaceholder: "Pilih rentang anggaran",
      budgets: {
        lt5: "< Rp5 juta",
        "5to15": "Rp5–15 juta",
        "15to50": "Rp15–50 juta",
        gt50: "> Rp50 juta",
        unsure: "Belum tahu / perlu saran",
      },
      message: "Ceritakan kebutuhan Anda",
      messagePlaceholder:
        "Contoh: Saya butuh aplikasi kasir untuk 2 cabang kedai kopi yang bisa cetak struk dan melihat laporan harian.",
      consentPrefix: "Saya setuju data saya diproses sesuai",
      consentLink: "Kebijakan Privasi",
      submit: "Kirim Pesan",
      sending: "Mengirim…",
      successTitle: "Pesan terkirim!",
      successMessage:
        "Terima kasih sudah menghubungi. Saya akan membalas ke email Anda maksimal 1×24 jam kerja.",
      sendAnother: "Kirim pesan lain",
      errors: {
        required: "Wajib diisi.",
        too_short: "Terlalu pendek, minimal {min} karakter.",
        too_long: "Terlalu panjang, maksimal {max} karakter.",
        invalid_email: "Format email tidak valid.",
        invalid_phone: "Nomor WhatsApp tidak valid.",
        consent_required: "Centang persetujuan untuk melanjutkan.",
      },
      status: {
        invalid: "Periksa kembali isian yang ditandai.",
        not_configured: "Formulir belum aktif. Silakan hubungi lewat WhatsApp atau email.",
        rate_limited: "Terlalu banyak pengiriman. Coba lagi beberapa menit lagi.",
        send_failed: "Pesan gagal terkirim. Coba lagi, atau hubungi lewat WhatsApp.",
      },
    },
  },
};

export type Dictionary = typeof id;
