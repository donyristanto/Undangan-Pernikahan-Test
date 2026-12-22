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
    venue: 'SMK PGRI WLINGI\nKampus 2',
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
  music: {
    title: 'Dayasmara',
    artist: 'Wisnu Jaya',
    src: '/audio/dayasmara.m4a',
  },
  // Contoh kolom dan pilihan RSVP. Sesuaikan sebelum undangan digunakan.
  rsvp: {
    name: { label: 'Nama', placeholder: 'Nama Anda' },
    attendance: {
      label: 'Kehadiran',
      placeholder: 'Pilih jawaban',
      options: ['Hadir', 'Tidak hadir', 'Belum pasti'],
    },
  },
}
