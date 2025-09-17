import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', revenue: 18000, occupancy: 89 },
  { month: 'Feb', revenue: 19500, occupancy: 92 },
  { month: 'Mar', revenue: 21200, occupancy: 88 },
  { month: 'Apr', revenue: 22800, occupancy: 94 },
  { month: 'May', revenue: 24100, occupancy: 96 },
  { month: 'Jun', revenue: 24680, occupancy: 94 },
]

export function RevenueChart() {
  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h3 className="text-heading font-semibold">Revenue & Occupancy Trends</h3>
        <select className="mt-2 sm:mt-0 border border-gray-300 rounded-md px-3 py-2 text-sm">
          <option>Last 6 months</option>
          <option>Last year</option>
          <option>All time</option>
        </select>
      </div>
      
      <div className="h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 12px hsla(0, 0%, 0%, 0.08)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="hsl(210, 70%, 50%)" 
              strokeWidth={3}
              dot={{ fill: 'hsl(210, 70%, 50%)', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}