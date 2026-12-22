export const wedding = {
  groom: 'Anif Fakturesa Ravael',
  bride: 'Anindita Nafisah Farras Putri',
  // Isi photo dengan jalur gambar di public/ (misalnya '/anif.webp').
  // Biarkan family kosong untuk menyembunyikan keterangan keluarga.
  profiles: {
    groom: { photo: '', family: '' },
    bride: { photo: '', family: '' },
  },
  event: {
    date: '',      // YYYY-MM-DD
    akad: '',      // HH:mm WIB (24 jam)
    reception: '', // HH:mm WIB (24 jam)
    venue: 'SMK PGRI WLINGI Kampus 2',
    address: 'Ngambak, Beru, Kec. Wlingi, Kabupaten Blitar, Jawa Timur',
  },
  // Simpan foto di public/galeri/. Contoh src: '/galeri/foto-01.webp'.
  // Isi alt dengan deskripsi foto. Entri kosong memakai ilustrasi sementara.
  gallery: [
    { src: '', alt: '' },
    { src: '', alt: '' },
    { src: '', alt: '' },
    { src: '', alt: '' },
  ],
}
