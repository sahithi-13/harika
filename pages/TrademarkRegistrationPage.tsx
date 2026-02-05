import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Shield, 
  FileCheck, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToTrademarkRegistration, 
  redirectToIPRPortal
} from '../utils/governmentLinks'

export const TrademarkRegistrationPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic Trademark',
      price: '₹3,999',
      description: 'For single trademark registration',
      features: [
        'Single trademark filing',
        'Basic search',
        'Document preparation',
        'Email support',
        '8-10 months processing'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional Trademark',
      price: '₹6,999',
      description: 'Complete trademark registration service',
      features: [
        'Comprehensive search',
        'Complete filing process',
        'Opposition handling',
        'Phone support',
        'Priority processing',
        'Expert consultation'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Trademark',
      price: '₹12,999',
      description: 'Multiple trademarks with complete support',
      features: [
        'Multiple trademarks',
        'International filing',
        'Dedicated attorney',
        'Priority support',
        'Complete protection',
        'Brand strategy'
      ],
      popular: false
    }
  ]

  const trademarkTypes = [
    {
      type: 'Word Mark',
      description: 'Registration of brand name or words',
      examples: ['Coca-Cola', 'Google', 'Microsoft'],
      protection: 'Protects the exact wording and spelling'
    },
    {
      type: 'Logo Mark',
      description: 'Registration of logos and symbols',
      examples: ['Apple logo', 'Nike swoosh', 'McDonalds arches'],
      protection: 'Protects the visual design and appearance'
    },
    {
      type: 'Combined Mark',
      description: 'Registration of word and logo together',
      examples: ['Starbucks logo with name', 'Facebook logo'],
      protection: 'Protects both words and design elements'
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Trademark Search',
      description: 'Search existing trademarks for conflicts'
    },
    {
      icon: FileCheck,
      title: 'Application Filing',
      description: 'Prepare and file trademark application'
    },
    {
      icon: Shield,
      title: 'Examination',
      description: 'Handle trademark office examination'
    },
    {
      icon: CheckCircle,
      title: 'Registration',
      description: 'Complete registration and certificate issuance'
    }
  ]

  const benefits = [
    {
      title: 'Brand Protection',
      description: 'Legal protection for your brand identity',
      icon: Shield
    },
    {
      title: 'Exclusive Rights',
      description: 'Exclusive right to use the trademark',
      icon: CheckCircle
    },
    {
      title: 'Asset Creation',
      description: 'Trademark becomes valuable business asset',
      icon: TrendingUp
    },
    {
      title: 'Legal Action',
      description: 'Can take legal action against infringement',
      icon: FileCheck
    },
    {
      title: 'Business Value',
      description: 'Increases business valuation and credibility',
      icon: Clock
    },
    {
      title: 'Global Expansion',
      description: 'Foundation for international trademark filing',
      icon: Users
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-purple-100 rounded-full">
            <Shield className="h-12 w-12 text-purple-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Trademark Registration Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Protect your brand with trademark registration. 
          Choose between professional assistance or self-registration on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-purple-600 text-white hover:bg-purple-700"
            onClick={redirectToTrademarkRegistration}
          >
            Register on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to Legal Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government Trademark Registration Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Trademark Registration Services</h2>
        <div className="bg-purple-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official trademark registration government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToTrademarkRegistration}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Trademark Registration</h3>
              <p className="text-sm text-gray-600">Register trademark on IP India portal</p>
            </button>

            <button
              onClick={redirectToIPRPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">IPR Portal</h3>
              <p className="text-sm text-gray-600">Intellectual Property Rights portal</p>
            </button>

            <button
              onClick={() => window.open('https://ipindiaservices.gov.in/PublicSearch', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Public Search</h3>
              <p className="text-sm text-gray-600">Search existing trademarks</p>
            </button>

            <button
              onClick={() => window.open('https://ipindiaservices.gov.in/Trademark/PayTrademarkFee', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Pay Trademark Fee</h3>
              <p className="text-sm text-gray-600">Online trademark fee payment</p>
            </button>

            <button
              onClick={() => window.open('https://www.ipindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">IP India Website</h3>
              <p className="text-sm text-gray-600">Official IP India information</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store trademark certificate digitally</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">2,500+</div>
          <div className="text-gray-600">Trademarks Registered</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">8-10 months</div>
          <div className="text-gray-600">Processing Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">4.8/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Trademark Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Types of Trademark Registration</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {trademarkTypes.map((type, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-3">{type.type}</h3>
              <p className="text-gray-600 mb-4">{type.description}</p>
              <div className="bg-purple-50 rounded p-3 mb-3">
                <p className="text-sm font-medium text-purple-800">Examples:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {type.examples.map((example, exampleIndex) => (
                    <span key={exampleIndex} className="bg-purple-200 text-purple-700 px-2 py-1 rounded text-xs">
                      {example}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 rounded p-3">
                <p className="text-sm font-medium text-gray-800">Protection:</p>
                <p className="text-sm text-gray-600">{type.protection}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of Trademark Registration</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-purple-100 rounded-lg mr-4">
                  <benefit.icon className="h-6 w-6 text-purple-600" />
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Trademark Plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all ${
                selectedPlan === plan.id ? 'ring-2 ring-purple-600' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-purple-600 mb-2">{plan.price}</div>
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
        <h2 className="text-3xl font-bold text-center mb-12">Trademark Registration Process</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 bg-purple-100 rounded-full">
                  <step.icon className="h-8 w-8 text-purple-600" />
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
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Information</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">Trademark Validity:</p>
                <p>• Valid for 10 years from registration date</p>
                <p>• Can be renewed indefinitely</p>
                <p>• Renewal due every 10 years</p>
                <p>• Grace period of 6 months for renewal</p>
              </div>
              <div>
                <p className="font-medium">Required Documents:</p>
                <p>• Trademark application form</p>
                <p>• Logo or word mark in specified format</p>
                <p>• Power of attorney (if filed through agent)</p>
                <p>• Identity and address proof of applicant</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Protect Your Brand Today</h2>
        <p className="text-xl mb-8">
          Register your trademark and secure your brand identity legally
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
              Register Trademark
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
              Get Free Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
