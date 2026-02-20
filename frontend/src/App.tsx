import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import FinancialInputForm from './components/FinancialInputForm'
import Dashboard from './components/Dashboard'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import FuturePrice from './components/FuturePrice'
import type { FinancialData, WealthAnalysis } from './types'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/future-price" element={<FuturePrice />} />
      </Routes>
    </BrowserRouter>
  )
}

function Home() {
  const [analysis, setAnalysis] = useState<WealthAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = async (data: FinancialData) => {
    setIsAnalyzing(true)
    try {
      const response = await fetch('http://localhost:3001/api/wealth/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        throw new Error('Analysis failed');
      }
      
      const result = await response.json();
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis error:', error);
      // Fallback to local calculation if backend is unavailable
      const result = generateWealthAnalysis(data);
      setAnalysis(result);
    } finally {
      setIsAnalyzing(false);
    }
  }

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
              <a href="/features" className="text-gray-600 hover:text-primary-600 transition-colors">Features</a>
              <a href="/how-it-works" className="text-gray-600 hover:text-primary-600 transition-colors">How It Works</a>
              <a href="/future-price" className="text-gray-600 hover:text-primary-600 transition-colors">Future Price</a>
              <a href="/pricing" className="text-gray-600 hover:text-primary-600 transition-colors">Pricing</a>
              <a href="http://localhost:3001/api" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary-600 transition-colors">API Docs</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!analysis ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Smart Financial Planning<br />
                  <span className="text-primary-600">Powered by AI</span>
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Analyze your finances, optimize your portfolio, and plan for retirement 
                  with cutting-edge AI algorithms. Get personalized wealth strategies 
                  tailored to your goals.
                </p>
              </div>
              <FinancialInputForm onSubmit={handleAnalyze} isLoading={isAnalyzing} />
            </div>
            
            <div className="hidden lg:block">
              <div className="card h-full flex flex-col justify-center space-y-6">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">What You'll Get</h3>
                </div>
                
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Financial Health Score (0-100)</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Diversified Portfolio Allocation</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Risk Profile Assessment</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">10/20/30-Year Wealth Projections</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Tax-Optimized Strategies</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-success-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">Personalized Action Plan</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <Dashboard data={analysis} onReset={() => setAnalysis(null)} />
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            © 2024 AI Wealth Architect. Powered by advanced AI algorithms for smart financial planning.
          </p>
        </div>
      </footer>
    </div>
  )
}

// Helper function to generate mock wealth analysis (fallback)
function generateWealthAnalysis(data: FinancialData): WealthAnalysis {
  const totalIncome = data.monthlyIncome + data.additionalIncome
  const totalExpenses = data.monthlyExpenses + data.debtPayments
  const savingsRate = ((totalIncome - totalExpenses) / totalIncome) * 100
  const netWorth = data.totalAssets - data.totalLiabilities
  
  // Calculate financial health score
  const assetScore = Math.min(100, (data.totalAssets / 500000) * 100)
  const savingsScore = Math.min(100, savingsRate * 2)
  const debtScore = data.totalLiabilities === 0 ? 100 : Math.max(0, 100 - (data.totalLiabilities / data.totalAssets) * 100)
  const emergencyScore = data.emergencyFund / (data.monthlyExpenses * 6) * 100
  const healthScore = Math.round((assetScore * 0.3 + savingsScore * 0.25 + debtScore * 0.25 + Math.min(100, emergencyScore) * 0.2))

  // Generate portfolio allocation based on risk profile
  const riskTolerance = data.riskTolerance || 'moderate'
  const allocations = getPortfolioAllocation(riskTolerance)

  // Generate wealth projections
  const projections = generateProjections(data, savingsRate, netWorth)

  // Generate action items
  const actionItems = generateActionItems(data, healthScore, savingsRate)

  return {
    financialHealthScore: healthScore,
    allocation: allocations,
    riskProfile: getRiskProfile(riskTolerance, data),
    projections,
    actionItems,
    summary: {
      monthlySavings: totalIncome - totalExpenses,
      savingsRate: Math.round(savingsRate),
      netWorth,
      debtToAssetRatio: data.totalAssets > 0 ? (data.totalLiabilities / data.totalAssets) * 100 : 0,
    }
  }
}

function getPortfolioAllocation(risk: string) {
  const allocations = {
    conservative: [
      { category: 'Bonds', percentage: 40, color: '#3B82F6' },
      { category: 'Large Cap Stocks', percentage: 25, color: '#10B981' },
      { category: 'International Stocks', percentage: 15, color: '#8B5CF6' },
      { category: 'Real Estate', percentage: 10, color: '#F59E0B' },
      { category: 'Cash', percentage: 10, color: '#6B7280' },
    ],
    moderate: [
      { category: 'Large Cap Stocks', percentage: 35, color: '#10B981' },
      { category: 'International Stocks', percentage: 20, color: '#8B5CF6' },
      { category: 'Bonds', percentage: 20, color: '#3B82F6' },
      { category: 'Real Estate', percentage: 15, color: '#F59E0B' },
      { category: 'Small Cap Stocks', percentage: 10, color: '#EF4444' },
    ],
    aggressive: [
      { category: 'Large Cap Stocks', percentage: 30, color: '#10B981' },
      { category: 'Small Cap Stocks', percentage: 20, color: '#EF4444' },
      { category: 'International Stocks', percentage: 20, color: '#8B5CF6' },
      { category: 'Emerging Markets', percentage: 15, color: '#F97316' },
      { category: 'Real Estate', percentage: 10, color: '#F59E0B' },
      { category: 'Crypto', percentage: 5, color: '#EC4899' },
    ],
  }
  return allocations[risk as keyof typeof allocations] || allocations.moderate
}

function getRiskProfile(risk: string, data: FinancialData) {
  const profiles = {
    conservative: {
      level: 'Conservative',
      description: 'You prefer capital preservation over high returns. Your portfolio focuses on stable investments with lower volatility.',
      score: 3,
    },
    moderate: {
      level: 'Moderate',
      description: 'You seek a balance between growth and stability. Your portfolio includes a mix of stocks and bonds.',
      score: 5,
    },
    aggressive: {
      level: 'Aggressive',
      description: 'You prioritize long-term growth and can tolerate market volatility. Your portfolio is heavily weighted towards equities.',
      score: 8,
    },
  }
  return profiles[risk as keyof typeof profiles] || profiles.moderate
}

function generateProjections(data: FinancialData, savingsRate: number, netWorth: number) {
  const monthlySavings = (data.monthlyIncome + data.additionalIncome - data.monthlyExpenses - data.debtPayments)
  const annualReturn = 0.07 // 7% average return
  const inflationRate = 0.03 // 3% inflation

  const realReturn = (1 + annualReturn) / (1 + inflationRate) - 1

  const futureValue = (pmt: number, rate: number, years: number) => {
    if (rate === 0) return pmt * 12 * years
    return pmt * ((Math.pow(1 + rate, years) - 1) / rate)
  }

  const projections = [10, 20, 30].map(years => {
    const projectedSavings = futureValue(monthlySavings, realReturn / 12, years * 12)
    const projectedTotal = netWorth * Math.pow(1 + realReturn, years) + projectedSavings
    
    return {
      years,
      projectedValue: Math.round(projectedTotal),
      contributions: Math.round(projectedSavings),
      growth: Math.round(projectedTotal - netWorth - projectedSavings),
    }
  })

  return projections
}

function generateActionItems(data: FinancialData, healthScore: number, savingsRate: number): string[] {
  const actions: string[] = []

  if (savingsRate < 10) {
    actions.push('Increase your savings rate to at least 20% of income')
    actions.push('Review and reduce unnecessary expenses')
  }

  if (data.emergencyFund < data.monthlyExpenses * 6) {
    actions.push(`Build emergency fund to cover ${Math.ceil(data.monthlyExpenses * 6).toLocaleString()} (6 months of expenses)`)
  }

  if (data.totalLiabilities > 0) {
    actions.push('Focus on paying off high-interest debt first')
    actions.push('Consider debt consolidation for better interest rates')
  }

  if (data.retirementSavings < data.monthlyIncome * 12 * 10) {
    actions.push('Maximize retirement contributions (401k, IRA)')
  }

  if (healthScore < 50) {
    actions.push('Consult with a financial advisor for personalized guidance')
  }

  actions.push('Review and rebalance your portfolio annually')
  actions.push('Consider tax-advantaged accounts for optimal growth')

  return actions.slice(0, 6)
}

export default App
