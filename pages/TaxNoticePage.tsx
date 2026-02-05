import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Shield, 
  AlertTriangle, 
  FileCheck, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  Mail,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToIncomeTaxPortal, 
  redirectToIncomeTaxPayment
} from '../utils/governmentLinks'

export const TaxNoticePage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('standard')

  const plans = [
    {
      id: 'basic',
      name: 'Basic Notice Response',
      price: '₹2,999',
      description: 'For simple tax notices and queries',
      features: [
        'Notice analysis',
        'Response drafting',
        'Basic documentation',
        'Email support',
        '5-7 days processing'
      ],
      popular: false
    },
    {
      id: 'standard',
      name: 'Standard Notice Response',
      price: '₹4,999',
      description: 'For complex tax notices and assessments',
      features: [
        'Detailed notice analysis',
        'Professional response drafting',
        'Complete documentation',
        'Phone support',
        '3-5 days processing',
        'Follow-up assistance'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Notice Handling',
      price: '₹9,999',
      description: 'For serious tax notices and litigation support',
      features: [
        'Comprehensive notice analysis',
        'Expert legal response',
        'Representation support',
        'Dedicated tax expert',
        'Priority processing',
        'Appeal assistance'
      ],
      popular: false
    }
  ]

  const noticeTypes = [
    {
      title: 'Section 143(1) - Intimation Notice',
      description: 'Notice after processing ITR',
      urgency: 'Medium',
      action: 'Verify calculations and respond'
    },
    {
      title: 'Section 139(9) - Defective Return',
      description: 'Defects in filed ITR',
      urgency: 'High',
      action: 'Rectify defects within 15 days'
    },
    {
      title: 'Section 148 - Income Escaping Assessment',
      description: 'Income not assessed earlier',
      urgency: 'Critical',
      action: 'File response with supporting documents'
    },
    {
      title: 'Section 156 - Demand Notice',
      description: 'Tax demand notice',
      urgency: 'High',
      action: 'Pay demand or file appeal'
    },
    {
      title: 'Section 245 - Set-off of Refund',
      description: 'Refund adjustment against demand',
      urgency: 'Medium',
      action: 'Verify and respond to set-off'
    }
  ]

  const processSteps = [
    {
      icon: AlertTriangle,
      title: 'Notice Analysis',
      description: 'Analyze the notice and understand the issue'
    },
    {
      icon: FileCheck,
      title: 'Document Preparation',
      description: 'Gather and prepare required documents'
    },
    {
      icon: Shield,
      title: 'Response Drafting',
      description: 'Draft professional response with legal references'
    },
    {
      icon: CheckCircle,
      title: 'Submission & Follow-up',
      description: 'Submit response and follow up with tax department'
    }
  ]

  const benefits = [
    {
      title: 'Expert Analysis',
      description: 'Professional analysis of tax notices',
      icon: Shield
    },
    {
      title: 'Timely Response',
      description: 'Avoid penalties with timely responses',
      icon: Clock
    },
    {
      title: 'Legal Compliance',
      description: 'Ensure compliance with tax laws',
      icon: CheckCircle
    },
    {
      title: 'Representation',
      description: 'Professional representation if needed',
      icon: Users
    },
    {
      title: 'Documentation',
      description: 'Complete documentation support',
      icon: FileCheck
    },
    {
      title: 'Peace of Mind',
      description: 'Stress-free notice handling',
      icon: TrendingUp
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-red-100 rounded-full">
            <AlertTriangle className="h-12 w-12 text-red-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Tax Notice Help Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Get professional assistance for income tax notices. 
          Choose between professional assistance or self-response on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-red-600 text-white hover:bg-red-700"
            onClick={redirectToIncomeTaxPortal}
          >
            Respond on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to Tax Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government Tax Notice Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Tax Notice Services</h2>
        <div className="bg-red-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official tax notice government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToIncomeTaxPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Income Tax Portal</h3>
              <p className="text-sm text-gray-600">View and respond to tax notices</p>
            </button>

            <button
              onClick={redirectToIncomeTaxPayment}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Tax Payment Portal</h3>
              <p className="text-sm text-gray-600">Pay tax demand online</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Notice Dashboard</h3>
              <p className="text-sm text-gray-600">View all tax notices</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Legal Help</h3>
              <p className="text-sm text-gray-600">Legal resources and guidance</p>
            </button>

            <button
              onClick={() => window.open('https://tin.tin.nsdl.com/oltas/refundstatus.html', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Compliance Check</h3>
              <p className="text-sm text-gray-600">Check compliance status</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Mail className="h-6 w-6 text-red-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store notice documents</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">5,000+</div>
          <div className="text-gray-600">Notices Handled</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">3-5 days</div>
          <div className="text-gray-600">Response Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">95%</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">4.8/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Notice Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Common Tax Notices</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {noticeTypes.map((notice, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold">{notice.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  notice.urgency === 'Critical' ? 'bg-red-100 text-red-800' :
                  notice.urgency === 'High' ? 'bg-orange-100 text-orange-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {notice.urgency}
                </span>
              </div>
              <p className="text-gray-600 mb-3">{notice.description}</p>
              <div className="bg-gray-50 rounded p-3">
                <p className="text-sm font-medium text-gray-800">Action Required:</p>
                <p className="text-sm text-gray-600">{notice.action}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Notice Services?</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Notice Response Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Notice Response Process</h2>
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
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Information</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">Response Time Limits:</p>
                <p>• Section 139(9): 15 days from notice</p>
                <p>• Section 143(1): 30 days from intimation</p>
                <p>• Section 148: 30 days from notice</p>
                <p>• Section 156: 30 days from demand</p>
              </div>
              <div>
                <p className="font-medium">Consequences of Delay:</p>
                <p>• Penalties up to ₹10,000</p>
                <p>• Interest on tax demand</p>
                <p>• Prosecution in serious cases</p>
                <p>• Loss of appeal rights</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Received a Tax Notice?</h2>
        <p className="text-xl mb-8">
          Don't ignore it! Get expert help to respond properly and avoid penalties
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-red-600 hover:bg-red-50">
              Get Notice Help
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
              Urgent Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
