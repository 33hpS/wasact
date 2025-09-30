import React from 'react'
import { Link } from 'react-router'

export interface QuickActionCardProps {
  title: string
  description: string
  icon: React.ElementType
  path: string
  colorClass?: string
  count?: number
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({ title, description, icon: Icon, path, colorClass = 'bg-blue-500', count }) => {
  return (
    <Link
      to={path}
      className="block bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow hover:transform hover:scale-105 duration-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-full ${colorClass}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {typeof count === 'number' && (
          <span className="bg-gray-100 text-gray-600 text-sm font-medium px-2 py-1 rounded-full">
            {count}
          </span>
        )}
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </Link>
  )
}

export default QuickActionCard
