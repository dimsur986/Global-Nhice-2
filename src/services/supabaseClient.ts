import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { env } from '@/config/env'

// Jika konfigurasi belum lengkap, kita TIDAK membuat client palsu yang akan
// gagal diam-diam. Komponen pemanggil wajib mengecek `env.isConfigured`
// dan menampilkan pesan konfigurasi (lihat ConfigNotice.tsx), bukan layar putih.
export const supabase: SupabaseClient | null = env.isConfigured
  ? createClient(env.supabaseUrl, env.supabaseAnonKey)
  : null
