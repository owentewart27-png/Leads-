'use client'
import { useEffect, useState } from 'react'
import { Lead } from '@/types'
import LeadTable from '@/components/LeadTable'
import Link from 'next/link'

export default function AllLeads() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'no-website' | 'generated'>('all')
  const [sortBy, setSortBy] = useState<'rating' | 'reviews' | 'date'>('date')

  useEffect(() => {
    fetch('/api/leads')
      .then(r => r.json())
      .then(d => {
        setLeads(d.leads || [])
        setLoading(false)
      })
  }, [])

  const filtered = leads
    .filter(l => {
      if (filter === 'no-website') return !l.hasWebsite
      if (filter === 'generated') return l.status === 'generated'
      return true
    })
    .filter(l => {
      if (!search) return true
      const q = search.toLowerCase()
      return (
        l.name.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q)
      )
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">All Leads</h1>
          <p className="text-gray-400 mt-1">{leads.length} businesses discovered</p>
        </div>
        <Link
          href="/find"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors"
        >
          ⊕ Find More Leads
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 mb-6 flex items-center gap-4">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search by name, category, or city..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
        />

        <div className="flex gap-1 bg-gray-800 p-1 rounded-xl">
          {(['all', 'no-website', 'generated'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                filter === f ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {f === 'all' ? 'All' : f === 'no-website' ? '❌ No Website' : '⚡ Generated'}
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as 'rating' | 'reviews' | 'date')}
          className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-gray-300 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
        >
          <option value="date">Sort: Newest</option>
          <option value="rating">Sort: Rating</option>
          <option value="reviews">Sort: Reviews</option>
        </select>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl">
        {loading ? (
          <div className="py-16 text-center text-gray-500">
            <div className="animate-spin text-3xl mb-3">◌</div>
            Loading leads...
          </div>
        ) : (
          <LeadTable leads={filtered} />
        )}
      </div>
    </div>
  )
}
