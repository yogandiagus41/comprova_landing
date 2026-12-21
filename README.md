# Comprova — landing page

Web statis satu halaman untuk memasarkan Comprova. Tidak butuh build, framework, atau server khusus.
Semua aset (CSS, JS, ikon, gambar) ada di dalam folder ini, jadi folder ini bisa dipindah ke mana saja.

## Cara pakai
- Buka `index.html` langsung di browser, atau unggah seluruh folder ke hosting statis apa pun.

## Yang perlu Anda ubah
- **Kontak**: buka `assets/js/main.js`, ubah objek `CONTACT` di bagian atas (nomor WhatsApp dan email).
  Nilai bawaan hanyalah contoh, ganti sebelum dipublikasikan.
- **Warna merek**: variabel di `:root` pada `assets/css/style.css`.
- **Gambar**: `assets/img/` (format WebP). Screenshot diambil dari data contoh fiktif ("Aksara Group").

## Struktur
```
index.html
assets/
  css/style.css
  js/main.js
  img/            screenshot panel admin, situs, tema, dan tampilan ponsel
  vendor/bootstrap-icons/   ikon (disalin lokal, tanpa CDN)
```

Font memakai font sistem (Inter/Segoe UI/Roboto bila tersedia), sehingga tidak ada permintaan ke luar.
