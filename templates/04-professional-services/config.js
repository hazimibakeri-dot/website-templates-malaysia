/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-004 Professional Services (cleaning, repair, maintenance)
 * ============================================================
 *  BM: Ubah perkhidmatan, kawasan liputan, harga dan soalan lazim di sini.
 *  EN: Change services, coverage areas, prices and FAQs here.
 *  { ms: "...", en: "..." } = Bahasa Melayu / English.
 *  demoMode: true -> butang WhatsApp/telefon hanya menunjukkan notis demo.
 *  All names, numbers and addresses are FICTIONAL demo content.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-04-professional-services",
  defaultLanguage: "ms",
  demoMode: true,

  business: {
    name: "Kemas Jaya Services",
    logoText: "KEMAS JAYA",
    tagline: { ms: "Pembersihan & penyelenggaraan rumah dan pejabat", en: "Home & office cleaning and maintenance" },
    description: {
      ms: "Pasukan terlatih untuk pembersihan rumah, cuci aircond dan kerja penyelenggaraan kecil di sekitar Lembah Klang.",
      en: "A trained team for house cleaning, aircond servicing and small maintenance jobs around the Klang Valley."
    },
    phone: "+60 3-0000 0000",
    whatsapp: "60110000000",
    email: "servis@kemasjaya.example",
    address: { ms: "Shah Alam, Selangor (alamat demo)", en: "Shah Alam, Selangor (demo address)" },
    colors: { brand: "#0f5f58", accent: "#facc15" }
  },

  hours: [
    { days: { ms: "Isnin – Sabtu", en: "Monday – Saturday" }, open: "08:30", close: "18:30" },
    { days: { ms: "Ahad", en: "Sunday" }, open: "09:00", close: "14:00" }
  ],

  social: { facebook: "https://www.facebook.com/", instagram: "", tiktok: "https://www.tiktok.com/" },

  seo: {
    title: { ms: "Kemas Jaya Services — Pembersihan Rumah, Cuci Aircond & Penyelenggaraan", en: "Kemas Jaya Services — House Cleaning, Aircond Servicing & Maintenance" },
    description: { ms: "Perkhidmatan pembersihan dan penyelenggaraan di Kuala Lumpur dan Selangor. Lihat contoh harga dan minta sebut harga melalui WhatsApp.", en: "Cleaning and maintenance services in Kuala Lumpur and Selangor. See example prices and request a quote via WhatsApp." }
  },

  whatsappMessage: { ms: "Salam {business}, saya ingin mendapatkan sebut harga.", en: "Hello {business}, I would like to get a quotation." },
  quoteMessage: {
    ms: "Salam {business}, saya ingin sebut harga.\nPerkhidmatan: {service}\nKawasan: {area}\nSaiz / butiran: {details}\nTarikh pilihan: {date}\nNama: {name}\nTelefon: {phone}",
    en: "Hello {business}, I would like a quotation.\nService: {service}\nArea: {area}\nSize / details: {details}\nPreferred date: {date}\nName: {name}\nPhone: {phone}"
  },

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    strip: { ms: "Sebut harga percuma dalam masa 1 hari bekerja", en: "Free quotation within 1 working day" },
    nav: {
      services: { ms: "Perkhidmatan", en: "Services" },
      pricing: { ms: "Harga", en: "Pricing" },
      areas: { ms: "Kawasan", en: "Areas" },
      faq: { ms: "Soalan lazim", en: "FAQ" },
      quote: { ms: "Dapatkan sebut harga", en: "Get a quote" }
    },
    hero: {
      title: { ms: "Rumah bersih. Aircond sejuk. Kerja siap ikut jadual.", en: "Clean homes. Cold aircond. Jobs done on schedule." },
      lead: { ms: "Tempah pasukan kami untuk pembersihan, servis aircond dan baik pulih kecil — dengan harga yang dimaklumkan lebih awal.", en: "Book our team for cleaning, aircond servicing and small repairs — with prices shared up front." },
      checks: [
        { ms: "Pekerja beruniform dengan peralatan sendiri", en: "Uniformed staff with their own equipment" },
        { ms: "Harga dipersetujui sebelum kerja bermula", en: "Price agreed before work starts" },
        { ms: "Gambar sebelum & selepas untuk setiap kerja", en: "Before & after photos for every job" }
      ],
      cta: { ms: "Minta sebut harga", en: "Request a quote" },
      cta2: { ms: "Lihat harga", en: "See prices" },
      imageAlt: { ms: "Peralatan pembersihan", en: "Cleaning equipment" }
    },
    services: { kicker: { ms: "Perkhidmatan", en: "Services" }, title: { ms: "Apa yang kami lakukan", en: "What we do" } },
    pricing: {
      kicker: { ms: "Contoh harga", en: "Example prices" },
      title: { ms: "Harga yang jelas sebelum kami datang", en: "Clear prices before we arrive" },
      service: { ms: "Perkhidmatan", en: "Service" },
      unit: { ms: "Unit", en: "Unit" },
      price: { ms: "Harga dari", en: "Price from" },
      note: { ms: "Harga contoh sahaja. Harga akhir bergantung pada saiz, keadaan dan lokasi.", en: "Example prices only. The final price depends on size, condition and location." }
    },
    process: { kicker: { ms: "Cara kami bekerja", en: "How it works" }, title: { ms: "Empat langkah mudah", en: "Four simple steps" } },
    areas: {
      kicker: { ms: "Kawasan liputan", en: "Coverage" },
      title: { ms: "Kawasan yang kami layani", en: "Areas we serve" },
      note: { ms: "Di luar kawasan ini? Hubungi kami — caj perjalanan mungkin dikenakan.", en: "Outside these areas? Contact us — a travel charge may apply." }
    },
    faq: { kicker: { ms: "Soalan lazim", en: "FAQ" }, title: { ms: "Soalan yang sering ditanya", en: "Frequently asked questions" } },
    quote: {
      kicker: { ms: "Sebut harga", en: "Quotation" },
      title: { ms: "Minta sebut harga melalui WhatsApp", en: "Request a quote via WhatsApp" },
      lead: { ms: "Isi borang ini dan mesej lengkap akan disediakan untuk dihantar melalui WhatsApp.", en: "Fill in this form and a complete message will be prepared for you to send on WhatsApp." },
      service: { ms: "Jenis perkhidmatan", en: "Service type" },
      area: { ms: "Kawasan", en: "Area" },
      details: { ms: "Saiz / butiran", en: "Size / details" },
      detailsHint: { ms: "Contoh: teres 2 tingkat, 3 unit aircond", en: "E.g. 2-storey terrace, 3 aircond units" },
      date: { ms: "Tarikh pilihan", en: "Preferred date" },
      name: { ms: "Nama", en: "Name" },
      phone: { ms: "No. telefon", en: "Phone number" },
      submit: { ms: "Sediakan mesej WhatsApp", en: "Prepare WhatsApp message" },
      hours: { ms: "Waktu operasi", en: "Operating hours" }
    },
    footer: {
      rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." },
      demo: { ms: "Laman demo — nama, alamat dan nombor adalah rekaan.", en: "Demo site — names, address and numbers are fictional." }
    }
  },

  services: [
    { id: "rumah", name: { ms: "Pembersihan rumah", en: "House cleaning" }, desc: { ms: "Pembersihan berkala atau sekali sahaja: lantai, dapur, bilik air dan habuk.", en: "Regular or one-off cleaning: floors, kitchen, bathrooms and dusting." }, tasks: [{ ms: "Mingguan / dua minggu sekali", en: "Weekly / fortnightly" }, { ms: "Pembersihan pindah masuk / keluar", en: "Move-in / move-out cleaning" }] },
    { id: "aircond", name: { ms: "Servis aircond", en: "Aircond servicing" }, desc: { ms: "Cuci biasa, cuci kimia dan tambah gas untuk unit dinding.", en: "General wash, chemical wash and gas top-up for wall units." }, tasks: [{ ms: "Cuci biasa & kimia", en: "General & chemical wash" }, { ms: "Semakan kebocoran air", en: "Water leak check" }] },
    { id: "sofa", name: { ms: "Cuci sofa & tilam", en: "Sofa & mattress cleaning" }, desc: { ms: "Cucian basah dan vakum untuk mengurangkan habuk dan kotoran.", en: "Wet cleaning and vacuuming to reduce dust and dirt." }, tasks: [{ ms: "Sofa fabrik & kulit", en: "Fabric & leather sofas" }, { ms: "Tilam semua saiz", en: "Mattresses of all sizes" }] },
    { id: "baikpulih", name: { ms: "Baik pulih kecil", en: "Small repairs" }, desc: { ms: "Tukar paip, lampu, kipas siling dan pemasangan perabot.", en: "Replacing taps, lights, ceiling fans and furniture assembly." }, tasks: [{ ms: "Paip & sinki", en: "Taps & sinks" }, { ms: "Lampu & kipas", en: "Lights & fans" }] }
  ],

  pricing: [
    { service: { ms: "Pembersihan rumah (teres 1 tingkat)", en: "House cleaning (single-storey terrace)" }, unit: { ms: "4 jam, 2 pekerja", en: "4 hours, 2 staff" }, price: 160 },
    { service: { ms: "Pembersihan pindah masuk", en: "Move-in cleaning" }, unit: { ms: "seunit kondominium", en: "per condo unit" }, price: 380 },
    { service: { ms: "Cuci aircond biasa", en: "Aircond general wash" }, unit: { ms: "seunit (1–1.5 hp)", en: "per unit (1–1.5 hp)" }, price: 80 },
    { service: { ms: "Cuci aircond kimia", en: "Aircond chemical wash" }, unit: { ms: "seunit (1–1.5 hp)", en: "per unit (1–1.5 hp)" }, price: 150 },
    { service: { ms: "Cuci sofa", en: "Sofa cleaning" }, unit: { ms: "setempat duduk", en: "per seat" }, price: 35 },
    { service: { ms: "Pasang kipas siling", en: "Ceiling fan installation" }, unit: { ms: "seunit", en: "per unit" }, price: 90 }
  ],

  process: [
    { title: { ms: "Hantar butiran", en: "Send details" }, desc: { ms: "Isi borang atau WhatsApp gambar ruang anda.", en: "Fill in the form or WhatsApp photos of your space." } },
    { title: { ms: "Terima sebut harga", en: "Get a quotation" }, desc: { ms: "Harga dan masa kerja dimaklumkan dalam 1 hari bekerja.", en: "Price and job time shared within 1 working day." } },
    { title: { ms: "Kami datang", en: "We arrive" }, desc: { ms: "Pasukan tiba pada masa yang dipersetujui dengan peralatan lengkap.", en: "The team arrives at the agreed time with full equipment." } },
    { title: { ms: "Semak & bayar", en: "Check & pay" }, desc: { ms: "Semak hasil kerja dahulu, kemudian bayar secara tunai atau pindahan bank.", en: "Check the work first, then pay by cash or bank transfer." } }
  ],

  areas: [
    { state: { ms: "Kuala Lumpur", en: "Kuala Lumpur" }, towns: ["Cheras", "Kepong", "Setapak", "Bangsar", "Sri Petaling"] },
    { state: { ms: "Selangor", en: "Selangor" }, towns: ["Shah Alam", "Petaling Jaya", "Subang Jaya", "Klang", "Puchong", "Kajang"] },
    { state: { ms: "Putrajaya", en: "Putrajaya" }, towns: ["Presint 1 – 20"] }
  ],

  faq: [
    { q: { ms: "Adakah saya perlu menyediakan peralatan pembersihan?", en: "Do I need to provide cleaning equipment?" }, a: { ms: "Tidak. Pasukan kami membawa peralatan dan bahan pencuci sendiri. Beritahu kami jika anda mahu bahan tertentu digunakan.", en: "No. Our team brings its own equipment and cleaning products. Let us know if you prefer specific products." } },
    { q: { ms: "Bolehkah saya menukar tarikh tempahan?", en: "Can I change my booking date?" }, a: { ms: "Boleh, maklumkan sekurang-kurangnya 24 jam lebih awal melalui WhatsApp.", en: "Yes, let us know at least 24 hours in advance via WhatsApp." } },
    { q: { ms: "Bagaimana cara pembayaran?", en: "How do I pay?" }, a: { ms: "Bayaran dibuat selepas kerja siap, secara tunai atau pindahan bank. Tiada bayaran dibuat melalui laman web ini.", en: "Payment is made after the job is done, by cash or bank transfer. No payment is made through this website." } },
    { q: { ms: "Adakah harga termasuk caj perjalanan?", en: "Do prices include travel charges?" }, a: { ms: "Harga termasuk perjalanan dalam kawasan liputan. Caj tambahan mungkin dikenakan di luar kawasan.", en: "Prices include travel within the coverage areas. An extra charge may apply outside them." } }
  ]
};
