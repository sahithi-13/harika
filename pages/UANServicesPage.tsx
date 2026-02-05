import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Users, Shield, Calculator, FileText, CheckCircle, AlertCircle, Download, Clock, ExternalLink } from 'lucide-react'
import { 
  redirectToUANPortal, 
  redirectToEPFOPortal, 
  redirectToPassbook, 
  redirectToPFWithdrawal, 
  redirectToPFTransfer,
  redirectToUmangApp
} from '../utils/governmentLinks'

export const UANServicesPage: React.FC = () => {
  const uanServices = [
    {
      icon: Users,
      title: 'UAN Registration',
      description: 'Get your Universal Account Number and activate EPF services',
      features: ['UAN generation', 'Member activation', 'Document upload', 'KYC verification'],
      link: '/services/uan-registration'
    },
    {
      icon: Shield,
      title: 'EPF Withdrawal',
      description: 'Complete EPF withdrawal assistance for various scenarios',
      features: ['Full withdrawal', 'Partial withdrawal', 'Emergency withdrawal', 'Online process'],
      link: '/services/epf-withdrawal'
    },
    {
      icon: Calculator,
      title: 'EPF Balance Check',
      description: 'Check your EPF balance and passbook online',
      features: ['Balance inquiry', 'Passbook download', 'Transaction history', 'Account statements'],
      link: '/services/epf-balance'
    },
    {
      icon: FileText,
      title: 'PF Transfer',
      description: 'Transfer your PF when changing jobs',
      features: ['Form 13 filing', 'Online transfer', 'Status tracking', 'Multiple accounts'],
      link: '/services/pf-transfer'
    },
    {
      icon: Download,
      title: 'PF Statement Download',
      description: 'Download your PF statement and annual reports',
      features: ['Annual statement', 'Monthly passbook', 'Tax certificates', 'Contribution details'],
      link: '/services/pf-statement'
    },
    {
      icon: Clock,
      title: 'Pension Services',
      description: 'Complete pension scheme management and claims',
      features: ['Pension calculation', 'Scheme certificate', 'Nomination update', 'Pension withdrawal'],
      link: '/services/pension-services'
    }
  ]

  const uanResources = [
    {
      title: 'What is UAN?',
      description: 'Complete guide to Universal Account Number',
      link: '/resources/what-is-uan'
    },
    {
      title: 'EPF Withdrawal Rules',
      description: 'Understand EPF withdrawal rules and tax implications',
      link: '/resources/epf-withdrawal-rules'
    },
    {
      title: 'How to Check EPF Balance',
      description: 'Step-by-step guide to check EPF balance',
      link: '/resources/check-epf-balance'
    },
    {
      title: 'PF Transfer Process',
      description: 'Complete process for PF transfer when changing jobs',
      link: '/resources/pf-transfer-process'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">UAN & EPFO Services</h1>
        <p className="text-xl text-gray-600 mb-8">
          Complete EPF solutions - UAN activation, withdrawal, transfer & pension services
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-purple-600 text-white hover:bg-purple-700">
              Activate UAN Now
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to EPF Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* UAN Services Grid */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our UAN & EPFO Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {uanServices.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <service.icon className="h-8 w-8 text-purple-600 mr-3" />
                <h3 className="text-xl font-semibold">{service.title}</h3>
              </div>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to={service.link}>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* EPF Tools Section */}
      <div className="mb-16 bg-purple-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-8">EPF Tools & Calculators</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/tools/epf-calculator" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Calculator className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold">EPF Calculator</h3>
            <p className="text-sm text-gray-600 mt-2">Calculate EPF amount</p>
          </Link>
          <Link to="/tools/pension-calculator" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Clock className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold">Pension Calculator</h3>
            <p className="text-sm text-gray-600 mt-2">Calculate pension amount</p>
          </Link>
          <Link to="/tools/uan-status-check" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold">UAN Status Check</h3>
            <p className="text-sm text-gray-600 mt-2">Check UAN status</p>
          </Link>
          <Link to="/tools/pf-balance-check" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Calculator className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold">PF Balance Check</h3>
            <p className="text-sm text-gray-600 mt-2">Check PF balance</p>
          </Link>
        </div>
      </div>

      {/* Government UAN/EPF Services Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government UAN & EPF Services</h2>
        <div className="bg-purple-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official EPFO government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <button
              onClick={redirectToUANPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">UAN Portal</h3>
              <p className="text-sm text-gray-600">Official UAN member portal</p>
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
              <p className="text-sm text-gray-600">Employees' Provident Fund Org</p>
            </button>

            <button
              onClick={redirectToPassbook}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileText className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">EPF Passbook</h3>
              <p className="text-sm text-gray-600">Download EPF passbook</p>
            </button>

            <button
              onClick={redirectToPFWithdrawal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">PF Withdrawal</h3>
              <p className="text-sm text-gray-600">Apply for PF withdrawal</p>
            </button>

            <button
              onClick={redirectToPFTransfer}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">PF Transfer</h3>
              <p className="text-sm text-gray-600">Transfer PF account</p>
            </button>

            <button
              onClick={redirectToUmangApp}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Download className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">UMANG App</h3>
              <p className="text-sm text-gray-600">Mobile EPF services</p>
            </button>

            <button
              onClick={() => window.open('https://unifiedportal-emp.epfindia.gov.in/epfo/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Employer Portal</h3>
              <p className="text-sm text-gray-600">EPFO employer services</p>
            </button>

            <button
              onClick={() => window.open('https://www.epfindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">EPF Act</h3>
              <p className="text-sm text-gray-600">EPF Act & Rules</p>
            </button>
          </div>
        </div>
      </div>

      {/* Important Information */}
      <div className="mb-16 bg-blue-50 border border-blue-200 rounded-lg p-8">
        <div className="flex items-start mb-4">
          <AlertCircle className="h-6 w-6 text-blue-600 mr-3 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Important EPF Information</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
              <div>
                <p className="font-medium">EPF Contribution Rate:</p>
                <p>Employee: 12% of Basic Salary</p>
                <p>Employer: 12% of Basic Salary</p>
                <p>(8.33% goes to EPS, 3.67% to EPF)</p>
              </div>
              <div>
                <p className="font-medium">EPF Interest Rate (2023-24):</p>
                <p>8.15% per annum</p>
                <p className="font-medium mt-2">EPF Withdrawal Tax:</p>
                <p>Tax-free after 5 years of service</p>
                <p>Taxable if withdrawn before 5 years</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* UAN Resources */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">UAN & EPFO Resources</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {uanResources.map((resource, index) => (
            <Link key={index} to={resource.link} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
              <p className="text-gray-600">{resource.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Need Help with UAN & EPFO?</h2>
        <p className="text-xl mb-8">Our EPF experts ensure smooth processing of all your EPF needs</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
              Schedule EPF Consultation
            </Button>
          </Link>
          <Link to="/register">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
              Activate UAN Services
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
