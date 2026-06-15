import { NextRequest, NextResponse } from 'next/server'
import { getLead, saveGeneratedWebsite, getGeneratedWebsite } from '@/lib/store'
import { generateWebsiteHTML } from '@/lib/websiteGenerator'

export async function POST(req: NextRequest) {
  const { leadId } = await req.json()

  const lead = getLead(leadId)
  if (!lead) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404 })
  }

  const existing = getGeneratedWebsite(leadId)
  if (existing) {
    return NextResponse.json({ html: existing.html, cached: true })
  }

  let html: string

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (apiKey) {
    try {
      const prompt = `Generate a complete, beautiful, mobile-responsive single-page HTML website for this business:

Business Name: ${lead.name}
Category: ${lead.category}
Address: ${lead.address}, ${lead.city}, ${lead.state}
Phone: ${lead.phone}
Rating: ${lead.rating} stars (${lead.reviewCount} reviews)
Description: ${lead.description}

Requirements:
- Full HTML document with inline CSS (no external dependencies)
- Sections: navigation, hero, about, services, reviews/testimonials, contact form, footer
- Professional design that matches the business category
- Include the real business details (name, phone, address, rating)
- Mobile responsive
- Smooth hover effects and clean typography
- A contact form with name, email, phone, message fields
- Return ONLY the HTML code, nothing else`

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 8192,
          messages: [{ role: 'user', content: prompt }],
        }),
      })

      const data = await response.json()
      html = data.content?.[0]?.text || generateWebsiteHTML(lead)

      if (!html.includes('<!DOCTYPE html>') && !html.includes('<html')) {
        html = generateWebsiteHTML(lead)
      }
    } catch {
      html = generateWebsiteHTML(lead)
    }
  } else {
    html = generateWebsiteHTML(lead)
  }

  saveGeneratedWebsite({ leadId, html, createdAt: new Date().toISOString() })

  return NextResponse.json({ html })
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const leadId = searchParams.get('leadId')
  if (!leadId) return NextResponse.json({ error: 'Missing leadId' }, { status: 400 })

  const site = getGeneratedWebsite(leadId)
  if (!site) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  return NextResponse.json(site)
}
