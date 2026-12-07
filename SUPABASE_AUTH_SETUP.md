# Setup autentikasi username + PIN Portal RT 06

Implementasi ini mempertahankan form username + PIN, tetapi autentikasi dikerjakan oleh Supabase Auth. PIN tidak memiliki kolom di tabel aplikasi. Supabase Auth yang menyimpan password dalam bentuk hash. PIN wajib 8–12 digit dan dibatasi 5 percobaan per kombinasi username + IP dalam 15 menit.

## File yang ditambahkan

- `supabase/migrations/202612070001_secure_username_pin_auth.sql` — tabel akun privat, pembatasan percobaan login, dan RPC profil aktif.
- `supabase/functions/portal-auth/index.ts` — login, bootstrap admin pertama, pembuatan akun warga, daftar akun, dan aktif/nonaktif akun.
- `src/services/portalAuth.js` — pemanggil Edge Function dan pengelolaan sesi.
- `src/App.jsx` — login dan logout menggunakan Supabase Auth; akun/PIN lama tidak lagi dibaca atau disimpan di localStorage.

## Langkah pemasangan

1. Buka Supabase Dashboard untuk project yang URL-nya tercantum pada `.env`.
2. Pada Supabase Dashboard, buka **Authentication → Settings** dan nonaktifkan public sign-ups (akun Portal dibuat oleh pengurus melalui Edge Function). Lalu buka **SQL Editor**, jalankan seluruh isi file `supabase/migrations/202612070001_secure_username_pin_auth.sql`.
3. Pastikan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di `.env` tetap mengarah ke project yang sama. Jangan pernah memasukkan `service_role` key ke file `VITE_*` atau frontend.
4. Install Supabase CLI dan login, lalu dari folder proyek jalankan:

   ```bash
   supabase link --project-ref ghdqhyzzdtxmoenqesjr
   supabase secrets set PORTAL_BOOTSTRAP_SECRET="GANTI_DENGAN_SECRET_ACAK_MINIMAL_32_KARAKTER"
   supabase functions deploy portal-auth
   ```

   CLI akan menggunakan `SUPABASE_URL`, `SUPABASE_ANON_KEY`, dan `SUPABASE_SERVICE_ROLE_KEY` dari environment project saat Edge Function berjalan. Jangan menyalin service-role key ke source code.

5. Buat admin pertama dengan POST ke endpoint function `https://ghdqhyzzdtxmoenqesjr.supabase.co/functions/v1/portal-auth`. Kirim header `Content-Type: application/json` dan `apikey: <VITE_SUPABASE_ANON_KEY>`, lalu gunakan body:

   ```json
   {
     "action": "bootstrap_admin",
     "bootstrapSecret": "SECRET_YANG_TADI_DIPASANG",
     "username": "adminrt",
     "pin": "PIN_ACAK_8_SAMPAI_12_DIGIT",
     "fullName": "Administrator Portal RT"
   }
   ```

   Setelah berhasil, segera hapus secret bootstrap dari Edge Function secrets atau ubah nilainya menjadi secret baru yang tidak dibagikan. Endpoint bootstrap otomatis menolak pembuatan akun kedua.

6. Jalankan aplikasi (`npm run dev`) dan login dengan username/PIN admin yang baru dibuat. Buka menu Kelola Akun untuk membuat akun warga. PIN lama/demo tidak dapat dipakai; buat PIN baru 8–12 digit untuk setiap akun.

## Catatan keamanan dan batas integrasi

- `portal_accounts` memiliki RLS aktif tanpa policy browser. Hanya Edge Function dengan service-role yang dapat mengelola akun. RPC `get_my_portal_profile()` hanya mengembalikan profil milik sesi aktif.
- Edge Function mengembalikan sesi Supabase Auth. Token disimpan oleh SDK Supabase, bukan oleh kode aplikasi di localStorage buatan sendiri.
- Tabel akun lama `akun_warga` (jika ada di database) tidak otomatis diimpor. Jangan menyalin PIN plaintext lama ke tabel baru. Buat ulang akun dengan PIN baru.
- Data warga, kas, iuran, surat, dan data portal lainnya di aplikasi ini belum seluruhnya dipindahkan ke database/RLS oleh perubahan autentikasi ini. Jangan menganggap seluruh portal sudah aman untuk data produksi hanya karena login sudah memakai Supabase Auth. Integrasi database dan kebijakan RLS untuk setiap tabel adalah tahap terpisah.
- Akun pengurus selain admin pertama perlu dibuat melalui proses admin. Endpoint saat ini mengizinkan admin membuat role pengurus; Ketua RT hanya boleh membuat akun warga.
