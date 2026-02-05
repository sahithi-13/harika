import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Calculator, 
  Shield, 
  Users, 
  FileCheck, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  Home,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToUANPortal, 
  redirectToPFWithdrawal, 
  redirectToPassbook
} from '../utils/governmentLinks'

export const EPFWithdrawalPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard')

  const plans = [
    {
      id: 'basic',
      name: 'Basic EPF Withdrawal',
      price: '₹499',
      description: 'For standard EPF withdrawal cases',
      features: [
        'Application form filling',
        'Document verification',
        'Basic support',
        'Email assistance',
        '5-7 days processing'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard EPF Withdrawal',
      price: '₹999',
      description: 'For complex withdrawal scenarios',
      features: [
        'Complete application process',
        'Document preparation',
        'Online submission',
        'Phone support',
        '3-5 days processing',
        'Status tracking'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium EPF Services',
      price: '₹1,999',
      description: 'For urgent and complex cases',
      features: [
        'Priority processing',
        'Expert consultation',
        'Complete documentation',
        'Dedicated support',
        'Same day processing',
        'Follow-up assistance'
      ],
      popular: false
    }
  ]

  const withdrawalTypes = [
    {
      title: 'Final Settlement',
      description: 'Complete withdrawal after retirement or resignation',
      eligibility: 'After 58 years or 2 months unemployment',
      taxTreatment: 'Tax-free after 5 years, taxable before',
      documents: ['Form 19', 'Bank details', 'Aadhaar', 'PAN']
    },
    {
      title: 'Partial Withdrawal',
      description: 'Withdrawal for specific purposes before retirement',
      eligibility: 'After 10 years of service',
      taxTreatment: 'Tax-free up to limits',
      documents: ['Form 31', 'Purpose proof', 'Bank details', 'Aadhaar']
    },
    {
      title: 'Pension Withdrawal',
      description: 'Withdrawal of pension scheme benefits',
      eligibility: 'After 58 years or 10 years service',
      taxTreatment: 'Taxable as per income tax rules',
      documents: ['Form 10C', 'Age proof', 'Bank details', 'Service certificate']
    },
    {
      title: 'Emergency Withdrawal',
      description: 'Withdrawal for medical emergencies or unemployment',
      eligibility: '1 year service for medical, 2 months for unemployment',
      taxTreatment: 'Tax-free for medical, taxable for unemployment',
      documents: ['Medical certificates', 'Unemployment proof', 'Form 31', 'Bank details']
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Eligibility Check',
      description: 'Verify withdrawal eligibility and conditions'
    },
    {
      icon: FileCheck,
      title: 'Document Preparation',
      description: 'Prepare and organize required documents'
    },
    {
      icon: Calculator,
      title: 'Application Filing',
      description: 'Fill and submit withdrawal application'
    },
    {
      icon: CheckCircle,
      title: 'Fund Transfer',
      description: 'Receive funds in your bank account'
    }
  ]

  const benefits = [
    {
      title: 'Quick Processing',
      description: 'Fast withdrawal processing and approval',
      icon: Clock
    },
    {
      title: 'Expert Guidance',
      description: 'Professional help with complex cases',
      icon: Users
    },
    {
      title: 'Complete Documentation',
      description: 'Full document preparation and verification',
      icon: FileCheck
    },
    {
      title: 'Tax Optimization',
      description: 'Minimize tax on withdrawal amounts',
      icon: Calculator
    },
    {
      title: 'Status Tracking',
      description: 'Real-time tracking of withdrawal status',
      icon: TrendingUp
    },
    {
      title: 'Secure Process',
      description: 'Safe and secure withdrawal process',
      icon: Shield
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-blue-100 rounded-full">
            <Calculator className="h-12 w-12 text-blue-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">EPF Withdrawal Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Withdraw your EPF funds quickly and efficiently. 
          Expert assistance for all types of EPF withdrawals with complete documentation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
              Start EPF Withdrawal
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to EPF Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">8,000+</div>
          <div className="text-gray-600">Withdrawals Processed</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">3-5 days</div>
          <div className="text-gray-600">Processing Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">₹10Cr+</div>
          <div className="text-gray-600">Amount Withdrawn</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">4.8/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Withdrawal Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Types of EPF Withdrawal</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {withdrawalTypes.map((type, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-3">{type.title}</h3>
              <p className="text-gray-600 mb-4">{type.description}</p>
              <div className="space-y-3">
                <div className="bg-blue-50 rounded p-3">
                  <p className="text-sm font-medium text-blue-800">Eligibility:</p>
                  <p className="text-sm text-blue-600">{type.eligibility}</p>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <p className="text-sm font-medium text-green-800">Tax Treatment:</p>
                  <p className="text-sm text-green-600">{type.taxTreatment}</p>
                </div>
                <div className="bg-gray-50 rounded p-3">
                  <p className="text-sm font-medium text-gray-800">Documents:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {type.documents.map((doc, docIndex) => (
                      <span key={docIndex} className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our EPF Withdrawal Services?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-blue-100 rounded-lg mr-4">
                  <benefit.icon className="h-6 w-6 text-blue-600" />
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your EPF Withdrawal Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">EPF Withdrawal Process</h2>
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

      {/* Government EPF Withdrawal Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government EPF Withdrawal Services</h2>
        <div className="bg-blue-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official EPF withdrawal government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToPFWithdrawal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">EPF Withdrawal Portal</h3>
              <p className="text-sm text-gray-600">Apply for EPF withdrawal online</p>
            </button>

            <button
              onClick={redirectToUANPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">UAN Member Portal</h3>
              <p className="text-sm text-gray-600">Access UAN services for withdrawal</p>
            </button>

            <button
              onClick={redirectToPassbook}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">EPF Passbook</h3>
              <p className="text-sm text-gray-600">Check balance and withdrawal status</p>
            </button>

            <button
              onClick={() => window.open('https://unifiedportal-mem.epfindia.gov.in/memberinterface/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Member Interface</h3>
              <p className="text-sm text-gray-600">Complete EPF member services</p>
            </button>

            <button
              onClick={() => window.open('https://www.epfindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">EPFO Website</h3>
              <p className="text-sm text-gray-600">Official EPFO information</p>
            </button>

            <button
              onClick={() => window.open('https://web.umang.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Home className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">UMANG App</h3>
              <p className="text-sm text-gray-600">Mobile EPF withdrawal services</p>
            </button>
          </div>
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
                <p className="font-medium">Withdrawal Rules:</p>
                <p>• Complete withdrawal after 58 years</p>
                <p>• Partial withdrawal after 10 years</p>
                <p>• Unemployment withdrawal after 2 months</p>
                <p>• Medical withdrawal after 1 year</p>
              </div>
              <div>
                <p className="font-medium">Tax Implications:</p>
                <p>• Tax-free after 5 years of service</p>
                <p>• Taxable before 5 years (with exceptions)</p>
                <p>• TDS applicable if PAN not provided</p>
                <p>• Form 15G/15H for tax exemption</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Withdraw Your EPF?</h2>
        <p className="text-xl mb-8">
          Let our experts help you withdraw your EPF funds smoothly and efficiently
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Start Withdrawal
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Get Free Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
