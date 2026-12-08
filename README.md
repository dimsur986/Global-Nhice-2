# GLOBAL-NICHE AI

Global Content Intelligence & Opportunity Discovery Platform.

> ⚠️ **Status proyek**: Ini adalah *scaffold* kerja (kode sungguhan, bukan sekadar
> mockup) untuk 6 modul inti, lengkap dengan struktur backend Supabase dan
> workflow deployment GitHub Pages. Beberapa bagian — khususnya integrasi AI
> dan koneksi Supabase — perlu **Anda konfigurasi sendiri** dengan kredensial
> Anda sebelum benar-benar aktif. Lihat bagian "Status Implementasi" di bawah.

## 1. Pengenalan

GLOBAL-NICHE AI adalah platform untuk riset pasar global, analisis kompetitor,
pencarian niche konten yang menguntungkan, perencanaan strategi konten, dan
pembuatan konten berbantuan AI — dengan dukungan dwibahasa (Indonesia & Inggris).

## 2. Fitur

1. **Global Market Intelligence** — tren pasar & skor peluang per negara/kategori.
2. **Competitor Intelligence** — analisis kompetitor dan celah konten.
3. **Niche Opportunity Analyzer** — skor peluang niche (baseline rule-based).
4. **Content Strategy Planner** — kalender konten & ringkasan strategi.
5. **AI Content Studio** — generator hook/ide konten (via Supabase Edge Function).
6. **Performance & Learning Center** — ringkasan performa konten.

Serta: pengaturan bahasa antarmuka (EN/ID, independen dari bahasa konten),
tema light/dark/system, dan halaman langganan (UI saja, belum ada payment gateway).

## 3. Teknologi

- React 18 + TypeScript + Vite
- Tailwind CSS
- React Router (`HashRouter`, agar kompatibel dengan GitHub Pages)
- Supabase (PostgreSQL, Auth, Edge Functions)
- GitHub Actions + GitHub Pages

## 4. Struktur Folder

Lihat pohon folder lengkap di `docs/INSTALLATION.md`. Ringkasnya:

- `src/pages` — satu file per modul/halaman.
- `src/services` — `supabaseClient.ts`, `aiAdapter.ts` (adapter AI yang AMAN,
  tidak menyimpan API key di frontend).
- `src/utils/demoData.ts` — seluruh data contoh, semuanya ditandai `isDemo: true`.
- `supabase/migrations` — schema SQL + Row Level Security.
- `supabase/functions/ai-proxy` — satu-satunya tempat API key AI digunakan.
- `.github/workflows/deploy.yml` — build & deploy otomatis ke GitHub Pages.

## 5. Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env    # isi VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY (opsional untuk mencoba UI)
npm run dev
```

Tanpa mengisi `.env`, aplikasi tetap bisa dibuka dan menampilkan data DEMO,
dengan notifikasi "Configuration required" di setiap halaman yang butuh backend.

## 6–12. Panduan Lengkap

Panduan step-by-step (GitHub, GitHub Pages, Supabase, AI API Key, deployment,
update, troubleshooting) ada di folder `docs/`:

- `docs/INSTALLATION.md`
- `docs/GITHUB_SETUP.md`
- `docs/DEPLOYMENT.md`
- `docs/SUPABASE_SETUP.md`
- `docs/AI_CONFIGURATION.md`
- `docs/DATABASE_SCHEMA.md`
- `docs/TROUBLESHOOTING.md`

## 13. Status Implementasi (jujur, per komponen)

| Komponen | Status |
|---|---|
| Frontend (6 modul, routing, i18n, tema) | **Implemented** — kode berjalan, pakai data DEMO berlabel |
| Backend Supabase (schema, RLS) | **Implemented** (sebagai migration SQL) — **belum di-provision/dites** ke project Supabase sungguhan |
| Authentication | **Pending** — `supabase.auth` siap dipakai, UI login/register belum dibuat |
| AI Integration | **Implemented** sebagai skeleton Edge Function — **butuh API key Anda**, belum diuji end-to-end |
| Bahasa Indonesia | **Implemented** |
| Bahasa Inggris | **Implemented** |
| Responsive UI | Dibangun dengan Tailwind responsive utilities — **belum diuji di browser sungguhan** pada sesi ini |
| TypeScript check / Lint / Unit test | **Tidak dapat dijalankan** di lingkungan pembuatan proyek ini (tidak ada akses jaringan untuk `npm install`) — jalankan `npm run typecheck && npm run lint && npm test` secara lokal sebelum deploy |
| Production Build | **Tidak dapat dijalankan/diverifikasi** di sini — jalankan `npm run build` secara lokal |
| GitHub Actions | **Configured** (file `deploy.yml` siap pakai) — belum pernah benar-benar dijalankan karena butuh repository GitHub sungguhan |
| Supabase | **Configured** (migration + RLS + Edge Function skeleton) — **belum terhubung ke project Supabase nyata** |
| ZIP Integrity | Dibuat dan diverifikasi bisa diekstrak dalam sesi ini (lihat `docs/TROUBLESHOOTING.md`) |

### Langkah terakhir yang harus Anda lakukan

1. `npm install` lalu `npm run typecheck && npm run lint && npm test && npm run build` secara lokal untuk memastikan semuanya benar-benar lolos di mesin Anda.
2. Buat project Supabase, jalankan migration (`docs/SUPABASE_SETUP.md`).
3. Deploy `ai-proxy` Edge Function dan isi secret API key AI pilihan Anda (`docs/AI_CONFIGURATION.md`).
4. Push ke GitHub, aktifkan GitHub Pages, tambahkan repository secrets (`docs/GITHUB_SETUP.md`, `docs/DEPLOYMENT.md`).
5. Sesuaikan `base` path di `vite.config.ts` jika nama repository Anda bukan `GLOBAL-NICHE-AI`.

## Lisensi

MIT — lihat `LICENSE`.
