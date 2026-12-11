/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-006 Product Landing Page
 * ============================================================
 *  BM: Tukar nama produk, kelebihan, spesifikasi, pakej harga, kos
 *      penghantaran dan soalan lazim di sini.
 *  EN: Change the product name, benefits, specifications, price packages,
 *      shipping fees and FAQs here.
 *
 *  PENTING: Laman ini TIDAK memproses bayaran. Butang pesanan hanya
 *  menyediakan mesej WhatsApp; penjual mengesahkan pesanan secara manual.
 *  IMPORTANT: This page does NOT process payments.
 *  The product, seller and numbers are FICTIONAL demo content.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-06-product-landing",
  defaultLanguage: "ms",
  demoMode: true,

  business: {
    name: "Sambal Garing Seri",
    seller: { ms: "Dapur Seri (penjual demo)", en: "Dapur Seri (demo seller)" },
    phone: "+60 3-0000 0000",
    whatsapp: "60120000000",
    email: "order@sambalseri.example",
    colors: { brand: "#9f1f17", accent: "#14532d" }
  },

  product: {
    name: { ms: "Sambal Bilis Garing", en: "Crispy Anchovy Sambal" },
    tagline: { ms: "Rangup, pedas sederhana, sedap dengan nasi panas.", en: "Crunchy, medium-spicy, perfect with hot rice." },
    size: "250 g",
    priceFrom: 15
  },

  social: { facebook: "https://www.facebook.com/", instagram: "https://www.instagram.com/", tiktok: "https://www.tiktok.com/", shopee: "" },

  seo: {
    title: { ms: "Sambal Bilis Garing 250 g — Pesan melalui WhatsApp | Sambal Garing Seri", en: "Crispy Anchovy Sambal 250 g — Order via WhatsApp | Sambal Garing Seri" },
    description: { ms: "Sambal bilis garing buatan kecil. Lihat bahan, pakej harga dan kos penghantaran ke seluruh Malaysia.", en: "Small-batch crispy anchovy sambal. See ingredients, price packages and shipping across Malaysia." }
  },

  whatsappMessage: { ms: "Salam {business}, saya ingin bertanya tentang sambal.", en: "Hello {business}, I'd like to ask about the sambal." },
  orderMessage: {
    ms: "Salam {business}, saya ingin membuat pesanan.\nPakej: {package}\nKuantiti: {qty}\nPenghantaran: {delivery}\nNegeri: {state}\nAnggaran jumlah: {total}\nNama: {name}\nTelefon: {phone}\nAlamat: {address}",
    en: "Hello {business}, I'd like to place an order.\nPackage: {package}\nQuantity: {qty}\nDelivery: {delivery}\nState: {state}\nEstimated total: {total}\nName: {name}\nPhone: {phone}\nAddress: {address}"
  },

  benefits: [
    { title: { ms: "Rangup hingga suapan terakhir", en: "Crunchy to the last bite" }, desc: { ms: "Ikan bilis digoreng berasingan sebelum digaul supaya kekal garing.", en: "Anchovies are fried separately before mixing so they stay crisp." } },
    { title: { ms: "Pedas yang seimbang", en: "Balanced heat" }, desc: { ms: "Cili kering dan bawang dimasak perlahan untuk rasa manis-pedas.", en: "Dried chilli and shallots slow-cooked for a sweet-spicy taste." } },
    { title: { ms: "Sedia dimakan", en: "Ready to eat" }, desc: { ms: "Terus dari balang — untuk nasi, roti, mi atau bekal ke pejabat.", en: "Straight from the jar — with rice, bread, noodles or a packed lunch." } }
  ],

  specs: [
    { label: { ms: "Berat bersih", en: "Net weight" }, value: "250 g" },
    { label: { ms: "Bahan", en: "Ingredients" }, value: { ms: "Ikan bilis, cili kering, bawang merah, bawang putih, minyak sayuran, gula, garam, asam jawa", en: "Anchovies, dried chilli, shallots, garlic, vegetable oil, sugar, salt, tamarind" } },
    { label: { ms: "Tahap pedas", en: "Spice level" }, value: { ms: "Sederhana (3/5)", en: "Medium (3/5)" } },
    { label: { ms: "Simpanan", en: "Storage" }, value: { ms: "Suhu bilik sebelum dibuka; peti sejuk selepas dibuka", en: "Room temperature before opening; refrigerate after opening" } },
    { label: { ms: "Tempoh tahan", en: "Shelf life" }, value: { ms: "3 bulan (belum dibuka)", en: "3 months (unopened)" } },
    { label: { ms: "Alergen", en: "Allergens" }, value: { ms: "Mengandungi ikan", en: "Contains fish" } }
  ],
  specsNote: { ms: "Contoh maklumat produk. Nyatakan status pensijilan dan label anda sendiri dengan tepat.", en: "Example product information. State your own certification status and labelling accurately." },

  gallery: [
    { image: "images/produk-utama.svg", alt: { ms: "Balang sambal bilis dengan label", en: "Anchovy sambal jar with label" } },
    { image: "images/produk-cili.svg", alt: { ms: "Balang sambal bersama cili merah", en: "Sambal jar with red chillies" } },
    { image: "images/produk-set.svg", alt: { ms: "Set tiga balang sambal", en: "Set of three sambal jars" } }
  ],

  packages: [
    { id: "1", name: { ms: "1 balang", en: "1 jar" }, jars: 1, price: 15, note: { ms: "Cuba dahulu", en: "Try it first" } },
    { id: "3", name: { ms: "3 balang", en: "3 jars" }, jars: 3, price: 40, note: { ms: "Jimat RM5", en: "Save RM5" }, featured: true },
    { id: "6", name: { ms: "6 balang", en: "6 jars" }, jars: 6, price: 75, note: { ms: "Jimat RM15 · untuk dikongsi", en: "Save RM15 · for sharing" } }
  ],

  delivery: [
    { id: "west", name: { ms: "Pos — Semenanjung Malaysia", en: "Post — Peninsular Malaysia" }, fee: 8 },
    { id: "east", name: { ms: "Pos — Sabah, Sarawak & Labuan", en: "Post — Sabah, Sarawak & Labuan" }, fee: 15 },
    { id: "pickup", name: { ms: "Ambil sendiri (Shah Alam)", en: "Self pick-up (Shah Alam)" }, fee: 0 }
  ],

  states: ["Johor", "Kedah", "Kelantan", "Melaka", "Negeri Sembilan", "Pahang", "Perak", "Perlis", "Pulau Pinang", "Sabah", "Sarawak", "Selangor", "Terengganu", "W.P. Kuala Lumpur", "W.P. Labuan", "W.P. Putrajaya"],

  faq: [
    { q: { ms: "Bagaimana cara membuat pesanan?", en: "How do I place an order?" }, a: { ms: "Isi borang pesanan dan tekan butang. Mesej WhatsApp akan disediakan untuk anda hantar. Penjual akan mengesahkan jumlah dan memberi butiran bayaran.", en: "Fill in the order form and press the button. A WhatsApp message will be prepared for you to send. The seller will confirm the total and share payment details." } },
    { q: { ms: "Adakah saya membayar di laman ini?", en: "Do I pay on this page?" }, a: { ms: "Tidak. Laman ini tidak menerima bayaran. Pesanan hanya disahkan selepas penjual membalas mesej anda.", en: "No. This page does not take payments. Your order is only confirmed after the seller replies to your message." } },
    { q: { ms: "Berapa lama penghantaran?", en: "How long does delivery take?" }, a: { ms: "Biasanya 2–4 hari bekerja ke Semenanjung dan 4–7 hari bekerja ke Sabah dan Sarawak selepas pengesahan.", en: "Usually 2–4 working days to the Peninsula and 4–7 working days to Sabah and Sarawak after confirmation." } },
    { q: { ms: "Bolehkah saya membuat pesanan borong?", en: "Can I order wholesale?" }, a: { ms: "Boleh. Hantar mesej WhatsApp untuk harga pesanan melebihi 24 balang.", en: "Yes. Send a WhatsApp message for pricing on orders above 24 jars." } }
  ],

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    order: { ms: "Pesan sekarang", en: "Order now" },
    navLabel: { ms: "Navigasi utama", en: "Main navigation" },
    navPricing: { ms: "Harga", en: "Prices" },
    hero: { from: { ms: "Dari", en: "From" }, imageAlt: { ms: "Balang sambal bilis garing", en: "Jar of crispy anchovy sambal" }, made: { ms: "Dibuat dalam kelompok kecil", en: "Made in small batches" } },
    benefits: { title: { ms: "Kenapa pelanggan suka", en: "Why customers like it" } },
    specs: { title: { ms: "Spesifikasi produk", en: "Product specifications" } },
    gallery: { title: { ms: "Galeri", en: "Gallery" } },
    pricing: { title: { ms: "Pilih pakej", en: "Choose a package" }, popular: { ms: "Paling popular", en: "Most popular" }, choose: { ms: "Pilih pakej ini", en: "Choose this package" } },
    form: {
      title: { ms: "Borang pesanan", en: "Order form" },
      lead: { ms: "Tiada bayaran dibuat di sini. Borang ini menyediakan mesej WhatsApp untuk dihantar kepada penjual, yang akan mengesahkan pesanan anda.", en: "No payment is made here. This form prepares a WhatsApp message to the seller, who will confirm your order." },
      package: { ms: "Pakej", en: "Package" },
      qty: { ms: "Kuantiti pakej", en: "Package quantity" },
      delivery: { ms: "Penghantaran", en: "Delivery" },
      state: { ms: "Negeri", en: "State" },
      name: { ms: "Nama penerima", en: "Recipient name" },
      phone: { ms: "No. telefon", en: "Phone number" },
      address: { ms: "Alamat penghantaran", en: "Delivery address" },
      addressHint: { ms: "Tidak diperlukan untuk ambil sendiri", en: "Not needed for self pick-up" },
      subtotal: { ms: "Harga produk", en: "Products" },
      shipping: { ms: "Penghantaran", en: "Shipping" },
      total: { ms: "Anggaran jumlah", en: "Estimated total" },
      submit: { ms: "Hantar pesanan melalui WhatsApp", en: "Send order via WhatsApp" }
    },
    faq: { title: { ms: "Soalan lazim", en: "Frequently asked questions" } },
    footer: { rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." }, demo: { ms: "Produk dan penjual demo — maklumat adalah rekaan.", en: "Demo product and seller — information is fictional." } }
  }
};
