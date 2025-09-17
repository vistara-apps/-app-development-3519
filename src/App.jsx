import React, { useState } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { Header } from './components/layout/Header'
import { Dashboard } from './components/Dashboard'
import { Properties } from './components/Properties'
import { Listings } from './components/Listings'
import { Applications } from './components/Applications'
import { Pricing } from './components/Pricing'
import { Settings } from './components/Settings'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'properties':
        return <Properties />
      case 'listings':
        return <Listings />
      case 'applications':
        return <Applications />
      case 'pricing':
        return <Pricing />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="flex">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
        
        <div className="flex-1 lg:ml-64">
          <Header 
            setSidebarOpen={setSidebarOpen}
            activeTab={activeTab}
          />
          
          <main className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-6xl mx-auto">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App