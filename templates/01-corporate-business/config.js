/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-001 Corporate Business
 * ============================================================
 *  BM: Ubah maklumat perniagaan anda di dalam fail ini sahaja.
 *      Teks dalam { ms: "...", en: "..." } ialah versi Bahasa Melayu
 *      dan English. Simpan fail, kemudian muat semula pelayar.
 *  EN: Change your business details in this file only.
 *      Text inside { ms: "...", en: "..." } has a Malay and English
 *      version. Save the file, then refresh your browser.
 *
 *  PENTING / IMPORTANT
 *  - demoMode: true  -> butang WhatsApp, telefon & media sosial hanya
 *    menunjukkan notis demo. Tukar kepada false selepas anda memasukkan
 *    nombor dan pautan sebenar.
 *  - All business names, numbers and addresses below are FICTIONAL.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-01-corporate-business",
  defaultLanguage: "ms",          // "ms" (Bahasa Melayu) atau "en" (English)
  demoMode: true,                 // tukar kepada false untuk laman sebenar

  business: {
    name: "Teras Niaga Consulting",
    legalName: "Teras Niaga Consulting (contoh / demo)",
    logo: "",                     // contoh: "images/logo.png" — kosongkan untuk logo teks
    logoText: "TN",
    tagline: {
      ms: "Rakan perunding untuk PKS yang sedang berkembang",
      en: "A consulting partner for growing SMEs"
    },
    description: {
      ms: "Kami membantu syarikat kecil dan sederhana di Malaysia menguruskan akaun, pematuhan dan perancangan perniagaan supaya pemilik boleh fokus pada pelanggan.",
      en: "We help Malaysian small and medium companies handle accounts, compliance and business planning so owners can focus on their customers."
    },
    phone: "+60 3-0000 0000",     // format Malaysia, contoh 03-1234 5678
    whatsapp: "60120000000",      // tanpa + atau sengkang, contoh 60123456789
    email: "hello@terasniaga.example",
    address: {
      ms: "Aras 8, Menara Contoh, Jalan Contoh 1, 50450 Kuala Lumpur",
      en: "Level 8, Menara Contoh, Jalan Contoh 1, 50450 Kuala Lumpur"
    },
    mapUrl: "",                   // pautan Google Maps (pilihan)
    colors: { brand: "#12304a", accent: "#c97d0a" }
  },

  hours: [
    { days: { ms: "Isnin – Jumaat", en: "Monday – Friday" }, open: "09:00", close: "18:00" },
    { days: { ms: "Sabtu", en: "Saturday" }, open: "09:00", close: "13:00" },
    { days: { ms: "Ahad & cuti umum", en: "Sunday & public holidays" }, open: null }
  ],

  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
    instagram: ""
  },

  seo: {
    title: {
      ms: "Teras Niaga Consulting — Perunding Perniagaan PKS di Kuala Lumpur",
      en: "Teras Niaga Consulting — SME Business Consultants in Kuala Lumpur"
    },
    description: {
      ms: "Perkhidmatan perakaunan, cukai, kesetiausahaan syarikat dan perundingan perniagaan untuk PKS di Lembah Klang.",
      en: "Accounting, tax, company secretarial and business advisory services for SMEs in the Klang Valley."
    }
  },

  whatsappMessage: {
    ms: "Salam {business}, saya ingin bertanya tentang perkhidmatan anda.",
    en: "Hello {business}, I would like to ask about your services."
  },
  consultMessage: {
    ms: "Salam {business}, saya ingin menempah sesi konsultasi awal.",
    en: "Hello {business}, I would like to book an initial consultation."
  },

  text: {
    nav: {
      about: { ms: "Tentang", en: "About" },
      services: { ms: "Perkhidmatan", en: "Services" },
      strengths: { ms: "Kelebihan", en: "Why us" },
      projects: { ms: "Projek", en: "Projects" },
      contact: { ms: "Hubungi", en: "Contact" }
    },
    hero: {
      eyebrow: { ms: "Perundingan perniagaan · Lembah Klang", en: "Business advisory · Klang Valley" },
      title: { ms: "Urusan syarikat yang teratur, keputusan yang lebih yakin.", en: "Orderly company affairs, more confident decisions." },
      lead: {
        ms: "Daripada simpan kira bulanan hingga perancangan pengembangan, satu pasukan menguruskan semuanya untuk anda.",
        en: "From monthly bookkeeping to expansion planning, one team takes care of it for you."
      },
      primary: { ms: "Tempah konsultasi", en: "Book a consultation" },
      secondary: { ms: "Lihat perkhidmatan", en: "View services" },
      factsTitle: { ms: "Ringkasan", en: "At a glance" }
    },
    facts: [
      { value: "5", label: { ms: "bidang perkhidmatan teras", en: "core service areas" } },
      { value: "1", label: { ms: "pengurus akaun khusus bagi setiap klien", en: "dedicated account manager per client" } },
      { value: { ms: "48 jam", en: "48 hrs" }, label: { ms: "sasaran masa maklum balas pertanyaan", en: "target response time for enquiries" } }
    ],
    about: {
      title: { ms: "Tentang kami", en: "About us" },
      heading: { ms: "Kami bekerja seperti sebahagian daripada pasukan anda.", en: "We work like part of your own team." },
      body1: {
        ms: "Teras Niaga Consulting ialah contoh firma perunding yang memberi khidmat kepada PKS, syarikat keluarga dan usahawan baharu. Kami percaya laporan yang jelas dan nasihat yang praktikal lebih berguna daripada jargon.",
        en: "Teras Niaga Consulting is an example advisory firm serving SMEs, family companies and new entrepreneurs. We believe clear reports and practical advice are more useful than jargon."
      },
      body2: {
        ms: "Setiap klien mendapat pelan kerja bertulis, jadual penghantaran dokumen dan satu orang hubungan yang tetap.",
        en: "Every client gets a written work plan, a document schedule and one consistent point of contact."
      },
      valuesTitle: { ms: "Prinsip kerja kami", en: "How we work" },
      values: [
        { ms: "Harga dan skop kerja dipersetujui sebelum bermula", en: "Fees and scope agreed before work begins" },
        { ms: "Laporan bulanan dalam bahasa yang mudah difahami", en: "Monthly reports in plain language" },
        { ms: "Data klien disimpan secara sulit", en: "Client data kept confidential" }
      ]
    },
    services: {
      title: { ms: "Perkhidmatan", en: "Services" },
      heading: { ms: "Apa yang kami uruskan", en: "What we take care of" },
      intro: { ms: "Pilih satu perkhidmatan atau gabungkan mengikut keperluan syarikat anda.", en: "Choose one service or combine them to suit your company." }
    },
    strengths: {
      title: { ms: "Kelebihan", en: "Why us" },
      heading: { ms: "Mengapa syarikat memilih kami", en: "Why companies choose us" }
    },
    projects: {
      title: { ms: "Projek", en: "Projects" },
      heading: { ms: "Contoh hasil kerja", en: "Example work" },
      note: { ms: "Projek di bawah ialah contoh demonstrasi. Gantikan dengan kajian kes sebenar anda.", en: "The projects below are demonstration examples. Replace them with your real case studies." }
    },
    testimonials: {
      title: { ms: "Testimoni", en: "Testimonials" },
      heading: { ms: "Apa kata klien", en: "What clients say" },
      note: { ms: "Kandungan ilustrasi — bukan testimoni sebenar.", en: "Illustrative content — not real testimonials." }
    },
    contact: {
      title: { ms: "Hubungi kami", en: "Contact us" },
      heading: { ms: "Bincang keperluan syarikat anda", en: "Discuss your company's needs" },
      lead: { ms: "Sesi konsultasi awal selama 30 minit tanpa caj. Hubungi kami melalui WhatsApp, telefon atau e-mel.", en: "Free 30-minute initial consultation. Reach us via WhatsApp, phone or email." },
      phone: { ms: "Telefon", en: "Phone" },
      email: { ms: "E-mel", en: "Email" },
      address: { ms: "Alamat", en: "Address" },
      hours: { ms: "Waktu pejabat", en: "Office hours" },
      whatsapp: { ms: "WhatsApp kami", en: "WhatsApp us" },
      map: { ms: "Buka di peta", en: "Open in maps" }
    },
    footer: {
      rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." },
      demo: { ms: "Laman demo menggunakan maklumat rekaan.", en: "Demo site using fictional information." },
      follow: { ms: "Ikuti kami", en: "Follow us" },
      quick: { ms: "Pautan pantas", en: "Quick links" }
    },
    lang: { label: { ms: "Bahasa", en: "Language" } },
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" }
  },

  services: [
    {
      code: "01",
      name: { ms: "Perakaunan & simpan kira", en: "Accounting & bookkeeping" },
      desc: { ms: "Rekod transaksi bulanan, penyesuaian bank dan penyata kewangan yang kemas.", en: "Monthly transaction records, bank reconciliation and tidy financial statements." },
      from: 350, unit: { ms: "/ bulan", en: "/ month" }
    },
    {
      code: "02",
      name: { ms: "Cukai syarikat", en: "Corporate tax" },
      desc: { ms: "Anggaran cukai, penyediaan borang dan peringatan tarikh akhir penghantaran.", en: "Tax estimates, form preparation and filing deadline reminders." },
      from: 1200, unit: { ms: "/ tahun", en: "/ year" }
    },
    {
      code: "03",
      name: { ms: "Kesetiausahaan syarikat", en: "Company secretarial" },
      desc: { ms: "Penyelenggaraan daftar syarikat, resolusi dan dokumen tahunan.", en: "Maintaining company registers, resolutions and annual documents." },
      from: 100, unit: { ms: "/ bulan", en: "/ month" }
    },
    {
      code: "04",
      name: { ms: "Gaji & sumber manusia", en: "Payroll & HR" },
      desc: { ms: "Pemprosesan gaji, slip gaji digital dan pengiraan caruman berkanun.", en: "Payroll processing, digital payslips and statutory contribution calculations." },
      from: 15, unit: { ms: "/ pekerja / bulan", en: "/ employee / month" }
    },
    {
      code: "05",
      name: { ms: "Perancangan perniagaan", en: "Business planning" },
      desc: { ms: "Unjuran aliran tunai, pelan perniagaan dan persediaan untuk permohonan pembiayaan.", en: "Cash-flow projections, business plans and preparation for financing applications." },
      from: 1500, unit: { ms: "/ projek", en: "/ project" }
    }
  ],
  pricePrefix: { ms: "Dari", en: "From" },

  strengths: [
    { title: { ms: "Satu orang hubungan", en: "One point of contact" }, desc: { ms: "Pengurus akaun yang sama mengikuti syarikat anda dari awal.", en: "The same account manager follows your company from day one." } },
    { title: { ms: "Harga yang telus", en: "Transparent pricing" }, desc: { ms: "Sebut harga bertulis sebelum kerja bermula, tanpa caj tersembunyi.", en: "Written quotation before work begins, with no hidden charges." } },
    { title: { ms: "Kalendar pematuhan", en: "Compliance calendar" }, desc: { ms: "Peringatan awal untuk setiap tarikh akhir penting syarikat.", en: "Early reminders for every important company deadline." } },
    { title: { ms: "Dokumen digital", en: "Digital documents" }, desc: { ms: "Hantar resit dan invois melalui telefon — tiada lagi kotak fail.", en: "Send receipts and invoices from your phone — no more boxes of files." } }
  ],

  projects: [
    { image: "images/project-dashboard.svg", alt: { ms: "Papan pemuka laporan kewangan", en: "Financial reporting dashboard" }, sector: { ms: "Peruncitan", en: "Retail" }, title: { ms: "Laporan bulanan untuk rangkaian 4 kedai", en: "Monthly reporting for a 4-outlet chain" }, result: { ms: "Penyata bulanan siap dalam 7 hari bekerja.", en: "Monthly statements ready within 7 working days." } },
    { image: "images/project-meeting.svg", alt: { ms: "Bilik mesyuarat pejabat", en: "Office meeting room" }, sector: { ms: "Pembuatan", en: "Manufacturing" }, title: { ms: "Penstrukturan semula akaun kilang kecil", en: "Restructuring a small factory's accounts" }, result: { ms: "Kos dan margin produk dapat dilihat dengan jelas.", en: "Product costs and margins became clearly visible." } },
    { image: "images/project-skyline.svg", alt: { ms: "Pejabat cawangan baharu", en: "New branch office" }, sector: { ms: "Perkhidmatan", en: "Services" }, title: { ms: "Pelan pengembangan ke cawangan kedua", en: "Expansion plan for a second branch" }, result: { ms: "Unjuran aliran tunai 24 bulan untuk perbincangan dengan bank.", en: "24-month cash-flow projection for discussions with the bank." } }
  ],

  testimonials: [
    { quote: { ms: "Laporan bulanan mereka mudah dibaca. Saya akhirnya faham ke mana duit syarikat pergi.", en: "Their monthly reports are easy to read. I finally understand where the company's money goes." }, name: "Pelanggan A", role: { ms: "Pengarah, syarikat peruncitan (contoh)", en: "Director, retail company (example)" } },
    { quote: { ms: "Peringatan tarikh akhir mereka menjimatkan kami daripada penalti lewat.", en: "Their deadline reminders saved us from late penalties." }, name: "Pelanggan B", role: { ms: "Pemilik, firma kejuruteraan (contoh)", en: "Owner, engineering firm (example)" } }
  ]
};
