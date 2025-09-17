import React from 'react'
import { 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  DollarSign, 
  TrendingUp, 
  Edit, 
  MoreVertical,
  User,
  Calendar
} from 'lucide-react'

export function PropertyCard({ property, onEdit }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'occupied':
        return 'bg-green-100 text-green-800'
      case 'vacant':
        return 'bg-red-100 text-red-800'
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const priceDifference = property.aiRecommendedPrice - property.currentPrice
  const priceDifferencePercent = ((priceDifference / property.currentPrice) * 100).toFixed(1)

  return (
    <div className="bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Property Image */}
      <div className="relative h-48">
        <img
          src={property.imageUrl}
          alt={property.address}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(property.listingStatus)}`}>
            {property.listingStatus}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <button className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-colors">
            <MoreVertical className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-gray-900">{property.address}</h3>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <MapPin className="w-4 h-4 mr-1" />
              {property.city}, {property.state} {property.zip}
            </div>
          </div>
          <button
            onClick={onEdit}
            className="p-2 text-gray-400 hover:text-primary transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
        </div>

        {/* Property Specs */}
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <Bed className="w-4 h-4 mr-1" />
            {property.bedrooms} bed
          </div>
          <div className="flex items-center">
            <Bath className="w-4 h-4 mr-1" />
            {property.bathrooms} bath
          </div>
          <div className="flex items-center">
            <Square className="w-4 h-4 mr-1" />
            {property.sqft} sqft
          </div>
        </div>

        {/* Current Tenant Info */}
        {property.tenantName && (
          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <div className="flex items-center text-sm">
              <User className="w-4 h-4 mr-2 text-gray-400" />
              <span className="font-medium">{property.tenantName}</span>
            </div>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <Calendar className="w-4 h-4 mr-2" />
              Lease ends {new Date(property.leaseEnd).toLocaleDateString()}
            </div>
          </div>
        )}

        {/* Pricing Info */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Current Rent</span>
            <span className="font-semibold">${property.currentPrice.toLocaleString()}/mo</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">AI Recommended</span>
            <div className="flex items-center">
              <span className="font-semibold mr-2">${property.aiRecommendedPrice.toLocaleString()}/mo</span>
              {priceDifference > 0 && (
                <div className="flex items-center text-green-600 text-sm">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +{priceDifferencePercent}%
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t">
            <span className="text-sm text-gray-600">Monthly Revenue</span>
            <span className="font-semibold text-green-600">
              ${property.monthlyRevenue.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button className="bg-primary text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-opacity-90 transition-colors">
            View Details
          </button>
          <button className="border border-gray-300 text-gray-700 py-2 px-4 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors">
            Apply AI Price
          </button>
        </div>
      </div>
    </div>
  )
}