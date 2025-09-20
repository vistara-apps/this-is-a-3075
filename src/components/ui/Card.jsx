import React from 'react'

export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-card text-card-foreground rounded-lg border border-border shadow-card ${className}`}>
      {children}
    </div>
  )
}