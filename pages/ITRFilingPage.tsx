import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  FileText, 
  Calculator, 
  Shield, 
  Users, 
  Clock, 
  CheckCircle,
  Star,
  ArrowRight,
  Info,
  FileCheck,
  TrendingUp,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToITRFiling, 
  redirectToPANCard, 
  redirectToForm26AS, 
  redirectToAIS,
  redirectToTaxCalculator,
  redirectToRefundStatus,
  redirectToIncomeTaxPayment
} from '../utils/governmentLinks'

export const ITRFilingPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('basic')

  const plans = [
    {
      id: 'basic',
      name: 'Basic ITR',
      price: '₹999',
      description: 'For salaried individuals with Form 16',
      features: [
        'ITR-1 filing',
        'Form 16 processing',
        'Basic deductions',
        'Email support',
        '1 revision'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard ITR',
      price: '₹1,999',
      description: 'For individuals with multiple income sources',
      features: [
        'ITR-2/3 filing',
        'Capital gains',
        'Rental income',
        'Business income',
        'Phone support',
        '2 revisions'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium ITR',
      price: '₹3,999',
      description: 'For complex tax situations',
      features: [
        'All ITR forms',
        'Foreign income',
        'Tax audit support',
        'Dedicated CA',
        'Priority support',
        'Unlimited revisions'
      ],
      popular: false
    }
  ]

  const processSteps = [
    {
      icon: FileCheck,
      title: 'Document Collection',
      description: 'Share your documents securely through our portal'
    },
    {
      icon: Calculator,
      title: 'Tax Calculation',
      description: 'Our experts calculate your tax liability accurately'
    },
    {
      icon: FileText,
      title: 'ITR Preparation',
      description: 'We prepare and review your ITR form'
    },
    {
      icon: Shield,
      title: 'Filing & Confirmation',
      description: 'File with income tax department and get acknowledgment'
    }
  ]

  const faqs = [
    {
      question: 'What documents are required for ITR filing?',
      answer: 'You need Form 16, bank statements, investment proofs, property details, and other income documents.'
    },
    {
      question: 'When is the last date for filing ITR?',
      answer: 'For individuals, the last date is usually July 31st of the assessment year.'
    },
    {
      question: 'Can I file ITR for previous years?',
      answer: 'Yes, you can file belated returns for up to 2 previous assessment years.'
    },
    {
      question: 'What if I have no taxable income?',
      answer: 'It\'s still advisable to file ITR if your income exceeds the basic exemption limit.'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-blue-100 rounded-full">
            <FileText className="h-12 w-12 text-blue-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">ITR Filing Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          File your income tax returns accurately and on time with expert assistance. 
          Get maximum tax benefits with our professional ITR filing services.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
              Start Filing ITR
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to Tax Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
          <div className="text-gray-600">ITRs Filed</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Customer Rating</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">24-48 hrs</div>
          <div className="text-gray-600">Processing Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
          <div className="text-gray-600">Accuracy Rate</div>
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your ITR Plan</h2>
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

      {/* Government Services Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Tax Services</h2>
        <div className="bg-blue-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official government tax portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <button
              onClick={redirectToITRFiling}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileText className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Income Tax Portal</h3>
              <p className="text-sm text-gray-600">File ITR directly on government portal</p>
            </button>

            <button
              onClick={redirectToPANCard}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileText className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Apply for PAN</h3>
              <p className="text-sm text-gray-600">New PAN card application</p>
            </button>

            <button
              onClick={redirectToForm26AS}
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
              onClick={redirectToAIS}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Info className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Annual Information</h3>
              <p className="text-sm text-gray-600">Check AIS/TIS statements</p>
            </button>

            <button
              onClick={redirectToTaxCalculator}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Tax Calculator</h3>
              <p className="text-sm text-gray-600">Calculate your tax liability</p>
            </button>

            <button
              onClick={redirectToRefundStatus}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Refund Status</h3>
              <p className="text-sm text-gray-600">Track your tax refund</p>
            </button>

            <button
              onClick={redirectToIncomeTaxPayment}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Pay Tax</h3>
              <p className="text-sm text-gray-600">Online tax payment portal</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Info className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Tax Laws</h3>
              <p className="text-sm text-gray-600">Income Tax Act & Rules</p>
            </button>
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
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

      {/* Features Section */}
      <div className="mb-16 bg-gray-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our ITR Services?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Expert CA Assistance</h3>
              <p className="text-gray-600">Get help from experienced chartered accountants</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Maximum Tax Savings</h3>
              <p className="text-gray-600">We help you claim all eligible deductions</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Quick Processing</h3>
              <p className="text-gray-600">File your ITR within 24-48 hours</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Secure & Confidential</h3>
              <p className="text-gray-600">Your data is protected with bank-level security</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Year-round Support</h3>
              <p className="text-gray-600">Get assistance even after filing</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold mb-2">Error-free Filing</h3>
              <p className="text-gray-600">100% accuracy guarantee on all filings</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start">
                <Info className="h-5 w-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to File Your ITR?</h2>
        <p className="text-xl mb-8">
          Join thousands of satisfied customers who trust us with their tax filing
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Start ITR Filing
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
