import React, { useState } from 'react'
import { PropertyList } from './properties/PropertyList'
import { PropertyForm } from './properties/PropertyForm'
import { Plus } from 'lucide-react'

export function Properties() {
  const [showForm, setShowForm] = useState(false)
  const [editingProperty, setEditingProperty] = useState(null)

  const handleAddProperty = () => {
    setEditingProperty(null)
    setShowForm(true)
  }

  const handleEditProperty = (property) => {
    setEditingProperty(property)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingProperty(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-heading font-semibold">Property Portfolio</h2>
          <p className="text-body text-gray-600 mt-1">
            Manage your rental properties and track performance
          </p>
        </div>
        <button
          onClick={handleAddProperty}
          className="mt-4 sm:mt-0 bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Property
        </button>
      </div>

      {showForm ? (
        <PropertyForm 
          property={editingProperty}
          onClose={handleCloseForm}
        />
      ) : (
        <PropertyList onEditProperty={handleEditProperty} />
      )}
    </div>
  )
}