'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: '◉' },
  { href: '/find', label: 'Find Leads', icon: '⊕' },
  { href: '/leads', label: 'All Leads', icon: '≡' },
]

export default function Sidebar() {
  const path = usePathname()
  return (
    <aside className="w-64 min-h-screen bg-gray-900 border-r border-gray-800 flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
            L
          </div>
          <div>
            <div className="text-white font-bold text-base leading-tight">SiteDrop</div>
            <div className="text-gray-500 text-xs">AI Lead Platform</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {nav.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
              path === item.href
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            )}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-xl p-4 border border-indigo-800/30">
          <div className="text-white text-sm font-semibold mb-1">Add API Keys</div>
          <div className="text-gray-400 text-xs leading-relaxed">
            Add Google Places & Anthropic keys to unlock real leads and AI websites.
          </div>
          <div className="mt-2 text-indigo-400 text-xs font-medium">.env.local →</div>
        </div>
      </div>
    </aside>
  )
}
