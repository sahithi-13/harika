import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Users, 
  Shield, 
  Calculator, 
  FileCheck, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  Globe,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToIncomeTaxPortal, 
  redirectToIncomeTaxPayment
} from '../utils/governmentLinks'

export const NRITaxationPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic NRI Tax',
      price: '₹3,999',
      description: 'For simple NRI tax situations',
      features: [
        'NRI status determination',
        'Basic income tax filing',
        'Foreign income reporting',
        'Email support',
        '5-7 days processing'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional NRI Tax',
      price: '₹6,999',
      description: 'For complex NRI tax situations',
      features: [
        'Complete NRI tax planning',
        'DTAA benefits optimization',
        'Foreign assets reporting',
        'Phone support',
        '3-5 days processing',
        'Multiple country income'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium NRI Tax',
      price: '₹12,999',
      description: 'For high-net-worth NRIs',
      features: [
        'Advanced tax strategies',
        'International tax planning',
        'Wealth management',
        'Dedicated tax expert',
        'Priority processing',
        'Year-round support'
      ],
      popular: false
    }
  ]

  const nriTypes = [
    {
      title: 'Resident but Not Ordinarily Resident (RNOR)',
      description: 'Recently returned NRI with special tax benefits',
      benefits: ['Tax-free foreign income', 'Grace period benefits', 'Transition advantages']
    },
    {
      title: 'Non-Resident Indian (NRI)',
      description: 'Indian citizen living abroad for employment/business',
      benefits: ['Tax-free foreign income', 'DTAA benefits', 'Special investment schemes']
    },
    {
      title: 'Person of Indian Origin (PIO)',
      description: 'Foreign citizen with Indian heritage',
      benefits: ['Special investment options', 'Tax planning benefits', 'Repatriation advantages']
    }
  ]

  const taxableIncome = [
    {
      category: 'Indian Income (Taxable)',
      items: [
        'Salary received in India',
        'Income from Indian property',
        'Interest from Indian bank accounts',
        'Capital gains from Indian assets',
        'Business income in India',
        'Rental income from Indian property'
      ]
    },
    {
      category: 'Foreign Income (Generally Tax-Free)',
      items: [
        'Salary earned abroad',
        'Foreign property income',
        'Foreign bank interest',
        'Foreign business income',
        'Overseas investments',
        'Foreign capital gains'
      ]
    },
    {
      category: 'Special Cases',
      items: [
        'Income from shipping business',
        'Income from oil exploration',
        'Fees for technical services',
        'Royalty income',
        'Director fees from Indian companies'
      ]
    }
  ]

  const dtaaCountries = [
    'USA', 'UK', 'Canada', 'UAE', 'Singapore', 'Australia', 
    'Germany', 'France', 'Netherlands', 'Japan', 'South Korea', 'Malaysia'
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'NRI Status Analysis',
      description: 'Determine your residential status for tax purposes'
    },
    {
      icon: Calculator,
      title: 'Income Assessment',
      description: 'Assess taxable vs non-taxable income'
    },
    {
      icon: Shield,
      title: 'DTAA Optimization',
      description: 'Apply Double Taxation Avoidance Agreement benefits'
    },
    {
      icon: FileCheck,
      title: 'Tax Filing',
      description: 'File NRI tax returns with proper documentation'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-blue-100 rounded-full">
            <Globe className="h-12 w-12 text-blue-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">NRI Taxation Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Specialized tax services for Non-Resident Indians. 
          Choose between professional assistance or self-filing on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-blue-600 text-white hover:bg-blue-700"
            onClick={redirectToIncomeTaxPortal}
          >
            File on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to NRI Tax Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government NRI Tax Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government NRI Tax Services</h2>
        <div className="bg-blue-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official NRI tax government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToIncomeTaxPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Globe className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Income Tax Portal</h3>
              <p className="text-sm text-gray-600">File NRI tax returns online</p>
            </button>

            <button
              onClick={redirectToIncomeTaxPayment}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Tax Payment Portal</h3>
              <p className="text-sm text-gray-600">Pay NRI taxes online</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">NRI Services</h3>
              <p className="text-sm text-gray-600">Specialized NRI tax services</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 26AS</h3>
              <p className="text-sm text-gray-600">View tax credit statement</p>
            </button>

            <button
              onClick={() => window.open('https://tin.tin.nsdl.com/oltas/refundstatus.html', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Refund Status</h3>
              <p className="text-sm text-gray-600">Check NRI tax refund status</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store NRI tax documents</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">3,000+</div>
          <div className="text-gray-600">NRI Clients</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
          <div className="text-gray-600">Countries Covered</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">₹5L+</div>
          <div className="text-gray-600">Avg. Tax Saved</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* NRI Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Types of NRI Tax Status</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {nriTypes.map((type, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-3">{type.title}</h3>
              <p className="text-gray-600 mb-4">{type.description}</p>
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm font-medium text-blue-800 mb-2">Key Benefits:</p>
                <ul className="space-y-1">
                  {type.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="text-sm text-blue-600 flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Taxable Income */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Income Classification for NRIs</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {taxableIncome.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">{category.category}</h3>
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* DTAA Countries */}
      <div className="mb-16 bg-gray-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-8">DTAA Countries Covered</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {dtaaCountries.map((country, index) => (
            <span key={index} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
              {country}
            </span>
          ))}
        </div>
        <p className="text-center text-gray-600 mt-6">
          Double Taxation Avoidance Agreement (DTAA) helps NRIs avoid paying tax twice on the same income
        </p>
      </div>

      {/* Pricing Plans */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your NRI Tax Plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all ${
                selectedPlan === plan.id ? 'ring-2 ring-blue-600' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-blue-600 mb-2">{plan.price}</div>
                <p className="text-gray-600">{plan.description}</p>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={selectedPlan === plan.id ? 'default' : 'outline'}
                onClick={() => setSelectedPlan(plan.id)}
              >
                {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">NRI Tax Process</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 bg-blue-100 rounded-full">
                  <step.icon className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Important Information */}
      <div className="mb-16 bg-yellow-50 border border-yellow-200 rounded-lg p-8">
        <div className="flex items-start mb-4">
          <AlertCircle className="h-6 w-6 text-yellow-600 mr-3 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Information for NRIs</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">NRI Status Rules:</p>
                <p>• Stay in India less than 182 days in FY</p>
                <p>• Stay in India less than 60 days in current year</p>
                <p>• Special rules for professionals</p>
                <p>• RNOR status for 2-3 years after return</p>
              </div>
              <div>
                <p className="font-medium">Key Benefits:</p>
                <p>• Foreign income generally tax-free</p>
                <p>• DTAA benefits available</p>
                <p>• Special NRI investment schemes</p>
                <p>• Repatriation facilities</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Need NRI Tax Assistance?</h2>
        <p className="text-xl mb-8">
          Let our NRI tax experts help you optimize your tax liability and ensure compliance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Get NRI Tax Help
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Schedule Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
