import React, { useState } from 'react'
import { Search, Filter, ExternalLink, BookOpen, Bookmark } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import { useAI } from '../hooks/useAI'

export default function ArticleFeed() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { summarizeArticle, isLoading } = useAI()
  const [expandedArticles, setExpandedArticles] = useState(new Set())

  const categories = ['all', 'Technology', 'Finance', 'Healthcare', 'Business', 'Innovation']
  
  const articles = [
    {
      id: 1,
      title: 'The Future of Artificial Intelligence in Enterprise',
      source: 'TechCrunch',
      publishedDate: '2024-01-15',
      category: 'Technology',
      excerpt: 'Enterprises are rapidly adopting AI technologies across all departments. This comprehensive analysis explores the trends, challenges, and opportunities that lie ahead for AI implementation in large organizations.',
      url: 'https://example.com/ai-enterprise-future',
      summary: null
    },
    {
      id: 2,
      title: 'Financial Markets React to New Regulatory Framework',
      source: 'Financial Times',
      publishedDate: '2024-01-14',
      category: 'Finance',
      excerpt: 'New regulations announced by financial authorities are reshaping market dynamics. Banks and fintech companies are scrambling to adapt their strategies to comply with the updated requirements.',
      url: 'https://example.com/financial-regulations',
      summary: null
    },
    {
      id: 3,
      title: 'Breakthrough in Precision Medicine Shows Promise',
      source: 'Nature Medicine',
      publishedDate: '2024-01-13',
      category: 'Healthcare',
      excerpt: 'Researchers have achieved a significant milestone in personalized treatment approaches. The new methodology could revolutionize how we approach complex diseases and patient care.',
      url: 'https://example.com/precision-medicine',
      summary: null
    },
    {
      id: 4,
      title: 'Remote Work Productivity: Data from 10,000 Companies',
      source: 'Harvard Business Review',
      publishedDate: '2024-01-12',
      category: 'Business',
      excerpt: 'A comprehensive study analyzing productivity metrics from companies worldwide reveals surprising insights about remote work effectiveness and its long-term implications for business operations.',
      url: 'https://example.com/remote-work-study',
      summary: null
    }
  ]

  const [articleSummaries, setArticleSummaries] = useState({})

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSummarize = async (articleId) => {
    const article = articles.find(a => a.id === articleId)
    if (!article) return

    try {
      const summary = await summarizeArticle(article.title, article.excerpt)
      setArticleSummaries(prev => ({
        ...prev,
        [articleId]: summary
      }))
      setExpandedArticles(prev => new Set(prev).add(articleId))
    } catch (error) {
      console.error('Failed to summarize article:', error)
    }
  }

  const toggleExpanded = (articleId) => {
    setExpandedArticles(prev => {
      const newSet = new Set(prev)
      if (newSet.has(articleId)) {
        newSet.delete(articleId)
      } else {
        newSet.add(articleId)
      }
      return newSet
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Industry Feed</h1>
        <p className="text-muted-foreground">
          Curated articles and insights from your selected industries
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-background border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Articles */}
      <div className="space-y-4">
        {filteredArticles.map((article) => (
          <Card key={article.id} className="p-6">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{article.source}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{article.publishedDate}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{article.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{article.excerpt}</p>
                </div>
              </div>

              {/* AI Summary */}
              {articleSummaries[article.id] && expandedArticles.has(article.id) && (
                <div className="mt-4 p-4 bg-accent/10 border border-accent/20 rounded-lg">
                  <h4 className="font-medium text-foreground mb-2 flex items-center">
                    <BookOpen className="h-4 w-4 mr-2" />
                    AI Summary
                  </h4>
                  <p className="text-sm text-foreground leading-relaxed">{articleSummaries[article.id]}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSummarize(article.id)}
                  disabled={isLoading}
                  className="flex items-center space-x-1"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{isLoading ? 'Summarizing...' : 'AI Summary'}</span>
                </Button>
                
                {articleSummaries[article.id] && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpanded(article.id)}
                    className="flex items-center space-x-1"
                  >
                    <span>{expandedArticles.has(article.id) ? 'Hide' : 'Show'} Summary</span>
                  </Button>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <Bookmark className="h-4 w-4" />
                  <span>Save</span>
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center space-x-1"
                  onClick={() => window.open(article.url, '_blank')}
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Read Full</span>
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}