'use client'

interface TodoStatsProps {
  stats: {
    total: number
    completed: number
    active: number
  }
  filter: 'all' | 'active' | 'completed'
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void
  onClearCompleted: () => void
}

export default function TodoStats({ stats, filter, onFilterChange, onClearCompleted }: TodoStatsProps) {
  if (stats.total === 0) {
    return null
  }

  const filterButtons = [
    { key: 'all' as const, label: 'All', count: stats.total },
    { key: 'active' as const, label: 'Active', count: stats.active },
    { key: 'completed' as const, label: 'Completed', count: stats.completed },
  ]

  return (
    <div className="stats-card">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          {filterButtons.map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => onFilterChange(key)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                filter === key
                  ? 'bg-primary-100 text-primary-700 border border-primary-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-transparent'
              }`}
            >
              {label} ({count})
            </button>
          ))}
        </div>
        
        {/* Clear Completed Button */}
        {stats.completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-sm text-gray-600 hover:text-red-600 font-medium transition-colors duration-200"
          >
            Clear completed ({stats.completed})
          </button>
        )}
      </div>
      
      {/* Progress Bar */}
      {stats.total > 0 && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Progress</span>
            <span>{Math.round((stats.completed / stats.total) * 100)}% complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${(stats.completed / stats.total) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}