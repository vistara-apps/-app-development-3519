import React from 'react'
import { Calendar, MapPin, User, DollarSign } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const activities = [
  {
    id: 1,
    type: 'application',
    title: 'New application received',
    description: 'Sarah Johnson applied for 123 Oak Street',
    time: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    icon: User,
    color: 'text-blue-600'
  },
  {
    id: 2,
    type: 'pricing',
    title: 'Price updated automatically',
    description: '456 Pine Ave rent increased to $1,480/month',
    time: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    icon: DollarSign,
    color: 'text-green-600'
  },
  {
    id: 3,
    type: 'listing',
    title: 'Listing syndicated',
    description: '789 Elm Drive published to 5 platforms',
    time: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    icon: MapPin,
    color: 'text-purple-600'
  },
  {
    id: 4,
    type: 'viewing',
    title: 'Property viewing scheduled',
    description: 'Tour booked for 123 Oak Street tomorrow at 2 PM',
    time: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    icon: Calendar,
    color: 'text-orange-600'
  }
]

export function RecentActivity() {
  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-heading font-semibold">Recent Activity</h3>
        <button className="text-primary text-sm font-medium hover:underline">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon
          
          return (
            <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`p-2 rounded-lg ${activity.color} bg-opacity-10 flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${activity.color}`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDistanceToNow(activity.time, { addSuffix: true })}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}