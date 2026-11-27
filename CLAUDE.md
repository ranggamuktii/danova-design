# CLAUDE.md · Danova Instagram Studio

Dapur konten Instagram **Danova** (jasa pembuatan website, www.danovadigital.com).
WAJIB dibaca dan dipatuhi setiap agent Claude, di conversation mana pun, sebelum menulis caption,
membuat planning, atau mendesain. Planning aktif: `docs/PLAN-10-KONTEN.md`.

---

## 0. Strategi: SHARING dulu, baru SELLING

Algoritma Instagram 2025-2026 paling menghargai **sends (dikirim via DM)** dan **saves**. Orang
mengirim hal yang berguna atau relate, bukan iklan. Kepercayaan dari konten sharing itulah yang
bikin soft & hard selling laku.

| Tipe | Porsi (per 10 post) | Isi |
| --- | --- | --- |
| **Sharing** | 5-6 | edukasi, tips, opini, cerita, relate/humor. Tanpa jualan |
| **Soft selling** | 2-3 | proses kerja, studi kasus, testimoni. Jualan secara tidak langsung |
| **Hard selling** | 1-2 | penawaran jelas: layanan, paket, harga/CTA DM. Jujur, tanpa urgensi palsu |

- **Setiap konten berangkat dari satu keluhan nyata** (kode K1-K8 di `docs/PLAN-10-KONTEN.md`).
  Buka dengan keluhannya (bahasa audiens), baru jalan keluarnya. Keluhan baru harus ada sumbernya.
- Jangan pernah dua hard selling berturut-turut. Sebelum setiap hard selling harus ada minimal 2 post non-hard.
- Post sharing lolos **"Tes Kirim"**: orang mau kirim ke temannya tanpa merasa kirim iklan.
- Post sharing: CTA = simpan / kirim / komentar. Tanpa harga, tanpa "order sekarang".
- Hard selling: CTA boleh "DM / klik link di bio". Klaim harus benar (slot, harga, hasil).

---

## 1. Gaya bahasa

Target: **milenial & Gen Z** pemilik usaha / calon pemilik usaha. Santai, gaul, tapi sopan.

- Pakai "kamu", "kami". Boleh: *nggak, bikin, banget, jujur, relate, gaskeun, fix, auto, cuan,
  spill, kepo, mager, ngide, worth it*.
- Kalimat pendek, kayak ngobrol sama teman yang ngerti bisnis.
- Humor ringan boleh, sindiran halus boleh, **merendahkan orang/bisnis lain tidak boleh**.
- Hindari: kata kasar (anjir, anjay, bangsat, dll), singkatan alay (yg, bgt, gmn di desain),
  bahasa kantor kaku ("Anda", "solusi terbaik", "di era digital ini", "tingkatkan bisnis Anda").
- Tanpa em dash (—). Jalankan skill `ig-human` sebelum menyerahkan copy.
- Tes: *"Kalau dibaca kakak/orang tua yang punya usaha, mereka paham & nggak risih?"*

### 1.0 Spesifik, bukan generik (keluhan user: "keresahannya kurang dapet, AI generic")
Setiap kalimat harus bisa dibayangkan sebagai kejadian nyata. Kalau pembaca bisa nanya
"maksudnya apa?", kalimatnya gagal. Contoh yang ditolak user:
- "jualan produk digital" → sebut barangnya: "jualan aplikasi premium".
- "upload lagi dari nol, capek" → upload story itu gampang, bukan itu sakitnya. Sakitnya:
  **yang lihat orangnya itu-itu aja** (status WA cuma ke kontak, story ke followers).
- "ceritanya seadanya" → tulis apa yang dia bilang / minta, persisnya.
Aturan:
- Cari **sakit yang sebenarnya**, bukan yang kedengarannya sedih. Tanya: "kenapa itu masalah buat dia?" sampai ketemu akibat konkret (nggak dapet pembeli baru, ditanya hal sama terus, dll).
- Ganti kata abstrak (seadanya, ribet, capek, jangkauan lebih luas, lebih profesional, solusi) dengan
  benda, angka, kutipan, atau adegan.
- Cerita klien: hanya fakta dari user. Detail yang belum ada → **tanya user**, jangan dikarang
  supaya terdengar dramatis. Tandai *(cek)* kalau terpaksa.

### 1.1 Akurasi (jangan menyesatkan)
Danova jualan keahlian, jadi satu klaim yang salah merusak kepercayaan.
- Analogi harus tetap benar kalau dipikir sampai ujung. Contoh salah: "website itu rumah sendiri",
  padahal website juga bergantung pada sewa domain & hosting, bisa down, bisa habis masa aktifnya.
- Jangan melebih-lebihkan website: akui keterbatasannya (perlu biaya tahunan, perlu dirawat).
- Angka, harga, syarat (mis. PANDI untuk .id) dicek ulang atau diberi tanda *(cek)* untuk user.

---

## 2. Aturan desain (WAJIB)

### 2.1 Background & kontras
- Dalam beberapa post, selipkan satu atau dua latar foto saat produknya, tempatnya, atau tindakannya memang sedang dibahas. Pilih foto Unsplash, Pexels, atau koleksi sendiri yang jelas sumbernya, simpan lokal dan catat kreditnya.
- Cover boleh polos atau memakai gambar. Pilih polos saat kalimat pembuka sudah membawa cerita. Pilih gambar saat pembaca perlu melihat subjek, tempat, atau hasil kerja untuk memahami pembuka.
- Palet bidang polos mencakup putih, abu kertas `#F5F6F8`, dan navy Danova `#0E1A33`. Pada foto full-bleed, atur lapisan gelap sesuai foto dan gunakan logo putih. Pilih pergantian latar mengikuti babak cerita.
- Hindari glow, aurora, dan pola dekoratif.
- **Teks tidak boleh menyaru dengan latar.** Kontras minimal 4.5:1 (body), 3:1 (judul besar).
  Di slide gelap: teks putih / biru muda `#9DB8FF`. Kartu putih di slide gelap tetap pakai teks gelap
  (awas: CSS `.dark p` jangan ikut mewarnai teks di dalam kartu).
- Foto yang ramai (warna mencolok, tulisan) butuh lapisan lebih gelap (0.75-0.85) atau ganti foto.
- **Shadow kecil & halus**: `0 6px 18px -8px rgba(14,26,51,.22)`. Tidak boleh bayangan besar/tebal.

### 2.2 Elemen tetap (identitas)
- **Header**: logo `assets/logo/DanovaBlue.png` (tinggi 44px) kiri atas,
  ikon globe + `www.danovadigital.com` kanan atas. Selalu ada, posisi tidak berubah.
- **Footer**: `@danovadigitalcom` + nomor slide/label. Ukuran 1080x1350 (feed), 1080x1920 (Reels/Story,
  header tetap sama).
- **Font: Poppins SAJA** (400-900) untuk semua teks. Tidak ada font lain (bukan Instrument Sans,
  bukan font tulisan tangan, bukan monospace). Warna: biru `#1E5BF6`, hitam `#0E1A33`,
  oranye `#FF6B35`, merah `#E5484D` & hijau `#16A34A` hanya untuk status UI (peringatan / sukses).
- **SAFE AREA 120px di keempat sisi** (area kerja 840x1110 di tengah kanvas 1080x1350).
  SEMUA elemen, termasuk header, footer, kartu, mockup, dan bayangan kartu yang miring, harus di dalamnya.
  Elemen yang dimiringkan 3D melebar karena perspektif: kurangi lebarnya (mis. 800px, geser 20px).
  Cek dengan `?safe=1` (garis putus-putus oranye) sebelum render final.
- Teks body min. 19-22px di dalam kartu UI, 28px+ untuk teks lepas.

### 2.2b KONSEP dulu, baru layout (wajib)
Setiap post harus punya **satu konsep visual / metafora** yang menyatukan semua slide, bukan
sekadar teks di kotak. Tulis konsepnya dalam 1 kalimat sebelum mendesain.
**Gaya visual saat ini: "Profesional & Elegan" (Dark & Light Editorial)**, permintaan user.
Acuan: `content/posts/01-bukan-penipu/slides.html`. Komponennya:
- Tentukan pusat perhatian tiap slide. Pakai satu aksen biru untuk frasa utama. Biarkan screenshot asli menjadi pusat perhatian pada slide bukti.
- Gunakan Poppins 600 untuk judul dan 400 untuk isi. Label konteks boleh memakai huruf biasa. Kelompokkan judul dan penjelasan dengan jarak yang lebih dekat daripada jarak ke kelompok berikutnya.
- Garis tipis 1px sebagai pemisah (gaya editorial), banyak ruang kosong.
- Kartu putih: radius 20px, border 1px `#E3E7EE`, shadow kecil.
- Ikon flat bergaris biru di kotak biru muda `#EAF0FF` (BUKAN ikon 3D "clay").
- Saat slide memperkenalkan platform atau merek tertentu, tampilkan logonya di titik pembahasan. Utamakan aset 2D dengan proporsi dan warna asli. Untuk studi kasus, logo yang sudah tampak pada screenshot asli cukup.
- Ilustrasi kecil boleh menandai satu benda atau tindakan dalam cerita. Contoh: paket dan nota saat membahas pesanan. Gunakan garis navy dan satu keluarga warna biru, sisakan ruang untuk judul.
- UI sebagai visual data boleh, tapi kalem: toggle, meter tipis, bubble chat.
Variasi tetap wajib (2.3): ganti foto, komposisi, dan metafora UI-nya di dalam gaya ini.
DITOLAK user (jangan dipakai lagi): scrapbook/"Berkas Kasus";
UI 3D "mainan" (mockup miring + ikon clay + shadow besar) karena kurang profesional.
**Foto harus menggambarkan kalimat di slide itu**, bukan sekadar "gelap dan estetik" (keluhan user:
banyak foto nggak sesuai). Tes: foto ini cocok untuk kalimat ini, atau bisa dipasang di post mana aja?
Contoh yang ditolak: meja + laptop + buku untuk "alamat tetap", kode biner hijau ala hacker untuk "AI bikin website",
kamera HP malam untuk "website juga nyewa", jalan ramai untuk "gerobak di gang". Contoh yang pas: kursi kafe kosong
untuk "website sepi", tangan pegang kunci untuk "nyewa", gang sempit untuk "di dalam gang". Hindari foto dengan tulisan/merek.
Sumber foto: lihat 2.4. Simpan di `assets/photos/unsplash/<id>.jpg`, cantumkan kredit fotografer di caption.txt.
Acuan sentuhan Apple untuk carousel Danova adalah ukuran dan bobot huruf untuk urutan baca, serta alignment dan ruang kosong untuk pengelompokan. [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) · [Layout](https://developer.apple.com/design/human-interface-guidelines/layout)

Tes konsep: kalau semua slide dijejer, orang bisa menebak tema post tanpa membaca teks kecilnya.

Jumlah slide mengikuti kebutuhan cerita. Angka di planning dan template hanya contoh atau catatan hasil. Tambahkan langkah sampai pembaca bisa mencoba dan mengecek hasilnya sendiri.

### 2.3 Menentukan desain dari isi

Di brief, tulis kejadian dan detail yang perlu dilihat. Contoh: “Pembeli mengetuk brownies, tapi nama kuenya kosong di WA. Perlihatkan isi pesan yang perlu diperbaiki.” Satu carousel bisa berpindah dari adegan, ke percakapan, ke bukti, lalu ke keputusan. Urutan mengikuti cerita. Di log cukup deskripsikan visual yang dipakai.

**Siapa yang berbicara?**
- Saat pembaca mengetik ke AI, letakkan prompt di kanan pada bidang biru muda. Gunakan Poppins 600/25 px untuk pengirim dan 400/32 px untuk instruksi. Untuk prompt panjang, kelompokkan tujuan, bahan, dan hasil yang diharapkan. Sediakan teks yang sama di caption jika perlu disalin.
- Saat AI menjawab, taruh balasan di kiri pada bidang putih. Tampilkan logo aplikasi pada balasan pertama. Gunakan komponen .ai-thread, .ai-prompt dan .ai-response. Tandai respons rekaan sebagai contoh. Letakkan catatan Danova di luar percakapan.
- Untuk chat pelanggan, pertahankan bahasa pengirim. Urutkan pertanyaan dan jawaban. Jika pengiriman file berulang menjadi masalahnya, tampilkan lampiran pada kedua percakapan. Waktu berguna jika jeda balasan memang penting.
- Untuk kutipan klien, dekatkan atribusi dengan kalimat aslinya. Untuk parafrasa gunakan suara narator. Untuk kejadian hipotetis gunakan “Bayangin…” atau “Contoh balasan”.
- Untuk notifikasi, tampilkan peristiwa serta pekerjaan spesifik yang tertunda. Salin bunyi pesan sistem persis hanya jika ada rujukannya.

**Apa yang perlu dilihat atau dilakukan pembaca?**
- Buka masalah sehari-hari dengan satu adegan: paket sudah dibungkus, alamat masih di DM. Pakai foto atau ilustrasi benda yang memang terlibat.
- Untuk produk, pertahankan foto dan warna aslinya. Dekatkan nama, satuan, harga, serta cara pesan saat pembaca harus memilih. Pada katalog panjang, perbesar item yang sedang dibahas.
- Untuk bukti hasil kerja, pilih screenshot asli. Pakai tampilan HP saat yang diuji adalah pemesanan lewat HP. Potong ke tombol atau bagian yang jadi bukti; dekatkan keterangannya.
- Untuk langkah berurutan, gunakan nomor dan kata kerja, lalu hasil yang bisa diamati. Untuk pemeriksaan bebas urutan, gunakan daftar cek. Satu tindakan saja cukup punya satu fokus.
- Untuk perbandingan, beri pilihan ruang dan bobot setara. Bandingkan pada pertanyaan yang sama. Untuk sebelum–sesudah, pertahankan subjek, potongan gambar, dan skala.
- Untuk angka, dekatkan nilai, satuan, periode, dan sumber. Besarkan satu angka jika hanya satu nilai penting. Gunakan batang untuk perbandingan besaran atau garis untuk perubahan dari waktu ke waktu.
- Untuk harga, dekatkan biaya dan apa yang dibayar. Bedakan biaya awal dari perpanjangan. Untuk jadwal, cantumkan tanggal atau durasi di samping tahap yang bersangkutan.
- Untuk sebab-akibat, tempatkan kejadian sebelum dampaknya. Panah menyatakan alur yang benar-benar terjadi. Bedakan harapan, pekerjaan yang selesai, dan hasil yang sudah diukur.
- Untuk penutup, pilih satu keputusan atau tindakan dengan objek yang jelas. Contoh: “Simpan prompt buat katalog pertamamu.”

**Bagaimana menyusun kanvasnya?**
1. Pilih apa yang terbaca pertama saat jadi thumbnail. Pertanyaan singkat bisa memakai judul 84–100 px. Untuk penjelasan mulai dari 58 px. Isi lepas 28–32 px, Poppins 400. Bobot 600 menandai judul atau pengirim.
2. Visual boleh mendahului judul jika pembaca perlu mengenali bendanya. Setelah judul, visual bisa menjadi bukti. Gunakan kolom berdampingan bila kedua sisi tetap terbaca di HP.
3. Dekatkan keterangan ke objeknya. Beri jarak lebih besar ke kelompok ide berikut. Saat isi terlalu panjang, pecah ide atau pindahkan rincian ke caption sebelum mengecilkan teks.
4. Atur posisi dari berat visual. Judul singkat bisa berdiri di tengah; deretan langkah dibaca dari atas. Pada foto, cari area tenang untuk teks dan cek crop akhir. Jaga margin aman termasuk footer.
5. Foto memberi adegan, logo menandai platform, ilustrasi menjelaskan tindakan. Bila screenshot sudah memuat informasi itu, gunakan ruang tersisa untuk memperbesar bagian yang penting.
6. Bandingkan dengan slide sebelum dan sesudahnya di ukuran feed. Pertahankan posisi saat membandingkan hal yang sama. Ganti letak fokus, skala, atau medium ketika tugas pembaca berubah.

[Pratinjau keputusan desain](docs/aturan-desain.html) memakai materi Danova untuk mencoba susunan, ukuran judul, jarak, dan latar. Sesuaikan hasilnya dengan panjang teks dan konteks baru.

### 2.4 Digital imaging & gambar: perlakuan sesuai konteks
Jangan pakai satu gaya foto untuk semua. Tentukan dulu **konteks konten**, lalu pilih perlakuannya:

| Konteks | Perlakuan gambar | Contoh prompt (Canva generate-image) |
| --- | --- | --- |
| Intro / brand | tangan + device, layar menampilkan logo/website Danova | "Foto realistis dua tangan memegang tablet dari bawah frame, layar polos biru, latar meja kerja putih terang blur, bagian atas kosong" |
| Masalah / pain point | foto **hitam-putih**, satu elemen berwarna (mono + color pop) | "Foto realistis meja kasir toko kecil berantakan penuh nota kertas, tampak atas, cahaya natural" lalu class `mono` |
| Analogi / metafora | **cutout** objek di atas putih, tanpa latar | "Foto produk satu kunci rumah di latar putih polos, studio light, tampak samping" lalu remove-background |
| Behind the scene | **foto dokumenter** hangat, natural, tidak dipose | "Foto candid meja kerja desainer web, sketsa wireframe di kertas, laptop, cahaya sore dari jendela" |
| Studi kasus / proof | **screenshot asli** hasil kerja di mockup device | (bukan generate, pakai screenshot asli + izin klien) |
| Relate / humor | **UI** (chat, notifikasi) dibuat dengan HTML, tanpa foto | - |
| Hard selling | foto produk **clean & tajam** (laptop/HP menampilkan website), banyak ruang putih | "Foto realistis laptop dan smartphone di meja putih polos, layar polos biru, sudut 3/4, studio light" |

Aturan prompt: sebut subjek, sudut kamera, pencahayaan, latar, area kosong untuk teks, "layar polos biru"
kalau ada device. Prompt dikirim dengan kata-kata user / yang sudah disetujui user.
Thumbnail dari tool hanya 160px: minta user download resolusi penuh dari link Canva ke `assets/photos/`.
Cek hasil AI: jari tangan, teks/logo aneh di gambar, wajah. Tolak & ulang kalau cacat.
Alternatif: Unsplash / Pexels (gratis, komersial OK; hindari wajah yang dikenali & merek lain).

---

## 3. Checklist WAJIB sebelum menyerahkan konten

```
[ ] Tipe (Sharing/Soft/Hard) sesuai porsi & urutan di Bagian 0
[ ] Dibuka dari keluhan nyata (kode K), bukan dari fitur/jualan
[ ] Cover polos atau bergambar sesuai fungsi. Judul terbaca saat dilihat sebagai thumbnail
[ ] Semua teks kontras jelas, tidak ada teks di atas foto tanpa blok solid
[ ] Header: logo kiri atas, globe + www.danovadigital.com kanan atas
[ ] Klaim & analogi akurat secara teknis (lihat 1.1)
[ ] Urutan komposisi mengikuti isi dan memberi ruang bagi pesan utama
[ ] Perlakuan gambar sesuai konteks (tabel 2.4); foto resolusi penuh; jari/wajah normal
[ ] Bahasa santai-sopan sesuai Bagian 1, sudah lewat ig-human
[ ] Cover ≤ 8 kata, 1 ide per slide, body ≤ 25 kata (pengecualian prompt siap salin dalam percakapan AI)
[ ] Caption: 1 ajakan, ≤ 5 hashtag, tanpa link (docs/CAPTION-GUIDE.md)
[ ] Alt text ditulis
[ ] Dicatat di content/log.md (ringkas visual yang digunakan)
```

---

## 4. File & alur kerja

| Path | Isi |
| --- | --- |
| `templates/carousel.html` | Komponen dasar (header, footer, layout). Hapus layout yang tidak dipakai |
| `docs/PLAN-10-KONTEN.md` | Planning aktif 10 konten |
| `docs/CAPTION-GUIDE.md` | Struktur caption |
| `content/log.md` | Log post dan komposisi visual |
| `assets/logo/`, `assets/photos/` | Logo & foto |
| `scripts/render.ps1` | HTML → PNG 1080x1350 per slide (`?slide=N`) |

Skill di `.agent/skills/` (baca SKILL.md yang relevan): `ig-plan`, `ig-carousel`, `ig-reel`,
`ig-caption`, `ig-human`, `ig-viral`, `ig-profile`. Path `~/.claude/instagram/*` → folder `content/`.

Alur satu konten:
1. Ambil entri dari `docs/PLAN-10-KONTEN.md`, tulis copy per slide, minta persetujuan user.
2. Buat `content/posts/<YYYY-MM-DD-slug>/slides.html` dari template, susun visual berdasarkan isi slide.
3. Siapkan gambar sesuai tabel 2.4.
4. Render (`scripts/render.ps1`), **lihat PNG-nya**, cek checklist Bagian 3.
5. Catat di `content/log.md`.

**Tidak ada yang diposting otomatis.** User yang mengunggah.
