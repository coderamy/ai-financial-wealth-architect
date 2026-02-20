# AI Financial Wealth Architect

An AI-powered financial planning and wealth management application that provides personalized investment strategies, portfolio allocations, and long-term wealth projections.

![AI Wealth Architect](https://img.shields.io/badge/AI-Powered%20Finance-4F46E5?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square)
![NestJS](https://img.shields.io/badge/NestJS-10.x-E0234D?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=flat-square)

## 🌟 Features

- **Financial Health Analysis** - Comprehensive analysis of income, expenses, assets, and liabilities
- **AI-Powered Insights** - Personalized financial advice using OpenAI GPT-4
- **Portfolio Allocation** - Diversified investment strategy based on risk tolerance
- **Risk Profiling** - Detailed risk assessment and profile generation
- **Wealth Projections** - 10, 20, 30-year financial growth projections
- **Future Price Calculator** - Inflation-adjusted retirement planning tool
- **Tax Optimization** - Tax-efficient investment strategies
- **Action Plan** - Immediate steps to improve financial health

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Docker & Docker Compose (optional)

### Development Setup

1. **Clone the repository**
```
bash
git clone https://github.com/coderamy/ai-financial-wealth-architect.git
cd ai-financial-wealth-architect
```

2. **Install dependencies**
```
bash
# Install all dependencies
npm install

# Or install separately
cd backend && npm install
cd ../frontend && npm install
```

3. **Configure environment variables**
```
bash
# Copy the example env file
cp backend/.env.example backend/.env

# Edit backend/.env and add your OpenAI API key
OPENAI_API_KEY=your_api_key_here
```

4. **Run the application**

**Option A: Run both services (recommended)**
```
bash
npm run dev
```

**Option B: Run separately**
```bash
# Terminal 1 - Backend
cd backend && npm run start:dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

5. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- API Documentation: http://localhost:3001/api

### Docker Setup

```
bash
# Build and run with Docker Compose
docker-compose up --build

# Or run in background
docker-compose up -d
```

## 📁 Project Structure

```
ai-financial-wealth-architect/
├── backend/                 # NestJS backend API
│   ├── src/
│   │   ├── ai/             # AI service integration
│   │   ├── wealth/         # Wealth management module
│   │   │   ├── dto/        # Data transfer objects
│   │   │   ├── wealth.controller.ts
│   │   │   ├── wealth.module.ts
│   │   │   └── wealth.service.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── FinancialInputForm.tsx
│   │   │   ├── FuturePrice.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   └── Pricing.tsx
│   │   ├── App.tsx
│   │   ├── types.ts
│   │   └── main.tsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── package.json            # Root package with dev scripts
└── README.md
```

## 🔌 API Endpoints

### Wealth Analysis

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/wealth/analyze` | POST | Analyze financial data and generate wealth strategy |
| `/api/wealth/health` | GET | Check API health status |

### Request Example

```
bash
curl -X POST http://localhost:3001/api/wealth/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "monthlyIncome": 8000,
    "additionalIncome": 1000,
    "monthlyExpenses": 4000,
    "debtPayments": 500,
    "totalAssets": 150000,
    "retirementSavings": 50000,
    "emergencyFund": 20000,
    "totalLiabilities": 30000,
    "age": 30,
    "riskTolerance": "moderate",
    "retirementAge": 65
  }'
```

## 🛠️ Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- React Router DOM

### Backend
- NestJS
- TypeScript
- OpenAI GPT-4 API
- Swagger/OpenAPI
- Class Validator

## 📊 Response Structure

The wealth analysis returns:

```
json
{
  "financialHealthScore": 75,
  "allocation": [
    { "category": "Stocks", "percentage": 60, "color": "#3B82F6" },
    { "category": "Bonds", "percentage": 30, "color": "#10B981" },
    { "category": "Cash", "percentage": 10, "color": "#F59E0B" }
  ],
  "riskProfile": {
    "level": "Moderate",
    "description": "Balanced approach...",
    "score": 5
  },
  "projections": [
    { "years": 10, "projectedValue": 250000, "contributions": 120000, "growth": 130000 }
  ],
  "actionItems": [
    "Increase your savings rate to at least 20% of income"
  ],
  "summary": {
    "monthlySavings": 3500,
    "savingsRate": 38.9,
    "netWorth": 120000,
    "debtToAssetRatio": 0.2
  }
}
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | 3001 |
| `OPENAI_API_KEY` | OpenAI API key for AI insights | - |

## 📝 License

MIT License - feel free to use this project for learning and development.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ using AI to help you achieve financial freedom.
