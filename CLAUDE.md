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

### 1.1 Akurasi (jangan menyesatkan)
Danova jualan keahlian, jadi satu klaim yang salah merusak kepercayaan.
- Analogi harus tetap benar kalau dipikir sampai ujung. Contoh salah: "website itu rumah sendiri",
  padahal website juga bergantung pada sewa domain & hosting, bisa down, bisa habis masa aktifnya.
- Jangan melebih-lebihkan website: akui keterbatasannya (perlu biaya tahunan, perlu dirawat).
- Angka, harga, syarat (mis. PANDI untuk .id) dicek ulang atau diberi tanda *(cek)* untuk user.

---

## 2. Aturan desain (WAJIB)

### 2.1 Background & kontras
- **Dua jenis background saja** (putih polos saja terasa kurang profesional, kata user):
  1. **Putih polos `#FFFFFF`**.
  2. **Foto gelap full-bleed** (Unsplash/Pexels/foto asli) + **lapisan gelap solid**
     `rgba(8,12,22, 0.35-0.85)`, cukup gelap sampai teks putih terbaca jelas. Logo pakai `DanovaWhite.png`.
  Dalam satu carousel **selang-seling** (mis. gelap, putih, putih, gelap, putih, gelap). Cover sebaiknya foto gelap.
  Tetap DILARANG: gradient terang/glow/aurora, polkadot/dot-grid, pattern.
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
- Foto gelap Unsplash full-bleed + lapisan gelap (lihat 2.1) di cover & beberapa slide.
- Tipografi Poppins kalem: judul 600 (bukan 800-900), letter-spacing -0.025em; label UPPERCASE 27px semibold (0.1em),
  TANPA garis/strip di depannya, jangan lebih kecil dari 26px; body 400.
- Garis tipis 1px sebagai pemisah (gaya editorial), banyak ruang kosong.
- Kartu putih: radius 20px, border 1px `#E3E7EE`, shadow kecil.
- Ikon flat bergaris biru di kotak biru muda `#EAF0FF` (BUKAN ikon 3D "clay").
- UI sebagai visual data boleh, tapi kalem: toggle, meter tipis, bubble chat.
Variasi tetap wajib (2.3): ganti foto, komposisi, dan metafora UI-nya di dalam gaya ini.
DITOLAK user (jangan dipakai lagi): teks rapi polos tanpa visual; scrapbook/"Berkas Kasus";
UI 3D "mainan" (mockup miring + ikon clay + shadow besar) karena kurang profesional; putih polos di semua slide.
Sumber foto: lihat 2.4. Simpan di `assets/photos/unsplash/<id>.jpg`, cantumkan kredit fotografer di caption.txt.
Tes konsep: kalau semua slide dijejer, orang bisa menebak tema post tanpa membaca teks kecilnya.

### 2.3 VARIASI (wajib, ini yang paling sering dilanggar)
Header & warna sama, **cara desainnya harus beda-beda**. Setiap post memilih SATU
"design treatment" dari daftar di bawah, dan **tidak boleh sama dengan 2 post sebelumnya**
(cek kolom treatment di `content/log.md`).

| Kode | Treatment | Cocok untuk |
| --- | --- | --- |
| T1 | **Big Type** - tipografi raksasa, tanpa gambar | opini, statement, hook kuat |
| T2 | **Hands + Device** - foto tangan pegang HP/tablet, layar diisi konten | intro, before-after, demo |
| T3 | **Cutout** - objek tanpa background di atas putih (kunci, struk, kalkulator), shadow tipis | analogi, metafora |
| T4 | **Split Photo** - layar dibagi 2: foto kiri/atas, blok teks solid kanan/bawah | studi kasus, cerita |
| T5 | **UI Annotated** - screenshot/mockup website + panah & label callout | tutorial, checklist, audit |
| T6 | **Editorial List** - daftar bernomor dengan garis tebal, gaya majalah | tips, listicle |
| T7 | **Chat / UI Meme** - bubble WhatsApp/DM, notifikasi, tampilan form | relate, humor, POV |
| T8 | **Color Block** - setengah kanvas blok biru/hitam solid, teks putih | hard selling, pengumuman |
| T9 | **Table / Comparison** - tabel bersih atau 2 kolom vs | perbandingan |
| T12 | **Story Panel** - tiap slide satu "babak" (label BAB 1, 2...), kutipan besar, foto adegan yang berubah dari awal ke akhir (mis. gelap → terang) | cerita klien |
| T11 | **Documentary Photo** - foto suasana kerja nyata, full-bleed di dalam frame, caption di blok putih | behind the scene |

Dalam satu carousel boleh campur treatment, tapi cover-nya harus beda dari cover 2 post sebelumnya.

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
[ ] Background putih polos, tanpa gradient/glow/polkadot
[ ] Semua teks kontras jelas, tidak ada teks di atas foto tanpa blok solid
[ ] Header: logo kiri atas, globe + www.danovadigital.com kanan atas
[ ] Klaim & analogi akurat secara teknis (lihat 1.1)
[ ] Treatment (T1-T9, T11, T12) berbeda dari 2 post sebelumnya
[ ] Perlakuan gambar sesuai konteks (tabel 2.4); foto resolusi penuh; jari/wajah normal
[ ] Bahasa santai-sopan sesuai Bagian 1, sudah lewat ig-human
[ ] Cover ≤ 8 kata, 1 ide per slide, body ≤ 25 kata
[ ] Caption: 1 ajakan, ≤ 5 hashtag, tanpa link (docs/CAPTION-GUIDE.md)
[ ] Alt text ditulis
[ ] Dicatat di content/log.md (termasuk kode treatment)
```

---

## 4. File & alur kerja

| Path | Isi |
| --- | --- |
| `templates/carousel.html` | Komponen dasar (header, footer, layout). Hapus layout yang tidak dipakai |
| `docs/PLAN-10-KONTEN.md` | Planning aktif 10 konten |
| `docs/CAPTION-GUIDE.md` | Struktur caption |
| `content/log.md` | Log post + treatment |
| `assets/logo/`, `assets/photos/` | Logo & foto |
| `scripts/render.ps1` | HTML → PNG 1080x1350 per slide (`?slide=N`) |

Skill di `.agent/skills/` (baca SKILL.md yang relevan): `ig-plan`, `ig-carousel`, `ig-reel`,
`ig-caption`, `ig-human`, `ig-viral`, `ig-profile`. Path `~/.claude/instagram/*` → folder `content/`.

Alur satu konten:
1. Ambil entri dari `docs/PLAN-10-KONTEN.md`, tulis copy per slide, minta persetujuan user.
2. Buat `content/posts/<YYYY-MM-DD-slug>/slides.html` dari template, terapkan treatment yang ditentukan.
3. Siapkan gambar sesuai tabel 2.4.
4. Render (`scripts/render.ps1`), **lihat PNG-nya**, cek checklist Bagian 3.
5. Catat di `content/log.md`.

**Tidak ada yang diposting otomatis.** User yang mengunggah.
