import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Calculator, 
  Shield, 
  TrendingUp, 
  PiggyBank, 
  CheckCircle,
  Star,
  ArrowRight,
  Info,
  FileCheck,
  Users,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToIncomeTaxPortal, 
  redirectToIncomeTaxPayment
} from '../utils/governmentLinks'

export const TaxPlanningPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic Tax Planning',
      price: '₹1,999',
      description: 'For salaried individuals with basic tax needs',
      features: [
        'Section 80C optimization',
        'HRA calculation',
        'Basic deductions',
        'Email support',
        '1 consultation'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional Tax Planning',
      price: '₹4,999',
      description: 'For individuals with multiple income sources',
      features: [
        'Complete tax optimization',
        'Capital gains planning',
        'Rental income planning',
        'Business tax planning',
        'Phone support',
        '3 consultations'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Tax Planning',
      price: '₹9,999',
      description: 'For high-net-worth individuals and complex situations',
      features: [
        'Advanced tax strategies',
        'International taxation',
        'Trust and estate planning',
        'Dedicated tax expert',
        'Priority support',
        'Unlimited consultations'
      ],
      popular: false
    }
  ]

  const taxSavingSections = [
    {
      title: 'Section 80C Deductions',
      maxLimit: '₹1.5 Lakhs',
      items: [
        'PPF & EPF contributions',
        'ELSS Mutual Funds',
        'Life Insurance Premiums',
        'Home Loan Principal',
        'NSC & Tax Saving FDs',
        'Senior Citizen Savings Scheme'
      ]
    },
    {
      title: 'Section 80D Deductions',
      maxLimit: '₹25,000 (₹50,000 for seniors)',
      items: [
        'Health Insurance Premium',
        'Preventive Health Check-up',
        'Parents Health Insurance'
      ]
    },
    {
      title: 'Home Loan Benefits',
      maxLimit: '₹2 Lakhs interest deduction',
      items: [
        'Section 24 - Interest Deduction',
        'Section 80C - Principal Deduction',
        'First-time Home Buyer Benefits'
      ]
    },
    {
      title: 'Other Deductions',
      maxLimit: 'Varies',
      items: [
        'Section 80E - Education Loan',
        'Section 80G - Donations',
        'Section 80TTA - Savings Interest',
        'Section 80EEA - Affordable Housing'
      ]
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Financial Assessment',
      description: 'We analyze your income sources and financial goals'
    },
    {
      icon: Calculator,
      title: 'Tax Calculation',
      description: 'Calculate current tax liability and identify savings opportunities'
    },
    {
      icon: TrendingUp,
      title: 'Strategy Development',
      description: 'Create personalized tax-saving strategies'
    },
    {
      icon: FileCheck,
      title: 'Implementation',
      description: 'Help you implement tax-saving investments and deductions'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-green-100 rounded-full">
            <Calculator className="h-12 w-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Tax Planning Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Optimize your tax liability with expert tax planning strategies. 
          Save more while staying fully compliant with tax laws.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-green-600 text-white hover:bg-green-700"
            onClick={redirectToIncomeTaxPortal}
          >
            Plan on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to Tax Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government Tax Planning Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Tax Planning Services</h2>
        <div className="bg-green-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official tax planning government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToIncomeTaxPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Income Tax Portal</h3>
              <p className="text-sm text-gray-600">Tax planning tools and calculators</p>
            </button>

            <button
              onClick={redirectToIncomeTaxPayment}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <PiggyBank className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Tax Payment Portal</h3>
              <p className="text-sm text-gray-600">Pay advance tax online</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Tax Calculator</h3>
              <p className="text-sm text-gray-600">Official tax calculation tools</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 26AS</h3>
              <p className="text-sm text-gray-600">View tax credit statement</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">AIS/TIS</h3>
              <p className="text-sm text-gray-600">Annual Information Statement</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store tax planning documents</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">₹2.5L+</div>
          <div className="text-gray-600">Avg. Tax Saved</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">10,000+</div>
          <div className="text-gray-600">Clients Served</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
          <div className="text-gray-600">Compliance Rate</div>
        </div>
      </div>

      {/* Tax Saving Sections */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Tax Saving Opportunities</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {taxSavingSections.map((section, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">{section.title}</h3>
                <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                  Max: {section.maxLimit}
                </span>
              </div>
              <ul className="space-y-2">
                {section.items.map((item, itemIndex) => (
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

      {/* Pricing Plans */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Tax Planning Plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all ${
                selectedPlan === plan.id ? 'ring-2 ring-green-600' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-green-600 mb-2">{plan.price}</div>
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
        <h2 className="text-3xl font-bold text-center mb-12">Our Tax Planning Process</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 bg-green-100 rounded-full">
                  <step.icon className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16 bg-gray-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of Professional Tax Planning</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Maximize Tax Savings</h3>
              <p className="text-gray-600">Save up to ₹2.5 lakhs legally through smart tax planning</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Avoid Penalties</h3>
              <p className="text-gray-600">Stay compliant and avoid tax notices and penalties</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Expert Guidance</h3>
              <p className="text-gray-600">Get advice from experienced tax professionals</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Year-round Support</h3>
              <p className="text-gray-600">Get assistance throughout the financial year</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Customized Strategies</h3>
              <p className="text-gray-600">Personalized tax plans based on your financial situation</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Future Planning</h3>
              <p className="text-gray-600">Plan for long-term tax efficiency and wealth creation</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Optimize Your Taxes?</h2>
        <p className="text-xl mb-8">
          Let our experts help you save maximum tax while staying fully compliant
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
              Start Tax Planning
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Schedule Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
