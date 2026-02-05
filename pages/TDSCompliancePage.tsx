import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Shield, 
  FileCheck, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToTDSReturns, 
  redirectToTDSPayment,
  redirectToForm16,
  redirectToForm16A
} from '../utils/governmentLinks'

export const TDSCompliancePage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic TDS Compliance',
      price: '₹1,999',
      description: 'For small businesses with basic TDS needs',
      features: [
        'Quarterly compliance check',
        'Basic documentation',
        'Email support',
        'Annual compliance report',
        'Due date reminders'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional TDS Compliance',
      price: '₹4,999',
      description: 'Complete TDS compliance management',
      features: [
        'Monthly compliance monitoring',
        'Complete documentation',
        'Phone support',
        'Real-time compliance tracking',
        'Correction return assistance',
        'Audit support'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise TDS Compliance',
      price: '₹9,999',
      description: 'Advanced compliance for large businesses',
      features: [
        'Advanced compliance monitoring',
        'Dedicated compliance officer',
        'Priority support',
        'Custom compliance solutions',
        'Risk assessment',
        'Complete audit support'
      ],
      popular: false
    }
  ]

  const complianceAreas = [
    {
      area: 'TDS Deduction',
      description: 'Ensure correct TDS deduction at applicable rates',
      importance: 'Critical'
    },
    {
      area: 'TDS Deposit',
      description: 'Timely deposit of deducted TDS with government',
      importance: 'Critical'
    },
    {
      area: 'TDS Return Filing',
      description: 'File TDS returns on or before due dates',
      importance: 'Critical'
    },
    {
      area: 'Form 16/16A Issuance',
      description: 'Issue TDS certificates to deductees',
      importance: 'High'
    },
    {
      area: 'Documentation',
      description: 'Maintain proper TDS records and documents',
      importance: 'High'
    },
    {
      area: 'PAN Verification',
      description: 'Verify PAN of all deductees',
      importance: 'High'
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Compliance Assessment',
      description: 'Assess current TDS compliance status'
    },
    {
      icon: Shield,
      title: 'Gap Analysis',
      description: 'Identify compliance gaps and risks'
    },
    {
      icon: FileCheck,
      title: 'Compliance Implementation',
      description: 'Implement compliance measures and processes'
    },
    {
      icon: CheckCircle,
      title: 'Monitoring & Support',
      description: 'Ongoing monitoring and support'
    }
  ]

  const benefits = [
    {
      title: 'Avoid Penalties',
      description: 'Prevent TDS penalties and interest charges',
      icon: Shield
    },
    {
      title: 'Peace of Mind',
      description: 'Stress-free TDS compliance management',
      icon: CheckCircle
    },
    {
      title: 'Expert Guidance',
      description: 'Professional TDS compliance experts',
      icon: Users
    },
    {
      title: 'Timely Reminders',
      description: 'Never miss TDS due dates',
      icon: Clock
    },
    {
      title: 'Complete Documentation',
      description: 'Proper documentation and record keeping',
      icon: FileCheck
    },
    {
      title: 'Audit Ready',
      description: 'Always ready for TDS audits',
      icon: TrendingUp
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-red-100 rounded-full">
            <Shield className="h-12 w-12 text-red-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">TDS Compliance Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Complete TDS compliance management with expert guidance. 
          Choose between professional assistance or self-compliance on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-red-600 text-white hover:bg-red-700"
            onClick={redirectToTDSReturns}
          >
            Manage on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to TDS Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government TDS Compliance Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government TDS Compliance Services</h2>
        <div className="bg-red-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official TDS compliance government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToTDSReturns}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS Returns Portal</h3>
              <p className="text-sm text-gray-600">File TDS returns and manage compliance</p>
            </button>

            <button
              onClick={redirectToTDSPayment}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS Payment Portal</h3>
              <p className="text-sm text-gray-600">Pay TDS and generate certificates</p>
            </button>

            <button
              onClick={redirectToForm16}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 16 Portal</h3>
              <p className="text-sm text-gray-600">Generate Form 16 certificates</p>
            </button>

            <button
              onClick={redirectToForm16A}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 16A Portal</h3>
              <p className="text-sm text-gray-600">Generate Form 16A certificates</p>
            </button>

            <button
              onClick={() => window.open('https://www.tdscpc.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS-CPC Portal</h3>
              <p className="text-sm text-gray-600">Centralized Processing Cell</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Clock className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Income Tax Portal</h3>
              <p className="text-sm text-gray-600">Complete tax compliance portal</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">500+</div>
          <div className="text-gray-600">Compliance Clients</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">100%</div>
          <div className="text-gray-600">Compliance Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">₹10L+</div>
          <div className="text-gray-600">Penalties Saved</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Compliance Areas */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">TDS Compliance Areas</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complianceAreas.map((area, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{area.area}</h3>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  area.importance === 'Critical' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                }`}>
                  {area.importance}
                </span>
              </div>
              <p className="text-gray-600">{area.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of TDS Compliance</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-red-100 rounded-lg mr-4">
                  <benefit.icon className="h-6 w-6 text-red-600" />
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Compliance Plan</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all ${
                selectedPlan === plan.id ? 'ring-2 ring-red-600' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-red-600 mb-2">{plan.price}</div>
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
        <h2 className="text-3xl font-bold text-center mb-12">TDS Compliance Process</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 bg-red-100 rounded-full">
                  <step.icon className="h-8 w-8 text-red-600" />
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
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">TDS Compliance Requirements</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">Mandatory Compliance:</p>
                <p>• TAN registration for deduction</p>
                <p>• Correct TDS deduction rates</p>
                <p>• Timely TDS deposit (7th of next month)</p>
                <p>• Quarterly return filing</p>
              </div>
              <div>
                <p className="font-medium">Non-Compliance Risks:</p>
                <p>• Late fee: ₹200 per day</p>
                <p>• Interest: 1.5% per month</p>
                <p>• Penalty: Equal to tax amount</p>
                <p>• Prosecution in serious cases</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ensure Complete TDS Compliance</h2>
        <p className="text-xl mb-8">
          Let our experts manage your TDS compliance and avoid penalties
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-red-600 hover:bg-red-50">
              Start Compliance
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
              Get Free Assessment
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
