# Selamat Ulang Tahun, Alika!

Website ucapan ulang tahun multi-halaman untuk Alika, dibuat dengan HTML, CSS, dan JavaScript tanpa dependency atau bundler.

## Menjalankan

Buka `index.html` langsung di browser. Koneksi internet diperlukan untuk Google Fonts dan foto Unsplash; halaman dan interaksi tetap bekerja tanpa font eksternal, sedangkan foto memerlukan internet.

## Susunan source

- `index.html`: dokumen dasar dan urutan pemuatan script.
- `styles.css`: token warna, layout, komponen visual, dan breakpoint responsif.
- `src/content.js`: ucapan, daftar lagu, label hari spesial, harapan, galeri, dan daftar hal baik tentang Alika.
- `src/pages.js`: template markup untuk cover, lobby, bagian ucapan, dan Photo Booth.
- `src/app.js`: router hash, playlist yang berlanjut antarhalaman, detail bab, unggah foto, bingkai, dan unduh hasil.

## Konfigurasi

Edit `src/content.js` untuk mengganti nama, ucapan, teks, dan foto. Tanggal lahir tidak dicantumkan karena belum dikonfigurasi.

### Mengganti lagu

Letakkan file musik di folder `assets`, lalu tambahkan objek lagu di array `musicPlaylist` pada `src/content.js`:

```js
musicPlaylist: [
	{ title: "Lagu Pertama", artist: "Nama Penyanyi", src: "./assets/lagu-pertama.mp3" },
	{ title: "Lagu Kedua", artist: "Nama Penyanyi", src: "./assets/lagu-kedua.mp3" }
],
```

Untuk menambah lagu, tambahkan satu objek lagi ke dalam array dan sesuaikan `src` dengan nama file. Format `.mp3`, `.wav`, dan `.ogg` didukung. Lagu pertama dicoba saat halaman dibuka, lalu playlist lanjut otomatis; tombol di halaman Soundtrack bisa memilih lagu atau berpindah track. Browser bisa memblokir autoplay; jika itu terjadi, tekan tombol `♫`. Foto Photo Booth diproses lokal dan tidak diunggah.