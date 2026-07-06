## Temuan Saya
Saya menemukan styling login belum konsisten dengan design system, misalnya penggunaan spacing, warna, dan input component berbeda dengan komponen lain. Selain itu validasi form belum bekerja dengan baik, misalnya submit tetap bisa dilakukan saat field kosong atau pesan error belum muncul dengan benar. Validasi form hanya berjalan jika ada nilai yang diisi, jadi saat formulir kosong tetap dapat dikirimkan dengan sukses sebagai pengguna anonim. Kolom email diisi sebagai teks biasa dan umpan balik validasi tidak terhubung ke kolom-kolom tersebut dengan atribut status yang tidak valid.

## Rencana
- Pertahankan struktur halaman yang ada dan penangan pengiriman di sisi klien.
- Ganti markup kolom formulir dengan komponen Field, FieldLabel, FieldError, dan Input dari proyek ini.
- Wajib mengisi email dan kata sandi, gunakan validasi format email, dan pertahankan aturan panjang kata sandi minimum.
- Tambahkan atribut invalid dan description agar kesalahan ditampilkan dan ditata sesuai sistem desain.

## Perubahan yang Saya Lakukan
- Memperbarui formulir login agar menggunakan komponen field dan input.
- Mengganti markup judul kartu kustom dengan CardTitle dan CardDescription.
- Memperbaiki validasi sehingga email dan kata sandi wajib diisi, format email diperiksa dengan lebih ketat, dan kata sandi tetap harus terdiri dari minimal 6 karakter.

## Catatan Error Hydration
- Console error yang dilampirkan menunjukkan atribut seperti `bis_skin_checked`, `bis_register`, dan `__processed_...` muncul pada HTML sebelum React melakukan hydration.
- Atribut tersebut tidak berasal dari kode halaman login atau layout project; pola ini biasanya ditambahkan oleh browser extension yang memodifikasi DOM.
- Saya tidak menambahkan `suppressHydrationWarning` ke komponen-komponen halaman karena itu hanya menyembunyikan gejala dan harus dipasang di banyak node yang terkena mutasi. Verifikasi terbaik adalah membuka halaman di incognito/profile browser tanpa extension, lalu refresh dev server.
