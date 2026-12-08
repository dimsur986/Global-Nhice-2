# Konfigurasi AI API Key

API key AI **tidak pernah** disimpan di frontend. Alurnya:

```
Frontend (aiAdapter.ts)
   → supabase.functions.invoke('ai-proxy')
      → Supabase Edge Function (ai-proxy/index.ts)
         → menggunakan AI_API_KEY dari Edge Function Secret
            → memanggil provider AI (contoh default: Anthropic Messages API)
```

## Mengatur Secret

```bash
supabase secrets set AI_API_KEY=sk-xxxxxxxx
supabase secrets set AI_PROVIDER_URL=https://api.anthropic.com/v1/messages   # opsional, ada default
supabase functions deploy ai-proxy
```

## Mengganti Provider

Edit `supabase/functions/ai-proxy/index.ts`: sesuaikan header request dan
format body sesuai provider yang Anda pakai (format contoh saat ini mengikuti
Anthropic Messages API). Format response yang diharapkan oleh frontend tetap:

```json
{ "hooks": ["hook 1", "hook 2", "..."] }
```

## Jika Belum Dikonfigurasi

`aiAdapter.ts` akan otomatis fallback ke data **DEMO** berlabel jelas — aplikasi
tidak akan error atau menampilkan halaman kosong.
