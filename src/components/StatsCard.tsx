export default function StatsCard({
  label,
  value,
  sub,
  icon,
  color,
}: {
  label: string
  value: string | number
  sub?: string
  icon: string
  color: string
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-start gap-4 hover:border-gray-700 transition-colors">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${color}`}>
        {icon}
      </div>
      <div>
        <div className="text-gray-400 text-sm font-medium">{label}</div>
        <div className="text-white text-3xl font-bold mt-0.5">{value}</div>
        {sub && <div className="text-gray-500 text-xs mt-1">{sub}</div>}
      </div>
    </div>
  )
}
