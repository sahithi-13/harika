import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  FileText, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  Zap,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToGSTPortal
} from '../utils/governmentLinks'

export const EInvoicingPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic E-Invoicing',
      price: '₹2,999',
      description: 'For small businesses starting e-invoicing',
      features: [
        'E-invoice generation',
        'IRN generation',
        'Basic integration',
        'Email support',
        '100 invoices/month'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional E-Invoicing',
      price: '₹5,999',
      description: 'For growing businesses with regular invoicing',
      features: [
        'Unlimited e-invoices',
        'API integration',
        'QR code generation',
        'Phone support',
        'Multi-user access',
        'Complete reporting'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise E-Invoicing',
      price: '₹12,999',
      description: 'For large enterprises with high volume',
      features: [
        'Advanced API integration',
        'Custom workflows',
        'Dedicated support',
        'Priority processing',
        'Advanced analytics',
        'Complete compliance'
      ],
      popular: false
    }
  ]

  const eligibility = [
    {
      turnover: '₹500 Crore and above',
      mandatoryFrom: '1st October 2020',
      status: 'Mandatory'
    },
    {
      turnover: '₹100 Crore to ₹500 Crore',
      mandatoryFrom: '1st January 2021',
      status: 'Mandatory'
    },
    {
      turnover: '₹50 Crore to ₹100 Crore',
      mandatoryFrom: '1st April 2021',
      status: 'Mandatory'
    },
    {
      turnover: '₹20 Crore to ₹50 Crore',
      mandatoryFrom: '1st April 2022',
      status: 'Mandatory'
    },
    {
      turnover: 'Below ₹20 Crore',
      mandatoryFrom: 'Voluntary',
      status: 'Optional'
    }
  ]

  const processSteps = [
    {
      icon: FileText,
      title: 'Invoice Creation',
      description: 'Create invoice with all required details'
    },
    {
      icon: Zap,
      title: 'IRN Generation',
      description: 'Generate Invoice Reference Number (IRN)'
    },
    {
      icon: Shield,
      title: 'Verification',
      description: 'Verify and sign the e-invoice'
    },
    {
      icon: CheckCircle,
      title: 'Distribution',
      description: 'Share e-invoice with buyer and GST system'
    }
  ]

  const benefits = [
    {
      title: 'GST Compliance',
      description: 'Automatic GST return preparation',
      icon: Shield
    },
    {
      title: 'Fast Processing',
      description: 'Quick invoice generation and approval',
      icon: Clock
    },
    {
      title: 'Error Reduction',
      description: 'Minimize manual errors and rejections',
      icon: CheckCircle
    },
    {
      title: 'Real-time Tracking',
      description: 'Track invoice status in real-time',
      icon: TrendingUp
    },
    {
      title: 'Data Analytics',
      description: 'Advanced reporting and insights',
      icon: Users
    },
    {
      title: 'Cost Savings',
      description: 'Reduce printing and distribution costs',
      icon: Zap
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">E-Invoicing Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Generate compliant e-invoices with IRN and QR codes. 
          Choose between professional assistance or self-generation on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-blue-600 text-white hover:bg-blue-700"
            onClick={() => window.open('https://einvoice1.gst.gov.in/', '_blank')}
          >
            Generate on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to GST Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government E-Invoicing Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government E-Invoicing Services</h2>
        <div className="bg-blue-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official e-invoicing government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => window.open('https://einvoice1.gst.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileText className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">E-Invoice Portal</h3>
              <p className="text-sm text-gray-600">Generate e-invoices with IRN</p>
            </button>

            <button
              onClick={redirectToGSTPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Portal</h3>
              <p className="text-sm text-gray-600">Complete GST services</p>
            </button>

            <button
              onClick={() => window.open('https://ewaybillgst.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Zap className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">E-Way Bill Portal</h3>
              <p className="text-sm text-gray-600">Generate e-way bills</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">IRP Portal</h3>
              <p className="text-sm text-gray-600">Invoice Registration Portal</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">QR Code Portal</h3>
              <p className="text-sm text-gray-600">Generate QR codes for invoices</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Clock className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store e-invoice documents</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">5,000+</div>
          <div className="text-gray-600">E-Invoices Generated</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
          <div className="text-gray-600">GST Compliant</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">Real-time</div>
          <div className="text-gray-600">Processing</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Eligibility */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">E-Invoicing Eligibility</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eligibility.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{item.turnover}</h3>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  item.status === 'Mandatory' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                }`}>
                  {item.status}
                </span>
              </div>
              <p className="text-gray-600 mb-2">From: {item.mandatoryFrom}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of E-Invoicing</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your E-Invoicing Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">E-Invoicing Process</h2>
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
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Information</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">E-Invoice Components:</p>
                <p>• Invoice Reference Number (IRN)</p>
                <p>• QR Code containing invoice details</p>
                <p>• Digital Signature</p>
                <p>• Verification hash</p>
              </div>
              <div>
                <p className="font-medium">Benefits:</p>
                <p>• Automatic GST return filling</p>
                <p>• Reduced input credit issues</p>
                <p>• Faster processing times</p>
                <p>• Better compliance tracking</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready for E-Invoicing?</h2>
        <p className="text-xl mb-8">
          Start generating compliant e-invoices with our professional assistance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Start E-Invoicing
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
