import { createContext, useContext, useMemo, useState, ReactNode } from 'react'
import en from '@/i18n/en.json'
import id from '@/i18n/id.json'
import type { Language } from '@/types'

// Catatan: "Interface language" (bahasa UI) dan "Content language / target market"
// (bahasa & target konten di modul Content Strategy / AI Studio) adalah DUA
// pengaturan YANG TERPISAH, sesuai ketentuan pada master prompt (#6):
// "Target market dan bahasa konten harus independen."
// Context ini HANYA mengatur bahasa antarmuka (interface language).

const dictionaries: Record<Language, Record<string, string>> = { en, id }

interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('gna.interfaceLanguage')
    return stored === 'en' || stored === 'id' ? stored : 'id'
  })

  const setAndPersist = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem('gna.interfaceLanguage', lang)
  }

  const t = useMemo(() => {
    const dict = dictionaries[language]
    return (key: string) => dict[key] ?? key
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage: setAndPersist, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
