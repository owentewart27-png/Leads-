import { NextRequest, NextResponse } from 'next/server'
import { Lead } from '@/types'
import { mockLeads } from '@/lib/mockData'
import { addLead, getAllLeads } from '@/lib/store'

function filterMockLeads(location: string, industry: string, minRating: number): Lead[] {
  let results = [...mockLeads]

  if (industry && industry !== 'all') {
    const kw = industry.toLowerCase()
    results = results.filter(
      l =>
        l.category.toLowerCase().includes(kw) ||
        l.name.toLowerCase().includes(kw) ||
        l.description.toLowerCase().includes(kw)
    )
  }

  results = results.filter(l => l.rating >= minRating)

  if (location && location.trim()) {
    const loc = location.toLowerCase()
    results = results.filter(
      l =>
        l.city.toLowerCase().includes(loc) ||
        l.state.toLowerCase().includes(loc) ||
        l.address.toLowerCase().includes(loc)
    )
  }

  return results.slice(0, 12)
}

async function searchGooglePlaces(
  location: string,
  industry: string,
  minRating: number,
  apiKey: string
): Promise<Lead[]> {
  const query = encodeURIComponent(`${industry} in ${location}`)
  const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&key=${apiKey}`

  const res = await fetch(url)
  const data = await res.json()

  if (data.status !== 'OK') return []

  const leads: Lead[] = data.results
    .filter((p: { rating?: number }) => (p.rating || 0) >= minRating)
    .slice(0, 15)
    .map(
      (p: {
        place_id: string
        name: string
        types?: string[]
        formatted_address?: string
        rating?: number
        user_ratings_total?: number
        website?: string
        formatted_phone_number?: string
        price_level?: number
      }) => ({
        id: `google-${p.place_id}`,
        name: p.name,
        category: p.types?.[0]?.replace(/_/g, ' ') || industry,
        address: p.formatted_address?.split(',')[0] || '',
        city: p.formatted_address?.split(',')[1]?.trim() || location,
        state: p.formatted_address?.split(',')[2]?.trim()?.split(' ')[1] || '',
        phone: p.formatted_phone_number || '',
        website: p.website || null,
        hasWebsite: !!p.website,
        rating: p.rating || 0,
        reviewCount: p.user_ratings_total || 0,
        description: `${p.name} is a ${industry} business located in ${location}.`,
        priceLevel: p.price_level,
        status: 'new' as const,
        createdAt: new Date().toISOString(),
      })
    )

  return leads
}

export async function POST(req: NextRequest) {
  const { location, industry, minRating = 4.0 } = await req.json()

  let results: Lead[] = []

  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  if (apiKey) {
    try {
      results = await searchGooglePlaces(location, industry, minRating, apiKey)
    } catch {
      results = filterMockLeads(location, industry, minRating)
    }
  } else {
    results = filterMockLeads(location, industry, minRating)
  }

  const existingIds = new Set(getAllLeads().map(l => l.id))
  for (const lead of results) {
    if (!existingIds.has(lead.id)) {
      addLead(lead)
    }
  }

  return NextResponse.json({ leads: results, total: results.length })
}
