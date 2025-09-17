import React from 'react'
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

const alerts = [
  {
    id: 1,
    property: '123 Oak Street',
    type: 'price_increase',
    message: 'Market analysis suggests 8% price increase',
    impact: '+$240/month',
    urgency: 'medium'
  },
  {
    id: 2,
    property: '456 Pine Ave',
    type: 'vacancy_risk',
    message: 'High vacancy risk detected',
    impact: 'Review pricing',
    urgency: 'high'
  },
  {
    id: 3,
    property: '789 Elm Drive',
    type: 'competitive',
    message: 'Below market rate',
    impact: '+$180/month',
    urgency: 'low'
  }
]

export function PricingAlerts() {
  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <h3 className="text-heading font-semibold mb-4">AI Pricing Alerts</h3>
      
      <div className="space-y-4">
        {alerts.map((alert) => {
          const getIcon = () => {
            switch (alert.type) {
              case 'price_increase':
                return <TrendingUp className="w-5 h-5 text-green-600" />
              case 'vacancy_risk':
                return <AlertCircle className="w-5 h-5 text-red-600" />
              case 'competitive':
                return <TrendingDown className="w-5 h-5 text-orange-600" />
              default:
                return <AlertCircle className="w-5 h-5 text-gray-600" />
            }
          }
          
          const getUrgencyColor = () => {
            switch (alert.urgency) {
              case 'high':
                return 'border-l-red-500'
              case 'medium':
                return 'border-l-orange-500'
              case 'low':
                return 'border-l-green-500'
              default:
                return 'border-l-gray-500'
            }
          }
          
          return (
            <div 
              key={alert.id} 
              className={`border-l-4 ${getUrgencyColor()} bg-gray-50 p-4 rounded-r-lg`}
            >
              <div className="flex items-start">
                <div className="mr-3 mt-0.5">{getIcon()}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{alert.property}</p>
                  <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                  <p className="text-sm font-medium text-green-600 mt-1">{alert.impact}</p>
                </div>
              </div>
              
              <div className="mt-3 flex flex-col sm:flex-row gap-2">
                <button className="flex-1 bg-primary text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-opacity-90 transition-colors">
                  Apply
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors">
                  Review
                </button>
              </div>
            </div>
          )
        })}
      </div>
      
      <button className="w-full mt-4 text-primary text-sm font-medium hover:underline">
        View All Alerts →
      </button>
    </div>
  )
}