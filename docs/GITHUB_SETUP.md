# Membuat & Mengunggah Repository ke GitHub

1. Buka https://github.com/new, beri nama repository (mis. `GLOBAL-NICHE-AI`), pilih **Public** atau **Private**, JANGAN centang "Add README" (kita sudah punya).
2. Di terminal, dari dalam folder proyek:

```bash
git init
git add .
git commit -m "Initial commit: GLOBAL-NICHE AI scaffold"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

3. Aktifkan GitHub Pages: **Settings → Pages → Source: GitHub Actions**.
4. Tambahkan secrets yang dibutuhkan (lihat `DEPLOYMENT.md`).
5. Setiap `git push` ke `main` akan memicu build & deploy otomatis.
