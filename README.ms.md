# Website Templates Malaysia

[English](README.md) · **Bahasa Melayu**

Sepuluh templat laman web statik, percuma dan dwibahasa (Bahasa Melayu / English) untuk PKS, peniaga kecil, pekerja bebas dan pelajar di Malaysia. Dibina dengan HTML, CSS dan JavaScript biasa — tiada rangka kerja, tiada langkah binaan dan tiada kebergantungan masa jalan.

Setiap templat:

- menyimpan semua kandungan dalam **satu fail tetapan**, `config.js`;
- mempunyai **penukar bahasa BM/EN** yang mengingati pilihan pelawat;
- menggunakan **harga RM**, format telefon Malaysia, waktu 12 jam tempatan dan negeri-negeri Malaysia;
- menukar borang pertanyaan kepada **mesej WhatsApp**, dengan **mod demo** selamat yang tidak menghantar apa-apa sehingga nombor sebenar dimasukkan;
- telah diuji pada lebar **360, 390, 768, 1024 dan 1440 px** untuk susun atur, kebolehcapaian, pautan dan bahasa (lihat [laporan ujian](docs/test-report.md));
- **boleh dibuka terus dari komputer** — klik dua kali `index.html`.

Fail `index.html` di akar repositori ialah halaman pameran dengan penapis kategori, tangkapan skrin, pautan pratonton dan panduan pemula.

> **Belum ada demo langsung diterbitkan.** Memuat turun atau fork repositori ini tidak mencipta laman web langsung. Untuk menerbitkannya, ikut [deploy-github-pages.md](docs/deploy-github-pages.md) atau [deploy-cloudflare-pages.md](docs/deploy-cloudflare-pages.md).

## Senarai templat

| Kod | Templat | Folder | Ciri utama |
|---|---|---|---|
| WTM-001 | Perniagaan Korporat | [`templates/01-corporate-business`](templates/01-corporate-business) | Perkhidmatan berharga, kelebihan, projek, testimoni ilustrasi |
| WTM-002 | Restoran & Kafe | [`templates/02-restaurant-cafe`](templates/02-restaurant-cafe) | Menu dengan penapis kategori, waktu operasi, borang tempahan meja |
| WTM-003 | Homestay & Penginapan | [`templates/03-homestay`](templates/03-homestay) | Bilik, kadar, peraturan rumah, anggaran harga mengikut tarikh |
| WTM-004 | Perkhidmatan Profesional | [`templates/04-professional-services`](templates/04-professional-services) | Jadual harga, kawasan liputan, proses, soalan lazim, borang sebut harga |
| WTM-005 | Portfolio Pekerja Bebas | [`templates/05-personal-portfolio`](templates/05-personal-portfolio) | Projek, kemahiran, perkhidmatan, garis masa pengalaman |
| WTM-006 | Halaman Produk | [`templates/06-product-landing`](templates/06-product-landing) | Pakej, kos pos, jumlah automatik, pesanan WhatsApp (tiada bayaran) |
| WTM-007 | Pusat Tuisyen | [`templates/07-tuition-centre`](templates/07-tuition-centre) | Program, jadual kelas, yuran, guru rekaan, pendaftaran |
| WTM-008 | Kontraktor & Ubah Suai | [`templates/08-contractor-renovation`](templates/08-contractor-renovation) | Kajian kes, garis masa proses, borang sebut harga terperinci |
| WTM-009 | Salon & Spa | [`templates/09-beauty-salon-spa`](templates/09-beauty-salon-spa) | Menu rawatan, galeri, borang temu janji |
| WTM-010 | Perniagaan Kecil & Mikro | [`templates/10-small-business`](templates/10-small-business) | Butang pesan setiap produk, pilihan penghantaran, notis tempahan ditutup |

Tangkapan skrin desktop dan mudah alih ada dalam [`docs/screenshots/`](docs/screenshots).

## Mula cepat (tanpa pengalaman pengaturcaraan)

1. Di GitHub, klik **Code → Download ZIP**, kemudian ekstrak fail tersebut.
2. Salin satu folder daripada `templates/`, contohnya `templates/02-restaurant-cafe`.
3. Klik dua kali `index.html` untuk melihat pratonton dalam pelayar.
4. Buka `config.js` dengan editor teks dan tukar nama perniagaan, harga, waktu dan teks. Teks dalam `{ ms: "...", en: "..." }` ialah Bahasa Melayu dan English.
5. Gantikan gambar dalam folder `images/` dengan foto anda sendiri.
6. Masukkan nombor WhatsApp sebenar (contoh `60123456789`) dalam `business.whatsapp`, kemudian tukar kepada `demoMode: false`.
7. Muat naik folder ke perkhidmatan hosting statik.

Panduan penuh langkah demi langkah dalam BM dan English: [docs/beginner-guide.md](docs/beginner-guide.md).

## Untuk pembangun

```bash
git clone https://github.com/hazimibakeri-dot/website-templates-malaysia.git
cd website-templates-malaysia
python3 -m http.server 8000      # kemudian buka http://localhost:8000
```

| Tugasan | Arahan |
|---|---|
| Jalankan semua ujian (statik + Chrome tanpa kepala) | `python3 tests/run_tests.py` |
| Semakan statik sahaja (tanpa pelayar) | `python3 tests/run_tests.py --static` |
| Salin teras kongsi ke setiap templat | `python3 scripts/sync_core.py` |
| Jana semula tangkapan skrin | `python3 scripts/screenshots.py` |
| Imbas rahsia dan data peribadi | `python3 scripts/secret_scan.py` |

Ujian memerlukan Python 3.9+ dan Chrome atau Chromium tempatan. Node.js dan pakej pip tidak diperlukan.

Dokumentasi teknikal lain (dalam bahasa Inggeris) ada dalam folder [`docs/`](docs). Senarainya ada dalam [README.md](README.md#documentation).

## Kejujuran kandungan

- Semua perniagaan, individu, nombor telefon (nombor sifar seperti `+60 3-0000 0000` dan `60120000000`), e-mel (`*.example`) dan alamat adalah **rekaan**.
- Testimoni dilabel sebagai ilustrasi, dan profil guru adalah rekaan.
- Templat kontraktor tidak memaparkan nombor lesen atau pensijilan. Templat kecantikan tidak membuat dakwaan perubatan.
- Templat produk **tidak memproses bayaran**. Ia hanya menyediakan mesej pesanan WhatsApp.
- Sebelum menerbitkan laman, gantikan kandungan demo dengan maklumat benar tentang perniagaan anda.

## Sumbangan, keselamatan dan lesen

- Sumbangan dialu-alukan. Lihat [CONTRIBUTING.md](CONTRIBUTING.md) dan [Kod Etika](CODE_OF_CONDUCT.md).
- Untuk melaporkan isu keselamatan, lihat [SECURITY.md](SECURITY.md).
- Dikeluarkan di bawah [Lesen MIT](LICENSE) © 2026 Kiyora Tech. Notis pihak ketiga ada dalam [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
