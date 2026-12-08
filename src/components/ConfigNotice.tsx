import { env } from '@/config/env'
import { useLanguage } from '@/contexts/LanguageContext'

// Ditampilkan sebagai pesan jelas (bukan error kosong/halaman putih) ketika
// Supabase belum dikonfigurasi, sesuai master prompt #4.
export default function ConfigNotice() {
  const { t } = useLanguage()
  if (env.isConfigured) return null

  return (
    <div className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-200">
      <p className="font-semibold">{t('common.configRequired')}</p>
      <p className="mt-1">{t('common.configRequiredBody')}</p>
      <p className="mt-1 text-xs opacity-80">
        Missing: {env.missing.join(', ') || '-'}
      </p>
    </div>
  )
}
