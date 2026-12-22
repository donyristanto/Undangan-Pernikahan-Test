# Undangan Pernikahan Jawa

Undangan pernikahan bernuansa Jawa dengan Vite, TypeScript, HTML, dan CSS. Buka sampul untuk membaca salam, lalu gulir atau pilih **Kedua Mempelai** untuk melihat kedua profil.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru dan npm. Dari direktori proyek, jalankan

```sh
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal. Setelah dependensi terpasang, cukup jalankan `npm run dev` untuk sesi berikutnya.

Untuk memeriksa TypeScript dan membuat versi produksi di `dist/`, jalankan `npm run build`. Gunakan `npm run preview` untuk melihat hasilnya.

## Mengganti data mempelai

Edit [src/config.ts](src/config.ts) dan simpan perubahan.

| Properti | Isi |
| --- | --- |
| `groom` | Nama mempelai pria |
| `bride` | Nama mempelai wanita |
| `profiles.groom.photo` dan `profiles.bride.photo` | Jalur foto masing-masing mempelai |
| `profiles.groom.family` dan `profiles.bride.family` | Kalimat keterangan keluarga. Biarkan kosong untuk menyembunyikan baris ini. |

Simpan foto potret dengan rasio 3:4 di `public/`. Untuk file `public/anif.webp`, isi `profiles.groom.photo` dengan `'/anif.webp'`. Tiap profil memakai ilustrasi sementara dari [public/pengantin.webp](public/pengantin.webp) jika foto kosong atau gagal dimuat.

Salam dan monogram AAN ada di [index.html](index.html). [src/main.ts](src/main.ts) mengisi profil dan menangani tombol buka. [src/style.css](src/style.css) mengatur tampilan serta animasi sesuai preferensi pengurangan gerakan.

Untuk mengganti ilustrasi, timpa [public/joglo.webp](public/joglo.webp) dengan gambar WebP berasio 3:2. Gunakan gambar dengan ruang kosong di tengah atas agar teks mudah dibaca.

## Jadwal, lokasi, dan hitung mundur

Edit bagian `wedding.event` di [src/config.ts](src/config.ts). Kosongkan nilai yang belum ditentukan dengan `''`.

| Properti | Format |
| --- | --- |
| `date` | Tanggal acara dalam format `YYYY-MM-DD` |
| `startTime` | Waktu utama dan target hitung mundur dalam format `HH:mm` WIB |
| `akad` | Jam akad terpisah jika tersedia, dalam format `HH:mm` WIB |
| `reception` | Jam resepsi terpisah jika tersedia, dalam format `HH:mm` WIB |
| `venue` dan `address` | Nama tempat dan alamat lengkap untuk tampilan dan tombol **Lihat Lokasi** |

[src/event.ts](src/event.ts) menampilkan tanggal dan waktu utama dalam zona Asia/Jakarta (WIB). Hitung mundur menunggu hingga `date` dan `startTime` valid, lalu berhenti saat waktu utama tiba. Kolom jadwal terpisah hanya muncul jika jam akad atau resepsi sudah diisi dan tidak mengubah target hitung mundur.

## Musik, RSVP, dan buku ucapan

Musik mulai saat tamu menekan **Buka Undangan** dan otomatis berulang setiap kali selesai. Gunakan tombol di kanan atas untuk menjeda, melanjutkan, atau mencoba lagi jika terjadi kesalahan. Untuk mengganti lagu, ganti berkas `public/audio/dayasmara.m4a` dan sesuaikan judul, artis, serta jalur berkas di `wedding.music` pada [src/config.ts](src/config.ts).

Untuk demo, isi nama, pilih **Hadir** atau **Tidak hadir**, lalu tekan **Simpan RSVP**. Buka **Daftar RSVP · Demo pemilik** di bawah formulir. Setiap konfirmasi menambah satu baris. Daftar ini hanya simulasi dan bisa dilihat oleh siapa pun yang memakai profil browser yang sama.

[src/guests.ts](src/guests.ts) menyimpan RSVP di `localStorage` dengan kunci `undangan.aan.rsvp.v1`. [src/guestbook.ts](src/guestbook.ts) menyimpan nama, ucapan, dan kode penulis di `undangan.aan.guestbook.v1`. Kedua formulir hanya memakai penyimpanan lokal. Gunakan profil browser, perangkat, dan alamat situs yang sama, termasuk port, untuk membuka kembali data. Menghapus data situs akan menghapus kedua daftar.

Untuk mencoba buku ucapan, simpan satu ucapan lalu pilih nama bertanda **Anda**. Buka **Kode penulis** dan catat kodenya. Pilih **Ganti ke penulis baru** untuk mencoba penulis lain, termasuk dengan nama yang sama. Nama yang berbeda otomatis mendapat kode baru. Untuk kembali, masukkan kode sebelumnya di browser yang sama.

Dalam mode **Tamu**, hanya ucapan dengan kode aktif yang dapat dibuka. **Demo pemilik** mengizinkan semua nama dibuka satu per satu dan otomatis berakhir saat halaman dimuat ulang. Siapa pun dapat mengaktifkannya. Ini hanya simulasi tampilan dengan data teks biasa. Jangan gunakan untuk data pribadi.

## Cerita dan galeri

Teks **Cerita Kami** ada di bagian `#cerita` pada [index.html](index.html). Untuk memasang foto, buat folder `public/galeri/` dan simpan berkas foto di sana. Edit daftar `wedding.gallery` dalam [src/config.ts](src/config.ts). Contoh satu entri untuk berkas `public/galeri/foto-01.webp`

```ts
{ src: '/galeri/foto-01.webp', alt: 'Anif dan Anin' },
```

Sesuaikan `alt` dengan isi foto. Tambah, hapus, atau pindahkan entri untuk mengatur jumlah dan urutan foto. Di desktop, urutannya dari atas ke bawah lalu ke kolom berikutnya. Di HP, geser ke samping atau gunakan tombol panah. Foto asli tampil utuh mengikuti proporsinya.

[src/gallery.ts](src/gallery.ts) menampilkan ilustrasi jika `src` kosong atau gambar gagal dimuat. Keterangan sementara hilang saat semua foto tersedia. Daftar kosong `[]` menyembunyikan galeri.

<details>
<summary>Prompt ilustrasi sementara dari ImageGen bawaan untuk public/galeri-ilustrasi.webp</summary>

Make a perfectly square sheet of FOUR separate antique watercolor illustrations for an elegant Javanese wedding album. A precise 2 by 2 grid with four equal square panels meeting at the exact midpoints, edge to edge with no borders, no lines, gutters, margins or separators. No text, no numbers, no people, no faces or hands. Soft painterly detail and fine confident ink lines on warm textured ivory paper, botanical illustration quality, with a palette of deep wine red, warm cream, sage and antique gold. Keep the key subjects centered in their individual quarters. Top left panel: a cascade of white jasmine buds and ivory bridal jasmine strands with tiny dark red rosebuds draped over a rich burgundy velvet traditional Javanese gold-embroidered bridal garment seen in close-up, no human body. Top right panel: a wide distant romantic landscape of misty wooded hills and rice fields in East Java, a low terracotta roof wooden joglo nestled among tropical trees, blush sky above. Bottom left panel: two simple intertwined gold wedding bands lying together on elegant ivory and ochre hand-drawn kawung batik cloth with a few white jasmine flowers. Bottom right panel: delicate crimson and pink orchids and green leaves framing a carved teak Javanese gebyok door in warm dappled light. Fill the entire square with four distinct paintings of equal size.

</details>

<details>
<summary>Prompt ilustrasi wayang dari ImageGen bawaan untuk public/wayang.webp</summary>

A single traditional Javanese wayang kulit wedding vignette, an exquisite small antique engraved print on perfectly pure white. Landscape 3:2 composition. Two full-length, slender stylized Indonesian leather shadow puppets from Central Java, a noble male groom on the left and a female bride on the right, gracefully leaning inward and facing each other, heads slightly bowed. True flat wayang kulit anatomy, elongated delicate arms, narrow white faces in profile with long fine pointed noses, almond eyes, black hair in elaborate carved hair buns, gold headdresses, intricately perforated patterned batik sarongs, the delicate thin traditional control rods. A low sinuous line of hand-drawn stylized Javanese cloud and leaf scrollwork beneath their feet and a few small elegant curling stems either side. Limited print palette of deep burgundy and antique ochre gold with dark brown outlines and fine white negative space. Crisp intricate two-dimensional fine lines. Isolate the entire artwork on solid white with small margins, nothing cropped. No shadows, no texture on background, no gradients, no frame, no lettering or words, no paper mockup.

</details>

<details>
<summary>Prompt ilustrasi contoh dari ImageGen bawaan</summary>

Wide landscape 3:2 full bleed fine watercolor illustration for a Javanese wedding invitation background. Centered front view of a traditional timber Joglo with burgundy tiled peaked roof, warm glowing amber lanterns and a few stone steps, occupying the bottom center 37% of the width. The roof peak is 64% down the canvas. Rich maroon flowering trees and sage banana leaves frame both sides, pale blush orchids and deep red peonies in the lower corners, delicate branches reaching into the upper corners. Two small pink butterflies off-center. Pale misty trees in the distance. Keep the upper middle 55% airy and empty, warm ivory paper with faint blush clouds for future lettering. Romantic, refined botanical detail, antique hand-painted stationery with fine ink lines. No people, text, letters, borders, UI or watermark.

</details>

<details>
<summary>Prompt ilustrasi profil dari ImageGen bawaan</summary>

Make a matched pair of watercolor wedding illustrations for two separate portrait placeholders on a Javanese wedding invitation. Landscape 3:2 canvas. Two independent equal portrait areas side by side, edge to edge NO borders, lettering, text or divider. The center of the man is at exactly 25% of the full canvas width, the center of the woman is at 75%. Each subject is framed from mid torso up with headroom. On the LEFT a single young adult Javanese groom in a traditional dark fine brown and gold batik blangkon headdress and deep burgundy velvet beskap wedding jacket with delicate traditional gold embroidery, ivory jasmine garland. His shoulders and head in back three-quarter view, turned toward the right. On the RIGHT a single young adult Javanese bride in matching burgundy velvet gold-embroidered traditional kebaya, elegant black low bridal bun with cascades of white jasmine flowers and fine golden cunduk mentul hairpins seen from behind, turned slightly to the left. Both are seen from behind with only a hint of cheek in profile, no identifiable faces. Shoulders of the two do not touch. Soft pale ivory backdrop with airy misty warm beige watercolor trees and mountains of Java, a few tiny burgundy blossoms at the margins. Beautiful refined painterly antique botanical illustration with tiny ink line details on creamy watercolor paper, romantic luminous and graceful, warm muted colors. No other people, no frames, no words, no symbols, no logos.

</details>
