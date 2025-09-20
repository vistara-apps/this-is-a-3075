import React from 'react'
import { TrendingUp, FileText, Target, Clock } from 'lucide-react'
import Card from './ui/Card'

export default function Dashboard() {
  const stats = [
    { title: 'Articles Summarized', value: '1,247', icon: FileText, trend: '+12%' },
    { title: 'Decisions Analyzed', value: '89', icon: Target, trend: '+8%' },
    { title: 'Time Saved', value: '24h', icon: Clock, trend: '+15%' },
    { title: 'Insights Generated', value: '156', icon: TrendingUp, trend: '+22%' },
  ]

  const recentInsights = [
    {
      title: 'AI Market Trends Q4 2024',
      summary: 'The AI market continues to show unprecedented growth with enterprise adoption reaching 73%. Key drivers include...',
      category: 'Technology',
      timeAgo: '2 hours ago'
    },
    {
      title: 'Financial Services Digital Transformation',
      summary: 'Banks are accelerating digital initiatives with a 45% increase in fintech partnerships. Major implications for...',
      category: 'Finance',
      timeAgo: '4 hours ago'
    },
    {
      title: 'Healthcare Innovation Pipeline',
      summary: 'Breakthrough treatments in precision medicine show promising results. Market implications suggest...',
      category: 'Healthcare',
      timeAgo: '6 hours ago'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Your personalized intelligence overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-success">{stat.trend} from last month</p>
                </div>
                <Icon className="h-8 w-8 text-primary" />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Insights */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Recent Insights</h2>
        <div className="space-y-4">
          {recentInsights.map((insight, index) => (
            <div key={index} className="border-l-4 border-primary pl-4 py-2">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-foreground">{insight.title}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full">
                    {insight.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{insight.timeAgo}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{insight.summary}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}