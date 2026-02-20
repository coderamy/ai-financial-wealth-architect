import { useState } from 'react'

interface Feature {
  icon: string
  title: string
  description: string
}

export default function Features() {
  const features: Feature[] = [
    {
      icon: '📊',
      title: 'Financial Health Score',
      description: 'Get a comprehensive score (0-100) based on your assets, savings rate, debt levels, and emergency fund coverage.'
    },
    {
      icon: '🎯',
      title: 'Portfolio Optimization',
      description: 'AI-powered asset allocation tailored to your risk tolerance and financial goals.'
    },
    {
      icon: '📈',
      title: 'Wealth Projections',
      description: 'See your financial future with 10, 20, and 30-year projections including compound growth.'
    },
    {
      icon: '🛡️',
      title: 'Risk Assessment',
      description: 'Detailed analysis of your risk profile with personalized recommendations.'
    },
    {
      icon: '💰',
      title: 'Tax Optimization',
      description: 'Strategies to minimize your tax burden and maximize investment returns.'
    },
    {
      icon: '📋',
      title: 'Action Plan',
      description: 'Personalized actionable steps to improve your financial health immediately.'
    },
    {
      icon: '🤖',
      title: 'AI-Powered Insights',
      description: 'Advanced AI algorithms analyze your unique financial situation for tailored advice.'
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your financial data is encrypted and never shared. Complete privacy guaranteed.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <a href="/" className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </a>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-700 to-primary-500 bg-clip-text text-transparent">
                AI Wealth Architect
              </h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="/features" className="text-primary-600 hover:text-primary-700 font-medium">Features</a>
              <a href="/how-it-works" className="text-gray-600 hover:text-primary-600 transition-colors">How It Works</a>
              <a href="/pricing" className="text-gray-600 hover:text-primary-600 transition-colors">Pricing</a>
              <a href="/" className="btn-primary">Get Started</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features for
            <span className="text-primary-600"> Financial Success</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to analyze, plan, and optimize your financial future with the power of AI.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="/" className="btn-primary py-3 px-8 text-lg font-semibold inline-block">
            Try It Now - It's Free
          </a>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2024 AI Wealth Architect. Powered by advanced AI algorithms.
          </p>
        </div>
      </footer>
    </div>
  )
}
