import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Calculator, 
  FileCheck, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  Calendar,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToTDSReturns, 
  redirectToTDSPayment, 
  redirectToForm16, 
  redirectToForm16A
} from '../utils/governmentLinks'

export const TDSReturnsPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('quarterly')

  const plans = [
    {
      id: 'quarterly',
      name: 'Quarterly TDS Returns',
      price: '₹749/quarter',
      description: 'Regular quarterly TDS return filing',
      features: [
        'Quarterly return filing',
        'Form 24Q preparation',
        'Form 26Q/27Q filing',
        'Basic reconciliation',
        'Email support',
        'On-time filing guarantee'
      ],
      popular: true
    },
    {
      id: 'annual',
      name: 'Annual TDS Returns',
      price: '₹2,999/year',
      description: 'Complete annual TDS compliance',
      features: [
        'All quarterly returns',
        'Annual reconciliation',
        'Form 16/16A generation',
        'Phone support',
        'Complete documentation',
        'Audit support'
      ],
      popular: false
    },
    {
      id: 'correction',
      name: 'Correction Returns',
      price: '₹1,499',
      description: 'For correcting previously filed returns',
      features: [
        'Correction return filing',
        'Error identification',
        'Revised calculations',
        'Expert consultation',
        'Priority processing',
        'Follow-up assistance'
      ],
      popular: false
    }
  ]

  const returnTypes = [
    {
      form: 'Form 24Q',
      description: 'TDS on salary payments',
      frequency: 'Quarterly',
      dueDate: '31st July, 31st Oct, 31st Jan, 31st May',
      applicableFor: 'All deductors'
    },
    {
      form: 'Form 26Q',
      description: 'TDS on non-salary payments to residents',
      frequency: 'Quarterly',
      dueDate: '31st July, 31st Oct, 31st Jan, 31st May',
      applicableFor: 'Non-salary deductors'
    },
    {
      form: 'Form 27Q',
      description: 'TDS on payments to non-residents',
      frequency: 'Quarterly',
      dueDate: '31st July, 31st Oct, 31st Jan, 31st May',
      applicableFor: 'Payments to NRIs'
    },
    {
      form: 'Form 27EQ',
      description: 'TCS (Tax Collected at Source)',
      frequency: 'Quarterly',
      dueDate: '15th July, 15th Oct, 15th Jan, 15th May',
      applicableFor: 'Tax collectors'
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Data Collection',
      description: 'Collect deductee and payment information'
    },
    {
      icon: Calculator,
      title: 'TDS Calculation',
      description: 'Calculate TDS amounts and verify rates'
    },
    {
      icon: FileCheck,
      title: 'Return Preparation',
      description: 'Prepare TDS returns with all details'
    },
    {
      icon: Shield,
      title: 'Filing & Confirmation',
      description: 'File returns and get acknowledgment'
    }
  ]

  const benefits = [
    {
      title: 'Timely Filing',
      description: 'Never miss TDS return due dates',
      icon: Clock
    },
    {
      title: 'Accuracy Guaranteed',
      description: 'Error-free TDS calculations and filing',
      icon: CheckCircle
    },
    {
      title: 'Complete Compliance',
      description: 'Full TDS compliance management',
      icon: Shield
    },
    {
      title: 'Expert Support',
      description: 'Professional TDS experts assistance',
      icon: Users
    },
    {
      title: 'Documentation',
      description: 'Complete documentation and records',
      icon: FileCheck
    },
    {
      title: 'Correction Support',
      description: 'Help with correction returns if needed',
      icon: TrendingUp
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">TDS Returns Filing Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          File your TDS returns accurately and on time. 
          Professional TDS return filing with complete compliance and documentation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-green-600 text-white hover:bg-green-700">
              File TDS Returns
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to TDS Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">12,000+</div>
          <div className="text-gray-600">Returns Filed</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
          <div className="text-gray-600">On-time Filing</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">₹25L+</div>
          <div className="text-gray-600">TDS Processed</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Return Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Types of TDS Returns</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {returnTypes.map((returnType, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-semibold">{returnType.form}</h3>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                  {returnType.frequency}
                </span>
              </div>
              <p className="text-gray-600 mb-3">{returnType.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Due Date:</span>
                  <span className="text-green-600">{returnType.dueDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Applicable:</span>
                  <span className="text-gray-600">{returnType.applicableFor}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Government TDS Services Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government TDS Services</h2>
        <div className="bg-orange-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official TDS government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <button
              onClick={redirectToTDSReturns}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">TIN-NSDL Portal</h3>
              <p className="text-sm text-gray-600">File TDS returns online</p>
            </button>

            <button
              onClick={redirectToTDSPayment}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Pay TDS</h3>
              <p className="text-sm text-gray-600">Online TDS payment</p>
            </button>

            <button
              onClick={redirectToForm16}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 16</h3>
              <p className="text-sm text-gray-600">Generate Form 16</p>
            </button>

            <button
              onClick={redirectToForm16A}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 16A</h3>
              <p className="text-sm text-gray-600">Generate Form 16A</p>
            </button>

            <button
              onClick={() => window.open('https://www.tdscpc.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS-CPC Portal</h3>
              <p className="text-sm text-gray-600">Centralized Processing Cell</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindia.gov.in/Pages/tax-services/tds-reconciliations.aspx', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS Reconciliation</h3>
              <p className="text-sm text-gray-600">Reconcile TDS statements</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindia.gov.in/Pages/tax-services/verify-tds-certificate.aspx', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Verify TDS Certificate</h3>
              <p className="text-sm text-gray-600">Validate TDS certificates</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindia.gov.in/Pages/tax-services/tds-rates.aspx', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS Rates</h3>
              <p className="text-sm text-gray-600">Current TDS rates chart</p>
            </button>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our TDS Return Services?</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your TDS Return Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">TDS Return Filing Process</h2>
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
                <p className="font-medium">Late Filing Penalties:</p>
                <p>• Late fee: ₹200 per day (max ₹10,000)</p>
                <p>• Interest: 1.5% per month on tax amount</p>
                <p>• Penalty under section 234E</p>
                <p>• Prosecution in serious cases</p>
              </div>
              <div>
                <p className="font-medium">Due Dates for FY 2023-24:</p>
                <p>• Q1 (Apr-Jun): 31st July 2024</p>
                <p>• Q2 (Jul-Sep): 31st October 2024</p>
                <p>• Q3 (Oct-Dec): 31st January 2025</p>
                <p>• Q4 (Jan-Mar): 31st May 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to File TDS Returns?</h2>
        <p className="text-xl mb-8">
          Let our experts handle your TDS returns while you focus on your business
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
              Start Filing Returns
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
