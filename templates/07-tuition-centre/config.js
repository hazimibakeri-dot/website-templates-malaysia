/*
 * ============================================================
 *  TETAPAN LAMAN WEB / WEBSITE SETTINGS
 *  Template: WTM-007 Tuition & Education Centre
 * ============================================================
 *  BM: Tukar program, subjek, jadual kelas, yuran, guru dan soalan lazim di sini.
 *  EN: Change programmes, subjects, class schedule, fees, teachers and FAQs here.
 *  { ms: "...", en: "..." } = Bahasa Melayu / English.
 *  demoMode: true -> borang pendaftaran hanya menunjukkan notis demo.
 *  The centre and teacher profiles are FICTIONAL demonstration data.
 * ============================================================
 */
window.WTM_CONFIG = {
  id: "wtm-07-tuition-centre",
  defaultLanguage: "ms",
  demoMode: true,

  business: {
    name: "Pusat Tuisyen Ilmu Cemerlang",
    shortName: "Ilmu Cemerlang",
    tagline: { ms: "Kelas kecil, perhatian lebih", en: "Small classes, more attention" },
    phone: "+60 5-000 0000",
    whatsapp: "60120000000",
    email: "daftar@ilmucemerlang.example",
    address: { ms: "No. 12, Jalan Contoh 3, Taman Contoh, 30000 Ipoh, Perak (alamat demo)", en: "No. 12, Jalan Contoh 3, Taman Contoh, 30000 Ipoh, Perak (demo address)" },
    colors: { brand: "#1f3d2b", accent: "#f2c14e" }
  },

  hours: [
    { days: { ms: "Isnin – Jumaat", en: "Monday – Friday" }, open: "14:30", close: "21:30" },
    { days: { ms: "Sabtu – Ahad", en: "Saturday – Sunday" }, open: "08:30", close: "17:00" }
  ],

  social: { facebook: "https://www.facebook.com/", instagram: "https://www.instagram.com/", tiktok: "", youtube: "" },

  seo: {
    title: { ms: "Pusat Tuisyen Ilmu Cemerlang, Ipoh — Kelas Sekolah Rendah, Menengah & SPM", en: "Ilmu Cemerlang Tuition Centre, Ipoh — Primary, Secondary & SPM Classes" },
    description: { ms: "Program tuisyen untuk Tahun 1 hingga Tingkatan 5. Lihat subjek, jadual, contoh yuran dan daftar melalui WhatsApp.", en: "Tuition programmes for Year 1 to Form 5. See subjects, schedules, example fees and register via WhatsApp." }
  },

  whatsappMessage: { ms: "Salam {business}, saya ingin bertanya tentang kelas tuisyen.", en: "Hello {business}, I'd like to ask about tuition classes." },
  registerMessage: {
    ms: "Salam {business}, saya ingin mendaftar.\nNama ibu bapa/penjaga: {parent}\nTelefon: {phone}\nNama pelajar: {student}\nTahap: {level}\nSubjek: {subjects}\nMod kelas: {mode}\nSoalan: {notes}",
    en: "Hello {business}, I'd like to register.\nParent/guardian name: {parent}\nPhone: {phone}\nStudent name: {student}\nLevel: {level}\nSubjects: {subjects}\nClass mode: {mode}\nQuestions: {notes}"
  },

  programmes: [
    { id: "rendah", level: { ms: "Sekolah Rendah", en: "Primary School" }, years: { ms: "Tahun 1 – 6", en: "Year 1 – 6" }, desc: { ms: "Asas membaca, menulis dan mengira yang kukuh dengan latihan mingguan.", en: "Strong reading, writing and maths foundations with weekly practice." }, size: { ms: "Maksimum 10 pelajar sekelas", en: "Max 10 students per class" } },
    { id: "menengah", level: { ms: "Menengah Rendah", en: "Lower Secondary" }, years: { ms: "Tingkatan 1 – 3", en: "Form 1 – 3" }, desc: { ms: "Memahami konsep dan membina tabiat belajar sebelum memilih aliran.", en: "Understanding concepts and building study habits before choosing a stream." }, size: { ms: "Maksimum 12 pelajar sekelas", en: "Max 12 students per class" } },
    { id: "spm", level: { ms: "Persediaan SPM", en: "SPM Preparation" }, years: { ms: "Tingkatan 4 – 5", en: "Form 4 – 5" }, desc: { ms: "Ulang kaji topikal, teknik menjawab dan latihan kertas percubaan.", en: "Topical revision, answering techniques and trial paper practice." }, size: { ms: "Maksimum 15 pelajar sekelas", en: "Max 15 students per class" } }
  ],

  subjects: [
    { id: "bm", name: { ms: "Bahasa Melayu", en: "Malay Language" } },
    { id: "bi", name: { ms: "Bahasa Inggeris", en: "English" } },
    { id: "mt", name: { ms: "Matematik", en: "Mathematics" } },
    { id: "sn", name: { ms: "Sains", en: "Science" } },
    { id: "sj", name: { ms: "Sejarah", en: "History" } },
    { id: "am", name: { ms: "Matematik Tambahan", en: "Additional Mathematics" } },
    { id: "fz", name: { ms: "Fizik", en: "Physics" } },
    { id: "km", name: { ms: "Kimia", en: "Chemistry" } }
  ],

  schedule: [
    { day: { ms: "Isnin", en: "Monday" }, rendah: { ms: "BM · 3:00–4:30 ptg", en: "Malay · 3:00–4:30 pm" }, menengah: { ms: "Matematik · 5:00–6:30 ptg", en: "Maths · 5:00–6:30 pm" }, spm: { ms: "Add Math · 8:00–9:30 mlm", en: "Add Maths · 8:00–9:30 pm" } },
    { day: { ms: "Selasa", en: "Tuesday" }, rendah: { ms: "Matematik · 3:00–4:30 ptg", en: "Maths · 3:00–4:30 pm" }, menengah: { ms: "Sains · 5:00–6:30 ptg", en: "Science · 5:00–6:30 pm" }, spm: { ms: "Fizik · 8:00–9:30 mlm", en: "Physics · 8:00–9:30 pm" } },
    { day: { ms: "Rabu", en: "Wednesday" }, rendah: { ms: "BI · 3:00–4:30 ptg", en: "English · 3:00–4:30 pm" }, menengah: { ms: "BI · 5:00–6:30 ptg", en: "English · 5:00–6:30 pm" }, spm: { ms: "Kimia · 8:00–9:30 mlm", en: "Chemistry · 8:00–9:30 pm" } },
    { day: { ms: "Khamis", en: "Thursday" }, rendah: { ms: "Sains · 3:00–4:30 ptg", en: "Science · 3:00–4:30 pm" }, menengah: { ms: "Sejarah · 5:00–6:30 ptg", en: "History · 5:00–6:30 pm" }, spm: { ms: "Matematik · 8:00–9:30 mlm", en: "Maths · 8:00–9:30 pm" } },
    { day: { ms: "Sabtu", en: "Saturday" }, rendah: { ms: "Kelas ulang kaji · 9:00–11:00 pg", en: "Revision class · 9:00–11:00 am" }, menengah: { ms: "BM · 11:30 pg–1:00 tgh", en: "Malay · 11:30 am–1:00 pm" }, spm: { ms: "Latihan kertas · 2:30–5:00 ptg", en: "Paper practice · 2:30–5:00 pm" } }
  ],

  fees: [
    { level: { ms: "Sekolah Rendah (Tahun 1–6)", en: "Primary (Year 1–6)" }, perSubject: 50, package: 180, packageNote: { ms: "4 subjek", en: "4 subjects" } },
    { level: { ms: "Menengah Rendah (Tingkatan 1–3)", en: "Lower Secondary (Form 1–3)" }, perSubject: 65, package: 240, packageNote: { ms: "4 subjek", en: "4 subjects" } },
    { level: { ms: "SPM (Tingkatan 4–5)", en: "SPM (Form 4–5)" }, perSubject: 80, package: 380, packageNote: { ms: "5 subjek", en: "5 subjects" } }
  ],
  registrationFee: 50,

  teachers: [
    { initials: "NA", name: "Cikgu Nadia A.", subject: { ms: "Matematik & Matematik Tambahan", en: "Mathematics & Additional Mathematics" }, bio: { ms: "Suka memecahkan soalan sukar kepada langkah kecil yang mudah diikuti.", en: "Likes breaking hard questions into small, easy-to-follow steps." } },
    { initials: "RK", name: "Cikgu Ravi K.", subject: { ms: "Fizik & Sains", en: "Physics & Science" }, bio: { ms: "Menggunakan eksperimen ringkas untuk menerangkan konsep sains.", en: "Uses simple experiments to explain science concepts." } },
    { initials: "LM", name: "Cikgu Lim M. H.", subject: { ms: "Bahasa Inggeris", en: "English" }, bio: { ms: "Memberi tumpuan pada penulisan karangan dan kemahiran bertutur.", en: "Focuses on essay writing and speaking skills." } },
    { initials: "SH", name: "Cikgu Siti H.", subject: { ms: "Bahasa Melayu & Sejarah", en: "Malay & History" }, bio: { ms: "Membantu pelajar membina peta minda untuk mengingat fakta.", en: "Helps students build mind maps to remember facts." } }
  ],

  faq: [
    { q: { ms: "Adakah kelas percubaan disediakan?", en: "Is there a trial class?" }, a: { ms: "Ya, satu kelas percubaan percuma untuk setiap subjek bagi pelajar baharu.", en: "Yes, one free trial class per subject for new students." } },
    { q: { ms: "Bagaimana jika pelajar tidak hadir?", en: "What if a student misses a class?" }, a: { ms: "Nota dan latihan akan dikongsi. Kelas ganti tertakluk kepada kekosongan.", en: "Notes and exercises will be shared. Replacement classes are subject to availability." } },
    { q: { ms: "Adakah kelas dalam talian ditawarkan?", en: "Are online classes offered?" }, a: { ms: "Ya, kelas SPM boleh disertai secara dalam talian dengan yuran yang sama.", en: "Yes, SPM classes can be joined online at the same fee." } },
    { q: { ms: "Bagaimana yuran dibayar?", en: "How are fees paid?" }, a: { ms: "Yuran dibayar setiap bulan di kaunter atau melalui pindahan bank. Tiada bayaran dibuat di laman ini.", en: "Fees are paid monthly at the counter or by bank transfer. No payment is made on this site." } }
  ],

  text: {
    skip: { ms: "Langkau ke kandungan", en: "Skip to content" },
    nav: { programmes: { ms: "Program", en: "Programmes" }, schedule: { ms: "Jadual", en: "Schedule" }, fees: { ms: "Yuran", en: "Fees" }, teachers: { ms: "Guru", en: "Teachers" }, register: { ms: "Daftar", en: "Register" } },
    hero: {
      title: { ms: "Belajar dengan yakin, satu topik pada satu masa.", en: "Learn with confidence, one topic at a time." },
      lead: { ms: "Kelas tuisyen untuk Tahun 1 hingga Tingkatan 5 di Ipoh, dengan laporan kemajuan bulanan untuk ibu bapa.", en: "Tuition classes for Year 1 to Form 5 in Ipoh, with monthly progress reports for parents." },
      cta: { ms: "Daftar kelas percubaan", en: "Book a trial class" },
      cta2: { ms: "Lihat jadual", en: "See schedule" },
      imageAlt: { ms: "Papan hitam dan timbunan buku", en: "Chalkboard and a stack of books" },
      notes: [
        { ms: "Kelas kecil", en: "Small classes" },
        { ms: "Laporan bulanan", en: "Monthly reports" },
        { ms: "Kelas percubaan percuma", en: "Free trial class" }
      ]
    },
    about: {
      title: { ms: "Tentang pusat kami", en: "About our centre" },
      body: { ms: "Ilmu Cemerlang ialah contoh pusat tuisyen kejiranan. Kami percaya setiap pelajar belajar dengan cara berbeza, jadi kelas kami kecil dan guru mengenali setiap pelajar.", en: "Ilmu Cemerlang is an example neighbourhood tuition centre. We believe every student learns differently, so our classes are small and teachers know each student." }
    },
    programmes: { title: { ms: "Program yang ditawarkan", en: "Programmes offered" } },
    subjects: { title: { ms: "Subjek", en: "Subjects" } },
    schedule: { title: { ms: "Jadual kelas mingguan", en: "Weekly class schedule" }, day: { ms: "Hari", en: "Day" }, note: { ms: "Contoh jadual. Jadual sebenar dimaklumkan semasa pendaftaran.", en: "Example schedule. The actual schedule is shared at registration." } },
    fees: { title: { ms: "Contoh yuran bulanan", en: "Example monthly fees" }, level: { ms: "Tahap", en: "Level" }, perSubject: { ms: "Satu subjek", en: "Per subject" }, package: { ms: "Pakej", en: "Package" }, registration: { ms: "Yuran pendaftaran (sekali sahaja)", en: "Registration fee (one-off)" }, note: { ms: "Harga contoh dalam RM. Sila kemas kini mengikut pusat anda.", en: "Example prices in RM. Please update for your centre." } },
    teachers: { title: { ms: "Kenali guru kami", en: "Meet our teachers" }, note: { ms: "Profil guru ialah data demonstrasi rekaan.", en: "Teacher profiles are fictional demonstration data." } },
    faq: { title: { ms: "Soalan lazim ibu bapa", en: "Parents' FAQ" } },
    register: {
      title: { ms: "Daftar atau tanya melalui WhatsApp", en: "Register or ask via WhatsApp" },
      lead: { ms: "Isi borang ini. Mesej WhatsApp akan disediakan dan staf kami akan menghubungi anda untuk mengesahkan tempat.", en: "Fill in this form. A WhatsApp message will be prepared and our staff will contact you to confirm a place." },
      parent: { ms: "Nama ibu bapa / penjaga", en: "Parent / guardian name" },
      phone: { ms: "No. telefon", en: "Phone number" },
      student: { ms: "Nama pelajar", en: "Student name" },
      level: { ms: "Tahap", en: "Level" },
      subjects: { ms: "Subjek yang diminati", en: "Subjects of interest" },
      mode: { ms: "Mod kelas", en: "Class mode" },
      physical: { ms: "Di pusat", en: "At the centre" },
      online: { ms: "Dalam talian", en: "Online" },
      notes: { ms: "Soalan (pilihan)", en: "Questions (optional)" },
      submit: { ms: "Hantar pendaftaran melalui WhatsApp", en: "Send registration via WhatsApp" },
      hours: { ms: "Waktu kaunter", en: "Counter hours" }
    },
    footer: { rights: { ms: "Hak cipta terpelihara.", en: "All rights reserved." }, demo: { ms: "Laman demo — pusat, guru dan nombor adalah rekaan.", en: "Demo site — centre, teachers and numbers are fictional." } }
  }
};
