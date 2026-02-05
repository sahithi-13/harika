import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Shield, 
  Calculator, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToUANPortal, 
  redirectToEPFOPortal,
  redirectToUmangApp
} from '../utils/governmentLinks'

export const PensionServicesPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic Pension Services',
      price: '₹799',
      description: 'For basic pension scheme management',
      features: [
        'Pension calculation',
        'Scheme certificate',
        'Basic documentation',
        'Email support',
        '5-7 days processing'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional Pension Services',
      price: '₹1,999',
      description: 'Complete pension management services',
      features: [
        'Complete pension planning',
        'Scheme optimization',
        'Withdrawal assistance',
        'Phone support',
        '3-5 days processing',
        'Nomination services'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Pension Services',
      price: '₹3,999',
      description: 'Advanced pension and retirement planning',
      features: [
        'Advanced retirement planning',
        'Multiple scheme management',
        'Dedicated consultant',
        'Priority processing',
        'Same day processing',
        'Complete support'
      ],
      popular: false
    }
  ]

  const pensionSchemes = [
    {
      scheme: 'EPS 1995',
      description: 'Employees Pension Scheme 1995',
      eligibility: 'All EPF members',
      benefits: ['Monthly pension after 58 years', 'Family pension', 'Disablement pension']
    },
    {
      scheme: 'Higher Pension',
      description: 'Opt for higher pension contribution',
      eligibility: 'EPF members with 10+ years service',
      benefits: ['Higher monthly pension', 'Flexible contribution', 'Better retirement benefits']
    },
    {
      scheme: 'International Workers',
      description: 'Pension for international workers',
      eligibility: 'Foreign employees in India',
      benefits: ['Social security agreement', 'Portability benefits', 'International compliance']
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Eligibility Check',
      description: 'Verify pension scheme eligibility'
    },
    {
      icon: Calculator,
      title: 'Pension Calculation',
      description: 'Calculate pension amount and benefits'
    },
    {
      icon: Shield,
      title: 'Application Processing',
      description: 'Process pension applications and documents'
    },
    {
      icon: CheckCircle,
      title: 'Pension Activation',
      description: 'Activate pension benefits and payments'
    }
  ]

  const benefits = [
    {
      title: 'Monthly Income',
      description: 'Regular monthly pension after retirement',
      icon: Calculator
    },
    {
      title: 'Family Security',
      description: 'Pension benefits for family members',
      icon: Shield
    },
    {
      title: 'Inflation Protection',
      description: 'Pension increases with inflation',
      icon: TrendingUp
    },
    {
      title: 'Tax Benefits',
      description: 'Tax benefits on pension contributions',
      icon: CheckCircle
    },
    {
      title: 'Expert Guidance',
      description: 'Professional pension planning advice',
      icon: Users
    },
    {
      title: 'Easy Process',
      description: 'Simple and hassle-free process',
      icon: Clock
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-green-100 rounded-full">
            <Shield className="h-12 w-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Pension Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Complete pension scheme management and planning. 
          Choose between professional assistance or self-service on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-green-600 text-white hover:bg-green-700"
            onClick={redirectToUANPortal}
          >
            Manage on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to Pension Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government Pension Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Pension Services</h2>
        <div className="bg-green-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official pension government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToUANPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">UAN Member Portal</h3>
              <p className="text-sm text-gray-600">Manage pension through UAN portal</p>
            </button>

            <button
              onClick={redirectToEPFOPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">EPFO Portal</h3>
              <p className="text-sm text-gray-600">Complete EPFO pension services</p>
            </button>

            <button
              onClick={redirectToUmangApp}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">UMANG App</h3>
              <p className="text-sm text-gray-600">Mobile pension services</p>
            </button>

            <button
              onClick={() => window.open('https://unifiedportal-mem.epfindia.gov.in/memberinterface/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Member Interface</h3>
              <p className="text-sm text-gray-600">Direct pension portal access</p>
            </button>

            <button
              onClick={() => window.open('https://passbook.epfindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Pension Calculator</h3>
              <p className="text-sm text-gray-600">Calculate pension benefits</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Clock className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store pension documents digitally</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">3,000+</div>
          <div className="text-gray-600">Pension Plans</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">₹2L+</div>
          <div className="text-gray-600">Avg. Monthly Pension</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Pension Schemes */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Pension Schemes We Handle</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {pensionSchemes.map((scheme, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-3">{scheme.scheme}</h3>
              <p className="text-gray-600 mb-4">{scheme.description}</p>
              <div className="space-y-3">
                <div className="bg-green-50 rounded p-3">
                  <p className="text-sm font-medium text-green-800">Eligibility:</p>
                  <p className="text-sm text-green-600">{scheme.eligibility}</p>
                </div>
                <div className="bg-blue-50 rounded p-3">
                  <p className="text-sm font-medium text-blue-800">Benefits:</p>
                  <ul className="text-sm text-blue-600 space-y-1">
                    {scheme.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of Pension Planning</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-green-100 rounded-lg mr-4">
                  <benefit.icon className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold">{benefit.title}</h3>
              </div>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Pension Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Pension Planning Process</h2>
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

      {/* Important Information */}
      <div className="mb-16 bg-yellow-50 border border-yellow-200 rounded-lg p-8">
        <div className="flex items-start mb-4">
          <AlertCircle className="h-6 w-6 text-yellow-600 mr-3 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Pension Scheme Information</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">EPS Eligibility:</p>
                <p>• Minimum 10 years service for pension</p>
                <p>• Age 58 years for normal pension</p>
                <p>• 50 years for early pension (reduced)</p>
                <p>• Monthly pension calculation based on salary</p>
              </div>
              <div>
                <p className="font-medium">Pension Amount:</p>
                <p>• Pensionable salary: Average of 60 months</p>
                <p>• Pension formula: Pensionable Salary x Pension Years/70</p>
                <p>• Minimum pension: ₹1,000 per month</p>
                <p>• Maximum pension: ₹7,500 per month</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Plan Your Retirement Today</h2>
        <p className="text-xl mb-8">
          Secure your future with our expert pension planning services
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
              Start Pension Planning
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Get Free Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
