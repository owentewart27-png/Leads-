'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Lead, StatsData } from '@/types'
import StatsCard from '@/components/StatsCard'
import LeadTable from '@/components/LeadTable'

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [stats, setStats] = useState<StatsData>({ totalLeads: 0, websitesGenerated: 0, avgRating: 0, noWebsiteLeads: 0 })
  const [filter, setFilter] = useState<'all' | 'no-website' | 'generated'>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/leads')
      .then(r => r.json())
      .then(d => {
        setLeads(d.leads || [])
        setStats(d.stats || {})
        setLoading(false)
      })
  }, [])

  const filtered = leads.filter(l => {
    if (filter === 'no-website') return !l.hasWebsite
    if (filter === 'generated') return l.status === 'generated'
    return true
  })

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-gray-400 mt-1">Find local business leads and generate professional websites</p>
          </div>
          <Link
            href="/find"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-indigo-500/20"
          >
            <span>⊕</span> Find New Leads
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatsCard
          label="Total Leads"
          value={stats.totalLeads}
          icon="◉"
          color="bg-indigo-500/20"
          sub="All discovered businesses"
        />
        <StatsCard
          label="No Website"
          value={stats.noWebsiteLeads}
          icon="❌"
          color="bg-red-500/20"
          sub="Potential opportunities"
        />
        <StatsCard
          label="Sites Generated"
          value={stats.websitesGenerated}
          icon="⚡"
          color="bg-green-500/20"
          sub="Websites created"
        />
        <StatsCard
          label="Avg Rating"
          value={`${stats.avgRating}★`}
          icon="⭐"
          color="bg-amber-500/20"
          sub="Across all leads"
        />
      </div>

      {/* Hero CTA */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-700/30 rounded-2xl p-8 mb-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl pointer-events-none" />
        <div className="relative">
          <h2 className="text-2xl font-bold text-white mb-2">
            🚀 Find businesses that need websites
          </h2>
          <p className="text-gray-300 mb-5 max-w-xl">
            Search for local businesses with great reviews but no online presence. Generate a professional website
            in seconds and close the deal.
          </p>
          <div className="flex gap-3">
            <Link
              href="/find"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors"
            >
              Start Finding Leads →
            </Link>
            <Link
              href="/leads"
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors"
            >
              View All Leads
            </Link>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="text-white font-semibold">Recent Leads</h2>
          <div className="flex gap-1 bg-gray-800 p-1 rounded-xl">
            {(['all', 'no-website', 'generated'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filter === f ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {f === 'all' ? 'All' : f === 'no-website' ? 'No Website' : 'Generated'}
              </button>
            ))}
          </div>
        </div>
        {loading ? (
          <div className="py-16 text-center text-gray-500">
            <div className="animate-spin text-3xl mb-3">◌</div>
            Loading leads...
          </div>
        ) : (
          <LeadTable leads={filtered.slice(0, 10)} />
        )}
        {filtered.length > 10 && (
          <div className="px-6 py-4 border-t border-gray-800 text-center">
            <Link href="/leads" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">
              View all {filtered.length} leads →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
