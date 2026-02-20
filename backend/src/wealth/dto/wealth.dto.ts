import { IsNumber, IsString, IsOptional, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FinancialDataDto {
  @ApiProperty({ description: 'Monthly income in USD' })
  @IsNumber()
  @Min(0)
  monthlyIncome: number;

  @ApiProperty({ description: 'Additional monthly income in USD' })
  @IsNumber()
  @Min(0)
  additionalIncome: number;

  @ApiProperty({ description: 'Monthly expenses in USD' })
  @IsNumber()
  @Min(0)
  monthlyExpenses: number;

  @ApiProperty({ description: 'Monthly debt payments in USD' })
  @IsNumber()
  @Min(0)
  debtPayments: number;

  @ApiProperty({ description: 'Total assets in USD' })
  @IsNumber()
  @Min(0)
  totalAssets: number;

  @ApiProperty({ description: 'Retirement savings in USD' })
  @IsNumber()
  @Min(0)
  retirementSavings: number;

  @ApiProperty({ description: 'Emergency fund in USD' })
  @IsNumber()
  @Min(0)
  emergencyFund: number;

  @ApiProperty({ description: 'Total liabilities in USD' })
  @IsNumber()
  @Min(0)
  totalLiabilities: number;

  @ApiProperty({ description: 'Current age' })
  @IsNumber()
  @Min(18)
  @Max(100)
  age: number;

  @ApiProperty({ enum: ['conservative', 'moderate', 'aggressive'] })
  @IsString()
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';

  @ApiProperty({ description: 'Target retirement age' })
  @IsNumber()
  @Min(40)
  @Max(80)
  retirementAge: number;
}

export class AllocationDto {
  category: string;
  percentage: number;
  color: string;
}

export class RiskProfileDto {
  level: string;
  description: string;
  score: number;
}

export class ProjectionDto {
  years: number;
  projectedValue: number;
  contributions: number;
  growth: number;
}

export class SummaryDto {
  monthlySavings: number;
  savingsRate: number;
  netWorth: number;
  debtToAssetRatio: number;
}

export class WealthAnalysisDto {
  financialHealthScore: number;
  allocation: AllocationDto[];
  riskProfile: RiskProfileDto;
  projections: ProjectionDto[];
  actionItems: string[];
  summary: SummaryDto;
}
