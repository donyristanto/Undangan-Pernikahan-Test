# Undangan Pernikahan Jawa

Pratinjau statis dengan Vite, TypeScript, HTML, dan CSS. Tahap awal ini menampilkan nama mempelai, tanggal akad, dan ilustrasi joglo. Fitur interaktif dan penyimpanan data tamu belum tersedia.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru dan npm. Dari direktori proyek, jalankan

```sh
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal. Setelah dependensi terpasang, cukup jalankan `npm run dev` untuk sesi berikutnya.

Untuk memeriksa TypeScript dan membuat versi produksi di `dist/`, jalankan `npm run build`. Gunakan `npm run preview` untuk melihat hasilnya.

## Mengganti data contoh

Edit [src/config.ts](src/config.ts) dan simpan perubahan.

| Properti | Isi |
| --- | --- |
| `groom` | Nama panggilan mempelai pria |
| `bride` | Nama panggilan mempelai wanita |
| `akad` | Tanggal dan jam akad dalam format ISO 8601, misalnya `2027-12-26T08:00:00+07:00` untuk pukul 08.00 WIB |

[index.html](index.html) memuat struktur halaman. [src/main.ts](src/main.ts) mengisi nama dan memformat tanggal dalam zona waktu Jakarta. [src/style.css](src/style.css) mengatur warna, tipografi, dan tata letak. Vite menyertakan font dari Fontsource saat build.

Untuk mengganti ilustrasi, timpa [public/joglo.webp](public/joglo.webp) dengan gambar WebP berasio 3:2. Gunakan gambar dengan ruang kosong di tengah atas agar teks mudah dibaca.

<details>
<summary>Prompt ilustrasi contoh dari ImageGen bawaan</summary>

Wide landscape 3:2 full bleed fine watercolor illustration for a Javanese wedding invitation background. Centered front view of a traditional timber Joglo with burgundy tiled peaked roof, warm glowing amber lanterns and a few stone steps, occupying the bottom center 37% of the width. The roof peak is 64% down the canvas. Rich maroon flowering trees and sage banana leaves frame both sides, pale blush orchids and deep red peonies in the lower corners, delicate branches reaching into the upper corners. Two small pink butterflies off-center. Pale misty trees in the distance. Keep the upper middle 55% airy and empty, warm ivory paper with faint blush clouds for future lettering. Romantic, refined botanical detail, antique hand-painted stationery with fine ink lines. No people, text, letters, borders, UI or watermark.

</details>
