import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Calculator, 
  Search, 
  FileText, 
  TrendingUp, 
  Home, 
  Car, 
  PiggyBank,
  CreditCard,
  DollarSign,
  Percent,
  Building,
  Shield,
  Database
} from 'lucide-react'

export const ToolsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  const toolCategories = [
    { id: 'all', name: 'All Tools', icon: Calculator },
    { id: 'tax', name: 'Tax Tools', icon: FileText },
    { id: 'financial', name: 'Financial Tools', icon: DollarSign },
    { id: 'business', name: 'Business Tools', icon: Building },
    { id: 'search', name: 'Search Tools', icon: Search }
  ]

  const tools = [
    // Tax Tools
    {
      id: 'income-tax-calculator',
      title: 'Income Tax Calculator',
      description: 'Calculate your income tax liability with latest slabs',
      category: 'tax',
      icon: Calculator,
      link: '/tools/income-tax-calculator',
      popular: true
    },
    {
      id: 'gst-calculator',
      title: 'GST Calculator',
      description: 'Calculate GST amounts for goods and services',
      category: 'tax',
      icon: Calculator,
      link: '/tools/gst-calculator'
    },
    {
      id: 'tds-calculator',
      title: 'TDS Calculator',
      description: 'Calculate TDS deduction rates for various payments',
      category: 'tax',
      icon: FileText,
      link: '/tools/tds-calculator'
    },
    {
      id: 'hra-calculator',
      title: 'HRA Calculator',
      description: 'Calculate HRA exemption for tax savings',
      category: 'tax',
      icon: Home,
      link: '/tools/hra-calculator'
    },
    {
      id: 'tax-saving-calculator',
      title: 'Tax Saving Calculator',
      description: 'Calculate tax savings under various sections',
      category: 'tax',
      icon: Shield,
      link: '/tools/tax-saving-calculator'
    },
    {
      id: 'nps-calculator',
      title: 'NPS Calculator',
      description: 'Calculate National Pension System returns',
      category: 'tax',
      icon: PiggyBank,
      link: '/tools/nps-calculator'
    },

    // Financial Tools
    {
      id: 'emi-calculator',
      title: 'EMI Calculator',
      description: 'Calculate loan EMI and total interest payable',
      category: 'financial',
      icon: CreditCard,
      link: '/tools/emi-calculator',
      popular: true
    },
    {
      id: 'sip-calculator',
      title: 'SIP Calculator',
      description: 'Calculate SIP returns and investment growth',
      category: 'financial',
      icon: TrendingUp,
      link: '/tools/sip-calculator',
      popular: true
    },
    {
      id: 'mutual-fund-calculator',
      title: 'Mutual Fund Calculator',
      description: 'Calculate mutual fund investment returns',
      category: 'financial',
      icon: TrendingUp,
      link: '/tools/mutual-fund-calculator'
    },
    {
      id: 'ppf-calculator',
      title: 'PPF Calculator',
      description: 'Calculate PPF returns and maturity amount',
      category: 'financial',
      icon: PiggyBank,
      link: '/tools/ppf-calculator'
    },
    {
      id: 'fd-calculator',
      title: 'FD Calculator',
      description: 'Calculate Fixed Deposit returns and interest',
      category: 'financial',
      icon: PiggyBank,
      link: '/tools/fd-calculator'
    },
    {
      id: 'rd-calculator',
      title: 'RD Calculator',
      description: 'Calculate Recurring Deposit returns',
      category: 'financial',
      icon: PiggyBank,
      link: '/tools/rd-calculator'
    },
    {
      id: 'compound-interest-calculator',
      title: 'Compound Interest Calculator',
      description: 'Calculate compound interest on investments',
      category: 'financial',
      icon: Percent,
      link: '/tools/compound-interest-calculator'
    },
    {
      id: 'home-loan-calculator',
      title: 'Home Loan Calculator',
      description: 'Calculate home loan EMI and eligibility',
      category: 'financial',
      icon: Home,
      link: '/tools/home-loan-calculator'
    },
    {
      id: 'car-loan-calculator',
      title: 'Car Loan Calculator',
      description: 'Calculate car loan EMI and interest',
      category: 'financial',
      icon: Car,
      link: '/tools/car-loan-calculator'
    },
    {
      id: 'salary-calculator',
      title: 'Salary Calculator',
      description: 'Calculate take-home salary after deductions',
      category: 'financial',
      icon: DollarSign,
      link: '/tools/salary-calculator'
    },
    {
      id: 'epf-calculator',
      title: 'EPF Calculator',
      description: 'Calculate EPF contribution and maturity amount',
      category: 'financial',
      icon: Shield,
      link: '/tools/epf-calculator'
    },

    // Business Tools
    {
      id: 'gst-number-search',
      title: 'GST Number Search',
      description: 'Search and verify GST numbers of businesses',
      category: 'business',
      icon: Search,
      link: '/tools/gst-number-search'
    },
    {
      id: 'ifsc-code-search',
      title: 'IFSC Code Search',
      description: 'Find IFSC codes for banks across India',
      category: 'business',
      icon: Search,
      link: '/tools/ifsc-code-search'
    },
    {
      id: 'generate-rent-receipts',
      title: 'Generate Rent Receipts',
      description: 'Generate rent receipts for HRA exemption',
      category: 'business',
      icon: FileText,
      link: '/tools/generate-rent-receipts'
    },
    {
      id: 'currency-converter',
      title: 'Currency Converter',
      description: 'Convert between different currencies',
      category: 'business',
      icon: DollarSign,
      link: '/tools/currency-converter'
    },
    {
      id: 'gold-rates-today',
      title: 'Gold Rates Today',
      description: 'Check current gold prices in India',
      category: 'business',
      icon: TrendingUp,
      link: '/tools/gold-rates-today'
    },

    // Search Tools
    {
      id: 'hsn-code-finder',
      title: 'HSN Code Finder',
      description: 'Find HSN codes for GST classification',
      category: 'search',
      icon: Database,
      link: '/tools/hsn-code-finder',
      popular: true
    },
    {
      id: 'get-it-refund-status',
      title: 'Get IT Refund Status',
      description: 'Check your income tax refund status',
      category: 'search',
      icon: Search,
      link: '/tools/get-it-refund-status'
    }
  ]

  const filteredTools = activeCategory === 'all' 
    ? tools 
    : tools.filter(tool => tool.category === activeCategory)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Financial & Tax Tools</h1>
        <p className="text-xl text-gray-600 mb-8">
          Comprehensive calculators and tools for all your financial needs
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {toolCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <category.icon className="h-5 w-5 mr-2" />
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tools Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTools.map((tool) => (
          <Link
            key={tool.id}
            to={tool.link}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all hover:scale-105 relative group"
          >
            {tool.popular && (
              <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                Popular
              </div>
            )}
            <div className="flex items-center mb-4">
              <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <tool.icon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">{tool.title}</h3>
            <p className="text-gray-600 text-sm">{tool.description}</p>
          </Link>
        ))}
      </div>

      {/* Popular Tools Section */}
      {activeCategory === 'all' && (
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
          <h2 className="text-3xl font-bold text-center mb-8">Most Popular Tools</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {tools.filter(tool => tool.popular).map((tool) => (
              <Link
                key={tool.id}
                to={tool.link}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
              >
                <div className="flex items-center mb-4">
                  <tool.icon className="h-8 w-8 mr-3" />
                  <h3 className="text-xl font-semibold">{tool.title}</h3>
                </div>
                <p className="text-white/90">{tool.description}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Need Professional Help?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Our experts are here to help with all your financial planning needs
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button size="lg">
              Talk to Expert
            </Button>
          </Link>
          <Link to="/register">
            <Button size="lg" variant="outline">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
