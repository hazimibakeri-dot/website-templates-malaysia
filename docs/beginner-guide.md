# Panduan Pemula / Beginner Guide

[Bahasa Melayu](#bahasa-melayu) · [English](#english)

---

## Bahasa Melayu

Panduan ini untuk sesiapa yang tiada pengalaman pengaturcaraan. Anda hanya perlukan komputer, pelayar web (Chrome, Edge, Firefox atau Safari) dan editor teks.

### Langkah 1 — Muat turun

1. Buka halaman repositori di GitHub.
2. Klik butang hijau **Code**, kemudian **Download ZIP**.
3. Ekstrak fail ZIP. Di Windows, klik kanan → **Extract All**. Di Mac, klik dua kali fail tersebut.

### Langkah 2 — Pilih templat

Folder `templates/` mengandungi 10 templat. Salin folder yang paling sesuai dengan perniagaan anda ke lokasi lain, contohnya `Documents/laman-saya`. Salin **seluruh folder**, bukan fail `index.html` sahaja.

### Langkah 3 — Pratonton

Klik dua kali `index.html`. Laman akan dibuka dalam pelayar. Anda tidak perlukan pelayan atau pemasangan apa-apa.

### Langkah 4 — Ubah maklumat dalam `config.js`

1. Buka `config.js` dengan editor teks: Notepad (Windows), TextEdit (Mac, pilih *Format → Make Plain Text*) atau [VS Code](https://code.visualstudio.com/) yang percuma.
2. Tukar teks di antara tanda petikan `"..."`. Contohnya:

   ```js
   name: "Kedai Kopi Batu Lima",
   ```

   menjadi

   ```js
   name: "Kedai Kopi Pak Hamid",
   ```

3. Teks dwibahasa ditulis begini: `{ ms: "Teks BM", en: "English text" }`. Kemas kini kedua-duanya.
4. Harga ditulis sebagai **nombor tanpa "RM"**. Contohnya, `price: 8.5` dipaparkan sebagai RM8.50.
5. Waktu ditulis dalam format 24 jam: `"07:00"`, `"22:00"`. Laman akan memaparkannya sebagai "7:00 pagi" dan "10:00 malam".
6. Simpan fail, kemudian muat semula (refresh) pelayar.

**Petua:** Jangan padam koma `,`, tanda petikan `"` atau kurungan `{ } [ ]`. Jika laman menjadi kosong selepas perubahan, kemungkinan besar ada simbol yang terpadam. Batalkan (Ctrl+Z) perubahan terakhir.

### Langkah 5 — Tukar gambar

1. Letakkan foto anda dalam folder `images/`, contohnya `images/kedai-saya.jpg`.
2. Cari nama fail gambar lama (contohnya `hero-nasi-lemak.svg`) dalam `config.js` dan `index.html` — gunakan Ctrl+F. Gambar dalam senarai (bilik, projek, produk) ditetapkan dalam `config.js`, manakala gambar utama halaman ditetapkan dalam `index.html` (`src="images/..."`).
3. Tukar laluan kepada fail baharu, contohnya `"images/kedai-saya.jpg"`, dan kemas kini teks alternatif (`alt` atau `imageAlt`) supaya ia menerangkan isi gambar.
4. Kecilkan saiz foto (lebar sekitar 1600px, bawah 300 KB) supaya laman laju dibuka.

### Langkah 6 — Sambungkan WhatsApp

1. Masukkan nombor WhatsApp sebenar dalam `business.whatsapp`, dalam format antarabangsa **tanpa** `+`, ruang atau sengkang. Contohnya, 012-345 6789 ditulis sebagai `60123456789`.
2. Tukar `demoMode: true` kepada `demoMode: false`.
3. Uji setiap butang WhatsApp dan borang dari telefon anda.

Selagi `demoMode` ialah `true`, semua butang WhatsApp, telefon, e-mel dan media sosial hanya menunjukkan notis demo. Tiada mesej dihantar. Ini melindungi anda daripada menerbitkan laman dengan nombor contoh.

### Langkah 7 — Terbitkan

**Penting:** memuat turun atau fork repositori **tidak** mencipta laman web langsung. Anda perlu memuat naik folder templat ke perkhidmatan hosting statik, contohnya:

- GitHub Pages: [deploy-github-pages.md](deploy-github-pages.md)
- Cloudflare Pages: [deploy-cloudflare-pages.md](deploy-cloudflare-pages.md)
- Hosting cPanel biasa: muat naik isi folder ke `public_html/`.

### Senarai semak sebelum terbit

- [ ] Nama, alamat, telefon dan e-mel adalah maklumat sebenar perniagaan anda.
- [ ] Semua harga dan waktu operasi betul.
- [ ] Testimoni, jika ada, adalah testimoni sebenar yang mendapat kebenaran pelanggan. Jika tiada, padam senarai tersebut.
- [ ] Gambar demo sudah diganti dengan gambar anda sendiri.
- [ ] `demoMode: false`, dan butang WhatsApp sudah diuji.
- [ ] Tajuk dan penerangan SEO (`seo`) sudah dikemas kini.

---

## English

This guide is for anyone with no programming experience. All you need is a computer, a web browser (Chrome, Edge, Firefox or Safari) and a text editor.

### Step 1 — Download

1. Open the repository page on GitHub.
2. Click the green **Code** button, then **Download ZIP**.
3. Extract the ZIP. On Windows, right-click → **Extract All**. On a Mac, double-click it.

### Step 2 — Choose a template

The `templates/` folder contains 10 templates. Copy the folder that best fits your business to another location, for example `Documents/my-site`. Copy the **whole folder**, not just `index.html`.

### Step 3 — Preview

Double-click `index.html`. The site opens in your browser. You don't need a server or to install anything.

### Step 4 — Edit your details in `config.js`

1. Open `config.js` in a text editor: Notepad (Windows), TextEdit (Mac, choose *Format → Make Plain Text*) or the free [VS Code](https://code.visualstudio.com/).
2. Change the text between quotation marks `"..."`.
3. Bilingual text looks like `{ ms: "Teks BM", en: "English text" }`. Update both.
4. Write prices as **numbers without "RM"**. For example, `price: 8.5` is shown as RM8.50.
5. Write times in 24-hour format: `"07:00"`, `"22:00"`. The site shows them as "7:00 AM" and "10:00 PM", or "7:00 pagi" and "10:00 malam" in BM.
6. Save the file and refresh the browser.

**Tip:** Don't delete commas `,`, quotes `"` or brackets `{ } [ ]`. If the page goes blank after an edit, a symbol was probably removed. Undo (Ctrl+Z) the last change.

### Step 5 — Replace images

1. Put your photos in the `images/` folder, for example `images/my-shop.jpg`.
2. Search for the old image's file name (for example `hero-nasi-lemak.svg`) in `config.js` and `index.html` with Ctrl+F. Images in lists (rooms, projects, products) are set in `config.js`. The page's main images are set in `index.html` (`src="images/..."`).
3. Change the path to your new file, for example `"images/my-shop.jpg"`, and update the alternative text (`alt` or `imageAlt`) so that it describes the picture.
4. Resize photos (about 1600px wide, under 300 KB) so the site loads quickly.

### Step 6 — Connect WhatsApp

1. Put your real WhatsApp number in `business.whatsapp`, in international format **without** `+`, spaces or dashes. For example, 012-345 6789 becomes `60123456789`.
2. Change `demoMode: true` to `demoMode: false`.
3. Test every WhatsApp button and form from your phone.

While `demoMode` is `true`, every WhatsApp, phone, email and social button only shows a demo notice, and nothing is sent. This stops you from publishing a site with example numbers.

### Step 7 — Publish

**Important:** downloading or forking the repository does **not** create a live website. You need to upload the template folder to a static hosting service, for example:

- GitHub Pages: [deploy-github-pages.md](deploy-github-pages.md)
- Cloudflare Pages: [deploy-cloudflare-pages.md](deploy-cloudflare-pages.md)
- Regular cPanel hosting: upload the folder's contents to `public_html/`.

### Checklist before publishing

- [ ] Name, address, phone and email are your business's real details.
- [ ] All prices and opening hours are correct.
- [ ] Any testimonials are real, and the customers have given permission. If you have none, delete the list.
- [ ] The demo images have been replaced with your own.
- [ ] `demoMode: false` is set, and the WhatsApp buttons have been tested.
- [ ] The SEO title and description (`seo`) have been updated.
