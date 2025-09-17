import React from 'react'
import { ListingSyndicationWidget } from './listings/ListingSyndicationWidget'
import { ListingPerformance } from './listings/ListingPerformance'

export function Listings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-heading font-semibold">Listing Management</h2>
        <p className="text-body text-gray-600 mt-1">
          Syndicate and manage your property listings across multiple platforms
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ListingSyndicationWidget />
        <ListingPerformance />
      </div>
    </div>
  )
}