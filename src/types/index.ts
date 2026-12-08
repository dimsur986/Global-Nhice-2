export type Language = 'en' | 'id'
export type Theme = 'light' | 'dark' | 'system'

export interface MarketInsight {
  id: string
  country: string
  category: string
  opportunityScore: number
  searchInterestTrend: number[]
  isDemo: boolean
}

export interface Competitor {
  id: string
  name: string
  platform: 'youtube' | 'tiktok' | 'instagram'
  followers: number
  engagementRate: number
  topTopic: string
  isDemo: boolean
}

export interface NicheAnalysis {
  id: string
  keyword: string
  opportunityScore: number
  demandScore: number
  competitionScore: number
  monetizationScore: number
  generatedBy: 'ai' | 'rule-based'
  isDemo: boolean
}

export interface ContentCalendarItem {
  id: string
  date: string
  title: string
  platform: string
}

export interface GeneratedHook {
  id: string
  text: string
  niche: string
  language: Language
  source: 'ai' | 'demo'
}

export interface UsageLogEntry {
  id: string
  userId: string
  feature: string
  tokensUsed: number
  createdAt: string
}
