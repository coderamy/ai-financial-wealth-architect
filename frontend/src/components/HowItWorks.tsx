export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Enter Your Financial Data',
      description: 'Fill in your income, expenses, assets, liabilities, and financial goals. It takes just 2 minutes.',
      icon: '📝'
    },
    {
      number: '02',
      title: 'AI Analyzes Your Profile',
      description: 'Our advanced AI algorithms analyze your financial situation and generate personalized insights.',
      icon: '🤖'
    },
    {
      number: '03',
      title: 'Receive Your Wealth Plan',
      description: 'Get a comprehensive report with health score, portfolio allocation, and actionable steps.',
      icon: '📊'
    },
    {
      number: '04',
      title: 'Track Your Progress',
      description: 'Monitor your financial growth over time and adjust your strategy as needed.',
      icon: '📈'
    }
  ]

  const benefits = [
    {
      title: 'Personalized Strategy',
      description: 'Every recommendation is tailored to your unique financial situation and goals.',
      icon: '🎯'
    },
    {
      title: 'Data-Driven Decisions',
      description: 'AI analyzes thousands of data points to provide the best recommendations.',
      icon: '💡'
    },
    {
      title: 'Time-Saving',
      description: 'Get professional-level financial analysis in minutes, not hours.',
      icon: '⚡'
    },
    {
      title: 'Continuous Learning',
      description: 'Our AI continuously improves based on the latest financial research.',
      icon: '🔄'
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
              <a href="/features" className="text-gray-600 hover:text-primary-600 transition-colors">Features</a>
              <a href="/how-it-works" className="text-primary-600 hover:text-primary-700 font-medium">How It Works</a>
              <a href="/pricing" className="text-gray-600 hover:text-primary-600 transition-colors">Pricing</a>
              <a href="/" className="btn-primary">Get Started</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* How It Works Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It <span className="text-primary-600">Works</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get your personalized wealth plan in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-primary-200 -translate-x-4"></div>
              )}
              <div className="card text-center relative">
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="text-5xl font-bold text-primary-200 mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-primary-600">AI Wealth Architect</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of financial planning
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="card">
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <a href="/" className="btn-primary py-3 px-8 text-lg font-semibold inline-block">
            Get Started Now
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
