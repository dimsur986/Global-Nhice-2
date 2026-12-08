import { useLanguage } from '@/contexts/LanguageContext'
import { useTheme } from '@/contexts/ThemeContext'
import type { Language, Theme } from '@/types'

export default function Settings() {
  const { language, setLanguage, t } = useLanguage()
  const { theme, setTheme } = useTheme()

  return (
    <div>
      <h1 className="text-2xl font-bold">Settings & Preferences</h1>
      <p className="text-slate-500">Customize your experience</p>

      <div className="mt-6 max-w-lg rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-800">
        <h3 className="mb-3 font-semibold">Language Settings</h3>

        <label className="mb-1 block text-sm text-slate-500">Interface Language</label>
        <select
          className="mb-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
        >
          <option value="en">English</option>
          <option value="id">Bahasa Indonesia</option>
        </select>

        <p className="mb-4 text-xs text-slate-400">
          Catatan: bahasa antarmuka ini terpisah dari "Content Language" di AI
          Content Studio dan "Target Market" di Content Strategy — keduanya
          dapat diatur secara independen.
        </p>

        <h3 className="mb-3 font-semibold">Theme</h3>
        <select
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
          value={theme}
          onChange={(e) => setTheme(e.target.value as Theme)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System</option>
        </select>
      </div>

      <p className="mt-2 text-xs text-slate-400">{t('nav.settings')}</p>
    </div>
  )
}
