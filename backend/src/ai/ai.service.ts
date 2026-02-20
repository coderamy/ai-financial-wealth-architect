import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI | null = null;
  private isConfigured: boolean = false;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (apiKey && apiKey !== 'your-openai-api-key-here') {
      this.openai = new OpenAI({ apiKey });
      this.isConfigured = true;
      this.logger.log('OpenAI API configured successfully');
    } else {
      this.logger.warn('OpenAI API key not configured. Using algorithmic fallback.');
    }
  }

  isAiConfigured(): boolean {
    return this.isConfigured;
  }

  async generateFinancialInsights(data: {
    monthlyIncome: number;
    additionalIncome: number;
    monthlyExpenses: number;
    debtPayments: number;
    totalAssets: number;
    retirementSavings: number;
    emergencyFund: number;
    totalLiabilities: number;
    age: number;
    riskTolerance: string;
    retirementAge: number;
    healthScore: number;
    savingsRate: number;
    netWorth: number;
  }): Promise<{
    personalizedAdvice: string[];
    marketInsights: string;
    riskAnalysis: string;
  }> {
    if (!this.isConfigured || !this.openai) {
      return this.getFallbackInsights(data);
    }

    try {
      const prompt = `As a financial advisor AI, analyze the following financial data and provide personalized insights:

Financial Profile:
- Monthly Income: $${data.monthlyIncome}
- Additional Income: $${data.additionalIncome}
- Monthly Expenses: $${data.monthlyExpenses}
- Debt Payments: $${data.debtPayments}
- Total Assets: $${data.totalAssets}
- Retirement Savings: $${data.retirementSavings}
- Emergency Fund: $${data.emergencyFund}
- Total Liabilities: $${data.totalLiabilities}
- Age: ${data.age}
- Risk Tolerance: ${data.riskTolerance}
- Retirement Age: ${data.retirementAge}
- Financial Health Score: ${data.healthScore}/100
- Savings Rate: ${data.savingsRate}%
- Net Worth: $${data.netWorth}

Please provide:
1. 3-5 personalized action items (specific, actionable advice)
2. A brief market insight relevant to their situation
3. A risk analysis based on their profile

Format the response as JSON with this structure:
{
  "personalizedAdvice": ["advice1", "advice2", "advice3"],
  "marketInsights": "brief market insight",
  "riskAnalysis": "risk analysis summary"
}`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a professional financial advisor AI. Provide helpful, accurate, and personalized financial advice.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        response_format: { type: 'json_object' },
        max_tokens: 1000,
      });

      const content = response.choices[0]?.message?.content;
      if (content) {
        const parsed = JSON.parse(content);
        return {
          personalizedAdvice: parsed.personalizedAdvice || [],
          marketInsights: parsed.marketInsights || '',
          riskAnalysis: parsed.riskAnalysis || ''
        };
      }
    } catch (error) {
      this.logger.error('Error generating AI insights:', error);
    }

    return this.getFallbackInsights(data);
  }

  private getFallbackInsights(data: any): {
    personalizedAdvice: string[];
    marketInsights: string;
    riskAnalysis: string;
  } {
    const advice: string[] = [];

    if (data.savingsRate < 20) {
      advice.push('Increase your savings rate to at least 20% of your income');
    }

    if (data.emergencyFund < data.monthlyExpenses * 6) {
      advice.push(`Build your emergency fund to cover ${Math.ceil(data.monthlyExpenses * 6).toLocaleString()}`);
    }

    if (data.totalLiabilities > 0) {
      advice.push('Focus on paying off high-interest debt first');
    }

    if (data.retirementSavings < data.monthlyIncome * 12 * 10) {
      advice.push('Maximize your retirement contributions');
    }

    advice.push('Review and rebalance your portfolio annually');
    advice.push('Consider tax-advantaged accounts for optimal growth');

    return {
      personalizedAdvice: advice.slice(0, 5),
      marketInsights: 'Current market conditions favor a diversified portfolio. Consider a mix of stocks and bonds based on your risk tolerance.',
      riskAnalysis: `Based on your ${data.riskTolerance} risk profile, your portfolio should be balanced to optimize returns while managing volatility.`
    };
  }
}
