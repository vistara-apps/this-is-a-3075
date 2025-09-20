import { useState } from 'react'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export function useAI() {
  const [isLoading, setIsLoading] = useState(false)

  const summarizeArticle = async (title, content) => {
    setIsLoading(true)
    try {
      // For demo purposes, return a mock summary
      // In production, you would use the OpenAI API
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API call
      
      const mockSummaries = [
        "This article highlights key trends in enterprise AI adoption, focusing on practical implementation challenges and ROI optimization strategies. Companies are prioritizing automation in customer service and data analysis while addressing concerns about workforce transformation.",
        "The analysis reveals significant market shifts driven by regulatory changes, with traditional financial institutions adapting their digital strategies. Key implications include increased compliance costs and opportunities for fintech partnerships.",
        "Research demonstrates breakthrough applications in personalized medicine, with particular success in oncology treatments. The technology shows promise for reducing treatment costs while improving patient outcomes through targeted therapeutic approaches.",
        "Comprehensive data analysis from thousands of companies reveals productivity gains in remote work scenarios, with optimal results achieved through hybrid models. Key success factors include robust digital infrastructure and adapted management practices."
      ]
      
      return mockSummaries[Math.floor(Math.random() * mockSummaries.length)]
      
      // Actual OpenAI implementation (commented out for demo):
      /*
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that creates concise, professional summaries of business and industry articles. Focus on key insights, implications, and actionable takeaways."
          },
          {
            role: "user",
            content: `Please summarize this article in 2-3 sentences, focusing on the most important insights and implications:\n\nTitle: ${title}\n\nContent: ${content}`
          }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
      
      return response.choices[0].message.content
      */
    } catch (error) {
      console.error('AI summarization error:', error)
      throw new Error('Failed to generate summary')
    } finally {
      setIsLoading(false)
    }
  }

  return {
    summarizeArticle,
    isLoading
  }
}