/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-002 Restaurant & Café
 * ============================================================
 *  BM: Ubah nama kedai, menu, harga dan waktu operasi di sini sahaja.
 *      { ms: "...", en: "..." } = teks Bahasa Melayu dan English.
 *  EN: Change the shop name, menu, prices and opening hours here only.
 *
 *  - demoMode: true -> butang WhatsApp/telefon menunjukkan notis demo.
 *    Tukar kepada false selepas memasukkan nombor sebenar.
 *  - Harga ditulis sebagai nombor, contoh 8.5 dipaparkan sebagai RM8.50.
 *  - All names, numbers and addresses are FICTIONAL demo content.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-02-restaurant-cafe",
  defaultLanguage: "ms",
  demoMode: true,

  business: {
    name: "Kedai Kopi Batu Lima",
    logoText: "Batu Lima",
    tagline: { ms: "Kopitiam & masakan kampung sejak pagi", en: "Kopitiam & home-style cooking from early morning" },
    description: {
      ms: "Kedai kopi keluarga yang menghidangkan sarapan, nasi campur dan minuman panas dalam suasana santai.",
      en: "A family-run coffee shop serving breakfast, mixed rice and hot drinks in a relaxed setting."
    },
    phone: "+60 4-000 0000",
    whatsapp: "60120000000",
    email: "makan@batulima.example",
    address: { ms: "No. 5, Jalan Contoh, Batu Lima, 00000 Pulau Pinang (alamat demo)", en: "No. 5, Jalan Contoh, Batu Lima, 00000 Penang (demo address)" },
    mapUrl: "",
    colors: { brand: "#7a2e1f", accent: "#d9a441" }
  },

  hours: [
    { days: { ms: "Isnin – Jumaat", en: "Monday – Friday" }, open: "07:00", close: "16:00" },
    { days: { ms: "Sabtu – Ahad", en: "Saturday – Sunday" }, open: "07:00", close: "22:00" },
    { days: { ms: "Selasa", en: "Tuesday" }, open: null }
  ],
  hoursNote: { ms: "Tutup pada pagi Hari Raya. Waktu cuti umum mungkin berbeza.", en: "Closed on the morning of Hari Raya. Public holiday hours may vary." },

  social: { facebook: "https://www.facebook.com/", instagram: "https://www.instagram.com/", tiktok: "" },

  seo: {
    title: { ms: "Kedai Kopi Batu Lima — Sarapan, Nasi Campur & Teh Tarik", en: "Kedai Kopi Batu Lima — Breakfast, Mixed Rice & Teh Tarik" },
    description: { ms: "Menu kopitiam, harga, waktu operasi dan tempahan meja melalui WhatsApp.", en: "Kopitiam menu, prices, opening hours and table reservations via WhatsApp." }
  },

  whatsappMessage: { ms: "Salam {business}, saya ingin bertanya.", en: "Hello {business}, I have a question." },
  reservationMessage: {
    ms: "Salam {business}, saya ingin membuat tempahan meja.\nNama: {name}\nTelefon: {phone}\nTarikh: {date}\nMasa: {time}\nBilangan orang: {pax}\nCatatan: {notes}",
    en: "Hello {business}, I would like to reserve a table.\nName: {name}\nPhone: {phone}\nDate: {date}\nTime: {time}\nGuests: {pax}\nNotes: {notes}"
  },

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    nav: {
      about: { ms: "Kisah kami", en: "Our story" },
      menu: { ms: "Menu", en: "Menu" },
      hours: { ms: "Waktu & lokasi", en: "Hours & location" },
      reserve: { ms: "Tempah meja", en: "Reserve" }
    },
    hero: {
      kicker: { ms: "Kopitiam · Pulau Pinang", en: "Kopitiam · Penang" },
      title: { ms: "Kopi pekat, nasi lemak panas, meja untuk semua.", en: "Strong coffee, warm nasi lemak, a table for everyone." },
      lead: { ms: "Dimasak setiap pagi menggunakan resipi keluarga.", en: "Cooked every morning from family recipes." },
      cta: { ms: "Lihat menu", en: "See the menu" },
      cta2: { ms: "Tempah meja", en: "Reserve a table" },
      imageAlt: { ms: "Sepinggan nasi lemak di atas daun pisang", en: "A plate of nasi lemak on banana leaf" }
    },
    about: {
      kicker: { ms: "Kisah kami", en: "Our story" },
      title: { ms: "Dari gerai kecil ke kedai kopi kejiranan", en: "From a small stall to a neighbourhood coffee shop" },
      body: {
        ms: "Batu Lima bermula sebagai gerai sarapan tepi jalan. Hari ini kami masih menumbuk sambal sendiri, menarik teh dengan tangan dan menyediakan lauk segar setiap hari.",
        en: "Batu Lima started as a roadside breakfast stall. Today we still pound our own sambal, pull our tea by hand and prepare fresh dishes every day."
      },
      points: [
        { ms: "Sambal dimasak sendiri setiap pagi", en: "Sambal cooked in-house every morning" },
        { ms: "Pilihan kurang manis untuk semua minuman", en: "Less-sugar option for every drink" },
        { ms: "Ruang keluarga & kerusi bayi disediakan", en: "Family seating & baby chairs available" }
      ],
      imageAlt: { ms: "Hadapan kedai kopi", en: "Coffee shop front" }
    },
    menu: {
      kicker: { ms: "Menu", en: "Menu" },
      title: { ms: "Menu harian", en: "Daily menu" },
      all: { ms: "Semua", en: "All" },
      filterLabel: { ms: "Tapis kategori menu", en: "Filter menu categories" },
      note: { ms: "Harga dalam Ringgit Malaysia (RM). Harga contoh — sila kemas kini mengikut kedai anda.", en: "Prices in Malaysian Ringgit (RM). Example prices — please update for your shop." },
      spicy: { ms: "Pedas", en: "Spicy" },
      popular: { ms: "Pilihan ramai", en: "Popular" },
      empty: { ms: "Tiada item dalam kategori ini buat masa ini.", en: "No items in this category at the moment." }
    },
    feature: {
      title: { ms: "Teh tarik, ditarik ikut pesanan", en: "Teh tarik, pulled to order" },
      body: { ms: "Minta kurang manis, kaw atau ais — kami sediakan mengikut citarasa anda.", en: "Ask for less sweet, extra strong or iced — we make it the way you like it." },
      imageAlt: { ms: "Segelas teh tarik", en: "A glass of teh tarik" }
    },
    visit: {
      kicker: { ms: "Kunjungi kami", en: "Visit us" },
      title: { ms: "Waktu operasi & lokasi", en: "Opening hours & location" },
      hours: { ms: "Waktu operasi", en: "Opening hours" },
      location: { ms: "Lokasi", en: "Location" },
      parking: { ms: "Parkir tepi jalan tersedia di hadapan kedai.", en: "Street parking is available in front of the shop." },
      map: { ms: "Buka di peta", en: "Open in maps" },
      call: { ms: "Hubungi kedai", en: "Call the shop" }
    },
    reserve: {
      kicker: { ms: "Tempahan", en: "Reservations" },
      title: { ms: "Tempah meja melalui WhatsApp", en: "Reserve a table via WhatsApp" },
      lead: { ms: "Isi butiran di bawah. Kami akan mengesahkan tempahan anda melalui WhatsApp. Tempahan belum disahkan sehingga anda menerima balasan.", en: "Fill in the details below. We will confirm your booking on WhatsApp. Your booking is not confirmed until you receive a reply." },
      name: { ms: "Nama", en: "Name" },
      phone: { ms: "No. telefon", en: "Phone number" },
      date: { ms: "Tarikh", en: "Date" },
      time: { ms: "Masa", en: "Time" },
      pax: { ms: "Bilangan orang", en: "Number of guests" },
      notes: { ms: "Catatan (pilihan)", en: "Notes (optional)" },
      notesHint: { ms: "Contoh: kerusi bayi, majlis hari jadi", en: "E.g. baby chair, birthday" },
      submit: { ms: "Hantar melalui WhatsApp", en: "Send via WhatsApp" }
    },
    footer: {
      rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." },
      demo: { ms: "Laman demo — nama, alamat dan nombor adalah rekaan.", en: "Demo site — names, address and numbers are fictional." }
    }
  },

  timeSlots: ["08:00", "09:00", "10:00", "12:00", "13:00", "19:00", "20:00", "21:00"],

  menu: [
    {
      id: "sarapan", name: { ms: "Sarapan", en: "Breakfast" },
      items: [
        { name: { ms: "Nasi lemak biasa", en: "Classic nasi lemak" }, desc: { ms: "Sambal bilis, telur rebus, timun, kacang", en: "Anchovy sambal, boiled egg, cucumber, peanuts" }, price: 4.5, spicy: true, popular: true },
        { name: { ms: "Nasi lemak ayam goreng", en: "Nasi lemak with fried chicken" }, desc: { ms: "Ayam goreng berempah", en: "Spiced fried chicken" }, price: 9, spicy: true },
        { name: { ms: "Roti bakar kaya", en: "Kaya toast" }, desc: { ms: "Roti arang, kaya & mentega", en: "Charcoal toast, kaya & butter" }, price: 3.8 },
        { name: { ms: "Telur separuh masak (2 biji)", en: "Half-boiled eggs (2)" }, desc: { ms: "Dengan kicap dan lada", en: "With soy sauce and pepper" }, price: 3 }
      ]
    },
    {
      id: "nasi", name: { ms: "Nasi & mi", en: "Rice & noodles" },
      items: [
        { name: { ms: "Mi goreng mamak", en: "Mamak fried noodles" }, desc: { ms: "Mi kuning, sayur, tauhu, telur", en: "Yellow noodles, greens, tofu, egg" }, price: 8, spicy: true, popular: true },
        { name: { ms: "Nasi goreng kampung", en: "Village fried rice" }, desc: { ms: "Ikan bilis, kangkung, cili padi", en: "Anchovies, water spinach, bird's eye chilli" }, price: 8.5, spicy: true },
        { name: { ms: "Kuey teow sup", en: "Kuey teow soup" }, desc: { ms: "Sup ayam jernih", en: "Clear chicken broth" }, price: 7.5 }
      ]
    },
    {
      id: "minuman", name: { ms: "Minuman", en: "Drinks" },
      items: [
        { name: { ms: "Teh tarik", en: "Teh tarik" }, desc: { ms: "Panas / ais (+RM0.50)", en: "Hot / iced (+RM0.50)" }, price: 2.8, popular: true },
        { name: { ms: "Kopi O", en: "Kopi O" }, desc: { ms: "Kopi hitam tradisional", en: "Traditional black coffee" }, price: 2.2 },
        { name: { ms: "Milo dinosaur", en: "Milo dinosaur" }, desc: { ms: "Ais dengan serbuk Milo di atas", en: "Iced, topped with extra malt powder" }, price: 6.5 },
        { name: { ms: "Air sirap limau", en: "Rose syrup with lime" }, desc: { ms: "Ais", en: "Iced" }, price: 3 }
      ]
    },
    {
      id: "manisan", name: { ms: "Manisan", en: "Desserts" },
      items: [
        { name: { ms: "Cendol", en: "Cendol" }, desc: { ms: "Santan, gula Melaka, kacang merah", en: "Coconut milk, palm sugar, red beans" }, price: 5.5 },
        { name: { ms: "Pisang goreng (3 keping)", en: "Banana fritters (3 pieces)" }, desc: { ms: "Garing di luar, lembut di dalam", en: "Crispy outside, soft inside" }, price: 4 }
      ]
    }
  ]
};
