/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-010 Small & Micro Business (home-based seller)
 * ============================================================
 *  BM: Tukar produk, harga, cara pesanan, penghantaran dan media sosial di sini.
 *  EN: Change products, prices, ordering steps, delivery and social links here.
 *  { ms: "...", en: "..." } = Bahasa Melayu / English.
 *
 *  - ordersOpen: false -> paparkan notis "tempahan ditutup sementara".
 *  - Kosongkan senarai products: [] untuk melihat paparan "tiada produk".
 *  - demoMode: true -> butang WhatsApp hanya menunjukkan notis demo.
 *  The business, products and numbers are FICTIONAL demo content.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-10-small-business",
  defaultLanguage: "ms",
  demoMode: true,
  ordersOpen: true,

  business: {
    name: "Dapur Nenek Bakes",
    owner: { ms: "Kak Mira (penjual demo)", en: "Kak Mira (demo seller)" },
    tagline: { ms: "Kek lapis & biskut buatan rumah, dibakar ikut tempahan", en: "Homemade kek lapis & cookies, baked to order" },
    phone: "+60 3-0000 0000",
    whatsapp: "60120000000",
    email: "",
    area: { ms: "Taman Contoh, Kuching, Sarawak", en: "Taman Contoh, Kuching, Sarawak" },
    colors: { brand: "#1f6f6b", accent: "#e8644d" }
  },

  social: { instagram: "https://www.instagram.com/", tiktok: "https://www.tiktok.com/", facebook: "https://www.facebook.com/", shopee: "" },

  seo: {
    title: { ms: "Dapur Nenek Bakes — Kek Lapis & Biskut Buatan Rumah, Kuching", en: "Dapur Nenek Bakes — Homemade Kek Lapis & Cookies, Kuching" },
    description: { ms: "Kek lapis, biskut dan kuih buatan rumah. Lihat harga, cara pesanan, penghantaran di Kuching dan pesan melalui WhatsApp.", en: "Homemade kek lapis, cookies and kuih. See prices, how to order, delivery around Kuching and order via WhatsApp." }
  },

  whatsappMessage: { ms: "Hai {business}, saya ingin membuat pesanan.", en: "Hi {business}, I'd like to place an order." },
  productMessage: { ms: "Hai {business}, saya ingin pesan: {item}. Boleh semak tarikh siap?", en: "Hi {business}, I'd like to order: {item}. Could you check the ready date?" },

  products: [
    { name: { ms: "Kek lapis klasik", en: "Classic kek lapis" }, desc: { ms: "Lapisan mentega dan rempah, saiz 8 x 8 inci.", en: "Butter and spice layers, 8 x 8 inches." }, price: 85, unit: { ms: "sebiji", en: "per cake" }, image: "images/kek-lapis.svg", alt: { ms: "Dua potong kek lapis", en: "Two slices of kek lapis" }, badge: { ms: "Paling laris", en: "Best seller" } },
    { name: { ms: "Biskut coklat cip", en: "Chocolate chip cookies" }, desc: { ms: "Rangup di tepi, lembut di tengah. Balang 500 g.", en: "Crisp edges, soft centre. 500 g jar." }, price: 28, unit: { ms: "sebalang", en: "per jar" }, image: "images/biskut.svg", alt: { ms: "Balang biskut coklat cip", en: "Jar of chocolate chip cookies" } },
    { name: { ms: "Kuih lapis (20 keping)", en: "Kuih lapis (20 pieces)" }, desc: { ms: "Kuih lapis kukus berwarna, sesuai untuk majlis.", en: "Colourful steamed layer kuih, ideal for events." }, price: 25, unit: { ms: "sekotak", en: "per box" }, image: "images/kuih-lapis.svg", alt: { ms: "Kuih lapis berwarna", en: "Colourful kuih lapis" } },
    { name: { ms: "Brownies kedut", en: "Fudgy brownies" }, desc: { ms: "16 potong, coklat pekat.", en: "16 pieces, rich chocolate." }, price: 45, unit: { ms: "setalam", en: "per tray" }, image: "images/brownies.svg", alt: { ms: "Brownies dipotong segi empat", en: "Brownies cut into squares" } }
  ],

  steps: [
    { title: { ms: "Pilih produk", en: "Choose products" }, desc: { ms: "Tekan butang Pesan pada produk atau WhatsApp senarai anda.", en: "Tap Order on a product or WhatsApp your list." } },
    { title: { ms: "Sahkan tarikh", en: "Confirm the date" }, desc: { ms: "Pesan sekurang-kurangnya 3 hari lebih awal. Kami sahkan tarikh siap.", en: "Order at least 3 days ahead. We confirm the ready date." } },
    { title: { ms: "Bayar deposit", en: "Pay a deposit" }, desc: { ms: "Deposit 50% melalui pindahan bank selepas pengesahan. Tiada bayaran di laman ini.", en: "50% deposit by bank transfer after confirmation. No payment on this site." } },
    { title: { ms: "Ambil atau terima", en: "Collect or receive" }, desc: { ms: "Ambil sendiri atau pilih penghantaran setempat.", en: "Self-collect or choose local delivery." } }
  ],

  delivery: [
    { title: { ms: "Ambil sendiri", en: "Self-collect" }, detail: { ms: "Di Taman Contoh, Kuching. Setiap hari 10:00 pagi – 6:00 petang mengikut temu janji.", en: "At Taman Contoh, Kuching. Daily 10:00 AM – 6:00 PM by appointment." }, fee: 0 },
    { title: { ms: "Penghantaran setempat", en: "Local delivery" }, detail: { ms: "Kawasan Kuching dalam radius 15 km. Hantar pada hujung minggu.", en: "Kuching area within a 15 km radius. Weekend deliveries." }, fee: 10 },
    { title: { ms: "Pos (biskut sahaja)", en: "Post (cookies only)" }, detail: { ms: "Seluruh Malaysia, 3–7 hari bekerja. Kek tidak dipos.", en: "Nationwide, 3–7 working days. Cakes are not posted." }, fee: 12 }
  ],

  faq: [
    { q: { ms: "Berapa lama kek lapis tahan?", en: "How long does kek lapis keep?" }, a: { ms: "Sehingga 2 minggu dalam bekas kedap udara, dan lebih lama dalam peti sejuk.", en: "Up to 2 weeks in an airtight container, longer in the fridge." } },
    { q: { ms: "Bolehkah saya minta kurang manis?", en: "Can I request less sugar?" }, a: { ms: "Boleh untuk biskut dan brownies. Nyatakan dalam mesej pesanan anda.", en: "Yes for cookies and brownies. Mention it in your order message." } },
    { q: { ms: "Adakah pesanan untuk majlis diterima?", en: "Do you take orders for events?" }, a: { ms: "Ya. Untuk pesanan melebihi 10 kotak, sila hubungi kami 2 minggu lebih awal.", en: "Yes. For orders over 10 boxes, please contact us 2 weeks ahead." } }
  ],

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    nav: { products: { ms: "Produk", en: "Products" }, how: { ms: "Cara pesan", en: "How to order" }, delivery: { ms: "Penghantaran", en: "Delivery" }, faq: { ms: "Soalan", en: "FAQ" } },
    closed: { ms: "Tempahan ditutup sementara. Ikuti media sosial kami untuk tarikh buka semula.", en: "Orders are temporarily closed. Follow our social media for the reopening date." },
    hero: {
      hello: { ms: "Dari dapur kecil kami di Kuching", en: "From our little kitchen in Kuching" },
      title: { ms: "Kek lapis & biskut yang dibakar dengan sabar.", en: "Kek lapis & cookies baked with patience." },
      lead: { ms: "Setiap tempahan dibakar segar. Pesan melalui WhatsApp, ambil sendiri atau kami hantar.", en: "Every order is baked fresh. Order on WhatsApp, collect it yourself or we deliver." },
      cta: { ms: "Pesan melalui WhatsApp", en: "Order on WhatsApp" },
      cta2: { ms: "Lihat produk", en: "See products" },
      imageAlt: { ms: "Kek lapis berlapis-lapis", en: "Layered kek lapis" }
    },
    products: { title: { ms: "Produk & harga", en: "Products & prices" }, order: { ms: "Pesan", en: "Order" }, empty: { ms: "Tiada produk dipaparkan buat masa ini. Sila WhatsApp kami untuk menu terkini.", en: "No products are listed right now. Please WhatsApp us for the latest menu." }, note: { ms: "Harga contoh dalam RM. Harga belum termasuk penghantaran.", en: "Example prices in RM. Prices exclude delivery." } },
    how: { title: { ms: "Cara membuat pesanan", en: "How to order" } },
    delivery: { title: { ms: "Penghantaran & ambil sendiri", en: "Delivery & collection" }, fee: { ms: "Caj", en: "Fee" }, free: { ms: "Percuma", en: "Free" } },
    faq: { title: { ms: "Soalan lazim", en: "FAQ" } },
    cta: { title: { ms: "Sedia untuk memesan?", en: "Ready to order?" }, body: { ms: "Hantar mesej dan kami akan membalas dalam waktu perniagaan.", en: "Send a message and we'll reply during business hours." }, button: { ms: "WhatsApp kami", en: "WhatsApp us" } },
    follow: { ms: "Ikuti kami", en: "Follow us" },
    footer: { rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." }, demo: { ms: "Laman demo — perniagaan, produk dan nombor adalah rekaan.", en: "Demo site — business, products and numbers are fictional." } }
  }
};
