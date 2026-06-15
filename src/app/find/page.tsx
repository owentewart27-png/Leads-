'use client'
import { useState } from 'react'
import { Lead } from '@/types'
import LeadCard from '@/components/LeadCard'

const industries = [
  'all',
  'Restaurant',
  'Auto Repair',
  'Hair Salon',
  'Bakery',
  'Fitness Center',
  'Dentist',
  'Landscaping',
  'Veterinarian',
  'Plumber',
  'Electrician',
  'Cleaning Service',
  'Chiropractor',
  'Daycare',
]

export default function FindLeads() {
  const [location, setLocation] = useState('')
  const [industry, setIndustry] = useState('all')
  const [minRating, setMinRating] = useState(4.0)
  const [results, setResults] = useState<Lead[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState('')

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSearched(false)

    try {
      const res = await fetch('/api/leads/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ location, industry, minRating }),
      })
      const data = await res.json()
      setResults(data.leads || [])
      setSearched(true)
    } catch {
      setError('Failed to search. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const noWebsite = results.filter(l => !l.hasWebsite)

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Find Leads</h1>
        <p className="text-gray-400 mt-1">Search for businesses with great reviews that need a website</p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8"
      >
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">📍 Location</label>
            <input
              type="text"
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="e.g. Austin, TX or New York"
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">🏪 Industry</label>
            <select
              value={industry}
              onChange={e => setIndustry(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            >
              {industries.map(i => (
                <option key={i} value={i}>
                  {i === 'all' ? 'All Industries' : i}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">
              ⭐ Min Rating: <span className="text-indigo-400 font-semibold">{minRating}</span>
            </label>
            <input
              type="range"
              min="3"
              max="5"
              step="0.1"
              value={minRating}
              onChange={e => setMinRating(parseFloat(e.target.value))}
              className="w-full mt-3 accent-indigo-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>3.0</span>
              <span>4.0</span>
              <span>5.0</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="flex items-center justify-between">
          <p className="text-gray-500 text-sm">
            {!process.env.GOOGLE_PLACES_API_KEY
              ? '📋 Using demo data — add GOOGLE_PLACES_API_KEY for real results'
              : '🔍 Searching Google Places API'}
          </p>
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">◌</span> Searching...
              </>
            ) : (
              <>⊕ Search Leads</>
            )}
          </button>
        </div>
      </form>

      {/* Results */}
      {searched && (
        <>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-white font-semibold text-xl">
                {results.length} leads found
              </h2>
              {noWebsite.length > 0 && (
                <p className="text-indigo-400 text-sm mt-0.5">
                  🎯 {noWebsite.length} have no website — prime opportunities!
                </p>
              )}
            </div>
            <div className="flex gap-2 text-xs">
              <span className="px-3 py-1.5 bg-gray-800 rounded-full text-gray-400">
                {results.filter(l => l.rating >= 4.5).length} with 4.5★+
              </span>
              <span className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full text-red-400">
                {noWebsite.length} no website
              </span>
            </div>
          </div>

          {results.length === 0 ? (
            <div className="text-center py-16 bg-gray-900 border border-gray-800 rounded-2xl">
              <div className="text-4xl mb-3">🔍</div>
              <div className="text-white font-semibold text-lg">No leads found</div>
              <div className="text-gray-400 text-sm mt-1">Try a different location or industry</div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {results.map(lead => (
                <LeadCard key={lead.id} lead={lead} />
              ))}
            </div>
          )}
        </>
      )}

      {!searched && !loading && (
        <div className="text-center py-24 border-2 border-dashed border-gray-800 rounded-2xl">
          <div className="text-5xl mb-4">🎯</div>
          <div className="text-white font-semibold text-xl mb-2">Start Your Lead Search</div>
          <div className="text-gray-400 max-w-md mx-auto">
            Enter a location and industry above to find local businesses with great reviews that need a website.
          </div>
        </div>
      )}
    </div>
  )
}
