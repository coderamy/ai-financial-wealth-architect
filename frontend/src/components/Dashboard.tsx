import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts'
import type { WealthAnalysis } from '../types'

interface Props {
  data: WealthAnalysis
  onReset: () => void
}

export default function Dashboard({ data, onReset }: Props) {
  const chartData = data.projections.map(p => ({
    name: `${p.years} Years`,
    value: p.projectedValue,
    contributions: p.contributions,
    growth: p.growth,
  }))

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Your Wealth Analysis</h2>
        <button onClick={onReset} className="btn-secondary">
          ← Start Over
        </button>
      </div>

      {/* Financial Health Score */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Financial Health Score</h3>
        <div className="flex items-center space-x-8">
          <div className={`text-6xl font-bold ${getScoreColor(data.financialHealthScore)}`}>
            {data.financialHealthScore}
          </div>
          <div className="flex-1">
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
              <div
                className={`h-4 rounded-full transition-all duration-1000 ${
                  data.financialHealthScore >= 80 ? 'bg-green-500' :
                  data.financialHealthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${data.financialHealthScore}%` }}
              />
            </div>
            <p className="text-sm text-gray-600">
              {data.financialHealthScore >= 80 ? 'Excellent financial health!' :
               data.financialHealthScore >= 60 ? 'Good, but room for improvement.' :
               'Needs attention. Follow the action plan below.'}
            </p>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="card text-center">
          <p className="text-sm text-gray-500 mb-1">Monthly Savings</p>
          <p className="text-2xl font-bold text-primary-600">{formatCurrency(data.summary.monthlySavings)}</p>
        </div>
        <div className="card text-center">
          <p className="text-sm text-gray-500 mb-1">Savings Rate</p>
          <p className="text-2xl font-bold text-primary-600">{data.summary.savingsRate}%</p>
        </div>
        <div className="card text-center">
          <p className="text-sm text-gray-500 mb-1">Net Worth</p>
          <p className="text-2xl font-bold text-primary-600">{formatCurrency(data.summary.netWorth)}</p>
        </div>
        <div className="card text-center">
          <p className="text-sm text-gray-500 mb-1">Debt Ratio</p>
          <p className="text-2xl font-bold text-primary-600">{data.summary.debtToAssetRatio.toFixed(1)}%</p>
        </div>
      </div>

      {/* Portfolio Allocation */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Investment Allocation</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.allocation}
                  dataKey="percentage"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ category, percentage }) => `${category}: ${percentage}%`}
                >
                  {data.allocation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {data.allocation.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-gray-600">{item.category}</span>
                <span className="text-sm font-medium">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Profile */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Risk Profile</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">Risk Level</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  {data.riskProfile.level}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full"
                  style={{ width: `${(data.riskProfile.score / 10) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Conservative</span>
                <span>Aggressive</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm">{data.riskProfile.description}</p>
          </div>
        </div>
      </div>

      {/* Wealth Projections */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Wealth Growth Projections</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={(value) => `$${value / 1000}K`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Bar dataKey="contributions" name="Your Contributions" fill="#3B82F6" />
              <Bar dataKey="growth" name="Investment Growth" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {data.projections.map((projection, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500 mb-1">{projection.years}-Year Projection</p>
              <p className="text-2xl font-bold text-primary-600">{formatCurrency(projection.projectedValue)}</p>
              <p className="text-xs text-gray-500 mt-2">
                +{formatCurrency(projection.growth)} growth
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Action Plan */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Immediate Action Plan</h3>
        <div className="space-y-3">
          {data.actionItems.map((item, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <span className="flex-shrink-0 w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </span>
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="text-center text-sm text-gray-500 p-4">
        <p>This analysis is for educational purposes only and does not constitute financial advice.</p>
        <p>Consult with a qualified financial advisor before making investment decisions.</p>
      </div>
    </div>
  )
}
