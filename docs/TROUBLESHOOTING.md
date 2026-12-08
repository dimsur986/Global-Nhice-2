# Troubleshooting

## Transparansi Pengujian (baca dulu)

Proyek ini dibuat di lingkungan tanpa akses jaringan/internet, sehingga
langkah berikut **tidak dapat dijalankan maupun diverifikasi** saat proyek ini
dibuat:

- `npm install` (resolusi dependency nyata dari registry npm)
- `npm run typecheck`, `npm run lint`, `npm test`
- `npm run build` (produksi build nyata)
- Eksekusi GitHub Actions workflow (`deploy.yml`) — ini hanya berjalan di server GitHub
- Koneksi nyata ke project Supabase, dan eksekusi Edge Function `ai-proxy`

**Wajib Anda lakukan secara lokal sebelum deploy:**

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build
```

Jika salah satu gagal, perbaiki dulu sebelum push ke GitHub (workflow CI akan
menjalankan langkah yang sama dan akan gagal juga jika ada error).

## Halaman putih setelah deploy ke GitHub Pages

Biasanya karena `base` path di `vite.config.ts` tidak sesuai nama repository.
Lihat `DEPLOYMENT.md` bagian "Mengubah Base Path".

## "Configuration required" terus muncul

Berarti `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` belum terisi (lokal: file
`.env`; GitHub Pages: repository secrets). Lihat `SUPABASE_SETUP.md`.

## AI Content Studio selalu mengembalikan hasil DEMO

Berarti Edge Function `ai-proxy` belum di-deploy atau `AI_API_KEY` belum
diset sebagai secret. Lihat `AI_CONFIGURATION.md`.

## Fitur yang belum dibangun di scaffold ini

- Halaman login/register (Supabase Auth sudah disiapkan, UI-nya belum).
- Payment gateway untuk halaman Subscription (baru UI).
- Data analytics nyata di Performance Center (saat ini masih DEMO).
