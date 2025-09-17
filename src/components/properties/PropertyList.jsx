import React, { useState } from 'react'
import { PropertyCard } from './PropertyCard'
import { Search, Filter } from 'lucide-react'

// Mock data
const mockProperties = [
  {
    id: 1,
    address: '123 Oak Street',
    city: 'Seattle',
    state: 'WA',
    zip: '98101',
    bedrooms: 2,
    bathrooms: 1,
    sqft: 950,
    currentPrice: 1800,
    listingStatus: 'occupied',
    tenantName: 'Sarah Johnson',
    leaseEnd: '2024-08-15',
    aiRecommendedPrice: 1920,
    occupancyRate: 95,
    monthlyRevenue: 1800,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400'
  },
  {
    id: 2,
    address: '456 Pine Avenue',
    city: 'Seattle',
    state: 'WA',
    zip: '98102',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1200,
    currentPrice: 2400,
    listingStatus: 'vacant',
    tenantName: null,
    leaseEnd: null,
    aiRecommendedPrice: 2600,
    occupancyRate: 0,
    monthlyRevenue: 0,
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400'
  },
  {
    id: 3,
    address: '789 Elm Drive',
    city: 'Seattle',
    state: 'WA',
    zip: '98103',
    bedrooms: 1,
    bathrooms: 1,
    sqft: 750,
    currentPrice: 1400,
    listingStatus: 'occupied',
    tenantName: 'Mike Chen',
    leaseEnd: '2024-12-01',
    aiRecommendedPrice: 1580,
    occupancyRate: 100,
    monthlyRevenue: 1400,
    imageUrl: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400'
  }
]

export function PropertyList({ onEditProperty }) {
  const [properties] = useState(mockProperties)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.city.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || property.listingStatus === statusFilter
    
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search properties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="occupied">Occupied</option>
            <option value="vacant">Vacant</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            onEdit={() => onEditProperty(property)}
          />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No properties found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}