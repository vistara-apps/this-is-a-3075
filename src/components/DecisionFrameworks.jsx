import React, { useState } from 'react'
import { Target, Play, Download, BarChart3 } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import Textarea from './ui/Textarea'

export default function DecisionFrameworks() {
  const [selectedFramework, setSelectedFramework] = useState(null)
  const [frameworkData, setFrameworkData] = useState({})
  const [results, setResults] = useState(null)

  const frameworks = [
    {
      id: 'swot',
      name: 'SWOT Analysis',
      description: 'Analyze Strengths, Weaknesses, Opportunities, and Threats',
      fields: [
        { key: 'strengths', label: 'Strengths', type: 'textarea' },
        { key: 'weaknesses', label: 'Weaknesses', type: 'textarea' },
        { key: 'opportunities', label: 'Opportunities', type: 'textarea' },
        { key: 'threats', label: 'Threats', type: 'textarea' }
      ]
    },
    {
      id: 'pestle',
      name: 'PESTLE Analysis',
      description: 'Evaluate Political, Economic, Social, Technological, Legal, and Environmental factors',
      fields: [
        { key: 'political', label: 'Political Factors', type: 'textarea' },
        { key: 'economic', label: 'Economic Factors', type: 'textarea' },
        { key: 'social', label: 'Social Factors', type: 'textarea' },
        { key: 'technological', label: 'Technological Factors', type: 'textarea' },
        { key: 'legal', label: 'Legal Factors', type: 'textarea' },
        { key: 'environmental', label: 'Environmental Factors', type: 'textarea' }
      ]
    },
    {
      id: 'cost-benefit',
      name: 'Cost-Benefit Analysis',
      description: 'Compare costs and benefits of a decision or project',
      fields: [
        { key: 'project', label: 'Project/Decision Description', type: 'textarea' },
        { key: 'costs', label: 'Estimated Costs', type: 'textarea' },
        { key: 'benefits', label: 'Expected Benefits', type: 'textarea' },
        { key: 'timeframe', label: 'Time Frame', type: 'input' },
        { key: 'risks', label: 'Risk Factors', type: 'textarea' }
      ]
    }
  ]

  const handleFrameworkSelect = (framework) => {
    setSelectedFramework(framework)
    setFrameworkData({})
    setResults(null)
  }

  const handleFieldChange = (key, value) => {
    setFrameworkData(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const runFramework = () => {
    // Simulate framework analysis
    const mockResults = {
      swot: {
        summary: 'Your SWOT analysis reveals strong internal capabilities with emerging market opportunities. Key focus areas include leveraging technological strengths while addressing competitive threats.',
        recommendations: [
          'Capitalize on technological advantages to enter new markets',
          'Develop strategies to mitigate competitive threats',
          'Strengthen weak areas through strategic partnerships',
          'Monitor regulatory changes that could impact operations'
        ],
        score: 7.5
      },
      pestle: {
        summary: 'Environmental scan indicates favorable conditions with moderate regulatory risks. Technology trends present significant opportunities for innovation.',
        recommendations: [
          'Monitor political developments affecting your industry',
          'Invest in sustainable technologies',
          'Prepare for changing consumer preferences',
          'Ensure compliance with emerging regulations'
        ],
        score: 6.8
      },
      'cost-benefit': {
        summary: 'Analysis suggests positive ROI with breakeven expected within 18 months. Benefits outweigh costs by a factor of 2.3.',
        recommendations: [
          'Proceed with the project implementation',
          'Monitor costs closely in first 6 months',
          'Consider phased rollout to minimize risks',
          'Establish clear success metrics'
        ],
        score: 8.2
      }
    }

    setResults(mockResults[selectedFramework.id])
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Decision Frameworks</h1>
        <p className="text-muted-foreground">
          Apply proven frameworks to analyze decisions and predict outcomes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Framework Selection */}
        <div className="lg:col-span-1">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Available Frameworks</h2>
            <div className="space-y-3">
              {frameworks.map((framework) => (
                <button
                  key={framework.id}
                  onClick={() => handleFrameworkSelect(framework)}
                  className={`w-full p-4 text-left rounded-lg border transition-colors ${
                    selectedFramework?.id === framework.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Target className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-medium text-foreground">{framework.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{framework.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Framework Input */}
        <div className="lg:col-span-2">
          {selectedFramework ? (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">{selectedFramework.name}</h2>
                <Button onClick={runFramework} className="flex items-center space-x-2">
                  <Play className="h-4 w-4" />
                  <span>Run Analysis</span>
                </Button>
              </div>

              <div className="space-y-4">
                {selectedFramework.fields.map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {field.label}
                    </label>
                    {field.type === 'textarea' ? (
                      <Textarea
                        placeholder={`Enter ${field.label.toLowerCase()}...`}
                        value={frameworkData[field.key] || ''}
                        onChange={(e) => handleFieldChange(field.key, e.target.value)}
                        rows={3}
                      />
                    ) : (
                      <Input
                        placeholder={`Enter ${field.label.toLowerCase()}...`}
                        value={frameworkData[field.key] || ''}
                        onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Results */}
              {results && (
                <div className="mt-8 space-y-6">
                  <div className="border-t border-border pt-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Analysis Results</h3>
                    
                    {/* Score */}
                    <div className="flex items-center space-x-4 mb-4">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <div>
                        <span className="text-sm text-muted-foreground">Overall Score: </span>
                        <span className="text-lg font-semibold text-foreground">{results.score}/10</span>
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="bg-muted/50 p-4 rounded-lg mb-4">
                      <h4 className="font-medium text-foreground mb-2">Summary</h4>
                      <p className="text-sm text-foreground">{results.summary}</p>
                    </div>

                    {/* Recommendations */}
                    <div>
                      <h4 className="font-medium text-foreground mb-3">Recommendations</h4>
                      <ul className="space-y-2">
                        {results.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="text-primary font-bold text-sm mt-1">•</span>
                            <span className="text-sm text-foreground">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3 mt-6">
                      <Button variant="outline" className="flex items-center space-x-2">
                        <Download className="h-4 w-4" />
                        <span>Export Report</span>
                      </Button>
                      <Button variant="outline">Save Analysis</Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          ) : (
            <Card className="p-12 text-center">
              <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Select a Framework</h3>
              <p className="text-muted-foreground">
                Choose a decision framework from the left to get started with your analysis
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}