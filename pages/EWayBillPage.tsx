import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Truck, 
  FileCheck, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  Package,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToGSTPortal
} from '../utils/governmentLinks'

export const EWayBillPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic E-Way Bill',
      price: '₹499',
      description: 'For occasional e-way bill generation',
      features: [
        'Single e-way bill generation',
        'Basic document preparation',
        'Email support',
        'Same day processing',
        'Valid for 1 day'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional E-Way Bill',
      price: '₹999',
      description: 'For regular e-way bill requirements',
      features: [
        'Bulk e-way bill generation',
        'Vehicle management',
        'Document preparation',
        'Phone support',
        'Priority processing',
        'Valid up to 100km'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise E-Way Bill',
      price: '₹2,999',
      description: 'For high-volume businesses',
      features: [
        'Unlimited e-way bill generation',
        'API integration',
        'Dedicated support',
        'Multi-user access',
        'Extended validity',
        'Complete compliance'
      ],
      popular: false
    }
  ]

  const eWayBillRules = [
    {
      distance: 'Up to 100 km',
      validity: '1 day',
      description: 'For short distance transportation within city or nearby areas'
    },
    {
      distance: '100 km to 300 km',
      validity: '3 days',
      description: 'For inter-city transportation within the same state'
    },
    {
      distance: '300 km to 500 km',
      validity: '5 days',
      description: 'For interstate transportation within neighboring states'
    },
    {
      distance: '500 km to 1000 km',
      validity: '10 days',
      description: 'For long-distance interstate transportation'
    },
    {
      distance: 'Over 1000 km',
      validity: '15 days',
      description: 'For cross-country transportation'
    }
  ]

  const requiredDocuments = [
    {
      category: 'Transporter Details',
      documents: [
        'GSTIN of supplier and recipient',
        'Transporter ID (if applicable)',
        'Vehicle registration number',
        'Transporter name and address'
      ]
    },
    {
      category: 'Goods Details',
      documents: [
        'HSN code of goods',
        'Quantity and value of goods',
        'Invoice or challan number',
        'Date of invoice',
        'Place of supply'
      ]
    },
    {
      category: 'Transport Details',
      documents: [
        'Mode of transport (Road/Rail/Air/Ship)',
        'Vehicle type (Regular/ODC)',
        'Transport document number',
        'From and to addresses',
        'Distance in kilometers'
      ]
    }
  ]

  const processSteps = [
    {
      icon: FileCheck,
      title: 'Document Preparation',
      description: 'Prepare invoice and transport documents'
    },
    {
      icon: Truck,
      title: 'E-Way Bill Generation',
      description: 'Generate e-way bill on GST portal'
    },
    {
      icon: Shield,
      title: 'Verification',
      description: 'Verify all details and submit'
    },
    {
      icon: CheckCircle,
      title: 'E-Way Bill Number',
      description: 'Receive 12-digit e-way bill number'
    }
  ]

  const benefits = [
    {
      title: 'Fast Generation',
      description: 'Generate e-way bills in minutes',
      icon: Clock
    },
    {
      title: 'Compliance Guaranteed',
      description: '100% GST compliance assured',
      icon: Shield
    },
    {
      title: 'Bulk Processing',
      description: 'Generate multiple e-way bills at once',
      icon: Package
    },
    {
      title: 'Expert Support',
      description: 'Professional assistance available',
      icon: Users
    },
    {
      title: 'Document Management',
      description: 'Complete documentation support',
      icon: FileCheck
    },
    {
      title: 'Error-Free Processing',
      description: 'Minimize errors and rejections',
      icon: CheckCircle
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-orange-100 rounded-full">
            <Truck className="h-12 w-12 text-orange-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">E-Way Bill Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Generate e-way bills quickly and efficiently. 
          Professional e-way bill generation for goods transportation with GST compliance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-orange-600 text-white hover:bg-orange-700">
              Generate E-Way Bill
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
          <div className="text-3xl font-bold text-orange-600 mb-2">15,000+</div>
          <div className="text-gray-600">E-Way Bills Generated</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">Same day</div>
          <div className="text-gray-600">Processing</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">100%</div>
          <div className="text-gray-600">Compliance Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">4.8/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* E-Way Bill Rules */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">E-Way Bill Validity Rules</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eWayBillRules.map((rule, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{rule.distance}</h3>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                  {rule.validity}
                </span>
              </div>
              <p className="text-gray-600">{rule.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our E-Way Bill Services?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-orange-100 rounded-lg mr-4">
                  <benefit.icon className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold">{benefit.title}</h3>
              </div>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Government E-Way Bill Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government E-Way Bill Services</h2>
        <div className="bg-orange-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official e-way bill government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => window.open('https://ewaybillgst.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Truck className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">E-Way Bill Portal</h3>
              <p className="text-sm text-gray-600">Generate e-way bills on official government portal</p>
            </button>

            <button
              onClick={redirectToGSTPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Portal</h3>
              <p className="text-sm text-gray-600">Complete GST and e-way bill services</p>
            </button>

            <button
              onClick={() => window.open('https://ewaybillgst.gov.in/login', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">E-Way Bill Login</h3>
              <p className="text-sm text-gray-600">Login to e-way bill system</p>
            </button>

            <button
              onClick={() => window.open('https://ewaybillgst.gov.in/ewb/otp', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Generate E-Way Bill</h3>
              <p className="text-sm text-gray-600">Create new e-way bill instantly</p>
            </button>

            <button
              onClick={() => window.open('https://ewaybillgst.gov.in/ewb/enquiry', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Track E-Way Bill</h3>
              <p className="text-sm text-gray-600">Track status of your e-way bills</p>
            </button>

            <button
              onClick={() => window.open('https://ewaybillgst.gov.in/help', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">E-Way Bill Help</h3>
              <p className="text-sm text-gray-600">Official help and documentation</p>
            </button>
          </div>
        </div>
      </div>

      {/* Required Documents */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Required Documents</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {requiredDocuments.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">{category.category}</h3>
              <ul className="space-y-2">
                {category.documents.map((doc, docIndex) => (
                  <li key={docIndex} className="flex items-center text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your E-Way Bill Plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all ${
                selectedPlan === plan.id ? 'ring-2 ring-orange-600' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-600 text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-orange-600 mb-2">{plan.price}</div>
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
        <h2 className="text-3xl font-bold text-center mb-12">E-Way Bill Generation Process</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 bg-orange-100 rounded-full">
                  <step.icon className="h-8 w-8 text-orange-600" />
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
                <p className="font-medium">When E-Way Bill is Required:</p>
                <p>• Goods value exceeds ₹50,000</p>
                <p>• Inter-state transportation</p>
                <p>• Even for exempt goods if value more than ₹50,000</p>
                <p>• Not required for goods less than ₹50,000</p>
              </div>
              <div>
                <p className="font-medium">Penalty for Non-Compliance:</p>
                <p>• Penalty: ₹10,000 or tax amount</p>
                <p>• Vehicle detention possible</p>
                <p>• Goods seizure in serious cases</p>
                <p>• Additional tax and interest</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Need E-Way Bill for Your Goods?</h2>
        <p className="text-xl mb-8">
          Generate compliant e-way bills quickly with our expert assistance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50">
              Generate E-Way Bill
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
              Get Free Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
