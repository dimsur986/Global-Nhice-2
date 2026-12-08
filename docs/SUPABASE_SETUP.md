# Menghubungkan Proyek ke Supabase

## 1. Buat Project

1. Buka https://supabase.com/dashboard → **New project**.
2. Catat **Project URL** dan **anon public key** (Settings → API).
3. Isi di `.env`:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=ey...
   ```
4. Untuk GitHub Pages, tambahkan juga sebagai repository secrets (lihat `DEPLOYMENT.md`).

## 2. Jalankan Migration

Dengan [Supabase CLI](https://supabase.com/docs/guides/cli):

```bash
supabase login
supabase link --project-ref <project-ref-anda>
supabase db push
```

Ini akan menjalankan semua file di `supabase/migrations/`, termasuk schema
tabel dan Row Level Security policies.

## 3. Aktifkan Authentication

Di Dashboard Supabase → **Authentication → Providers**, aktifkan minimal
Email/Password. (UI login/register belum termasuk di scaffold ini — lihat
`TROUBLESHOOTING.md` bagian "Fitur yang belum diuji".)

## 4. Deploy Edge Function

```bash
supabase functions deploy ai-proxy
supabase secrets set AI_API_KEY=sk-xxxxxxxx
```

Lihat `AI_CONFIGURATION.md` untuk detail penyedia AI.

## 5. Keamanan

- Jangan pernah memasukkan **Service Role Key** ke file `.env` frontend.
- Semua tabel sudah diaktifkan Row Level Security (lihat `DATABASE_SCHEMA.md`).
