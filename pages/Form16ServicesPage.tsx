import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { FileText, Download, Calculator, Shield, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react'
import { 
  redirectToForm16, 
  redirectToForm16A, 
  redirectToTDSReturns,
  redirectToTDSPayment
} from '../utils/governmentLinks'

export const Form16ServicesPage: React.FC = () => {
  const form16Services = [
    {
      icon: FileText,
      title: 'Form 16 Generation',
      description: 'Generate Form 16 for your employees with accurate tax calculations',
      features: ['Automatic calculations', 'Multiple employees', 'PDF generation', 'Digital signatures'],
      link: '/services/form16-generation'
    },
    {
      icon: Download,
      title: 'Form 16A Generation',
      description: 'Generate Form 16A for various deductions and payments',
      features: ['TDS certificates', 'Multiple deductees', 'Quarterly filing', 'Online submission'],
      link: '/services/form16a-generation'
    },
    {
      icon: Calculator,
      title: 'TDS Calculation',
      description: 'Accurate TDS calculation with latest tax slabs',
      features: ['Auto tax calculation', 'Deduction limits', 'Section wise calculation', 'Tax saving tips'],
      link: '/services/tds-calculation'
    },
    {
      icon: Shield,
      title: 'TDS Compliance',
      description: 'Complete TDS compliance and filing services',
      features: ['TDS return filing', 'Challan payment', 'Correction returns', 'Notice handling'],
      link: '/services/tds-compliance'
    }
  ]

  const form16Resources = [
    {
      title: 'What is Form 16?',
      description: 'Complete guide to Form 16 and its importance',
      link: '/resources/what-is-form16'
    },
    {
      title: 'Form 16 vs Form 16A',
      description: 'Understand the difference between Form 16 and Form 16A',
      link: '/resources/form16-vs-form16a'
    },
    {
      title: 'TDS Due Dates',
      description: 'Important TDS due dates and penalties',
      link: '/resources/tds-due-dates'
    },
    {
      title: 'Form 16 Download Process',
      description: 'How to download Form 16 from TRACES portal',
      link: '/resources/form16-download'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Form 16/16A & TDS Services</h1>
        <p className="text-xl text-gray-600 mb-8">
          Complete TDS solution - Form 16 generation, TDS calculation & compliance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
              Generate Form 16 Now
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to TDS Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Form 16 Services Grid */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our Form 16 & TDS Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {form16Services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <service.icon className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="text-lg font-semibold">{service.title}</h3>
              </div>
              <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-xs text-gray-600">
                    <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to={service.link}>
                <Button variant="outline" className="w-full text-sm">
                  Learn More
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* TDS Tools Section */}
      <div className="mb-16 bg-green-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-8">TDS Tools & Calculators</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/tools/tds-calculator" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Calculator className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold">TDS Calculator</h3>
            <p className="text-sm text-gray-600 mt-2">Calculate TDS amounts</p>
          </Link>
          <Link to="/tools/salary-calculator" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <FileText className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold">Salary Calculator</h3>
            <p className="text-sm text-gray-600 mt-2">Calculate take-home salary</p>
          </Link>
          <Link to="/tools/form16-generator" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Download className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold">Form 16 Generator</h3>
            <p className="text-sm text-gray-600 mt-2">Generate Form 16 online</p>
          </Link>
          <Link to="/tools/hra-calculator" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Calculator className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold">HRA Calculator</h3>
            <p className="text-sm text-gray-600 mt-2">Calculate HRA exemption</p>
          </Link>
        </div>
      </div>

      {/* Government Form 16 Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Form 16 Services</h2>
        <div className="bg-green-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official Form 16 and TDS government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToForm16}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileText className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 16 Portal</h3>
              <p className="text-sm text-gray-600">Generate and download Form 16</p>
            </button>

            <button
              onClick={redirectToForm16A}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Download className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Form 16A Portal</h3>
              <p className="text-sm text-gray-600">Generate Form 16A certificates</p>
            </button>

            <button
              onClick={redirectToTDSReturns}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS Returns Portal</h3>
              <p className="text-sm text-gray-600">File TDS returns online</p>
            </button>

            <button
              onClick={redirectToTDSPayment}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS Payment Portal</h3>
              <p className="text-sm text-gray-600">Pay TDS online</p>
            </button>

            <button
              onClick={() => window.open('https://www.tdscpc.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">TDS-CPC Portal</h3>
              <p className="text-sm text-gray-600">Centralized Processing Cell</p>
            </button>

            <button
              onClick={() => window.open('https://www.incometaxindia.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Income Tax Portal</h3>
              <p className="text-sm text-gray-600">Complete tax services</p>
            </button>
          </div>
        </div>
      </div>

      {/* Important Information */}
      <div className="mb-16 bg-yellow-50 border border-yellow-200 rounded-lg p-8">
        <div className="flex items-start mb-4">
          <AlertCircle className="h-6 w-6 text-yellow-600 mr-3 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important TDS Due Dates</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-yellow-700">
              <div>
                <p className="font-medium">TDS Deposit (Monthly):</p>
                <p>7th of next month for non-government</p>
                <p>7th of next month for government</p>
              </div>
              <div>
                <p className="font-medium">TDS Return Filing:</p>
                <p>31st May (Q4 of previous FY)</p>
                <p>31st July (Q1 of current FY)</p>
                <p>31st October (Q2 of current FY)</p>
                <p>31st January (Q3 of current FY)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form 16 Resources */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Form 16 & TDS Resources</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {form16Resources.map((resource, index) => (
            <Link key={index} to={resource.link} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
              <p className="text-gray-600">{resource.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Need Help with Form 16 & TDS?</h2>
        <p className="text-xl mb-8">Our TDS experts ensure accurate and timely compliance</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
              Schedule TDS Consultation
            </Button>
          </Link>
          <Link to="/register">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
              Start Form 16 Generation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
