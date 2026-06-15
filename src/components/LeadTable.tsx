import Link from 'next/link'
import { Lead } from '@/types'
import RatingStars from './RatingStars'
import StatusBadge from './StatusBadge'

export default function LeadTable({ leads }: { leads: Lead[] }) {
  if (leads.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <div className="text-4xl mb-3">🔍</div>
        <div className="text-lg font-medium text-gray-400">No leads found</div>
        <div className="text-sm mt-1">Try searching for leads in the Find Leads page</div>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-800">
            {['Business', 'Category', 'Location', 'Rating', 'Reviews', 'Website', 'Status', 'Actions'].map(h => (
              <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800/50">
          {leads.map(lead => (
            <tr key={lead.id} className="hover:bg-gray-800/30 transition-colors group">
              <td className="px-4 py-4">
                <div className="text-white font-medium text-sm group-hover:text-indigo-300 transition-colors">
                  {lead.name}
                </div>
                <div className="text-gray-500 text-xs mt-0.5">{lead.phone}</div>
              </td>
              <td className="px-4 py-4">
                <span className="text-gray-400 text-sm">{lead.category}</span>
              </td>
              <td className="px-4 py-4">
                <div className="text-gray-400 text-sm">
                  {lead.city}, {lead.state}
                </div>
              </td>
              <td className="px-4 py-4">
                <div className="flex items-center gap-1.5">
                  <RatingStars rating={lead.rating} />
                  <span className="text-amber-400 text-sm font-semibold">{lead.rating}</span>
                </div>
              </td>
              <td className="px-4 py-4">
                <span className="text-gray-300 text-sm">{lead.reviewCount}</span>
              </td>
              <td className="px-4 py-4">
                <span
                  className={`text-xs font-medium ${lead.hasWebsite ? 'text-gray-400' : 'text-red-400'}`}
                >
                  {lead.hasWebsite ? '✓ Yes' : '✗ No'}
                </span>
              </td>
              <td className="px-4 py-4">
                <StatusBadge status={lead.status} />
              </td>
              <td className="px-4 py-4">
                <div className="flex gap-2">
                  <Link
                    href={`/leads/${lead.id}`}
                    className="text-xs text-gray-400 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700"
                  >
                    View
                  </Link>
                  <Link
                    href={`/generate/${lead.id}`}
                    className="text-xs text-white transition-colors px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500"
                  >
                    {lead.status === 'generated' ? 'Preview' : 'Generate'}
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
