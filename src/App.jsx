import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ArticleFeed from './components/ArticleFeed'
import DecisionFrameworks from './components/DecisionFrameworks'
import Subscription from './components/Subscription'
import { useAuth } from './hooks/useAuth'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const { user, login, logout } = useAuth()

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">InsightFlow AI</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Never miss a crucial insight. Get AI-powered summaries and decision frameworks tailored to your industry.
            </p>
            <button 
              onClick={login}
              className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={logout} />
      <div className="flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-6 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'feed' && <ArticleFeed />}
            {activeTab === 'frameworks' && <DecisionFrameworks />}
            {activeTab === 'subscription' && <Subscription user={user} />}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App