import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  FileText, 
  Calculator, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Download,
  Clock,
  TrendingUp,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToForm16, 
  redirectToTDSReturns,
  redirectToTDSPayment
} from '../utils/governmentLinks'

export const Form16GenerationPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic Form 16',
      price: '₹499',
      description: 'For small businesses with up to 10 employees',
      features: [
        'Form 16 generation for 10 employees',
        'Basic tax calculations',
        'PDF format download',
        'Email support',
        '2-3 days delivery'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional Form 16',
      price: '₹999',
      description: 'For medium businesses with up to 50 employees',
      features: [
        'Form 16 generation for 50 employees',
        'Advanced tax calculations',
        'Digital signatures',
        'Phone support',
        'Same day delivery',
        'Excel format included'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Form 16',
      price: '₹1,999',
      description: 'For large businesses with unlimited employees',
      features: [
        'Unlimited Form 16 generation',
        'Customized templates',
        'API integration',
        'Dedicated support',
        'Priority processing',
        'Multiple formats'
      ],
      popular: false
    }
  ]

  const requiredInfo = [
    {
      category: 'Company Information',
      items: [
        'Company Name & Address',
        'Company PAN & TAN',
        'Financial Year',
        'Assessment Year',
        'Employer Category'
      ]
    },
    {
      category: 'Employee Details',
      items: [
        'Employee Name & PAN',
        'Employee Address',
        'Designation & Department',
        'Employment Period',
        'Bank Account Details'
      ]
    },
    {
      category: 'Salary Details',
      items: [
        'Basic Salary',
        'HRA & Other Allowances',
        'Perquisites',
        'Professional Tax',
        'Provident Fund Details'
      ]
    },
    {
      category: 'Tax Details',
      items: [
        'Income Tax Deducted',
        'TDS Challan Details',
        'Tax Deposit Dates',
        'Section 192 Details',
        'Tax Calculation Method'
      ]
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Data Collection',
      description: 'Collect employee and salary information'
    },
    {
      icon: Calculator,
      title: 'Tax Calculation',
      description: 'Calculate income tax and TDS for each employee'
    },
    {
      icon: FileText,
      title: 'Form 16 Generation',
      description: 'Generate Form 16 with all required details'
    },
    {
      icon: Download,
      title: 'Download & Sign',
      description: 'Download signed Form 16 for distribution'
    }
  ]

  const benefits = [
    {
      title: 'Legal Compliance',
      description: 'Mandatory document for tax filing',
      icon: Shield
    },
    {
      title: 'Time Saving',
      description: 'Generate multiple Form 16 quickly',
      icon: Clock
    },
    {
      title: 'Accuracy Guaranteed',
      description: 'Error-free calculations and formatting',
      icon: CheckCircle
    },
    {
      title: 'Professional Format',
      description: 'Government-approved format and layout',
      icon: FileText
    },
    {
      title: 'Digital Signatures',
      description: 'Digitally signed Form 16 for authenticity',
      icon: TrendingUp
    },
    {
      title: 'Easy Distribution',
      description: 'Download and share with employees easily',
      icon: Download
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-green-100 rounded-full">
            <FileText className="h-12 w-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Form 16 Generation Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Generate Form 16 for your employees quickly and accurately. 
          Choose between professional assistance or self-generation on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-green-600 text-white hover:bg-green-700"
            onClick={redirectToForm16}
          >
            Generate on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to TDS Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government Form 16 Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Form 16 Services</h2>
        <div className="bg-green-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official Form 16 generation government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToForm16}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileText className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 16 Portal</h3>
              <p className="text-sm text-gray-600">Generate Form 16 on income tax portal</p>
            </button>

            <button
              onClick={redirectToTDSReturns}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS Returns Portal</h3>
              <p className="text-sm text-gray-600">File TDS returns and generate certificates</p>
            </button>

            <button
              onClick={redirectToTDSPayment}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS Payment Portal</h3>
              <p className="text-sm text-gray-600">Pay TDS and generate certificates</p>
            </button>

            <button
              onClick={() => window.open('https://www.tdscpc.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS-CPC Portal</h3>
              <p className="text-sm text-gray-600">Centralized Processing Cell</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Income Tax Portal</h3>
              <p className="text-sm text-gray-600">Complete tax services portal</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Download className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store Form 16 digitally</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">50,000+</div>
          <div className="text-gray-600">Form 16 Generated</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">Same day</div>
          <div className="text-gray-600">Delivery</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
          <div className="text-gray-600">Accuracy</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Form 16 Services?</h2>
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

      {/* Required Information */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Information Required</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {requiredInfo.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4">{category.category}</h3>
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center text-sm text-gray-700">
                    <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Form 16 Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Form 16 Generation Process</h2>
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
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Information</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">Form 16 Components:</p>
                <p>• Part A - TDS deducted & deposited details</p>
                <p>• Part B - Salary details & tax computation</p>
                <p>• Must be issued by 15th June</p>
                <p>• Digital signature mandatory</p>
              </div>
              <div>
                <p className="font-medium">Due Dates:</p>
                <p>• Form 16 issuance: 15th June</p>
                <p>• TDS return filing: 31st July</p>
                <p>• Late fees applicable after due date</p>
                <p>• Penalties for non-compliance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Generate Form 16?</h2>
        <p className="text-xl mb-8">
          Generate professional Form 16 for your employees with our expert assistance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
              Start Generation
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
