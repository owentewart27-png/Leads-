import { Lead, GeneratedWebsite } from '@/types'
import { mockLeads } from './mockData'

const leadsStore = new Map<string, Lead>(mockLeads.map(l => [l.id, l]))
const websitesStore = new Map<string, GeneratedWebsite>()

export function getAllLeads(): Lead[] {
  return Array.from(leadsStore.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export function getLead(id: string): Lead | undefined {
  return leadsStore.get(id)
}

export function addLead(lead: Lead): void {
  leadsStore.set(lead.id, lead)
}

export function updateLead(id: string, updates: Partial<Lead>): Lead | undefined {
  const lead = leadsStore.get(id)
  if (!lead) return undefined
  const updated = { ...lead, ...updates }
  leadsStore.set(id, updated)
  return updated
}

export function getGeneratedWebsite(leadId: string): GeneratedWebsite | undefined {
  return websitesStore.get(leadId)
}

export function saveGeneratedWebsite(site: GeneratedWebsite): void {
  websitesStore.set(site.leadId, site)
  updateLead(site.leadId, { status: 'generated', generatedWebsite: site.html })
}

export function getStats() {
  const leads = getAllLeads()
  const generated = leads.filter(l => l.status === 'generated').length
  const noWebsite = leads.filter(l => !l.hasWebsite).length
  const avgRating =
    leads.length > 0
      ? leads.reduce((sum, l) => sum + l.rating, 0) / leads.length
      : 0

  return {
    totalLeads: leads.length,
    websitesGenerated: generated,
    avgRating: Math.round(avgRating * 10) / 10,
    noWebsiteLeads: noWebsite,
  }
}
