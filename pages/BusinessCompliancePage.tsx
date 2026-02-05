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
  redirectToMCAPortal, 
  redirectToGSTPortal,
  redirectToIncomeTaxPortal
} from '../utils/governmentLinks'

export const BusinessCompliancePage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional')

  const plans = [
    {
      id: 'basic',
      name: 'Basic Compliance',
      price: '₹2,999',
      description: 'For small businesses with basic compliance needs',
      features: [
        'Annual compliance check',
        'Basic documentation',
        'Email support',
        'Due date reminders',
        'Annual report'
      ],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional Compliance',
      price: '₹5,999',
      description: 'Complete business compliance management',
      features: [
        'Quarterly compliance monitoring',
        'Complete documentation',
        'Phone support',
        'Real-time tracking',
        'Correction assistance',
        'Audit support'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Compliance',
      price: '₹12,999',
      description: 'Advanced compliance for large businesses',
      features: [
        'Advanced compliance system',
        'Dedicated compliance officer',
        'Priority support',
        'Custom solutions',
        'Risk assessment',
        'Complete audit support'
      ],
      popular: false
    }
  ]

  const complianceAreas = [
    {
      area: 'ROC Compliance',
      description: 'Registrar of Companies annual filings',
      importance: 'Critical',
      dueDate: 'Within 30 days of AGM'
    },
    {
      area: 'GST Compliance',
      description: 'Monthly/Quarterly GST return filing',
      importance: 'Critical',
      dueDate: '20th of month/quarter'
    },
    {
      area: 'TDS Compliance',
      description: 'Quarterly TDS return filing',
      importance: 'Critical',
      dueDate: '31st July/Oct/Jan/May'
    },
    {
      area: 'Income Tax',
      description: 'Annual income tax return filing',
      importance: 'Critical',
      dueDate: '31st July (individuals)'
    },
    {
      area: 'PF/ESI Compliance',
      description: 'Monthly PF and ESI contributions',
      importance: 'High',
      dueDate: '15th of each month'
    },
    {
      area: 'Labor Laws',
      description: 'Various labor law compliances',
      importance: 'High',
      dueDate: 'Varies by law'
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Compliance Assessment',
      description: 'Assess current compliance status'
    },
    {
      icon: Shield,
      title: 'Gap Analysis',
      description: 'Identify compliance gaps and risks'
    },
    {
      icon: FileCheck,
      title: 'Implementation',
      description: 'Implement compliance measures'
    },
    {
      icon: CheckCircle,
      title: 'Monitoring',
      description: 'Ongoing monitoring and support'
    }
  ]

  const benefits = [
    {
      title: 'Avoid Penalties',
      description: 'Prevent heavy penalties and legal issues',
      icon: Shield
    },
    {
      title: 'Peace of Mind',
      description: 'Stress-free compliance management',
      icon: CheckCircle
    },
    {
      title: 'Expert Guidance',
      description: 'Professional compliance experts',
      icon: Users
    },
    {
      title: 'Timely Reminders',
      description: 'Never miss compliance due dates',
      icon: Clock
    },
    {
      title: 'Complete Documentation',
      description: 'Proper documentation and records',
      icon: FileCheck
    },
    {
      title: 'Audit Ready',
      description: 'Always ready for any audit',
      icon: TrendingUp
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Business Compliance Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Complete business compliance management with expert guidance. 
          Choose between professional assistance or self-compliance on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-blue-600 text-white hover:bg-blue-700"
            onClick={redirectToMCAPortal}
          >
            Manage on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to Compliance Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government Business Compliance Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Business Compliance Services</h2>
        <div className="bg-blue-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official business compliance government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToMCAPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">MCA Portal</h3>
              <p className="text-sm text-gray-600">Company compliance and filings</p>
            </button>

            <button
              onClick={redirectToGSTPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Portal</h3>
              <p className="text-sm text-gray-600">GST compliance and returns</p>
            </button>

            <button
              onClick={redirectToIncomeTaxPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Income Tax Portal</h3>
              <p className="text-sm text-gray-600">Tax compliance and filings</p>
            </button>

            <button
              onClick={() => window.open('https://www.mca.gov.in/MinistryV2/mca/companyregistration.html', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Company Registration</h3>
              <p className="text-sm text-gray-600">Register and maintain company</p>
            </button>

            <button
              onClick={() => window.open('https://www.llp.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <TrendingUp className="h-6 w-6 text-blue-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">LLP Portal</h3>
              <p className="text-sm text-gray-600">LLP compliance and filings</p>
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
              <p className="text-sm text-gray-600">Store compliance documents</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">1,000+</div>
          <div className="text-gray-600">Compliance Clients</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
          <div className="text-gray-600">Compliance Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">₹50L+</div>
          <div className="text-gray-600">Penalties Saved</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Compliance Areas */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Compliance Areas We Cover</h2>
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
              <p className="text-gray-600 mb-3">{area.description}</p>
              <div className="bg-blue-50 rounded p-2">
                <p className="text-sm font-medium text-blue-800">Due Date:</p>
                <p className="text-sm text-blue-600">{area.dueDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of Business Compliance</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Compliance Plan</h2>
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
        <h2 className="text-3xl font-bold text-center mb-12">Business Compliance Process</h2>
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
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Compliance Requirements</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">Critical Compliances:</p>
                <p>• ROC annual filings</p>
                <p>• GST returns</p>
                <p>• TDS returns</p>
                <p>• Income tax returns</p>
              </div>
              <div>
                <p className="font-medium">Non-Compliance Risks:</p>
                <p>• Heavy penalties and fines</p>
                <p>• Legal proceedings</p>
                <p>• Business closure risk</p>
                <p>• Loss of reputation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ensure Complete Business Compliance</h2>
        <p className="text-xl mb-8">
          Let our experts manage your compliance and avoid penalties
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Start Compliance
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Get Free Assessment
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
