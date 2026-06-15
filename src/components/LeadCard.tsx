import Link from 'next/link'
import { Lead } from '@/types'
import RatingStars from './RatingStars'
import StatusBadge from './StatusBadge'

export default function LeadCard({ lead }: { lead: Lead }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-indigo-500/50 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/5 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-base truncate group-hover:text-indigo-300 transition-colors">
            {lead.name}
          </h3>
          <div className="text-gray-500 text-xs mt-0.5">{lead.category}</div>
        </div>
        <StatusBadge status={lead.status} />
      </div>

      <div className="flex items-center gap-2 mb-3">
        <RatingStars rating={lead.rating} />
        <span className="text-amber-400 text-sm font-semibold">{lead.rating}</span>
        <span className="text-gray-500 text-xs">({lead.reviewCount} reviews)</span>
      </div>

      <div className="text-gray-400 text-xs mb-1 flex items-center gap-1">
        <span>📍</span>
        {lead.address}, {lead.city}, {lead.state}
      </div>
      <div className="text-gray-400 text-xs mb-3 flex items-center gap-1">
        <span>📞</span>
        {lead.phone}
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span
          className={`text-xs px-2 py-0.5 rounded-full border ${
            lead.hasWebsite
              ? 'text-gray-400 border-gray-700 bg-gray-800'
              : 'text-red-400 border-red-500/30 bg-red-500/10'
          }`}
        >
          {lead.hasWebsite ? '🌐 Has Website' : '❌ No Website'}
        </span>
      </div>

      <div className="flex gap-2">
        <Link
          href={`/leads/${lead.id}`}
          className="flex-1 text-center bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white text-xs font-medium py-2 rounded-lg transition-colors"
        >
          View Lead
        </Link>
        <Link
          href={`/generate/${lead.id}`}
          className="flex-1 text-center bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium py-2 rounded-lg transition-colors"
        >
          {lead.status === 'generated' ? '✓ View Site' : '⚡ Generate Site'}
        </Link>
      </div>
    </div>
  )
}
