# Skema Database

Lihat sumber kebenaran di `supabase/migrations/0001_init.sql` dan
`0002_rls.sql`. Ringkasan tabel:

| Tabel | Keterangan | RLS |
|---|---|---|
| `profiles` | 1 baris per user (bahasa, tema, plan) | user hanya akses baris miliknya |
| `niche_analyses` | riwayat analisis niche per user | user hanya akses miliknya |
| `content_calendar` | item kalender konten per user | user hanya akses miliknya |
| `generated_hooks` | histori hook yang dihasilkan AI/demo | user hanya akses miliknya |
| `usage_logs` | log pemakaian fitur (untuk kuota/analitik) | user hanya bisa `select` miliknya; insert lewat Edge Function |

Semua tabel memakai `uuid` sebagai primary key dan relasi `user_id` /
`id` ke `auth.users`, dengan index pada kolom `user_id` untuk query yang sering difilter per user.
