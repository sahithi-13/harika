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
  redirectToGSTPortal, 
  redirectToGSTReturns
} from '../utils/governmentLinks'

export const GSTReturnsPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('monthly')

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly GST Returns',
      price: '₹999/month',
      description: 'Regular monthly GST return filing',
      features: [
        'GSTR-1 filing',
        'GSTR-3B filing',
        'Invoice matching',
        'Basic reconciliation',
        'Email support',
        'On-time filing guarantee'
      ],
      popular: true
    },
    {
      id: 'quarterly',
      name: 'Quarterly GST Returns',
      price: '₹2,499/quarter',
      description: 'Quarterly composition scheme returns',
      features: [
        'GSTR-4 filing',
        'Quarterly reconciliation',
        'Tax calculation',
        'Phone support',
        'Same day filing',
        'Detailed reports'
      ],
      popular: false
    },
    {
      id: 'annual',
      name: 'Annual GST Returns',
      price: '₹4,999/year',
      description: 'Complete annual GST compliance',
      features: [
        'GSTR-9 filing',
        'GSTR-9C preparation',
        'Annual reconciliation',
        'Dedicated support',
        'Complete documentation',
        'Audit support'
      ],
      popular: false
    }
  ]

  const returnTypes = [
    {
      type: 'GSTR-1',
      frequency: 'Monthly/Quarterly',
      dueDate: '11th of next month',
      description: 'Details of outward supplies (sales)',
      applicableFor: 'All regular taxpayers'
    },
    {
      type: 'GSTR-3B',
      frequency: 'Monthly',
      dueDate: '20th of next month',
      description: 'Summary of inward and outward supplies',
      applicableFor: 'All regular taxpayers'
    },
    {
      type: 'GSTR-4',
      frequency: 'Quarterly',
      dueDate: '18th of next quarter',
      description: 'Composition scheme return',
      applicableFor: 'Composition taxpayers'
    },
    {
      type: 'GSTR-9',
      frequency: 'Annually',
      dueDate: '31st December',
      description: 'Annual return for all taxpayers',
      applicableFor: 'All taxpayers (turnover > 2 crore)'
    },
    {
      type: 'GSTR-9C',
      frequency: 'Annually',
      dueDate: '31st December',
      description: 'Reconciliation statement',
      applicableFor: 'Taxpayers requiring audit'
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Data Collection',
      description: 'Collect sales and purchase data'
    },
    {
      icon: Calculator,
      title: 'Tax Calculation',
      description: 'Calculate GST liability and input credit'
    },
    {
      icon: FileCheck,
      title: 'Return Preparation',
      description: 'Prepare GST return with all details'
    },
    {
      icon: Shield,
      title: 'Filing & Confirmation',
      description: 'File return and get acknowledgment'
    }
  ]

  const benefits = [
    {
      title: 'Timely Filing',
      description: 'Never miss GST return due dates',
      icon: Clock
    },
    {
      title: 'Accuracy Guaranteed',
      description: 'Error-free GST return calculations',
      icon: CheckCircle
    },
    {
      title: 'Input Credit Maximization',
      description: 'Maximize your input tax credit claims',
      icon: TrendingUp
    },
    {
      title: 'Compliance Support',
      description: 'Complete GST compliance management',
      icon: Shield
    },
    {
      title: 'Expert Assistance',
      description: 'Professional GST experts support',
      icon: Users
    },
    {
      title: 'Documentation',
      description: 'Complete documentation and records',
      icon: FileCheck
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">GST Returns Filing Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          File your GST returns accurately and on time. 
          Professional GST return filing with maximum input tax credit benefits.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-green-600 text-white hover:bg-green-700">
              File GST Returns
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to GST Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">10,000+</div>
          <div className="text-gray-600">Returns Filed</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
          <div className="text-gray-600">On-time Filing</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">₹50L+</div>
          <div className="text-gray-600">Input Credit Saved</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Return Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Types of GST Returns</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {returnTypes.map((returnType, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{returnType.type}</h3>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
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

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our GST Return Services?</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your GST Return Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">GST Return Filing Process</h2>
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
                <p>• ₹50 per day for nil return</p>
                <p>• ₹100 per day for taxable return</p>
                <p>• Maximum penalty: ₹10,000</p>
                <p>• Interest on late payment: 18% per annum</p>
              </div>
              <div>
                <p className="font-medium">Input Credit Rules:</p>
                <p>• Claim ITC within due date</p>
                <p>• Matching of invoices required</p>
                <p>• Reverse charge applicable</p>
                <p>• ITC utilization order: CGST → SGST → IGST</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Government GST Returns Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government GST Returns Services</h2>
        <div className="bg-green-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official GST returns filing portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToGSTReturns}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">File GST Returns</h3>
              <p className="text-sm text-gray-600">File GSTR-1, GSTR-3B, GSTR-9 returns</p>
            </button>

            <button
              onClick={redirectToGSTPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Portal</h3>
              <p className="text-sm text-gray-600">Complete GST services dashboard</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/payment', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Pay GST</h3>
              <p className="text-sm text-gray-600">Online GST tax payment portal</p>
            </button>

            <button
              onClick={() => window.open('https://ewaybillgst.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">E-Way Bill</h3>
              <p className="text-sm text-gray-600">Generate e-way bills for transportation</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/gstnportal/login', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Login</h3>
              <p className="text-sm text-gray-600">Access your GST account</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/searchtp', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Search Taxpayer</h3>
              <p className="text-sm text-gray-600">Verify GST taxpayer details</p>
            </button>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to File GST Returns?</h2>
        <p className="text-xl mb-8">
          Let our experts handle your GST returns while you focus on your business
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
