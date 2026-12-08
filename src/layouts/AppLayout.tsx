import { NavLink, Outlet } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'

const navItems = [
  { to: '/', key: 'nav.dashboard' },
  { to: '/market-intelligence', key: 'nav.marketIntelligence' },
  { to: '/competitor-intelligence', key: 'nav.competitorIntelligence' },
  { to: '/niche-analyzer', key: 'nav.nicheAnalyzer' },
  { to: '/content-strategy', key: 'nav.contentStrategy' },
  { to: '/ai-content-studio', key: 'nav.aiContentStudio' },
  { to: '/performance-center', key: 'nav.performanceCenter' }
]

const bottomItems = [
  { to: '/settings', key: 'nav.settings' },
  { to: '/subscription', key: 'nav.subscription' }
]

export default function AppLayout() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-slate-900 p-4 text-slate-100 md:flex">
        <div className="mb-6 px-2">
          <p className="text-lg font-bold">
            GLOBAL-NICHE <span className="text-brand-400">AI</span>
          </p>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm ${
                  isActive ? 'bg-brand-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              {t(item.key)}
            </NavLink>
          ))}
        </nav>
        <div className="mt-4 space-y-1 border-t border-slate-800 pt-4">
          {bottomItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm ${
                  isActive ? 'bg-brand-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              {t(item.key)}
            </NavLink>
          ))}
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}
