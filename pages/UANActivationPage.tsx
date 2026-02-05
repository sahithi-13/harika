import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Users, 
  Shield, 
  Calculator, 
  FileCheck, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  Phone,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToUANPortal, 
  redirectToEPFOPortal, 
  redirectToUmangApp
} from '../utils/governmentLinks'

export const UANActivationPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard')

  const plans = [
    {
      id: 'basic',
      name: 'Basic UAN Activation',
      price: '₹299',
      description: 'Quick UAN activation for individuals',
      features: [
        'UAN generation assistance',
        'Member KYC completion',
        'Basic document verification',
        'Email support',
        '1-2 days processing'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard UAN Activation',
      price: '₹499',
      description: 'Complete UAN activation with full support',
      features: [
        'UAN generation & activation',
        'Complete KYC verification',
        'Document upload assistance',
        'Phone support',
        'Same day processing',
        'Password setup help'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium UAN Services',
      price: '₹999',
      description: 'Complete UAN activation + EPF services',
      features: [
        'UAN activation + EPF withdrawal',
        'Multiple account consolidation',
        'Pension services setup',
        'Priority processing',
        'Dedicated support',
        'Lifetime assistance'
      ],
      popular: false
    }
  ]

  const requiredDocuments = [
    {
      category: 'Identity Proof',
      documents: [
        'Aadhaar Card',
        'PAN Card',
        'Passport',
        'Voter ID Card',
        'Driving License'
      ]
    },
    {
      category: 'Employment Details',
      documents: [
        'Previous PF Account Numbers',
        'Current Employer Details',
        'Appointment Letter',
        'Salary Slips',
        'Bank Account Details'
      ]
    },
    {
      category: 'Additional Documents',
      documents: [
        'Passport Size Photograph',
        'Mobile Number (linked with Aadhaar)',
        'Email Address',
        'Date of Birth Proof',
        'Bank Passbook'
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
      icon: Shield,
      title: 'UAN Generation',
      description: 'Generate Universal Account Number from EPFO'
    },
    {
      icon: FileCheck,
      title: 'KYC Verification',
      description: 'Complete KYC process with EPFO portal'
    },
    {
      icon: CheckCircle,
      title: 'Activation Complete',
      description: 'UAN activated with password and OTP setup'
    }
  ]

  const benefits = [
    {
      title: 'Track EPF Balance',
      description: 'Check your EPF balance anytime, anywhere',
      icon: Calculator
    },
    {
      title: 'Download Passbook',
      description: 'Get detailed EPF transaction history',
      icon: FileCheck
    },
    {
      title: 'Transfer PF',
      description: 'Easy PF transfer when changing jobs',
      icon: TrendingUp
    },
    {
      title: 'Withdraw EPF',
      description: 'Apply for EPF withdrawal online',
      icon: Shield
    },
    {
      title: 'Update Details',
      description: 'Update personal details easily',
      icon: Users
    },
    {
      title: 'Check Claims',
      description: 'Track withdrawal and transfer claims',
      icon: Clock
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-orange-100 rounded-full">
            <Users className="h-12 w-12 text-orange-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">UAN Activation Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Get your Universal Account Number activated quickly and easily. 
          Complete UAN activation with full EPFO compliance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-orange-600 text-white hover:bg-orange-700">
              Activate UAN Now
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
          <div className="text-3xl font-bold text-orange-600 mb-2">10,000+</div>
          <div className="text-gray-600">UAN Activated</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">1-2 days</div>
          <div className="text-gray-600">Processing Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">100%</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">4.8/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of UAN Activation</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your UAN Activation Plan</h2>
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

      {/* Government UAN Activation Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government UAN Activation Services</h2>
        <div className="bg-purple-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official UAN activation government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToUANPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">UAN Member Portal</h3>
              <p className="text-sm text-gray-600">Activate UAN on official member portal</p>
            </button>

            <button
              onClick={redirectToEPFOPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">EPFO Portal</h3>
              <p className="text-sm text-gray-600">Complete EPFO services and UAN activation</p>
            </button>

            <button
              onClick={redirectToUmangApp}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Phone className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">UMANG App</h3>
              <p className="text-sm text-gray-600">Mobile UAN activation through UMANG</p>
            </button>

            <button
              onClick={() => window.open('https://unifiedportal-mem.epfindia.gov.in/memberinterface/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Member Interface</h3>
              <p className="text-sm text-gray-600">Direct access to UAN member services</p>
            </button>

            <button
              onClick={() => window.open('https://passbook.epfindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">EPF Passbook</h3>
              <p className="text-sm text-gray-600">Download passbook and check UAN status</p>
            </button>

            <button
              onClick={() => window.open('https://www.epfindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">EPFO Website</h3>
              <p className="text-sm text-gray-600">Official EPFO information and services</p>
            </button>
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">UAN Activation Process</h2>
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
                <p className="font-medium">UAN Benefits:</p>
                <p>• Single number for multiple EPF accounts</p>
                <p>• Online access to EPF services</p>
                <p>• SMS alerts for EPF transactions</p>
                <p>• Easy withdrawal and transfer</p>
              </div>
              <div>
                <p className="font-medium">After Activation:</p>
                <p>• Download UAN card</p>
                <p>• Update KYC details</p>
                <p>• Link Aadhaar for online services</p>
                <p>• Set up OTP and password</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Activate Your UAN?</h2>
        <p className="text-xl mb-8">
          Get your UAN activated and access all EPF services online
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50">
              Activate UAN Now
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
