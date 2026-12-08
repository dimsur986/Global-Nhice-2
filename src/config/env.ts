// Konfigurasi environment terpusat. Semua akses import.meta.env HARUS lewat file ini
// agar mudah divalidasi dan diuji, serta agar aplikasi bisa menampilkan pesan
// konfigurasi yang jelas alih-alih error kosong atau halaman putih.

interface AppEnv {
  supabaseUrl: string
  supabaseAnonKey: string
  appName: string
  appEnv: string
  isConfigured: boolean
  missing: string[]
}

function readEnv(): AppEnv {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? ''
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''
  const appName = import.meta.env.VITE_APP_NAME ?? 'GLOBAL-NICHE AI'
  const appEnv = import.meta.env.VITE_APP_ENV ?? 'development'

  const missing: string[] = []
  if (!supabaseUrl) missing.push('VITE_SUPABASE_URL')
  if (!supabaseAnonKey) missing.push('VITE_SUPABASE_ANON_KEY')

  return {
    supabaseUrl,
    supabaseAnonKey,
    appName,
    appEnv,
    isConfigured: missing.length === 0,
    missing
  }
}

export const env = readEnv()
