'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Lead } from '@/types'
import RatingStars from '@/components/RatingStars'
import StatusBadge from '@/components/StatusBadge'

export default function LeadDetail() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [lead, setLead] = useState<Lead | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/leads/${id}`)
      .then(r => r.json())
      .then(d => {
        if (d.error) router.push('/leads')
        else setLead(d)
        setLoading(false)
      })
  }, [id, router])

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center h-96">
        <div className="text-gray-500 animate-spin text-3xl">◌</div>
      </div>
    )
  }

  if (!lead) return null

  const reviewSamples = [
    {
      author: 'Sarah M.',
      rating: 5,
      text: `Absolutely love ${lead.name}! The team is incredibly professional and always delivers amazing results. I've been coming here for years and will never go anywhere else.`,
      date: '2 weeks ago',
    },
    {
      author: 'James K.',
      rating: 5,
      text: `Best ${lead.category.toLowerCase()} experience I've ever had. The quality is top-notch and the staff is so friendly. Highly recommend to everyone!`,
      date: '1 month ago',
    },
    {
      author: 'Emily R.',
      rating: 4,
      text: `Really happy with the service. Very professional and the results exceeded my expectations. Will definitely be back and referring friends.`,
      date: '3 weeks ago',
    },
    {
      author: 'David L.',
      rating: 5,
      text: `Found this place through a Google search and couldn't be more pleased. The attention to detail is unmatched. 10/10 recommend!`,
      date: '2 months ago',
    },
  ]

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
        <Link href="/leads" className="hover:text-white transition-colors">All Leads</Link>
        <span>›</span>
        <span className="text-gray-300">{lead.name}</span>
      </div>

      {/* Header */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">{lead.name}</h1>
            <div className="text-indigo-400 font-medium mt-0.5">{lead.category}</div>
            <div className="flex items-center gap-3 mt-3">
              <RatingStars rating={lead.rating} size="md" />
              <span className="text-amber-400 font-bold">{lead.rating}</span>
              <span className="text-gray-400 text-sm">{lead.reviewCount} reviews on Google</span>
            </div>
          </div>
          <StatusBadge status={lead.status} />
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-800">
          <div>
            <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Address</div>
            <div className="text-white text-sm">{lead.address}</div>
            <div className="text-gray-300 text-sm">{lead.city}, {lead.state}</div>
          </div>
          <div>
            <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Phone</div>
            <a href={`tel:${lead.phone}`} className="text-indigo-400 hover:text-indigo-300 text-sm">
              {lead.phone}
            </a>
          </div>
          <div>
            <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Website</div>
            {lead.hasWebsite && lead.website ? (
              <a href={lead.website} target="_blank" rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 text-sm truncate block">
                {lead.website}
              </a>
            ) : (
              <span className="text-red-400 text-sm">❌ No website</span>
            )}
          </div>
        </div>

        {lead.description && (
          <div className="mt-4 pt-4 border-t border-gray-800">
            <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Description</div>
            <p className="text-gray-300 text-sm leading-relaxed">{lead.description}</p>
          </div>
        )}
      </div>

      {/* Opportunity Analysis */}
      <div className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border border-indigo-700/30 rounded-2xl p-6 mb-6">
        <h2 className="text-white font-semibold mb-4">🎯 Opportunity Analysis</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-900/50 rounded-xl p-4">
            <div className="text-2xl font-bold text-green-400 mb-1">
              {lead.rating >= 4.5 ? 'Excellent' : lead.rating >= 4.0 ? 'Good' : 'Fair'}
            </div>
            <div className="text-gray-400 text-sm">Review Quality</div>
            <div className="text-gray-500 text-xs mt-1">{lead.rating}★ average</div>
          </div>
          <div className="bg-gray-900/50 rounded-xl p-4">
            <div className={`text-2xl font-bold mb-1 ${!lead.hasWebsite ? 'text-red-400' : 'text-gray-400'}`}>
              {!lead.hasWebsite ? 'High' : 'Low'}
            </div>
            <div className="text-gray-400 text-sm">Website Need</div>
            <div className="text-gray-500 text-xs mt-1">
              {!lead.hasWebsite ? 'No website found' : 'Already has site'}
            </div>
          </div>
          <div className="bg-gray-900/50 rounded-xl p-4">
            <div className="text-2xl font-bold text-indigo-400 mb-1">
              {lead.reviewCount > 200 ? 'High' : lead.reviewCount > 50 ? 'Medium' : 'Growing'}
            </div>
            <div className="text-gray-400 text-sm">Engagement</div>
            <div className="text-gray-500 text-xs mt-1">{lead.reviewCount} total reviews</div>
          </div>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
        <h2 className="text-white font-semibold mb-4">Recent Reviews</h2>
        <div className="space-y-4">
          {reviewSamples.map((r, i) => (
            <div key={i} className="bg-gray-800/50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                    {r.author[0]}
                  </div>
                  <span className="text-white font-medium text-sm">{r.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400 text-sm">{'★'.repeat(r.rating)}</span>
                  <span className="text-gray-500 text-xs">{r.date}</span>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex gap-4">
        <Link
          href={`/generate/${lead.id}`}
          className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-4 rounded-2xl font-semibold text-center transition-colors shadow-lg shadow-indigo-500/20"
        >
          {lead.status === 'generated' ? '👁️ View Generated Website' : '⚡ Generate Website Now'}
        </Link>
        <Link
          href="/leads"
          className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-6 py-4 rounded-2xl font-semibold transition-colors"
        >
          ← Back to Leads
        </Link>
      </div>
    </div>
  )
}
