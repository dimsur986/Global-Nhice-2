# Instalasi

## Prasyarat
- Node.js 20+ dan npm
- Akun GitHub (untuk hosting & deployment)
- Akun Supabase (gratis) — untuk backend
- (Opsional) API key provider AI (misalnya Anthropic/OpenAI) — untuk AI Content Studio sungguhan

## Langkah

```bash
git clone <url-repo-anda>
cd GLOBAL-NICHE-AI
npm install
cp .env.example .env
npm run dev
```

Buka `http://localhost:5173`.

## Struktur Folder Lengkap

```text
GLOBAL-NICHE-AI/
├── .github/workflows/deploy.yml   # CI/CD ke GitHub Pages
├── public/                        # aset statis (favicon, logo)
├── src/
│   ├── components/                # komponen UI reusable (Badge, StatCard, ConfigNotice)
│   ├── contexts/                  # LanguageContext, ThemeContext
│   ├── layouts/                   # AppLayout (sidebar + routing outlet)
│   ├── pages/                     # satu file per halaman/modul
│   ├── services/                  # supabaseClient, aiAdapter, usageLogService
│   ├── config/                    # env.ts (validasi environment variable)
│   ├── i18n/                      # en.json, id.json
│   ├── types/                     # TypeScript types bersama
│   └── utils/demoData.ts          # seluruh data contoh (isDemo: true)
├── supabase/
│   ├── migrations/                # schema SQL + RLS
│   ├── functions/ai-proxy/        # Edge Function (tempat API key AI disimpan)
│   ├── seed.sql
│   └── config.toml
├── docs/                          # dokumentasi ini
└── tests/                         # unit test (vitest)
```
