import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

interface FuturePriceProps {
  onNavigateHome?: () => void
}

export default function FuturePrice({ onNavigateHome }: FuturePriceProps) {
  const [currentAmount, setCurrentAmount] = useState<number>(10000)
  const [annualContribution, setAnnualContribution] = useState<number>(6000)
  const [years, setYears] = useState<number>(20)
  const [inflationRate, setInflationRate] = useState<number>(3)
  const [expectedReturn, setExpectedReturn] = useState<number>(7)
  const [retirementGoal, setRetirementGoal] = useState<number>(1000000)

  const calculateProjections = () => {
    const data = []
    const monthlyReturn = expectedReturn / 100 / 12
    const monthlyInflation = inflationRate / 100 / 12
    let currentValue = currentAmount
    let inflationAdjustedValue = currentAmount

    for (let year = 0; year <= years; year++) {
      const nominalValue = year === 0 ? currentAmount : currentValue
      const realValue = year === 0 ? currentAmount : inflationAdjustedValue
      
      data.push({
        year,
        nominalValue: Math.round(nominalValue),
        realValue: Math.round(realValue),
        contributions: currentAmount + annualContribution * year,
      })

      if (year < years) {
        // Calculate with monthly compounding
        for (let month = 0; month < 12; month++) {
          currentValue = currentValue * (1 + monthlyReturn) + annualContribution / 12
          inflationAdjustedValue = inflationAdjustedValue * (1 + monthlyReturn - monthlyInflation) + annualContribution / 12
        }
      }
    }

    return data
  }

  const calculateRetirementAge = () => {
    const monthlyReturn = expectedReturn / 100 / 12
    let currentValue = currentAmount
    let months = 0

    while (currentValue < retirementGoal && months < 600) { // Max 50 years
      currentValue = currentValue * (1 + monthlyReturn) + annualContribution / 12
      months++
    }

    return Math.ceil(months / 12)
  }

  const projections = calculateProjections()
  const yearsToGoal = calculateRetirementAge()
  const finalNominal = projections[projections.length - 1]?.nominalValue || 0
  const finalReal = projections[projections.length - 1]?.realValue || 0
  const totalContributions = currentAmount + annualContribution * years
  const totalGrowth = finalNominal - totalContributions

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button 
                onClick={onNavigateHome}
                className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </button>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-700 to-primary-500 bg-clip-text text-transparent">
                AI Wealth Architect
              </h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="/" className="text-gray-600 hover:text-primary-600 transition-colors">Home</a>
              <a href="/features" className="text-gray-600 hover:text-primary-600 transition-colors">Features</a>
              <a href="/future-price" className="text-primary-600 font-medium">Future Price</a>
              <a href="/pricing" className="text-gray-600 hover:text-primary-600 transition-colors">Pricing</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Future Price Calculator
          </h2>
          <p className="text-gray-600">
            Plan your financial future with inflation-adjusted projections and retirement goal tracking
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Investment Parameters</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Investment ($)
                  </label>
                  <input
                    type="number"
                    value={currentAmount}
                    onChange={(e) => setCurrentAmount(Number(e.target.value))}
                    className="input-field w-full"
                    min="0"
                    step="1000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Annual Contribution ($)
                  </label>
                  <input
                    type="number"
                    value={annualContribution}
                    onChange={(e) => setAnnualContribution(Number(e.target.value))}
                    className="input-field w-full"
                    min="0"
                    step="1000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Investment Horizon (Years)
                  </label>
                  <input
                    type="range"
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full"
                    min="1"
                    max="50"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>1 year</span>
                    <span className="font-medium text-primary-600">{years} years</span>
                    <span>50 years</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expected Annual Return (%)
                  </label>
                  <input
                    type="range"
                    value={expectedReturn}
                    onChange={(e) => setExpectedReturn(Number(e.target.value))}
                    className="w-full"
                    min="1"
                    max="15"
                    step="0.5"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>1%</span>
                    <span className="font-medium text-primary-600">{expectedReturn}%</span>
                    <span>15%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expected Inflation Rate (%)
                  </label>
                  <input
                    type="range"
                    value={inflationRate}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                    className="w-full"
                    min="0"
                    max="10"
                    step="0.5"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>0%</span>
                    <span className="font-medium text-primary-600">{inflationRate}%</span>
                    <span>10%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Retirement Goal Card */}
            <div className="card p-6 bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Retirement Goal Tracker</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Target Retirement Amount ($)
                  </label>
                  <input
                    type="number"
                    value={retirementGoal}
                    onChange={(e) => setRetirementGoal(Number(e.target.value))}
                    className="input-field w-full"
                    min="0"
                    step="100000"
                  />
                </div>

                <div className="pt-4 border-t border-primary-200">
                  <p className="text-sm text-gray-600 mb-2">Years to reach goal:</p>
                  <p className="text-3xl font-bold text-primary-600">
                    {yearsToGoal > 50 ? '50+' : yearsToGoal} years
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Based on current contribution rate
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="card p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">Final Value (Nominal)</p>
                <p className="text-xl font-bold text-primary-600">{formatCurrency(finalNominal)}</p>
              </div>
              <div className="card p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">Final Value (Real)</p>
                <p className="text-xl font-bold text-success-600">{formatCurrency(finalReal)}</p>
                <p className="text-xs text-gray-400">After inflation</p>
              </div>
              <div className="card p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">Total Contributions</p>
                <p className="text-xl font-bold text-gray-700">{formatCurrency(totalContributions)}</p>
              </div>
              <div className="card p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">Investment Growth</p>
                <p className="text-xl font-bold text-accent-500">{formatCurrency(totalGrowth)}</p>
              </div>
            </div>

            {/* Growth Chart */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Wealth Growth Projection</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={projections} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis 
                      dataKey="year" 
                      stroke="#6B7280"
                      tickFormatter={(value) => `Year ${value}`}
                    />
                    <YAxis 
                      stroke="#6B7280"
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                    />
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="nominalValue" 
                      name="Nominal Value"
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      dot={false}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="realValue" 
                      name="Inflation Adjusted"
                      stroke="#10B981" 
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary-500"></div>
                  <span className="text-sm text-gray-600">Nominal Value</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success-500"></div>
                  <span className="text-sm text-gray-600">Inflation Adjusted</span>
                </div>
              </div>
            </div>

            {/* Breakdown Chart */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contributions vs Growth Breakdown</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={projections.filter((_, i) => i % 5 === 0 || i === projections.length - 1)}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis 
                      dataKey="year" 
                      stroke="#6B7280"
                      tickFormatter={(value) => `Year ${value}`}
                    />
                    <YAxis 
                      stroke="#6B7280"
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                    />
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="contributions" name="Contributions" fill="#8B5CF6" stackId="a" />
                    <Bar dataKey="growth" name="Investment Growth" fill="#10B981" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                  <span className="text-sm text-gray-600">Your Contributions</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success-500"></div>
                  <span className="text-sm text-gray-600">Investment Growth</span>
                </div>
              </div>
            </div>

            {/* Insights */}
            <div className="card p-6 bg-gradient-to-br from-slate-50 to-blue-50">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Key Insights</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">
                    <strong className="text-gray-900">Inflation Impact:</strong> Your final amount of {formatCurrency(finalNominal)} will have a purchasing power of approximately {formatCurrency(finalReal)} in today's dollars due to {inflationRate}% average inflation.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">
                    <strong className="text-gray-900">Compound Growth:</strong> {formatCurrency(totalGrowth)} ({Math.round((totalGrowth / totalContributions) * 100)}%) of your final wealth comes from investment growth, demonstrating the power of compound interest.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-600">
                    <strong className="text-gray-900">Recommendation:</strong> Consider increasing your annual contribution by {formatCurrency(Math.max(0, (retirementGoal - finalNominal) / years - annualContribution))} per year to reach your {formatCurrency(retirementGoal)} retirement goal.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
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
