# Pengurusan Guru – PTSG

Sistem pengurusan guru Pusat Tuisyen Sinergi Gemilang: maklumat dan status guru, tugasan kelas, jadual, kehadiran dan kelas ganti, bayaran serta prestasi. Hanya akaun utama boleh masuk.

App ini berasingan daripada Rekod Bacaan, tetapi menggunakan projek Firebase yang sama (`rekod-ptsg`). Data disimpan di `data/<akaun utama>/` dalam `hrGuru`, `hrKelas`, `hrSesi`, `hrPrestasi`, `hrCuti` (cuti kelas) dan `hrTetapan` (maklumat pusat untuk surat pelantikan). Senarai `guru` dikongsi: menyahaktifkan guru di sini turut menghentikan aksesnya ke app Rekod Bacaan. Peraturan akses ada di repositori Rekod Bacaan (`src/firestore.rules`).

**Jangan muat naik data guru atau fail CSV bayaran ke repositori ini.**

## Mengemas kini app

Ubah `src/`, kemudian bina semula (perlu `npm i firebase esbuild` di luar repositori ini):
`esbuild src/app.js --bundle --minify --format=iife --target=es2022 --legal-comments=inline --define:EMU=false --outfile=app.js`
Naikkan nombor `app.js?v=` dalam `index.html` dan `sw.js` (kedua-duanya mesti sama).

Fon Lexend: lihat `lexend-LICENSE.txt`.
