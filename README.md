# Rekod bacaan murid – PTSG

App rekod kemajuan murid Pusat Tuisyen Sinergi Gemilang untuk kelas Bacaan BM, Phonics dan Mengaji.
Rekod murid disimpan dalam Firebase (projek `rekod-ptsg`) dan hanya boleh dibaca oleh guru berkenaan dan akaun utama. **Jangan muat naik fail sandaran (`.json`) atau data murid ke repositori ini, kerana ia terbuka kepada umum.**

## Mengemas kini app

1. Ubah `index.html`. Tahap setiap program ada dalam `BASE`.
2. Tukar nilai `VER` dalam `index.html` setiap kali, supaya guru nampak mesej "Versi baharu tersedia".
3. Jika `src/awan.js` atau `src/guru.js` diubah, bina semula `awan.js` (perlu `npm i firebase esbuild` di luar repositori ini):
   `esbuild src/awan.js --bundle --minify --format=iife --target=es2022 --legal-comments=inline --define:EMU=false --outfile=awan.js`
   Nombor `?v=` pada `awan.js` dalam `index.html` mesti sama dengan `VER`.
4. Jika fail baharu ditambah, masukkan namanya dalam senarai `F` di `sw.js`.
5. Jangan tukar nama kunci simpanan `rekodBacaan` atau alamat laman, kerana rekod guru terikat padanya.

## Akses

`src/firestore.rules` ialah peraturan akses. Gantikan `EMEL_AKAUN_UTAMA` dengan e-mel pentadbir, kemudian tampal di Firebase › Firestore › Rules.

Nama dan telefon penjaga disimpan di `data/<akaun utama>/penjaga/<e-mel guru>`, bukan bersama rekod guru, supaya guru tidak boleh membacanya.

## Pengurusan guru

Tab Guru (`src/guru.js`, dibina ke dalam `awan.js`) hanya untuk akaun utama. Datanya disimpan di `data/<akaun utama>/` dalam `hrGuru`, `hrKelas`, `hrSesi`, `hrCuti` dan `hrPrestasi`, jadi peraturan akses sedia ada sudah menghalang guru daripada membaca kadar bayaran dan penilaian. Data ini tidak termasuk dalam fail sandaran `.json`.

Fon Lexend: lihat `lexend-LICENSE.txt`.
