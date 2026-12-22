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
| `date` | Tanggal akad dan resepsi dalam format `YYYY-MM-DD` |
| `akad` | Jam mulai akad dalam format 24 jam `HH:mm` WIB |
| `reception` | Jam mulai resepsi dalam format 24 jam `HH:mm` WIB |
| `venue` dan `address` | Nama tempat dan alamat lengkap untuk tampilan dan tombol **Lihat Lokasi** |

[src/event.ts](src/event.ts) memakai zona waktu Asia/Jakarta (WIB). Jika hanya tanggal yang diisi, hitung mundur menuju awal hari pernikahan. Setelah jam akad diisi, hitung mundur menuju jam tersebut. Tanggal kosong atau tidak valid menampilkan pesan tunggu. Saat target tercapai, penghitung berhenti.

<details>
<summary>Prompt ilustrasi contoh dari ImageGen bawaan</summary>

Wide landscape 3:2 full bleed fine watercolor illustration for a Javanese wedding invitation background. Centered front view of a traditional timber Joglo with burgundy tiled peaked roof, warm glowing amber lanterns and a few stone steps, occupying the bottom center 37% of the width. The roof peak is 64% down the canvas. Rich maroon flowering trees and sage banana leaves frame both sides, pale blush orchids and deep red peonies in the lower corners, delicate branches reaching into the upper corners. Two small pink butterflies off-center. Pale misty trees in the distance. Keep the upper middle 55% airy and empty, warm ivory paper with faint blush clouds for future lettering. Romantic, refined botanical detail, antique hand-painted stationery with fine ink lines. No people, text, letters, borders, UI or watermark.

</details>

<details>
<summary>Prompt ilustrasi profil dari ImageGen bawaan</summary>

Make a matched pair of watercolor wedding illustrations for two separate portrait placeholders on a Javanese wedding invitation. Landscape 3:2 canvas. Two independent equal portrait areas side by side, edge to edge NO borders, lettering, text or divider. The center of the man is at exactly 25% of the full canvas width, the center of the woman is at 75%. Each subject is framed from mid torso up with headroom. On the LEFT a single young adult Javanese groom in a traditional dark fine brown and gold batik blangkon headdress and deep burgundy velvet beskap wedding jacket with delicate traditional gold embroidery, ivory jasmine garland. His shoulders and head in back three-quarter view, turned toward the right. On the RIGHT a single young adult Javanese bride in matching burgundy velvet gold-embroidered traditional kebaya, elegant black low bridal bun with cascades of white jasmine flowers and fine golden cunduk mentul hairpins seen from behind, turned slightly to the left. Both are seen from behind with only a hint of cheek in profile, no identifiable faces. Shoulders of the two do not touch. Soft pale ivory backdrop with airy misty warm beige watercolor trees and mountains of Java, a few tiny burgundy blossoms at the margins. Beautiful refined painterly antique botanical illustration with tiny ink line details on creamy watercolor paper, romantic luminous and graceful, warm muted colors. No other people, no frames, no words, no symbols, no logos.

</details>
