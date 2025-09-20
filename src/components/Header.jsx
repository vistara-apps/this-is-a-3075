import React from 'react'
import { User, LogOut, Brain } from 'lucide-react'

export default function Header({ user, onLogout }) {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Brain className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-foreground">InsightFlow AI</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2">
              <User className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">{user?.name}</span>
              <span className="text-xs px-2 py-1 bg-accent text-accent-foreground rounded-full capitalize">
                {user?.subscriptionTier}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-muted"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}