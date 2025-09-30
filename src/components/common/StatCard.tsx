import React from 'react'

export interface StatCardProps {
  title: string
  value: React.ReactNode
  icon: React.ElementType
  colorClass?: string
  trend?: string
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, colorClass = 'bg-gray-100', trend }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {trend && (
            <p className={`text-sm mt-1 ${trend.includes('+') ? 'text-green-600' : 'text-red-600'}`}>{trend}</p>
          )}
        </div>
        <div className={`p-3 rounded-full ${colorClass}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )
}

export default StatCard
