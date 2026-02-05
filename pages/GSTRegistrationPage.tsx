import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Shield, 
  FileCheck, 
  Clock, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Building,
  Truck,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToGSTPortal, 
  redirectToGSTRegistration
} from '../utils/governmentLinks'

export const GSTRegistrationPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard')

  const plans = [
    {
      id: 'basic',
      name: 'Basic GST Registration',
      price: '₹1,499',
      description: 'For small businesses and startups',
      features: [
        'GST registration assistance',
        'Document preparation',
        'Form REG-01 filing',
        'Basic consultation',
        'Email support'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard GST Registration',
      price: '₹2,999',
      description: 'For growing businesses with multiple services',
      features: [
        'Complete registration process',
        'Document verification',
        'GSTIN application',
        'ARIN generation',
        'Phone support',
        'Follow-up assistance'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium GST Registration',
      price: '₹4,999',
      description: 'For large businesses with complex requirements',
      features: [
        'End-to-end registration',
        'Legal document preparation',
        'Multiple business registrations',
        'Dedicated consultant',
        'Priority processing',
        'Post-registration support'
      ],
      popular: false
    }
  ]

  const requiredDocuments = [
    {
      category: 'Business Documents',
      documents: [
        'PAN Card of Business',
        'Business Registration Proof',
        'Partnership Deed (if applicable)',
        'MOA & AOA (for companies)',
        'Board Resolution (for companies)'
      ]
    },
    {
      category: 'Identity & Address Proof',
      documents: [
        'Aadhaar Card of Proprietor/Partners/Directors',
        'PAN Card of Proprietor/Partners/Directors',
        'Passport Size Photographs',
        'Email Address & Mobile Number',
        'Bank Account Details'
      ]
    },
    {
      category: 'Business Address Proof',
      documents: [
        'Electricity Bill',
        'Telephone Bill',
        'Rent Agreement',
        'Property Tax Receipt',
        'NOC from Property Owner'
      ]
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Document Collection',
      description: 'Collect and verify all required documents'
    },
    {
      icon: FileCheck,
      title: 'Application Preparation',
      description: 'Prepare and fill GST registration form'
    },
    {
      icon: Shield,
      title: 'Submission & Verification',
      description: 'Submit application and follow up with authorities'
    },
    {
      icon: CheckCircle,
      title: 'GSTIN Allotment',
      description: 'Receive GSTIN and ARN for your business'
    }
  ]

  const gstTypes = [
    {
      title: 'Regular Taxpayer',
      description: 'Businesses with turnover above ₹20 lakhs (₹10 lakhs for special states)',
      suitableFor: 'Manufacturers, Traders, Service Providers'
    },
    {
      title: 'Composition Taxpayer',
      description: 'Businesses with turnover up to ₹1.5 crores',
      suitableFor: 'Small traders, Restaurants, Service providers'
    },
    {
      title: 'Non-Resident Taxable Person',
      description: 'Foreign companies doing business in India',
      suitableFor: 'Foreign service providers, Importers'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-blue-100 rounded-full">
            <Shield className="h-12 w-12 text-blue-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">GST Registration Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Get your business GST registered quickly and efficiently. 
          Expert assistance for smooth GST registration and compliance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
              Start GST Registration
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
          <div className="text-3xl font-bold text-blue-600 mb-2">5,000+</div>
          <div className="text-gray-600">GST Registrations</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">3-5 days</div>
          <div className="text-gray-600">Average Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">4.8/5</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
          <div className="text-gray-600">Compliance</div>
        </div>
      </div>

      {/* GST Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Types of GST Registration</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {gstTypes.map((type, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-3">{type.title}</h3>
              <p className="text-gray-600 mb-4">{type.description}</p>
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm font-medium text-blue-800">Best for:</p>
                <p className="text-sm text-blue-600">{type.suitableFor}</p>
              </div>
            </div>
          ))}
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your GST Registration Plan</h2>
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

      {/* Government GST Registration Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government GST Registration Services</h2>
        <div className="bg-green-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official GST registration portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToGSTRegistration}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Registration Portal</h3>
              <p className="text-sm text-gray-600">Register for GSTIN directly on government portal</p>
            </button>

            <button
              onClick={redirectToGSTPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Main Portal</h3>
              <p className="text-sm text-gray-600">Access complete GST services and resources</p>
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
              <p className="text-sm text-gray-600">Login to existing GST account</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/searchtp', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Search GSTIN</h3>
              <p className="text-sm text-gray-600">Verify and search GST identification numbers</p>
            </button>
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">GST Registration Process</h2>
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
                <p className="font-medium">Turnover Limits:</p>
                <p>₹20 lakhs (₹10 lakhs for special states)</p>
                <p>₹40 lakhs for e-commerce operators</p>
              </div>
              <div>
                <p className="font-medium">Mandatory Registration:</p>
                <p>Interstate suppliers</p>
                <p>E-commerce operators</p>
                <p>Reverse charge mechanism</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Register for GST?</h2>
        <p className="text-xl mb-8">
          Get your business GST compliant with our expert assistance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Start Registration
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
