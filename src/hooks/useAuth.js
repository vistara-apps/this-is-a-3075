import { useState, useEffect } from 'react'

export function useAuth() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = () => {
    const userData = {
      id: '1',
      email: 'demo@insightflow.ai',
      name: 'Demo User',
      subscriptionTier: 'pro',
      preferences: {
        industries: ['Technology', 'Finance', 'Healthcare'],
        keywords: ['AI', 'Machine Learning', 'Innovation']
      }
    }
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return { user, login, logout }
}