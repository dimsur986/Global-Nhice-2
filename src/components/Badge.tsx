import { useLanguage } from '@/contexts/LanguageContext'

export function DemoBadge() {
  const { t } = useLanguage()
  return <span className="demo-badge">{t('common.demoLabel')}</span>
}

export function AiBadge() {
  const { t } = useLanguage()
  return <span className="ai-badge">{t('common.aiLabel')}</span>
}
