import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Building, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToMSMERegistration, 
  redirectToMSMEPortal
} from '../utils/governmentLinks'

export const MSMERegistrationPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic MSME Registration',
      price: '₹999',
      description: 'For small businesses and startups',
      features: [
        'MSME registration assistance',
        'Document preparation',
        'Basic consultation',
        'Email support',
        '3-5 days processing'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional MSME Registration',
      price: '₹1,999',
      description: 'Complete MSME registration with benefits',
      features: [
        'Complete registration process',
        'Document verification',
        'Benefits explanation',
        'Phone support',
        '2-3 days processing',
        'Follow-up assistance'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium MSME Services',
      price: '₹3,999',
      description: 'MSME registration plus additional services',
      features: [
        'MSME registration',
        'Loan assistance',
        'Subsidy applications',
        'Dedicated support',
        'Priority processing',
        'Complete guidance'
      ],
      popular: false
    }
  ]

  const msmeCategories = [
    {
      category: 'Micro Enterprises',
      investment: 'Up to ₹1 crore',
      description: 'Small businesses with minimal investment',
      benefits: ['Collateral-free loans', 'Lower interest rates', 'Priority sector lending']
    },
    {
      category: 'Small Enterprises',
      investment: '₹1 crore to ₹10 crore',
      description: 'Medium-sized growing businesses',
      benefits: ['Special credit schemes', 'Government subsidies', 'Export benefits']
    },
    {
      category: 'Medium Enterprises',
      investment: '₹10 crore to ₹50 crore',
      description: 'Large established businesses',
      benefits: ['Industrial subsidies', 'Infrastructure support', 'Market assistance']
    }
  ]

  const benefits = [
    {
      title: 'Collateral-Free Loans',
      description: 'Get loans without collateral up to ₹2 crore',
      icon: Shield
    },
    {
      title: 'Lower Interest Rates',
      description: 'Special interest rates for MSMEs',
      icon: TrendingUp
    },
    {
      title: 'Government Subsidies',
      description: 'Access to various government subsidies',
      icon: Building
    },
    {
      title: 'Priority Lending',
      description: 'Priority sector lending from banks',
      icon: Clock
    },
    {
      title: 'Tax Benefits',
      description: 'Various tax benefits and exemptions',
      icon: CheckCircle
    },
    {
      title: 'Market Support',
      description: 'Government marketing and export support',
      icon: Users
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Document Collection',
      description: 'Collect business and personal documents'
    },
    {
      icon: Building,
      title: 'Application Preparation',
      description: 'Prepare MSME registration application'
    },
    {
      icon: Shield,
      title: 'Submission',
      description: 'Submit application to concerned authorities'
    },
    {
      icon: CheckCircle,
      title: 'Certificate Issuance',
      description: 'Receive MSME registration certificate'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-orange-100 rounded-full">
            <Building className="h-12 w-12 text-orange-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">MSME Registration Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Register your business under MSME for government benefits. 
          Choose between professional assistance or self-registration on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-orange-600 text-white hover:bg-orange-700"
            onClick={redirectToMSMERegistration}
          >
            Register on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to Business Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government MSME Registration Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government MSME Registration Services</h2>
        <div className="bg-orange-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official MSME registration government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToMSMERegistration}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Building className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Udyam Registration Portal</h3>
              <p className="text-sm text-gray-600">Official MSME registration portal (udyamregistration.gov.in)</p>
            </button>

            <button
              onClick={redirectToMSMEPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">MSME Portal</h3>
              <p className="text-sm text-gray-600">Complete MSME services and information (msme.gov.in)</p>
            </button>

            <button
              onClick={() => window.open('https://champions.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">MSME Champions</h3>
              <p className="text-sm text-gray-600">MSME support and grievance portal</p>
            </button>

            <button
              onClick={() => window.open('https://www.nsic.co.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">NSIC Portal</h3>
              <p className="text-sm text-gray-600">National Small Industries Corporation</p>
            </button>

            <button
              onClick={() => window.open('https://sidbi.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">SIDBI Portal</h3>
              <p className="text-sm text-gray-600">Small Industries Development Bank of India</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-orange-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store MSME certificate digitally</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">8,000+</div>
          <div className="text-gray-600">MSME Registrations</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">3-5 days</div>
          <div className="text-gray-600">Processing Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">₹50Cr+</div>
          <div className="text-gray-600">Benefits Secured</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* MSME Categories */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">MSME Categories</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {msmeCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-3">{category.category}</h3>
              <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm inline-block mb-3">
                Investment: {category.investment}
              </div>
              <p className="text-gray-600 mb-4">{category.description}</p>
              <div className="bg-gray-50 rounded p-3">
                <p className="text-sm font-medium text-gray-800 mb-2">Key Benefits:</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  {category.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center">
                      <CheckCircle className="h-3 w-3 mr-2" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">MSME Registration Benefits</h2>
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

      {/* Pricing Plans */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your MSME Registration Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">MSME Registration Process</h2>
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
                <p className="font-medium">Required Documents:</p>
                <p>• Business registration proof</p>
                <p>• PAN card of business</p>
                <p>• Address proof of business</p>
                <p>• Bank account details</p>
                <p>• Aadhaar of proprietor/partners</p>
              </div>
              <div>
                <p className="font-medium">Key Benefits:</p>
                <p>• Udyog Aadhaar certificate</p>
                <p>• Priority in government tenders</p>
                <p>• Credit guarantee scheme</p>
                <p>• Technology and quality upgradation</p>
                <p>• Marketing assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Register Your MSME?</h2>
        <p className="text-xl mb-8">
          Get your business registered under MSME and access government benefits
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50">
              Register MSME Now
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
