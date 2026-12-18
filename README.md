# Rekap Jualan

Aplikasi catatan jualan untuk penjual online kecil yang menerima order lewat chat WhatsApp dan Instagram. Isinya satu halaman dengan tiga tab: **Order**, **Stok**, dan **Rekap**.

- Tanpa login, tanpa akun, tanpa data bank.
- Semua data tersimpan di browser pengguna (localStorage) dan tidak dikirim ke mana pun.
- Pesan WhatsApp tidak pernah terkirim otomatis, hanya disiapkan untuk disalin atau dibuka lewat wa.me.
- Backup (.json) untuk memulihkan data, file Excel (.xlsx) untuk dibaca, dan tombol simpan ke Google Drive lewat menu Bagikan HP.
- Panduan cara pakai yang muncul otomatis di kunjungan pertama, dan bisa dibuka lagi lewat tombol **Cara pakai**.
- Pengingat backup kalau ada order yang belum pernah di-backup, atau backup terakhir sudah lebih dari 7 hari.
- Tanggal selalu mengikuti zona waktu Asia/Jakarta.
- Tetap bisa dibuka saat offline atau sinyal jelek setelah sekali dibuka online.
- Kalau aplikasi dibuka di dua tab sekaligus, datanya disamakan otomatis supaya tidak saling menimpa.

## Cara pakai

Buka alamat GitHub Pages repositori ini di browser HP atau laptop. Di HP, pilih **Tambahkan ke layar utama** supaya terbuka seperti aplikasi.

Data tersimpan di browser tempat aplikasi dibuka. Ganti HP, ganti browser, atau bersihkan data browser berarti data perlu dipulihkan dari file backup, jadi simpan backup secara rutin.

## Isi repositori

| File | Fungsi |
| --- | --- |
| `index.html` | Seluruh aplikasi (HTML, CSS, JavaScript), tanpa library tambahan |
| `sw.js` | Service worker: menyimpan salinan aplikasi supaya bisa dibuka offline. Selalu mengambil versi terbaru dulu kalau ada internet (maks. 4 detik). Data jualan tidak lewat file ini |
| `manifest.webmanifest`, `icon-*.png` | Nama dan ikon saat dipasang di layar utama |
| `.nojekyll` | Supaya GitHub Pages menyajikan file apa adanya |
