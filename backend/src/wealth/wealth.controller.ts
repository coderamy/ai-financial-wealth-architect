import { Controller, Post, Body, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { WealthService } from './wealth.service';
import { FinancialDataDto, WealthAnalysisDto } from './dto/wealth.dto';

@ApiTags('wealth')
@Controller('api/wealth')
export class WealthController {
  constructor(private readonly wealthService: WealthService) {}

  @Post('analyze')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Analyze financial health and generate wealth strategy',
    description: 'AI-powered analysis of user financial data to generate personalized wealth management strategy including allocation, projections, and action items'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Wealth analysis completed successfully',
    type: WealthAnalysisDto
  })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiBody({ type: FinancialDataDto })
  async analyzeWealth(@Body() data: FinancialDataDto): Promise<WealthAnalysisDto> {
    return this.wealthService.analyzeWealth(data);
  }

  @Get('health')
  @ApiOperation({ summary: 'Check API health status' })
  @ApiResponse({ status: 200, description: 'API is healthy' })
  healthCheck() {
    return {
      status: 'ok',
      message: 'AI Wealth Architect API is running',
      timestamp: new Date().toISOString(),
    };
  }
}
