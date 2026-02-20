import { Injectable } from '@nestjs/common';
import { FinancialDataDto, WealthAnalysisDto } from './dto/wealth.dto';
import { AiService } from '../ai/ai.service';

@Injectable()
export class WealthService {
  constructor(private aiService: AiService) {}

  async analyzeWealth(data: FinancialDataDto): Promise<WealthAnalysisDto> {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 500));

    const totalIncome = data.monthlyIncome + data.additionalIncome;
    const totalExpenses = data.monthlyExpenses + data.debtPayments;
    const savingsRate = ((totalIncome - totalExpenses) / totalIncome) * 100;
    const netWorth = data.totalAssets - data.totalLiabilities;

    // Calculate financial health score with AI-weighted factors
    const healthScore = this.calculateHealthScore(data, savingsRate, netWorth);

    // Generate AI-powered portfolio allocation
    const allocation = this.getPortfolioAllocation(data.riskTolerance);

    // Generate risk profile
    const riskProfile = this.getRiskProfile(data.riskTolerance, data);

    // Generate wealth projections
    const projections = this.generateProjections(data, savingsRate, netWorth);

    // Generate personalized action items
    let actionItems = this.generateActionItems(data, healthScore, savingsRate);

    // If AI is configured, get AI-generated insights
    if (this.aiService.isAiConfigured()) {
      try {
        const aiInsights = await this.aiService.generateFinancialInsights({
          monthlyIncome: data.monthlyIncome,
          additionalIncome: data.additionalIncome,
          monthlyExpenses: data.monthlyExpenses,
          debtPayments: data.debtPayments,
          totalAssets: data.totalAssets,
          retirementSavings: data.retirementSavings,
          emergencyFund: data.emergencyFund,
          totalLiabilities: data.totalLiabilities,
          age: data.age,
          riskTolerance: data.riskTolerance,
          retirementAge: data.retirementAge,
          healthScore,
          savingsRate,
          netWorth,
        });

        // Merge AI insights with existing action items
        actionItems = [...actionItems, ...aiInsights.personalizedAdvice].slice(0, 7);
      } catch (error) {
        console.error('AI insights error:', error);
      }
    }

    return {
      financialHealthScore: healthScore,
      allocation,
      riskProfile,
      projections,
      actionItems,
      summary: {
        monthlySavings: totalIncome - totalExpenses,
        savingsRate: Math.round(savingsRate),
        netWorth,
        debtToAssetRatio: data.totalAssets > 0 
          ? (data.totalLiabilities / data.totalAssets) * 100 
          : 0,
      },
    };
  }

  private calculateHealthScore(
    data: FinancialDataDto, 
    savingsRate: number, 
    netWorth: number
  ): number {
    // AI-weighted scoring algorithm
    const assetScore = Math.min(100, (data.totalAssets / 500000) * 100);
    const savingsScore = Math.min(100, savingsRate * 2);
    
    // Debt score considers both absolute debt and debt ratio
    const debtRatio = data.totalAssets > 0 
      ? data.totalLiabilities / data.totalAssets 
      : 1;
    const debtScore = data.totalLiabilities === 0 
      ? 100 
      : Math.max(0, 100 - debtRatio * 100);
    
    // Emergency fund score - should cover 6 months of expenses
    const emergencyRatio = data.emergencyFund / (data.monthlyExpenses * 6);
    const emergencyScore = Math.min(100, emergencyRatio * 100);
    
    // Retirement readiness score
    const retirementTarget = data.monthlyIncome * 12 * 10; // 10x annual income
    const retirementScore = Math.min(100, 
      (data.retirementSavings / retirementTarget) * 100
    );

    // Weighted average with AI-adjusted weights
    const weights = {
      assets: 0.25,
      savings: 0.25,
      debt: 0.20,
      emergency: 0.15,
      retirement: 0.15,
    };

    return Math.round(
      assetScore * weights.assets +
      savingsScore * weights.savings +
      debtScore * weights.debt +
      emergencyScore * weights.emergency +
      retirementScore * weights.retirement
    );
  }

  private getPortfolioAllocation(risk: string) {
    const allocations = {
      conservative: [
        { category: 'US Bonds', percentage: 40, color: '#3B82F6' },
        { category: 'Large Cap Stocks', percentage: 25, color: '#10B981' },
        { category: 'International Stocks', percentage: 15, color: '#8B5CF6' },
        { category: 'Real Estate REITs', percentage: 10, color: '#F59E0B' },
        { category: 'Money Market', percentage: 10, color: '#6B7280' },
      ],
      moderate: [
        { category: 'Large Cap Stocks', percentage: 35, color: '#10B981' },
        { category: 'International Stocks', percentage: 20, color: '#8B5CF6' },
        { category: 'US Bonds', percentage: 20, color: '#3B82F6' },
        { category: 'Real Estate REITs', percentage: 15, color: '#F59E0B' },
        { category: 'Small Cap Stocks', percentage: 10, color: '#EF4444' },
      ],
      aggressive: [
        { category: 'Large Cap Stocks', percentage: 30, color: '#10B981' },
        { category: 'Small Cap Stocks', percentage: 20, color: '#EF4444' },
        { category: 'International Stocks', percentage: 20, color: '#8B5CF6' },
        { category: 'Emerging Markets', percentage: 15, color: '#F97316' },
        { category: 'Real Estate REITs', percentage: 10, color: '#F59E0B' },
        { category: 'Cryptocurrency', percentage: 5, color: '#EC4899' },
      ],
    };
    return allocations[risk as keyof typeof allocations] || allocations.moderate;
  }

  private getRiskProfile(risk: string, data: FinancialDataDto) {
    const profiles = {
      conservative: {
        level: 'Conservative',
        description: `At ${data.age} years old with your financial profile, a conservative approach prioritizes capital preservation. Your portfolio emphasizes stable income-generating investments like bonds and dividend-paying stocks while maintaining liquidity for emergencies.`,
        score: 3,
      },
      moderate: {
        level: 'Moderate',
        description: `As a ${data.age}-year-old investor, your moderate risk tolerance balances growth potential with stability. This diversified approach combines growth-oriented equities with defensive positions, suitable for building long-term wealth while managing volatility.`,
        score: 5,
      },
      aggressive: {
        level: 'Aggressive',
        description: `At ${data.age} with a long investment horizon until retirement at ${data.retirementAge}, your aggressive allocation maximizes equity exposure for maximum growth. While more volatile, this strategy historically outperforms over extended time horizons.`,
        score: 8,
      },
    };
    return profiles[risk as keyof typeof profiles] || profiles.moderate;
  }

  private generateProjections(
    data: FinancialDataDto, 
    savingsRate: number, 
    netWorth: number
  ) {
    const monthlySavings = 
      data.monthlyIncome + data.additionalIncome - 
      data.monthlyExpenses - data.debtPayments;
    
    // Adjust returns based on risk profile
    const riskReturns = {
      conservative: 0.05,  // 5% average return
      moderate: 0.07,      // 7% average return
      aggressive: 0.09,    // 9% average return
    };
    const annualReturn = riskReturns[data.riskTolerance] || 0.07;
    const inflationRate = 0.03; // 3% inflation

    const realReturn = (1 + annualReturn) / (1 + inflationRate) - 1;

    const futureValue = (pmt: number, rate: number, years: number) => {
      if (rate === 0) return pmt * 12 * years;
      return pmt * ((Math.pow(1 + rate, years) - 1) / rate);
    };

    return [10, 20, 30].map(years => {
      const projectedSavings = futureValue(monthlySavings, realReturn / 12, years * 12);
      const compoundGrowth = netWorth * Math.pow(1 + realReturn, years);
      const projectedTotal = compoundGrowth + projectedSavings;
      
      return {
        years,
        projectedValue: Math.round(projectedTotal),
        contributions: Math.round(projectedSavings),
        growth: Math.round(projectedTotal - netWorth - projectedSavings),
      };
    });
  }

  private generateActionItems(
    data: FinancialDataDto, 
    healthScore: number, 
    savingsRate: number
  ): string[] {
    const actions: string[] = [];

    // Savings rate recommendations
    if (savingsRate < 10) {
      actions.push('Increase your savings rate to at least 20% of income - this is critical for wealth building');
      actions.push('Conduct a spending audit to identify areas for expense reduction');
    } else if (savingsRate < 20) {
      actions.push('Aim to increase savings rate to 20% as you progress in your career');
    }

    // Emergency fund recommendations
    const targetEmergency = data.monthlyExpenses * 6;
    if (data.emergencyFund < targetEmergency) {
      actions.push(`Priority: Build emergency fund to ${targetEmergency.toLocaleString()} (6 months of expenses)`);
    }

    // Debt recommendations
    if (data.totalLiabilities > 0) {
      const highInterestDebt = data.totalLiabilities * 0.3; // Assuming 30% is high interest
      if (highInterestDebt > 0) {
        actions.push('Focus on paying off high-interest debt first (credit cards, personal loans)');
      }
      actions.push('Consider debt consolidation for better interest rates');
    }

    // Retirement recommendations
    const retirementTarget = data.monthlyIncome * 12 * 10;
    if (data.retirementSavings < retirementTarget) {
      const yearsToRetirement = data.retirementAge - data.age;
      const annualSavingsNeeded = (retirementTarget - data.retirementSavings) / yearsToRetirement;
      actions.push(`Maximize retirement contributions - aim for $${Math.round(annualSavingsNeeded).toLocaleString()}/year in 401k/IRA`);
    } else {
      actions.push('Great job on retirement savings! Consider maximizing catch-up contributions if over 50');
    }

    // Tax optimization
    if (data.retirementSavings < retirementTarget) {
      actions.push('Utilize tax-advantaged accounts (401k, IRA, HSA) for optimal tax efficiency');
    }

    // Insurance check
    if (data.totalAssets > 100000 && data.age < 50) {
      actions.push('Review insurance coverage - consider term life and disability insurance');
    }

    // General recommendations
    if (healthScore < 60) {
      actions.push('Consider consulting with a fee-only financial advisor for personalized guidance');
    }

    actions.push('Review and rebalance your portfolio annually to maintain target allocation');

    return actions.slice(0, 7);
  }
}
