import React from 'react'
import { TrendingUp, TrendingDown, Home, Users, DollarSign, AlertTriangle } from 'lucide-react'

const stats = [
  {
    title: 'Total Revenue',
    value: '$24,680',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-green-600'
  },
  {
    title: 'Active Properties',
    value: '12',
    change: '+2',
    trend: 'up',
    icon: Home,
    color: 'text-blue-600'
  },
  {
    title: 'Occupancy Rate',
    value: '94.2%',
    change: '+3.1%',
    trend: 'up',
    icon: Users,
    color: 'text-purple-600'
  },
  {
    title: 'Avg. Days Vacant',
    value: '6.8',
    change: '-2.3',
    trend: 'down',
    icon: AlertTriangle,
    color: 'text-orange-600'
  }
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown
        
        return (
          <div key={index} className="bg-surface rounded-lg shadow-card p-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-lg ${stat.color} bg-opacity-10`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className={`flex items-center text-sm ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                <TrendIcon className="w-4 h-4 mr-1" />
                {stat.change}
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.title}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}