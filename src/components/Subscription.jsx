import React from 'react'
import { Check, Star, Zap, Crown } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

export default function Subscription({ user }) {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      icon: Star,
      features: [
        '5 article summaries per month',
        'Basic decision frameworks',
        'Industry feed access',
        'Email support'
      ],
      limitations: [
        'Limited AI analysis',
        'No custom frameworks',
        'No scenario simulation'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      popular: true,
      icon: Zap,
      features: [
        'Unlimited article summaries',
        'All decision frameworks',
        'Advanced AI analysis',
        'Custom framework creation',
        'Priority support',
        'Export capabilities'
      ],
      limitations: [
        'No scenario simulation',
        'Standard processing speed'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$49',
      icon: Crown,
      features: [
        'Everything in Pro',
        'Advanced scenario simulation',
        'Custom AI model training',
        'White-label reports',
        'API access',
        'Dedicated account manager',
        'Priority processing'
      ],
      limitations: []
    }
  ]

  const currentPlan = plans.find(plan => plan.id === user?.subscriptionTier) || plans[0]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Subscription</h1>
        <p className="text-muted-foreground">
          Choose the plan that fits your needs
        </p>
      </div>

      {/* Current Plan */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Current Plan</h2>
            <p className="text-muted-foreground">You are currently on the {currentPlan.name} plan</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-foreground">{currentPlan.price}</div>
            <div className="text-sm text-muted-foreground">per month</div>
          </div>
        </div>
      </Card>

      {/* Usage Stats */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">This Month's Usage</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <div className="text-2xl font-bold text-foreground">47</div>
            <div className="text-sm text-muted-foreground">Articles Summarized</div>
            <div className="w-full bg-muted rounded-full h-2 mt-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '47%' }}></div>
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">12</div>
            <div className="text-sm text-muted-foreground">Framework Analyses</div>
            <div className="w-full bg-muted rounded-full h-2 mt-2">
              <div className="bg-accent h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">8.5h</div>
            <div className="text-sm text-muted-foreground">Time Saved</div>
            <div className="w-full bg-muted rounded-full h-2 mt-2">
              <div className="bg-success h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </Card>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrentPlan = plan.id === user?.subscriptionTier
          
          return (
            <Card key={plan.id} className={`p-6 relative ${plan.popular ? 'border-primary' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-success" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {plan.limitations.length > 0 && (
                <div className="space-y-2 mb-6">
                  {plan.limitations.map((limitation, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="h-4 w-4 rounded-full border-2 border-muted-foreground"></div>
                      <span className="text-sm text-muted-foreground">{limitation}</span>
                    </div>
                  ))}
                </div>
              )}

              <Button 
                className="w-full" 
                variant={isCurrentPlan ? "outline" : "default"}
                disabled={isCurrentPlan}
              >
                {isCurrentPlan ? 'Current Plan' : `Upgrade to ${plan.name}`}
              </Button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}