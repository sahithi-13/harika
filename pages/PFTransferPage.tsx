import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  TrendingUp, 
  FileCheck, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToUANPortal, 
  redirectToEPFOPortal,
  redirectToUmangApp
} from '../utils/governmentLinks'

export const PFTransferPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard')

  const plans = [
    {
      id: 'basic',
      name: 'Basic PF Transfer',
      price: '₹399',
      description: 'For simple PF transfer cases',
      features: [
        'Form 13 filing',
        'Basic documentation',
        'Email support',
        '5-7 days processing',
        'Single account transfer'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard PF Transfer',
      price: '₹799',
      description: 'For complete PF transfer assistance',
      features: [
        'Complete transfer process',
        'Document preparation',
        'Online submission',
        'Phone support',
        '3-5 days processing',
        'Multiple account handling'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium PF Transfer',
      price: '₹1,499',
      description: 'For complex transfer scenarios',
      features: [
        'Expert consultation',
        'Complex case handling',
        'Priority processing',
        'Dedicated support',
        'Same day processing',
        'Complete follow-up'
      ],
      popular: false
    }
  ]

  const transferTypes = [
    {
      type: 'Job Change Transfer',
      description: 'Transfer PF when changing jobs',
      process: 'Form 13 filing with previous and current employer',
      timeline: '5-10 working days'
    },
    {
      type: 'Multiple Account Transfer',
      description: 'Consolidate multiple PF accounts',
      process: 'Transfer all previous accounts to current one',
      timeline: '7-15 working days'
    },
    {
      type: 'International Transfer',
      description: 'Transfer from international PF schemes',
      process: 'Special process for international contributions',
      timeline: '15-30 working days'
    }
  ]

  const requiredDocuments = [
    {
      category: 'Personal Documents',
      documents: [
        'UAN (Universal Account Number)',
        'Previous PF Account Numbers',
        'Current PF Account Number',
        'Aadhaar Card',
        'PAN Card'
      ]
    },
    {
      category: 'Employment Details',
      documents: [
        'Previous Employer Details',
        'Current Employer Details',
        'Joining Date in Current Company',
        'Relieving Letter from Previous Company',
        'Service Certificate'
      ]
    },
    {
      category: 'Additional Documents',
      documents: [
        'Bank Account Details',
        'Mobile Number (linked with UAN)',
        'Email Address',
        'Date of Birth Proof',
        'Nomination Details'
      ]
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Account Verification',
      description: 'Verify UAN and PF account details'
    },
    {
      icon: FileCheck,
      title: 'Form 13 Preparation',
      description: 'Prepare and fill PF transfer form'
    },
    {
      icon: TrendingUp,
      title: 'Submission',
      description: 'Submit transfer request online'
    },
    {
      icon: CheckCircle,
      title: 'Transfer Completion',
      description: 'Track and confirm transfer completion'
    }
  ]

  const benefits = [
    {
      title: 'Continuity of Benefits',
      description: 'Maintain continuous PF service benefits',
      icon: Shield
    },
    {
      title: 'Single Account Management',
      description: 'Manage all PF funds in one account',
      icon: CheckCircle
    },
    {
      title: 'Higher Interest',
      description: 'Earn interest on consolidated amount',
      icon: TrendingUp
    },
    {
      title: 'Easy Withdrawal',
      description: 'Simplified withdrawal process',
      icon: FileCheck
    },
    {
      title: 'Tax Benefits',
      description: 'Maintain tax benefits on contributions',
      icon: Clock
    },
    {
      title: 'Expert Support',
      description: 'Professional assistance throughout',
      icon: Users
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-blue-100 rounded-full">
            <TrendingUp className="h-12 w-12 text-blue-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">PF Transfer Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Transfer your PF funds when changing jobs. 
          Choose between professional assistance or self-transfer on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-blue-600 text-white hover:bg-blue-700"
            onClick={redirectToUANPortal}
          >
            Transfer on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to PF Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government PF Transfer Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government PF Transfer Services</h2>
        <div className="bg-blue-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official PF transfer government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToUANPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">UAN Member Portal</h3>
              <p className="text-sm text-gray-600">Transfer PF through UAN portal</p>
            </button>

            <button
              onClick={redirectToEPFOPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">EPFO Portal</h3>
              <p className="text-sm text-gray-600">Complete EPFO services</p>
            </button>

            <button
              onClick={redirectToUmangApp}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">UMANG App</h3>
              <p className="text-sm text-gray-600">Mobile PF transfer services</p>
            </button>

            <button
              onClick={() => window.open('https://unifiedportal-mem.epfindia.gov.in/memberinterface/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Member Interface</h3>
              <p className="text-sm text-gray-600">Direct member portal access</p>
            </button>

            <button
              onClick={() => window.open('https://passbook.epfindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">EPF Passbook</h3>
              <p className="text-sm text-gray-600">View and download passbook</p>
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
              <p className="text-sm text-gray-600">Store PF documents digitally</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">6,000+</div>
          <div className="text-gray-600">PF Transfers</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">5-7 days</div>
          <div className="text-gray-600">Processing Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">₹15Cr+</div>
          <div className="text-gray-600">Amount Transferred</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">4.8/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Transfer Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Types of PF Transfer</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {transferTypes.map((type, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-3">{type.type}</h3>
              <p className="text-gray-600 mb-4">{type.description}</p>
              <div className="space-y-2">
                <div className="bg-blue-50 rounded p-3">
                  <p className="text-sm font-medium text-blue-800">Process:</p>
                  <p className="text-sm text-blue-600">{type.process}</p>
                </div>
                <div className="bg-green-50 rounded p-3">
                  <p className="text-sm font-medium text-green-800">Timeline:</p>
                  <p className="text-sm text-green-600">{type.timeline}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of PF Transfer</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your PF Transfer Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">PF Transfer Process</h2>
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
                <p className="font-medium">Transfer Eligibility:</p>
                <p>• Must have UAN activated</p>
                <p>• Previous employer must approve</p>
                <p>• KYC must be completed</p>
                <p>• Account must be active</p>
              </div>
              <div>
                <p className="font-medium">Transfer Benefits:</p>
                <p>• Continuous service counts</p>
                <p>• Higher pension benefits</p>
                <p>• Single account management</p>
                <p>• Better interest earnings</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Transfer Your PF?</h2>
        <p className="text-xl mb-8">
          Let our experts handle your PF transfer smoothly and efficiently
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Start Transfer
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
