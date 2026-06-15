import clsx from 'clsx'

const config = {
  new: { label: 'New', cls: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  contacted: { label: 'Contacted', cls: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  generated: { label: 'Site Generated', cls: 'bg-green-500/20 text-green-400 border-green-500/30' },
  closed: { label: 'Closed', cls: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
}

export default function StatusBadge({ status }: { status: 'new' | 'contacted' | 'generated' | 'closed' }) {
  const { label, cls } = config[status] || config.new
  return (
    <span className={clsx('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', cls)}>
      {label}
    </span>
  )
}
