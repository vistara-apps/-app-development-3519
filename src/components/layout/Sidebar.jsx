import React from 'react'
import { 
  LayoutDashboard, 
  Building2, 
  List, 
  Users, 
  DollarSign, 
  Settings,
  X
} from 'lucide-react'

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'properties', label: 'Properties', icon: Building2 },
  { id: 'listings', label: 'Listings', icon: List },
  { id: 'applications', label: 'Applications', icon: Users },
  { id: 'pricing', label: 'AI Pricing', icon: DollarSign },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-surface shadow-card transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-3">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-heading font-semibold">SmartRental</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="mt-6">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id)
                  setIsOpen(false)
                }}
                className={`
                  w-full flex items-center px-6 py-3 text-left transition-colors duration-200
                  ${isActive 
                    ? 'bg-primary bg-opacity-10 text-primary border-r-2 border-primary' 
                    : 'text-gray-600 hover:bg-gray-50'
                  }
                `}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
                <span className="text-body">{item.label}</span>
              </button>
            )
          })}
        </nav>
        
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-accent bg-opacity-10 rounded-lg p-4">
            <h4 className="font-semibold text-accent mb-2">Pro Plan</h4>
            <p className="text-sm text-gray-600 mb-3">Unlock advanced AI features</p>
            <button className="w-full bg-accent text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-opacity-90 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </>
  )
}