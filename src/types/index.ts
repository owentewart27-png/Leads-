export interface Lead {
  id: string
  name: string
  category: string
  address: string
  city: string
  state: string
  phone: string
  website: string | null
  hasWebsite: boolean
  rating: number
  reviewCount: number
  description: string
  priceLevel?: number
  status: 'new' | 'contacted' | 'generated' | 'closed'
  createdAt: string
  generatedWebsite?: string
}

export interface SearchParams {
  location: string
  industry: string
  minRating: number
}

export interface ReviewAnalysis {
  score: number
  sentiment: 'positive' | 'neutral' | 'negative'
  recommendation: 'good' | 'skip'
  summary: string
  strengths: string[]
  concerns: string[]
}

export interface GeneratedWebsite {
  leadId: string
  html: string
  createdAt: string
}

export interface StatsData {
  totalLeads: number
  websitesGenerated: number
  avgRating: number
  noWebsiteLeads: number
}
