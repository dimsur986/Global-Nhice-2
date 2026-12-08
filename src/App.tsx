import { Routes, Route } from 'react-router-dom'
import AppLayout from '@/layouts/AppLayout'
import Dashboard from '@/pages/Dashboard'
import MarketIntelligence from '@/pages/MarketIntelligence'
import CompetitorIntelligence from '@/pages/CompetitorIntelligence'
import NicheAnalyzer from '@/pages/NicheAnalyzer'
import ContentStrategy from '@/pages/ContentStrategy'
import AIContentStudio from '@/pages/AIContentStudio'
import PerformanceCenter from '@/pages/PerformanceCenter'
import Settings from '@/pages/Settings'
import Subscription from '@/pages/Subscription'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/market-intelligence" element={<MarketIntelligence />} />
        <Route path="/competitor-intelligence" element={<CompetitorIntelligence />} />
        <Route path="/niche-analyzer" element={<NicheAnalyzer />} />
        <Route path="/content-strategy" element={<ContentStrategy />} />
        <Route path="/ai-content-studio" element={<AIContentStudio />} />
        <Route path="/performance-center" element={<PerformanceCenter />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
