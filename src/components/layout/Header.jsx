import React from 'react'
import { Menu, Bell, User } from 'lucide-react'

const tabTitles = {
  dashboard: 'Dashboard',
  properties: 'Properties',
  listings: 'Listings',
  applications: 'Applications',
  pricing: 'AI Pricing Engine',
  settings: 'Settings'
}

export function Header({ setSidebarOpen, activeTab }) {
  return (
    <header className="bg-surface shadow-sm border-b px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 mr-3"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div>
            <h1 className="text-heading font-semibold text-gray-900">
              {tabTitles[activeTab]}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your rental properties with AI-powered insights
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-gray-900">John Doe</p>
              <p className="text-xs text-gray-500">Pro Plan</p>
            </div>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}