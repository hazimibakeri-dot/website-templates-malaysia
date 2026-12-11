/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-003 Homestay & Accommodation
 * ============================================================
 *  BM: Ubah nama homestay, bilik, kemudahan, kadar dan peraturan di sini.
 *      { ms: "...", en: "..." } = teks Bahasa Melayu dan English.
 *  EN: Change the homestay name, rooms, facilities, rates and rules here.
 *
 *  - rates.weekday / rates.weekend digunakan untuk anggaran harga dalam
 *    borang tempahan (malam Jumaat & Sabtu = hujung minggu).
 *  - demoMode: true -> tiada mesej WhatsApp sebenar dihantar.
 *  - All names, numbers and addresses are FICTIONAL demo content.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-03-homestay",
  defaultLanguage: "ms",
  demoMode: true,

  business: {
    name: "Homestay Teratak Damai",
    logoText: "Teratak Damai",
    tagline: { ms: "Rumah kampung untuk keluarga, 10 minit dari pantai", en: "A village home for families, 10 minutes from the beach" },
    description: {
      ms: "Rumah kayu tradisional yang telah dinaik taraf dengan penghawa dingin, Wi-Fi dan dapur lengkap — sesuai untuk keluarga dan rombongan kecil.",
      en: "A traditional wooden house upgraded with air-conditioning, Wi-Fi and a full kitchen — ideal for families and small groups."
    },
    phone: "+60 9-000 0000",
    whatsapp: "60130000000",
    email: "tempah@teratakdamai.example",
    address: { ms: "Kampung Contoh, 00000 Kuala Terengganu, Terengganu (alamat demo)", en: "Kampung Contoh, 00000 Kuala Terengganu, Terengganu (demo address)" },
    mapUrl: "",
    colors: { brand: "#2f5d50", accent: "#c8742e" }
  },

  social: { facebook: "https://www.facebook.com/", instagram: "https://www.instagram.com/", tiktok: "" },

  seo: {
    title: { ms: "Homestay Teratak Damai, Kuala Terengganu — 3 Bilik, Muat 10 Orang", en: "Homestay Teratak Damai, Kuala Terengganu — 3 Bedrooms, Sleeps 10" },
    description: { ms: "Homestay keluarga dengan 3 bilik, dapur lengkap dan laman luas. Semak kadar semalam dan buat pertanyaan tempahan melalui WhatsApp.", en: "Family homestay with 3 bedrooms, full kitchen and a large garden. Check nightly rates and send a booking enquiry via WhatsApp." }
  },

  whatsappMessage: { ms: "Salam {business}, saya ingin bertanya tentang homestay.", en: "Hello {business}, I'd like to ask about the homestay." },
  bookingMessage: {
    ms: "Salam {business}, saya ingin semak kekosongan.\nNama: {name}\nTelefon: {phone}\nDaftar masuk: {checkin}\nDaftar keluar: {checkout}\nBilangan tetamu: {guests}\nAnggaran: {estimate}\nCatatan: {notes}",
    en: "Hello {business}, I'd like to check availability.\nName: {name}\nPhone: {phone}\nCheck-in: {checkin}\nCheck-out: {checkout}\nGuests: {guests}\nEstimate: {estimate}\nNotes: {notes}"
  },

  stats: [
    { value: "3", label: { ms: "bilik tidur", en: "bedrooms" } },
    { value: "2", label: { ms: "bilik air", en: "bathrooms" } },
    { value: "10", label: { ms: "tetamu maksimum", en: "guests max" } },
    { value: "3", label: { ms: "parkir kereta", en: "car parks" } }
  ],

  rates: {
    weekday: 280,
    weekend: 350,
    holiday: 400,
    deposit: 100,
    list: [
      { label: { ms: "Hari biasa (Ahad – Khamis)", en: "Weekdays (Sunday – Thursday)" }, price: 280 },
      { label: { ms: "Hujung minggu (Jumaat & Sabtu)", en: "Weekends (Friday & Saturday)" }, price: 350 },
      { label: { ms: "Cuti umum & cuti sekolah", en: "Public & school holidays" }, price: 400 }
    ]
  },

  rooms: [
    { image: "images/bilik-queen.svg", name: { ms: "Bilik Utama", en: "Master Bedroom" }, beds: { ms: "1 katil queen", en: "1 queen bed" }, guests: { ms: "2 orang", en: "2 guests" }, features: { ms: "Penghawa dingin · bilik air dalam · almari", en: "Air-conditioning · en-suite bathroom · wardrobe" }, alt: { ms: "Bilik utama dengan katil queen", en: "Master bedroom with queen bed" } },
    { image: "images/bilik-keluarga.svg", name: { ms: "Bilik Keluarga", en: "Family Room" }, beds: { ms: "2 katil queen", en: "2 queen beds" }, guests: { ms: "4 orang", en: "4 guests" }, features: { ms: "Penghawa dingin · kipas siling · meja solek", en: "Air-conditioning · ceiling fan · dressing table" }, alt: { ms: "Bilik keluarga dengan dua katil", en: "Family room with two beds" } },
    { image: "images/ruang-tamu.svg", name: { ms: "Bilik Ketiga & Ruang Tamu", en: "Third Room & Living Area" }, beds: { ms: "2 katil bujang + 2 tilam tambahan", en: "2 single beds + 2 extra mattresses" }, guests: { ms: "4 orang", en: "4 guests" }, features: { ms: "Kipas · TV pintar di ruang tamu · sofa", en: "Fan · smart TV in living room · sofa" }, alt: { ms: "Ruang tamu dengan sofa", en: "Living room with sofa" } }
  ],

  facilities: [
    { group: { ms: "Keselesaan", en: "Comfort" }, items: [{ ms: "Penghawa dingin (2 bilik)", en: "Air-conditioning (2 rooms)" }, { ms: "Pemanas air", en: "Water heater" }, { ms: "Tuala & sabun disediakan", en: "Towels & toiletries provided" }, { ms: "Seterika & papan seterika", en: "Iron & ironing board" }] },
    { group: { ms: "Dapur", en: "Kitchen" }, items: [{ ms: "Peti sejuk & dapur gas", en: "Fridge & gas stove" }, { ms: "Periuk nasi & cerek", en: "Rice cooker & kettle" }, { ms: "Pinggan mangkuk untuk 12 orang", en: "Tableware for 12" }, { ms: "Mesin basuh", en: "Washing machine" }] },
    { group: { ms: "Luar rumah", en: "Outdoors" }, items: [{ ms: "Laman luas & pangkin", en: "Large garden & wooden platform" }, { ms: "Tempat BBQ", en: "BBQ area" }, { ms: "Parkir berpagar (3 kereta)", en: "Gated parking (3 cars)" }, { ms: "Surau 300 m", en: "Prayer room 300 m away" }] },
    { group: { ms: "Hiburan", en: "Entertainment" }, items: [{ ms: "Wi-Fi", en: "Wi-Fi" }, { ms: "TV pintar", en: "Smart TV" }, { ms: "Permainan papan untuk kanak-kanak", en: "Board games for kids" }] }
  ],

  gallery: [
    { image: "images/hero-rumah.svg", alt: { ms: "Rumah kayu tradisional dari luar", en: "Traditional wooden house from outside" } },
    { image: "images/ruang-tamu.svg", alt: { ms: "Ruang tamu", en: "Living room" } },
    { image: "images/dapur.svg", alt: { ms: "Dapur lengkap", en: "Full kitchen" } },
    { image: "images/laman.svg", alt: { ms: "Laman dan bangku rehat", en: "Garden and resting bench" } },
    { image: "images/bilik-queen.svg", alt: { ms: "Bilik utama", en: "Master bedroom" } }
  ],

  rules: [
    { ms: "Dilarang merokok di dalam rumah.", en: "No smoking inside the house." },
    { ms: "Tiada haiwan peliharaan dibenarkan.", en: "No pets allowed." },
    { ms: "Waktu senyap selepas 11:00 malam demi menghormati jiran.", en: "Quiet hours after 11:00 PM out of respect for neighbours." },
    { ms: "Tidak dibenarkan mengadakan majlis besar tanpa kebenaran.", en: "No large events without prior permission." },
    { ms: "Sila buang sampah di tong yang disediakan sebelum daftar keluar.", en: "Please dispose of rubbish in the bins provided before check-out." },
    { ms: "Deposit keselamatan dipulangkan selepas pemeriksaan rumah.", en: "The security deposit is refunded after a house inspection." }
  ],

  checkin: { time: "15:00" },
  checkout: { time: "12:00" },

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    nav: {
      rooms: { ms: "Bilik", en: "Rooms" },
      facilities: { ms: "Kemudahan", en: "Facilities" },
      gallery: { ms: "Galeri", en: "Gallery" },
      rates: { ms: "Kadar", en: "Rates" },
      book: { ms: "Tempah", en: "Book" }
    },
    hero: {
      kicker: { ms: "Kuala Terengganu · Terengganu", en: "Kuala Terengganu · Terengganu" },
      title: { ms: "Rumah kampung yang selesa untuk percutian keluarga.", en: "A comfortable village home for family holidays." },
      from: { ms: "Dari", en: "From" },
      perNight: { ms: "semalam", en: "per night" },
      cta: { ms: "Semak kekosongan", en: "Check availability" },
      imageAlt: { ms: "Rumah kampung bertiang dengan pokok kelapa", en: "Village house on stilts with coconut tree" }
    },
    overview: {
      title: { ms: "Tentang rumah ini", en: "About the house" }
    },
    rooms: {
      kicker: { ms: "Penginapan", en: "Accommodation" },
      title: { ms: "Bilik & susun atur", en: "Rooms & layout" },
      sleeps: { ms: "Muatan", en: "Sleeps" },
      beds: { ms: "Katil", en: "Beds" }
    },
    facilities: {
      kicker: { ms: "Kemudahan", en: "Facilities" },
      title: { ms: "Semua yang anda perlukan", en: "Everything you need" }
    },
    gallery: {
      kicker: { ms: "Galeri", en: "Gallery" },
      title: { ms: "Lihat sekeliling", en: "Take a look around" },
      note: { ms: "Ilustrasi demo — gantikan dengan gambar sebenar homestay anda.", en: "Demo illustrations — replace with real photos of your homestay." }
    },
    rates: {
      kicker: { ms: "Kadar", en: "Rates" },
      title: { ms: "Kadar semalam", en: "Nightly rates" },
      type: { ms: "Jenis hari", en: "Day type" },
      price: { ms: "Harga seunit / malam", en: "Whole house / night" },
      deposit: { ms: "Deposit keselamatan (dipulangkan)", en: "Security deposit (refundable)" },
      note: { ms: "Harga untuk seluruh rumah, termasuk utiliti. Harga contoh sahaja.", en: "Price is for the whole house, utilities included. Example prices only." }
    },
    stay: {
      kicker: { ms: "Maklumat penginapan", en: "Stay information" },
      title: { ms: "Daftar masuk, keluar & peraturan", en: "Check-in, check-out & house rules" },
      checkin: { ms: "Daftar masuk", en: "Check-in" },
      checkout: { ms: "Daftar keluar", en: "Check-out" },
      checkinNote: { ms: "Kunci diserahkan secara bersemuka atau melalui kotak kunci.", en: "Keys are handed over in person or via a key box." },
      checkoutNote: { ms: "Daftar keluar lewat tertakluk kepada kekosongan.", en: "Late check-out subject to availability." },
      rules: { ms: "Peraturan rumah", en: "House rules" }
    },
    book: {
      kicker: { ms: "Tempahan", en: "Booking" },
      title: { ms: "Hantar pertanyaan tempahan", en: "Send a booking enquiry" },
      lead: { ms: "Pilih tarikh dan kami akan mengesahkan kekosongan melalui WhatsApp. Tiada bayaran dibuat di laman ini.", en: "Choose your dates and we will confirm availability on WhatsApp. No payment is made on this site." },
      name: { ms: "Nama penuh", en: "Full name" },
      phone: { ms: "No. telefon", en: "Phone number" },
      checkin: { ms: "Tarikh daftar masuk", en: "Check-in date" },
      checkout: { ms: "Tarikh daftar keluar", en: "Check-out date" },
      guests: { ms: "Bilangan tetamu", en: "Number of guests" },
      notes: { ms: "Catatan (pilihan)", en: "Notes (optional)" },
      estimateLabel: { ms: "Anggaran harga", en: "Estimated price" },
      estimateEmpty: { ms: "Pilih tarikh untuk melihat anggaran.", en: "Choose dates to see an estimate." },
      nights: { ms: "malam", en: "nights" },
      estimateNote: { ms: "Anggaran berdasarkan kadar hari biasa dan hujung minggu. Kadar cuti umum disahkan melalui WhatsApp.", en: "Estimate uses weekday and weekend rates. Holiday rates are confirmed on WhatsApp." },
      submit: { ms: "Semak kekosongan melalui WhatsApp", en: "Check availability via WhatsApp" }
    },
    footer: {
      rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." },
      demo: { ms: "Laman demo — nama, alamat dan nombor adalah rekaan.", en: "Demo site — names, address and numbers are fictional." },
      contact: { ms: "Hubungi", en: "Contact" }
    }
  }
};
