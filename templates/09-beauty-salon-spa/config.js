/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-009 Beauty, Salon & Spa
 * ============================================================
 *  BM: Tukar rawatan, harga, waktu operasi, galeri dan soalan lazim di sini.
 *  EN: Change treatments, prices, opening hours, gallery and FAQs here.
 *  { ms: "...", en: "..." } = Bahasa Melayu / English.
 *
 *  NOTA: Elakkan dakwaan perubatan atau kesihatan (contoh "menyembuhkan",
 *  "merawat penyakit") dalam penerangan rawatan anda.
 *  NOTE: Avoid medical or health claims in treatment descriptions.
 *  The business and numbers are FICTIONAL demo content.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-09-beauty-salon-spa",
  defaultLanguage: "ms",
  demoMode: true,

  business: {
    name: "Seri Ayu Salon & Spa",
    logoText: "Seri Ayu",
    tagline: { ms: "Salon & spa untuk masa rehat anda", en: "A salon & spa for your time to unwind" },
    phone: "+60 4-000 0000",
    whatsapp: "60120000000",
    email: "temujanji@seriayu.example",
    address: { ms: "Tingkat 1, No. 8, Jalan Contoh, 05000 Alor Setar, Kedah (alamat demo)", en: "Level 1, No. 8, Jalan Contoh, 05000 Alor Setar, Kedah (demo address)" },
    colors: { brand: "#6b3a3a", accent: "#7d9a7e" }
  },

  hours: [
    { days: { ms: "Selasa – Jumaat", en: "Tuesday – Friday" }, open: "10:00", close: "20:00" },
    { days: { ms: "Sabtu – Ahad", en: "Saturday – Sunday" }, open: "09:30", close: "19:00" },
    { days: { ms: "Isnin", en: "Monday" }, open: null }
  ],

  social: { instagram: "https://www.instagram.com/", facebook: "https://www.facebook.com/", tiktok: "https://www.tiktok.com/" },

  seo: {
    title: { ms: "Seri Ayu Salon & Spa, Alor Setar — Rambut, Wajah, Urutan & Kuku", en: "Seri Ayu Salon & Spa, Alor Setar — Hair, Facial, Massage & Nails" },
    description: { ms: "Senarai rawatan dan harga, waktu operasi dan temu janji melalui WhatsApp di Seri Ayu Salon & Spa.", en: "Treatment menu and prices, opening hours and WhatsApp appointments at Seri Ayu Salon & Spa." }
  },

  whatsappMessage: { ms: "Salam {business}, saya ingin membuat temu janji.", en: "Hello {business}, I'd like to make an appointment." },
  appointmentMessage: {
    ms: "Salam {business}, saya ingin membuat temu janji.\nRawatan: {treatment}\nTarikh: {date}\nWaktu pilihan: {slot}\nNama: {name}\nTelefon: {phone}\nCatatan: {notes}",
    en: "Hello {business}, I'd like to make an appointment.\nTreatment: {treatment}\nDate: {date}\nPreferred time: {slot}\nName: {name}\nPhone: {phone}\nNotes: {notes}"
  },

  categories: [
    {
      name: { ms: "Rambut", en: "Hair" },
      items: [
        { id: "potong", name: { ms: "Potong & gaya", en: "Cut & style" }, duration: { ms: "45 min", en: "45 min" }, price: 45 },
        { id: "cuci", name: { ms: "Cuci & blow", en: "Wash & blow-dry" }, duration: { ms: "30 min", en: "30 min" }, price: 30 },
        { id: "warna", name: { ms: "Warna rambut penuh", en: "Full hair colour" }, duration: { ms: "2 jam", en: "2 hrs" }, price: 150, from: true }
      ]
    },
    {
      name: { ms: "Wajah", en: "Face" },
      items: [
        { id: "facial", name: { ms: "Facial asas", en: "Basic facial" }, duration: { ms: "60 min", en: "60 min" }, price: 90 },
        { id: "kening", name: { ms: "Bentuk kening", en: "Brow shaping" }, duration: { ms: "15 min", en: "15 min" }, price: 20 }
      ]
    },
    {
      name: { ms: "Badan", en: "Body" },
      items: [
        { id: "urut60", name: { ms: "Urutan relaks", en: "Relaxing massage" }, duration: { ms: "60 min", en: "60 min" }, price: 120 },
        { id: "urut90", name: { ms: "Urutan relaks", en: "Relaxing massage" }, duration: { ms: "90 min", en: "90 min" }, price: 165 },
        { id: "lulur", name: { ms: "Lulur badan", en: "Body scrub" }, duration: { ms: "45 min", en: "45 min" }, price: 95 }
      ]
    },
    {
      name: { ms: "Tangan & kaki", en: "Hands & feet" },
      items: [
        { id: "manicure", name: { ms: "Manicure", en: "Manicure" }, duration: { ms: "40 min", en: "40 min" }, price: 45 },
        { id: "pedicure", name: { ms: "Pedicure", en: "Pedicure" }, duration: { ms: "50 min", en: "50 min" }, price: 55 },
        { id: "rendam", name: { ms: "Rendam kaki herba", en: "Herbal foot soak" }, duration: { ms: "20 min", en: "20 min" }, price: 25 }
      ]
    }
  ],

  treatmentOptions: [
    { ms: "Potong & gaya", en: "Cut & style" }, { ms: "Cuci & blow", en: "Wash & blow-dry" }, { ms: "Warna rambut penuh", en: "Full hair colour" },
    { ms: "Facial asas", en: "Basic facial" }, { ms: "Bentuk kening", en: "Brow shaping" },
    { ms: "Urutan relaks (60 min)", en: "Relaxing massage (60 min)" }, { ms: "Urutan relaks (90 min)", en: "Relaxing massage (90 min)" }, { ms: "Lulur badan", en: "Body scrub" },
    { ms: "Manicure", en: "Manicure" }, { ms: "Pedicure", en: "Pedicure" }, { ms: "Rendam kaki herba", en: "Herbal foot soak" }
  ],
  slots: [{ ms: "Pagi (10 pg – 12 tgh)", en: "Morning (10 am – 12 pm)" }, { ms: "Tengah hari (12 – 3 ptg)", en: "Midday (12 – 3 pm)" }, { ms: "Petang (3 – 6 ptg)", en: "Afternoon (3 – 6 pm)" }],

  gallery: [
    { image: "images/galeri-bilik.svg", alt: { ms: "Bilik rawatan", en: "Treatment room" } },
    { image: "images/galeri-tuala.svg", alt: { ms: "Tuala bergulung dan lilin", en: "Rolled towels and a candle" } },
    { image: "images/galeri-mangkuk.svg", alt: { ms: "Mangkuk rendam kaki", en: "Foot soak bowl" } },
    { image: "images/hero-spa.svg", alt: { ms: "Batu tersusun dan daun", en: "Stacked stones and a leaf" } }
  ],

  faq: [
    { q: { ms: "Perlukah saya membuat temu janji?", en: "Do I need an appointment?" }, a: { ms: "Temu janji disyorkan, terutamanya pada hujung minggu. Pelanggan tanpa temu janji dilayan jika ada kekosongan.", en: "Appointments are recommended, especially on weekends. Walk-ins are served when there is availability." } },
    { q: { ms: "Adakah juruterapi wanita disediakan?", en: "Are female therapists available?" }, a: { ms: "Ya. Nyatakan pilihan anda dalam catatan temu janji.", en: "Yes. Mention your preference in the appointment notes." } },
    { q: { ms: "Bagaimana jika saya perlu membatalkan?", en: "What if I need to cancel?" }, a: { ms: "Sila maklumkan sekurang-kurangnya 4 jam lebih awal melalui WhatsApp supaya slot boleh diberikan kepada pelanggan lain.", en: "Please let us know at least 4 hours ahead via WhatsApp so the slot can go to another client." } },
    { q: { ms: "Saya mempunyai kulit sensitif atau keadaan kesihatan tertentu.", en: "I have sensitive skin or a health condition." }, a: { ms: "Beritahu juruterapi sebelum rawatan. Untuk sebarang kebimbangan kesihatan, sila dapatkan nasihat doktor terlebih dahulu.", en: "Tell your therapist before the treatment. For any health concerns, please consult a doctor first." } }
  ],

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    nav: { treatments: { ms: "Rawatan", en: "Treatments" }, gallery: { ms: "Galeri", en: "Gallery" }, visit: { ms: "Lawati", en: "Visit" }, faq: { ms: "Soalan", en: "FAQ" }, book: { ms: "Temu janji", en: "Book" } },
    hero: {
      eyebrow: { ms: "Salon · Spa · Alor Setar", en: "Salon · Spa · Alor Setar" },
      title: { ms: "Ruang tenang untuk menjaga diri.", en: "A quiet space to look after yourself." },
      lead: { ms: "Rawatan rambut, wajah, urutan dan kuku oleh juruterapi yang mesra — dalam suasana privasi.", en: "Hair, facial, massage and nail treatments by friendly therapists — in a private setting." },
      cta: { ms: "Buat temu janji", en: "Book an appointment" },
      cta2: { ms: "Lihat rawatan", en: "View treatments" },
      imageAlt: { ms: "Batu tersusun dan daun hijau", en: "Stacked stones and a green leaf" }
    },
    treatments: { eyebrow: { ms: "Menu rawatan", en: "Treatment menu" }, title: { ms: "Rawatan & harga", en: "Treatments & prices" }, from: { ms: "dari", en: "from" }, note: { ms: "Harga contoh dalam RM. Harga mungkin berbeza mengikut panjang rambut dan produk yang dipilih.", en: "Example prices in RM. Prices may vary with hair length and products chosen." } },
    gallery: { eyebrow: { ms: "Galeri", en: "Gallery" }, title: { ms: "Suasana kami", en: "Our space" } },
    visit: { eyebrow: { ms: "Lawati kami", en: "Visit us" }, title: { ms: "Waktu operasi", en: "Opening hours" }, address: { ms: "Alamat", en: "Address" } },
    faq: { eyebrow: { ms: "Soalan lazim", en: "FAQ" }, title: { ms: "Sebelum anda datang", en: "Before you visit" } },
    book: {
      eyebrow: { ms: "Temu janji", en: "Appointments" },
      title: { ms: "Tempah slot anda", en: "Book your slot" },
      lead: { ms: "Hantar permintaan melalui WhatsApp. Temu janji disahkan selepas kami membalas.", en: "Send a request via WhatsApp. Your appointment is confirmed once we reply." },
      treatment: { ms: "Rawatan", en: "Treatment" },
      date: { ms: "Tarikh", en: "Date" },
      slot: { ms: "Waktu pilihan", en: "Preferred time" },
      name: { ms: "Nama", en: "Name" },
      phone: { ms: "No. telefon", en: "Phone number" },
      notes: { ms: "Catatan (pilihan)", en: "Notes (optional)" },
      submit: { ms: "Hantar permintaan", en: "Send request" }
    },
    footer: { rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." }, demo: { ms: "Laman demo — perniagaan dan nombor adalah rekaan.", en: "Demo site — business and numbers are fictional." } }
  }
};
