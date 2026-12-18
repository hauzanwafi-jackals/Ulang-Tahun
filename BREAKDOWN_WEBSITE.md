# Breakdown Website: ISSUE 03 — A Journey of Us

URL yang diamati: https://site-eycgteal7-pablo-prdctn.vercel.app/

Dokumen ini merangkum apa yang terlihat dari halaman publik dan struktur teknis yang dapat disimpulkan dari browser. Ini bukan salinan source code asli: situs hanya menyajikan aset hasil build, bukan source project atau file komponen.

## 1. Ringkasan

Situs ini merupakan pengalaman web personal bertema editorial/ulang tahun hubungan. Cover memperkenalkan “ISSUE 03 — A JOURNEY OF US”, rentang “2023—2026”, dan dedikasi untuk Qiqill. Tombol utama membawa pengunjung ke halaman kunci tanggal. Halaman kunci meminta delapan digit melalui keypad numerik. Pemeriksaan bundle publik juga menunjukkan beberapa route dan kelompok fitur lain, walaupun kontennya tidak dibuka.

## 2. Bagian yang Terlihat

### A. Cover / halaman awal (`/`)

- Label edisi: `VOL. III · 2023—2026`.
- Tombol kembali: `Kembali`.
- Kalimat pengantar: `Tiga tahun perjalanan, dalam empat hitungan`.
- Judul utama: `ISSUE 03`.
- Judul kedua: `A JOURNEY OF US`.
- Terjemahan/subjudul: `Perjalanan Kita`.
- Dedikasi: `Untuk Qiqill. Untuk semua hal kecil yang perlahan jadi milik kita.`
- Aksi utama: `Masuk ke pengalaman`.
- Tanggal yang ditampilkan: `8 Desember 2026`.
- Penanda edisi kecil: `03`.
- Ada kontrol musik yang dapat dibuka dari tombol terpisah.

### B. Kunci tanggal (`/lock`)

- Tombol kembali ke halaman sebelumnya.
- Label status/edisi: `TERKUNCI / 03`.
- Label tanggal: `8 DES`.
- Ikon gembok dan instruksi: `Masukin tanggal yang mulaiin semua ini`.
- Indikator berisi delapan slot digit.
- Keypad: tombol `0` sampai `9`.
- Tombol `C` menghapus semua digit; tombol panah menghapus satu digit.
- Snapshot awal menunjukkan `0 digit sudah dimasukkan`.

Saya tidak memasukkan atau menebak kode. Karena itu, isi setelah gerbang tanggal dan perilaku kode benar/salah belum dapat diverifikasi. Nama route lain memang tertanam pada bundle, tetapi itu tidak membuktikan halaman-halaman tersebut berhasil dibuka.

## 3. Alur Pengunjung yang Terverifikasi

```text
Cover (/)
  ├─ Kembali → navigasi ke halaman sebelumnya
  ├─ Kontrol musik → membuka kontrol musik
  └─ Masuk ke pengalaman → halaman kunci (/lock)
       ├─ Tombol angka → mengisi slot digit
       ├─ C → mengosongkan semua digit
       ├─ ← → menghapus digit terakhir
       └─ Kembali → navigasi ke halaman sebelumnya
```

Yang belum dapat dipastikan dari tampilan awal: jumlah percobaan, format/validasi tanggal, pesan kesalahan, apakah submit otomatis setelah digit kedelapan, serta hasil konten setelah kode diterima.

## 4. Breakdown Visual

### Cover

Hierarki kontennya menyerupai sampul majalah: metadata edisi, headline besar, judul pendamping, dedikasi, CTA, lalu tanggal dan nomor edisi sebagai detail penutup. Teks dan penomoran membangun tema arsip/edisi perjalanan.

### Halaman kunci

- Latar luar berwarna taupe hangat.
- Panel utama tinggi dan berorientasi potret, dengan sudut sangat membulat serta bingkai gelap.
- Permukaan panel gelap bertekstur halus; teks instruksi memakai gaya serif.
- Tombol keypad besar berbentuk lingkaran, tersusun tiga kolom.
- Status edisi dan tanggal berada di sisi atas panel; indikator digit berada di bawah instruksi.

Ini deskripsi dari screenshot pada viewport yang diperiksa, bukan klaim bahwa ukuran atau tata letaknya sama pada semua perangkat.

## 5. Peta Komponen yang Diperkirakan

Berikut struktur konseptual yang cocok dengan elemen yang terlihat. Nama dan pemisahan komponen sebenarnya tidak diketahui karena source project tidak tersedia.

```text
App
├─ CoverPage
│  ├─ EditionMeta
│  ├─ BackButton
│  ├─ CoverTitle
│  ├─ Dedication
│  ├─ EnterExperienceButton
│  ├─ IssueDate
│  └─ MusicControl
└─ DateLockPage
   ├─ BackButton
   ├─ LockHeader
   ├─ LockPrompt
   ├─ DigitIndicator (8 slot)
   └─ NumericKeypad
      ├─ DigitButton (0–9)
      ├─ ClearButton
      └─ BackspaceButton
```

## 6. Perilaku dan State yang Dapat Disimpulkan

Halaman kunci setidaknya memerlukan state berupa digit yang sudah dimasukkan. Tombol angka menambah digit selama jumlahnya belum melewati delapan; tombol hapus satu mengurangi satu digit; tombol `C` mengosongkan state. UI kemudian memperbarui jumlah/indikator digit.

Pseudocode berikut hanya menjelaskan perilaku yang tampak, bukan implementasi asli:

```js
const CODE_LENGTH = 8;
let enteredDigits = "";

function addDigit(digit) {
  if (enteredDigits.length < CODE_LENGTH) {
    enteredDigits += digit;
  }
}

function removeLastDigit() {
  enteredDigits = enteredDigits.slice(0, -1);
}

function clearDigits() {
  enteredDigits = "";
}
```

Pseudocode ini sengaja tidak berisi kode tanggal yang benar atau logika untuk membuka konten. Keduanya tidak terlihat dan tidak dapat dipastikan dari halaman publik yang diuji.

## 7. Breakdown Source Bundle

Source project asli tidak tersedia. Namun, bundle JavaScript yang dikirim ke browser dapat diperiksa untuk mengenali beberapa petunjuk arsitektur:

- Runtime React terdeteksi; string versi `19.3.1` muncul di bundle.
- Pola React Router dan beberapa path route ditemukan.
- Terdapat referensi ikon Lucide.
- Nama aset `rolldown-runtime-...js` menunjukkan penggunaan runtime bundler Rolldown. Ini tidak cukup untuk memastikan konfigurasi build atau apakah Vite dipakai sebagai tool utama.
- Bundle aplikasi berukuran sekitar 496 ribu karakter pada respons yang diamati. Source map `.js.map` untuk bundle utama mengembalikan 404.

### Route yang ditemukan di bundle

```text
/lock
/greeting
/lobby
/journey
/archive
/little-things
/soundtrack
/dear-you
/photobooth
/last-page
```

Ini adalah route string yang tertanam pada bundle, bukan seluruh daftar URL yang telah diuji. Yang benar-benar dibuka dalam pemeriksaan ini hanya `/` dan `/lock`.

### Kelompok komponen yang terindikasi

```text
Application
├─ Home / Cover
├─ Lock
│  ├─ LockHeader
│  ├─ LockCopy
│  ├─ LockError
│  └─ Numeric keypad dan indikator digit
├─ Greeting
│  └─ GreetingCard
├─ Lobby
│  ├─ LobbyHero
│  └─ LobbyGreeting
├─ Journey
│  ├─ JourneyLayout
│  ├─ JourneyGame
│  ├─ JourneyProgress
│  ├─ Storyboard / scene
│  └─ IllustrationCaption
├─ Archive
│  ├─ ArchiveGrid
│  ├─ ArchiveCard
│  └─ ArchivePhoto
├─ Little Things
├─ Soundtrack
├─ Dear You
├─ Photobooth
├─ Last Page
└─ MusicPopover (kontrol lintas halaman yang terindikasi)
```

Nama di atas diekstrak dari string/identifier bundle dan dirapikan sebagai peta konseptual. Nama tersebut belum tentu sama persis dengan file atau komponen React di source project.

### Kelompok aset yang dirujuk

- Video latar dan poster untuk greeting serta lobby.
- File audio untuk menu dan bagian journey.
- Ilustrasi untuk bagian little-things.
- Gambar storyboard bernomor untuk journey.
- Beberapa SVG untuk pilihan bingkai/scene photobooth.
- Foto arsip dengan pola nama berurutan.

Ini memberi petunjuk bahwa aplikasi menggabungkan halaman teks, media audio/video, ilustrasi, progres cerita, dan fitur photobooth. Detail isi tiap item tidak disalin di sini.

### Struktur aplikasi konseptual

```text
App / Router
├─ Route: / → CoverPage
├─ Route: /lock → DateLockPage
├─ Route: /greeting → GreetingPage
├─ Route: /lobby → LobbyPage
├─ Route: /journey → JourneyPage
├─ Route: /archive → ArchivePage
├─ Route: /little-things → LittleThingsPage
├─ Route: /soundtrack → SoundtrackPage
├─ Route: /dear-you → DearYouPage
├─ Route: /photobooth → PhotoboothPage
├─ Route: /last-page → LastPage
└─ Shared: MusicPopover / navigasi / aset media
```

Peta ini adalah rekonstruksi arsitektur dari string dalam bundle, bukan diagram resmi dari penulis situs.

## 8. Aset dan Petunjuk Teknis Publik

Browser memuat aset utama berikut dari situs:

- `/assets/index-DLJjlQi-.js` — bundle aplikasi hasil build.
- `/assets/rolldown-runtime-Dl_DZoUm.js` — runtime bundle.
- `/assets/index-CuymYCF2.css` — stylesheet hasil build.

Nama berkas menunjukkan JavaScript dan CSS telah dibundel/minifikasi. Untuk runtime dan petunjuk route/komponen, lihat bagian sebelumnya. Tidak ada source map atau repositori sumber yang terverifikasi dalam pemeriksaan ini.

## 8. Batas Breakdown

Yang bisa dijelaskan dengan yakin adalah teks dan kontrol yang terlihat pada cover dan layar kunci, perpindahan menuju `/lock`, keberadaan aset publik, serta route dan kelompok komponen yang disebut di dalam bundle. Yang tidak bisa dirinci dari pemeriksaan ini: konten halaman yang terkunci, kode validasi, perilaku error lengkap, animasi/runtime detail, penyimpanan state, endpoint/backend, serta struktur file source yang sebenarnya.

Untuk breakdown source code yang benar-benar baris demi baris, diperlukan repositori/source project atau file proyek yang dimiliki pengguna. Bundle produksi bukan pengganti yang andal untuk source asli.