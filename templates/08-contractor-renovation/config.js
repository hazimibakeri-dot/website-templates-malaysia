/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-008 Contractor & Renovation
 * ============================================================
 *  BM: Tukar perkhidmatan, projek, proses kerja, kawasan liputan dan
 *      maklumat hubungan di sini.
 *  EN: Change services, projects, work process, coverage and contacts here.
 *  { ms: "...", en: "..." } = Bahasa Melayu / English.
 *
 *  NOTA: Templat ini sengaja tidak memaparkan sebarang pensijilan atau
 *  pengiktirafan. Tambah hanya pendaftaran/lesen SEBENAR yang anda miliki.
 *  NOTE: No certifications or endorsements are shown. Only add real ones.
 *  The company, projects and numbers are FICTIONAL demo content.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-08-contractor-renovation",
  defaultLanguage: "ms",
  demoMode: true,

  business: {
    name: "Binaan Kukuh Renovation",
    logoText: "BINAAN KUKUH",
    tagline: { ms: "Ubah suai rumah & premis, dari pelan hingga serah kunci", en: "Home & premises renovation, from plan to handover" },
    phone: "+60 3-0000 0000",
    whatsapp: "60120000000",
    email: "projek@binaankukuh.example",
    address: { ms: "Lot 7, Jalan Contoh, Kawasan Perindustrian Contoh, 43000 Kajang, Selangor (alamat demo)", en: "Lot 7, Jalan Contoh, Contoh Industrial Area, 43000 Kajang, Selangor (demo address)" },
    colors: { brand: "#1c1c1c", accent: "#ea6a0a" }
  },

  hours: [
    { days: { ms: "Isnin – Jumaat", en: "Monday – Friday" }, open: "08:30", close: "17:30" },
    { days: { ms: "Sabtu", en: "Saturday" }, open: "09:00", close: "13:00" },
    { days: { ms: "Ahad", en: "Sunday" }, open: null }
  ],

  social: { facebook: "https://www.facebook.com/", instagram: "https://www.instagram.com/", youtube: "" },

  seo: {
    title: { ms: "Binaan Kukuh Renovation — Kontraktor Ubah Suai Rumah di Selangor", en: "Binaan Kukuh Renovation — Home Renovation Contractor in Selangor" },
    description: { ms: "Ubah suai dapur, bilik air, sambungan rumah dan baik pulih premis. Lihat contoh projek dan minta sebut harga melalui WhatsApp.", en: "Kitchen, bathroom, house extension and premises renovation. See example projects and request a quotation via WhatsApp." }
  },

  whatsappMessage: { ms: "Salam {business}, saya ingin berbincang tentang projek ubah suai.", en: "Hello {business}, I'd like to discuss a renovation project." },
  quoteMessage: {
    ms: "Salam {business}, saya ingin sebut harga.\nJenis kerja: {work}\nJenis premis: {property}\nLokasi: {location}\nBajet: {budget}\nMula dijangka: {start}\nButiran: {details}\nNama: {name}\nTelefon: {phone}",
    en: "Hello {business}, I'd like a quotation.\nType of work: {work}\nProperty type: {property}\nLocation: {location}\nBudget: {budget}\nExpected start: {start}\nDetails: {details}\nName: {name}\nPhone: {phone}"
  },

  services: [
    { id: "dapur", name: { ms: "Ubah suai dapur", en: "Kitchen renovation" }, desc: { ms: "Kabinet, permukaan kerja, jubin, paip dan pendawaian untuk dapur basah dan kering.", en: "Cabinets, countertops, tiling, plumbing and wiring for wet and dry kitchens." } },
    { id: "bilikair", name: { ms: "Bilik air", en: "Bathrooms" }, desc: { ms: "Kalis air, jubin baharu, kemasan sanitari dan pengudaraan.", en: "Waterproofing, new tiles, sanitary fittings and ventilation." } },
    { id: "sambungan", name: { ms: "Sambungan rumah", en: "House extensions" }, desc: { ms: "Sambungan dapur belakang, anjung dan bumbung. Kelulusan pihak berkuasa diuruskan bersama pemilik.", en: "Rear kitchen extensions, porches and roofing. Authority approvals handled together with the owner." } },
    { id: "premis", name: { ms: "Premis perniagaan", en: "Commercial premises" }, desc: { ms: "Ubah suai kedai, pejabat kecil dan kafe termasuk siling, lantai dan papan tanda.", en: "Fit-outs for shops, small offices and cafés including ceilings, floors and signage." } },
    { id: "baikpulih", name: { ms: "Baik pulih umum", en: "General repairs" }, desc: { ms: "Bumbung bocor, retak dinding, cat semula dan tukar lantai.", en: "Leaking roofs, wall cracks, repainting and floor replacement." } }
  ],

  projects: [
    { image: "images/projek-dapur.svg", alt: { ms: "Kabinet dapur baharu", en: "New kitchen cabinets" }, type: { ms: "Dapur", en: "Kitchen" }, title: { ms: "Dapur terbuka rumah teres 2 tingkat", en: "Open kitchen for a 2-storey terrace" }, location: "Bangi, Selangor", duration: { ms: "5 minggu", en: "5 weeks" }, scope: { ms: "Roboh dinding separuh, kabinet baharu, jubin lantai dan pendawaian semula.", en: "Half-wall removal, new cabinets, floor tiles and rewiring." } },
    { image: "images/projek-bilik-air.svg", alt: { ms: "Bilik air berjubin baharu", en: "Newly tiled bathroom" }, type: { ms: "Bilik air", en: "Bathroom" }, title: { ms: "Dua bilik air kondominium", en: "Two condominium bathrooms" }, location: "Cheras, Kuala Lumpur", duration: { ms: "3 minggu", en: "3 weeks" }, scope: { ms: "Kalis air semula, jubin dinding penuh dan kemasan sanitari baharu.", en: "Re-waterproofing, full wall tiling and new sanitary fittings." } },
    { image: "images/projek-kedai.svg", alt: { ms: "Hadapan rumah kedai", en: "Shoplot front" }, type: { ms: "Premis", en: "Premises" }, title: { ms: "Muka hadapan rumah kedai", en: "Shoplot frontage" }, location: "Seremban, Negeri Sembilan", duration: { ms: "4 minggu", en: "4 weeks" }, scope: { ms: "Pintu gulung baharu, cat luar, siling dan pencahayaan.", en: "New roller shutters, exterior paint, ceiling and lighting." } }
  ],

  process: [
    { title: { ms: "Lawatan tapak", en: "Site visit" }, desc: { ms: "Kami melawat, mengukur dan berbincang keperluan anda.", en: "We visit, measure and discuss what you need." } },
    { title: { ms: "Sebut harga terperinci", en: "Itemised quotation" }, desc: { ms: "Senarai kerja, bahan dan harga bagi setiap item.", en: "A list of work, materials and prices for every item." } },
    { title: { ms: "Jadual & perjanjian", en: "Schedule & agreement" }, desc: { ms: "Tarikh mula, tempoh dan jadual bayaran dipersetujui secara bertulis.", en: "Start date, duration and payment schedule agreed in writing." } },
    { title: { ms: "Pembinaan", en: "Construction" }, desc: { ms: "Kemas kini mingguan dengan gambar kemajuan melalui WhatsApp.", en: "Weekly updates with progress photos via WhatsApp." } },
    { title: { ms: "Serahan & jaminan", en: "Handover & warranty" }, desc: { ms: "Pemeriksaan bersama dan tempoh pembaikan kecacatan seperti dalam perjanjian.", en: "Joint inspection and a defect repair period as stated in the agreement." } }
  ],

  coverage: [
    { region: { ms: "Selangor", en: "Selangor" }, places: { ms: "Kajang, Bangi, Cheras, Semenyih, Shah Alam, Petaling Jaya", en: "Kajang, Bangi, Cheras, Semenyih, Shah Alam, Petaling Jaya" } },
    { region: { ms: "Kuala Lumpur & Putrajaya", en: "Kuala Lumpur & Putrajaya" }, places: { ms: "Seluruh kawasan", en: "All areas" } },
    { region: { ms: "Negeri Sembilan", en: "Negeri Sembilan" }, places: { ms: "Seremban, Nilai", en: "Seremban, Nilai" } }
  ],

  workTypes: [{ ms: "Dapur", en: "Kitchen" }, { ms: "Bilik air", en: "Bathroom" }, { ms: "Sambungan rumah", en: "House extension" }, { ms: "Premis perniagaan", en: "Commercial premises" }, { ms: "Baik pulih umum", en: "General repairs" }],
  propertyTypes: [{ ms: "Rumah teres", en: "Terrace house" }, { ms: "Rumah berkembar / banglo", en: "Semi-D / bungalow" }, { ms: "Kondominium / apartmen", en: "Condominium / apartment" }, { ms: "Rumah kedai / pejabat", en: "Shoplot / office" }],
  budgets: [{ ms: "Bawah RM10,000", en: "Under RM10,000" }, { ms: "RM10,000 – RM30,000", en: "RM10,000 – RM30,000" }, { ms: "RM30,000 – RM80,000", en: "RM30,000 – RM80,000" }, { ms: "Melebihi RM80,000", en: "Above RM80,000" }],
  startOptions: [{ ms: "Secepat mungkin", en: "As soon as possible" }, { ms: "Dalam 1–3 bulan", en: "Within 1–3 months" }, { ms: "Masih merancang", en: "Still planning" }],

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    nav: { services: { ms: "Perkhidmatan", en: "Services" }, projects: { ms: "Projek", en: "Projects" }, process: { ms: "Proses", en: "Process" }, coverage: { ms: "Liputan", en: "Coverage" }, quote: { ms: "Sebut harga", en: "Quotation" } },
    hero: {
      label: { ms: "Kontraktor ubah suai · Lembah Klang", en: "Renovation contractor · Klang Valley" },
      title: { ms: "Ubah suai yang dirancang rapi, dibina dengan kemas.", en: "Renovations planned carefully, built properly." },
      lead: { ms: "Satu pasukan untuk reka letak, bahan dan pembinaan — dengan sebut harga terperinci sebelum kerja bermula.", en: "One team for layout, materials and construction — with an itemised quotation before any work starts." },
      cta: { ms: "Minta lawatan tapak", en: "Request a site visit" },
      cta2: { ms: "Lihat projek", en: "View projects" },
      imageAlt: { ms: "Rumah dalam proses pengubahsuaian", en: "House under renovation" }
    },
    services: { label: { ms: "Perkhidmatan", en: "Services" }, title: { ms: "Kerja pembinaan & ubah suai", en: "Construction & renovation work" } },
    projects: { label: { ms: "Projek", en: "Projects" }, title: { ms: "Contoh projek", en: "Example projects" }, note: { ms: "Projek demonstrasi. Gantikan dengan gambar dan butiran projek sebenar anda.", en: "Demonstration projects. Replace with photos and details of your real projects." }, location: { ms: "Lokasi", en: "Location" }, duration: { ms: "Tempoh", en: "Duration" } },
    process: { label: { ms: "Proses", en: "Process" }, title: { ms: "Bagaimana projek berjalan", en: "How a project runs" } },
    coverage: { label: { ms: "Liputan", en: "Coverage" }, title: { ms: "Kawasan servis", en: "Service areas" }, note: { ms: "Projek di luar kawasan ini dipertimbangkan mengikut saiz projek.", en: "Projects outside these areas are considered based on project size." } },
    quote: {
      label: { ms: "Sebut harga", en: "Quotation" },
      title: { ms: "Ceritakan projek anda", en: "Tell us about your project" },
      lead: { ms: "Borang ini menyediakan mesej WhatsApp. Kami akan membalas untuk mengatur lawatan tapak — sebut harga tidak dimuktamadkan tanpa lawatan.", en: "This form prepares a WhatsApp message. We will reply to arrange a site visit — quotations are not final without one." },
      work: { ms: "Jenis kerja", en: "Type of work" },
      property: { ms: "Jenis premis", en: "Property type" },
      location: { ms: "Lokasi (bandar, negeri)", en: "Location (town, state)" },
      budget: { ms: "Anggaran bajet", en: "Estimated budget" },
      start: { ms: "Bila mahu bermula?", en: "When do you want to start?" },
      details: { ms: "Butiran kerja", en: "Work details" },
      detailsHint: { ms: "Contoh: tukar kabinet dapur 10 kaki dan jubin lantai", en: "E.g. replace 10 ft of kitchen cabinets and floor tiles" },
      name: { ms: "Nama", en: "Name" },
      phone: { ms: "No. telefon", en: "Phone number" },
      submit: { ms: "Hantar melalui WhatsApp", en: "Send via WhatsApp" },
      contact: { ms: "Pejabat", en: "Office" },
      hours: { ms: "Waktu pejabat", en: "Office hours" }
    },
    footer: { rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." }, demo: { ms: "Laman demo — syarikat, projek dan nombor adalah rekaan.", en: "Demo site — company, projects and numbers are fictional." } }
  }
};
