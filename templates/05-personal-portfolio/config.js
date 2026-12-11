/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-005 Freelancer & Personal Portfolio
 * ============================================================
 *  BM: Tukar nama, kemahiran, projek, pengalaman dan pautan sosial di sini.
 *  EN: Change your name, skills, projects, experience and social links here.
 *  { ms: "...", en: "..." } = Bahasa Melayu / English.
 *  demoMode: true -> borang & pautan hanya menunjukkan notis demo.
 *  The person, clients and projects below are FICTIONAL demo content.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-05-personal-portfolio",
  defaultLanguage: "ms",
  demoMode: true,

  business: {
    name: "Aisyah Karim",
    role: { ms: "Pereka UI/UX & pembangun web bebas", en: "Freelance UI/UX designer & web developer" },
    location: { ms: "Johor Bahru, Johor · Bekerja jarak jauh", en: "Johor Bahru, Johor · Working remotely" },
    availability: { ms: "Menerima projek baharu mulai bulan depan", en: "Taking on new projects from next month" },
    phone: "+60 7-000 0000",
    whatsapp: "60120000000",
    email: "hello@aisyahkarim.example",
    portrait: "images/potret.svg",
    colors: { accent: "#d9480f" }
  },

  social: {
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/",
    behance: "https://www.behance.net/",
    instagram: ""
  },

  seo: {
    title: { ms: "Aisyah Karim — Pereka UI/UX & Pembangun Web Bebas (Portfolio Demo)", en: "Aisyah Karim — Freelance UI/UX Designer & Web Developer (Demo Portfolio)" },
    description: { ms: "Portfolio pereka UI/UX dan pembangun web bebas di Johor Bahru: projek terpilih, perkhidmatan dan pengalaman kerja.", en: "Portfolio of a freelance UI/UX designer and web developer in Johor Bahru: selected projects, services and work experience." }
  },

  whatsappMessage: { ms: "Hai {business}, saya ingin berbincang tentang satu projek.", en: "Hi {business}, I'd like to discuss a project." },
  contactMessage: {
    ms: "Hai {business}, saya {name} ({email}).\nJenis projek: {type}\nBajet: {budget}\nButiran: {message}",
    en: "Hi {business}, I'm {name} ({email}).\nProject type: {type}\nBudget: {budget}\nDetails: {message}"
  },

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    nav: {
      work: { ms: "Projek", en: "Work" },
      skills: { ms: "Kemahiran", en: "Skills" },
      services: { ms: "Perkhidmatan", en: "Services" },
      experience: { ms: "Pengalaman", en: "Experience" },
      contact: { ms: "Hubungi", en: "Contact" }
    },
    intro: {
      hello: { ms: "Hai, saya", en: "Hi, I'm" },
      statement: { ms: "Saya mereka dan membina laman web yang mudah digunakan untuk perniagaan kecil Malaysia.", en: "I design and build easy-to-use websites for Malaysian small businesses." },
      cta: { ms: "Mulakan projek", en: "Start a project" },
      cta2: { ms: "Lihat projek", en: "See my work" },
      portraitAlt: { ms: "Ruang foto potret (gantikan dengan foto anda)", en: "Portrait placeholder (replace with your photo)" }
    },
    work: { label: { ms: "Projek terpilih", en: "Selected work" }, role: { ms: "Peranan", en: "Role" }, tools: { ms: "Alatan", en: "Tools" }, note: { ms: "Projek contoh untuk tujuan demonstrasi.", en: "Example projects for demonstration purposes." } },
    skills: { label: { ms: "Kemahiran", en: "Skills" } },
    services: { label: { ms: "Perkhidmatan", en: "Services" }, from: { ms: "dari", en: "from" } },
    experience: { label: { ms: "Pengalaman kerja", en: "Work experience" } },
    contact: {
      label: { ms: "Hubungi", en: "Contact" },
      title: { ms: "Ada projek dalam fikiran?", en: "Have a project in mind?" },
      lead: { ms: "Ceritakan serba sedikit tentang projek anda. Saya biasanya membalas dalam masa 2 hari bekerja.", en: "Tell me a little about your project. I usually reply within 2 working days." },
      whatsapp: { ms: "WhatsApp saya", en: "WhatsApp me" },
      name: { ms: "Nama", en: "Name" },
      email: { ms: "E-mel", en: "Email" },
      type: { ms: "Jenis projek", en: "Project type" },
      budget: { ms: "Anggaran bajet", en: "Estimated budget" },
      message: { ms: "Butiran projek", en: "Project details" },
      submit: { ms: "Hantar melalui WhatsApp", en: "Send via WhatsApp" },
      or: { ms: "atau e-mel terus:", en: "or email directly:" },
      elsewhere: { ms: "Di tempat lain", en: "Elsewhere" }
    },
    footer: { demo: { ms: "Portfolio demo — individu dan projek adalah rekaan.", en: "Demo portfolio — person and projects are fictional." } }
  },

  projects: [
    { image: "images/projek-1.svg", year: "2025", title: { ms: "Laman tempahan untuk kedai bunga", en: "Ordering site for a florist" }, summary: { ms: "Mereka semula aliran tempahan supaya pelanggan boleh memilih gubahan dan tarikh penghantaran dalam tiga langkah.", en: "Redesigned the ordering flow so customers can choose an arrangement and delivery date in three steps." }, role: { ms: "Reka bentuk UX, pembangunan", en: "UX design, development" }, tools: "Figma · HTML · CSS", alt: { ms: "Lakaran laman web kedai bunga", en: "Florist website mock-up" } },
    { image: "images/projek-2.svg", year: "2024", title: { ms: "Katalog produk untuk pengeluar kraf", en: "Product catalogue for a craft maker" }, summary: { ms: "Katalog dwibahasa dengan penapis kategori dan butang pertanyaan WhatsApp untuk setiap produk.", en: "A bilingual catalogue with category filters and a WhatsApp enquiry button for each product." }, role: { ms: "Reka bentuk UI", en: "UI design" }, tools: "Figma · JavaScript", alt: { ms: "Lakaran katalog produk", en: "Product catalogue mock-up" } },
    { image: "images/projek-3.svg", year: "2023", title: { ms: "Papan pemuka untuk pusat tuisyen", en: "Dashboard for a tuition centre" }, summary: { ms: "Papan pemuka kehadiran dan yuran yang ringkas untuk kegunaan staf pejabat.", en: "A simple attendance and fees dashboard for office staff." }, role: { ms: "Penyelidikan pengguna, UI", en: "User research, UI" }, tools: "Figma · Prototaip", alt: { ms: "Lakaran papan pemuka", en: "Dashboard mock-up" } }
  ],

  skills: [
    { group: { ms: "Reka bentuk", en: "Design" }, items: ["Figma", { ms: "Kajian pengguna", en: "User research" }, { ms: "Wireframe & prototaip", en: "Wireframes & prototypes" }, { ms: "Sistem reka bentuk", en: "Design systems" }] },
    { group: { ms: "Pembangunan", en: "Development" }, items: ["HTML5", "CSS3", "JavaScript", { ms: "Kebolehcapaian web", en: "Web accessibility" }] },
    { group: { ms: "Lain-lain", en: "Other" }, items: [{ ms: "Penulisan kandungan BM/EN", en: "BM/EN copywriting" }, "SEO", { ms: "Latihan pelanggan", en: "Client training" }] }
  ],

  services: [
    { name: { ms: "Laman web satu halaman", en: "One-page website" }, desc: { ms: "Sesuai untuk perniagaan kecil dan acara. Siap dalam 2–3 minggu.", en: "Ideal for small businesses and events. Ready in 2–3 weeks." }, price: 1500 },
    { name: { ms: "Laman web perniagaan", en: "Business website" }, desc: { ms: "Sehingga 6 halaman, dwibahasa, dengan panduan kemas kini.", en: "Up to 6 pages, bilingual, with an update guide." }, price: 3500 },
    { name: { ms: "Audit UX", en: "UX audit" }, desc: { ms: "Laporan bertulis tentang isu kebolehgunaan dan cadangan pembaikan.", en: "A written report on usability issues and suggested fixes." }, price: 800 }
  ],

  experience: [
    { period: { ms: "2022 – kini", en: "2022 – present" }, role: { ms: "Pereka & pembangun bebas", en: "Freelance designer & developer" }, org: { ms: "Kerja sendiri", en: "Self-employed" }, desc: { ms: "Lebih 20 projek untuk PKS, NGO dan usahawan tempatan (contoh).", en: "20+ projects for SMEs, NGOs and local entrepreneurs (example)." } },
    { period: { ms: "2019 – 2022", en: "2019 – 2022" }, role: { ms: "Pereka UI", en: "UI designer" }, org: { ms: "Agensi digital (contoh)", en: "Digital agency (example)" }, desc: { ms: "Mereka aplikasi mudah alih dan laman web untuk pelanggan runcit.", en: "Designed mobile apps and websites for retail clients." } },
    { period: { ms: "2015 – 2019", en: "2015 – 2019" }, role: { ms: "Ijazah Sarjana Muda Reka Bentuk Grafik", en: "Bachelor's degree in Graphic Design" }, org: { ms: "Universiti (contoh)", en: "University (example)" }, desc: { ms: "Pengkhususan dalam reka bentuk interaktif.", en: "Specialised in interactive design." } }
  ],

  projectTypes: [
    { ms: "Laman web baharu", en: "New website" },
    { ms: "Reka bentuk semula", en: "Redesign" },
    { ms: "Audit UX", en: "UX audit" },
    { ms: "Lain-lain", en: "Other" }
  ],
  budgets: [
    { ms: "Bawah RM2,000", en: "Under RM2,000" },
    { ms: "RM2,000 – RM5,000", en: "RM2,000 – RM5,000" },
    { ms: "Melebihi RM5,000", en: "Above RM5,000" },
    { ms: "Belum pasti", en: "Not sure yet" }
  ]
};
