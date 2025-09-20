import React from 'react'
import { LayoutDashboard, Newspaper, Target, CreditCard } from 'lucide-react'

export default function Sidebar({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'feed', label: 'Industry Feed', icon: Newspaper },
    { id: 'frameworks', label: 'Decision Frameworks', icon: Target },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
  ]

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transform -translate-x-full lg:translate-x-0 lg:static lg:inset-0 transition-transform duration-200 ease-in-out">
      <div className="flex flex-col h-full pt-20">
        <nav className="flex-1 px-4 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}