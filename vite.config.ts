import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path HARUS disesuaikan dengan nama repository GitHub Anda.
// - Jika deploy ke https://<user>.github.io/GLOBAL-NICHE-AI/  -> base: '/GLOBAL-NICHE-AI/'
// - Jika deploy ke custom domain atau <user>.github.io root    -> base: '/'
// Lihat docs/DEPLOYMENT.md bagian "Mengubah Base Path".
const REPO_NAME = 'GLOBAL-NICHE-AI'

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || `/${REPO_NAME}/`,
  resolve: {
    alias: { '@': '/src' }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
