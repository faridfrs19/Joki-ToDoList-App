# To-Do List App (Vanilla JS)

## Penjelasan Singkat
Aplikasi web sederhana untuk mengelola daftar tugas harian. Pengguna bisa menambah tugas, menandai tugas selesai, menghapus tugas, dan melihat jumlah total & selesai.

## Fitur
- Input tugas (nama tugas)
- Tombol tambah tugas
- Daftar tugas ditampilkan menggunakan DOM
- Tugas dapat ditandai selesai (checkbox)
- Tugas dapat dihapus
- Validasi input (tidak boleh kosong)
- Hitung jumlah tugas (total & selesai)

## Alur Logika / Algoritma
1. User mengetik nama tugas lalu klik **Tambah** (submit form).
2. JavaScript melakukan validasi:
   - Jika input kosong → tampilkan pesan error.
   - Jika valid → buat object todo `{id, text, done:false}`.
3. Todo disimpan ke array `todos` (state in-memory).
4. JavaScript membuat elemen `<li>` menggunakan DOM:
   - checkbox untuk status selesai
   - teks tugas
   - tombol hapus
5. Saat checkbox diubah:
   - update `todo.done`
   - ubah style (coret) dan hitung ulang counter
6. Saat tombol hapus diklik:
   - hapus todo dari array `todos`
   - hapus elemen dari DOM
   - update counter
