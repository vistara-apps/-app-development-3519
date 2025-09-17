import React from 'react'
import { DashboardStats } from './dashboard/DashboardStats'
import { RevenueChart } from './dashboard/RevenueChart'
import { RecentActivity } from './dashboard/RecentActivity'
import { PricingAlerts } from './dashboard/PricingAlerts'

export function Dashboard() {
  return (
    <div className="space-y-6">
      <DashboardStats />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <PricingAlerts />
        </div>
      </div>
      
      <RecentActivity />
    </div>
  )
}