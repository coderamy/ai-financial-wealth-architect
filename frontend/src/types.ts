export interface FinancialData {
  // Income
  monthlyIncome: number
  additionalIncome: number
  
  // Expenses
  monthlyExpenses: number
  debtPayments: number
  
  // Assets
  totalAssets: number
  retirementSavings: number
  emergencyFund: number
  
  // Liabilities
  totalLiabilities: number
  
  // Profile
  age: number
  riskTolerance: 'conservative' | 'moderate' | 'aggressive'
  retirementAge: number
}

export interface Allocation {
  category: string
  percentage: number
  color: string
}

export interface RiskProfile {
  level: string
  description: string
  score: number
}

export interface Projection {
  years: number
  projectedValue: number
  contributions: number
  growth: number
}

export interface Summary {
  monthlySavings: number
  savingsRate: number
  netWorth: number
  debtToAssetRatio: number
}

export interface WealthAnalysis {
  financialHealthScore: number
  allocation: Allocation[]
  riskProfile: RiskProfile
  projections: Projection[]
  actionItems: string[]
  summary: Summary
}
