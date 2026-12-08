// SELURUH data di file ini adalah DATA DEMO untuk keperluan tampilan sebelum
// Supabase/AI dikonfigurasi. Setiap record membawa isDemo: true agar komponen
// UI WAJIB menampilkan label "DEMO" dan tidak pernah mengklaimnya sebagai
// data aktual/terverifikasi (lihat master prompt #6).

import type { Competitor, MarketInsight, NicheAnalysis } from '@/types'

export const demoMarketInsights: MarketInsight[] = [
  { id: 'm1', country: 'United States', category: 'Technology', opportunityScore: 72, searchInterestTrend: [20,28,35,40,55,60,72,80,78,85,90,95], isDemo: true },
  { id: 'm2', country: 'United Kingdom', category: 'Health & Wellness', opportunityScore: 64, searchInterestTrend: [30,32,34,38,40,45,50,52,55,58,60,64], isDemo: true },
  { id: 'm3', country: 'Canada', category: 'Finance', opportunityScore: 58, searchInterestTrend: [40,41,42,44,45,47,49,50,52,54,56,58], isDemo: true }
]

export const demoCompetitors: Competitor[] = [
  { id: 'c1', name: 'Creator A', platform: 'youtube', followers: 265_000_000, engagementRate: 8.2, topTopic: 'Challenges', isDemo: true },
  { id: 'c2', name: 'Creator B', platform: 'tiktok', followers: 81_100_000, engagementRate: 7.1, topTopic: 'Magic Tricks', isDemo: true },
  { id: 'c3', name: 'Creator C', platform: 'youtube', followers: 20_400_000, engagementRate: 6.5, topTopic: 'Travel', isDemo: true }
]

export const demoNicheAnalyses: NicheAnalysis[] = [
  { id: 'n1', keyword: 'AI Tools', opportunityScore: 78, demandScore: 85, competitionScore: 70, monetizationScore: 92, generatedBy: 'rule-based', isDemo: true }
]
