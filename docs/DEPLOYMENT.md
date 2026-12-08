# Deployment

## 1. GitHub Pages (Frontend)

1. Push kode ke branch `main` di GitHub.
2. Buka **Settings → Pages** di repository, pilih source **GitHub Actions**.
3. Tambahkan repository secrets di **Settings → Secrets and variables → Actions**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Push apa pun ke `main` akan otomatis menjalankan `.github/workflows/deploy.yml`:
   install → typecheck → lint → test → build → deploy.
5. Setelah selesai, situs akan tersedia di `https://<username>.github.io/<nama-repo>/`.

## Mengubah Base Path

Jika nama repository Anda BUKAN `GLOBAL-NICHE-AI`, edit `vite.config.ts`:

```ts
const REPO_NAME = 'nama-repo-anda'
```

Jika Anda memakai custom domain (file `public/CNAME`), ubah `base` menjadi `'/'`.

## 2. Supabase (Backend)

Backend Supabase **berjalan terpisah** dari GitHub Pages — lihat `SUPABASE_SETUP.md`.
Tidak perlu redeploy frontend setiap kali mengubah backend, kecuali Anda mengganti
URL/anon key project.

## 3. Memperbarui Aplikasi

```bash
git pull
npm install        # jika ada perubahan dependency
npm run dev        # cek lokal dulu
git add . && git commit -m "update" && git push
```

Push ke `main` akan otomatis memicu deployment ulang.
