import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { FileText, Calculator, Shield, Truck, Receipt, Database, CheckCircle, Search, ExternalLink } from 'lucide-react'
import { 
  redirectToGSTPortal, 
  redirectToGSTRegistration, 
  redirectToGSTReturns
} from '../utils/governmentLinks'

export const GSTServicesPage: React.FC = () => {
  const gstServices = [
    {
      icon: FileText,
      title: 'GST Registration',
      description: 'Complete GST registration assistance for businesses of all sizes',
      features: ['Expert guidance', 'Document preparation', 'GSTIN application', 'Follow-up support'],
      link: '/services/gst-registration'
    },
    {
      icon: Calculator,
      title: 'GST Returns Filing',
      description: 'Monthly and quarterly GST return filing with accuracy guarantee',
      features: ['GSTR-1 filing', 'GSTR-3B filing', 'GSTR-9 annual return', 'Late filing support'],
      link: '/services/gst-returns'
    },
    {
      icon: Truck,
      title: 'E-Way Bill',
      description: 'Generate and manage e-way bills for goods transportation',
      features: ['E-way bill generation', 'Bulk generation', 'Vehicle management', 'Compliance tracking'],
      link: '/services/e-way-bill'
    },
    {
      icon: Receipt,
      title: 'E-Invoicing',
      description: 'Mandatory e-invoicing compliance for large businesses',
      features: ['Invoice generation', 'IRN generation', 'QR code creation', 'API integration'],
      link: '/services/e-invoicing'
    },
    {
      icon: Database,
      title: 'Input Tax Credit',
      description: 'Maximize your ITC claims with proper documentation',
      features: ['ITC reconciliation', 'Missing invoices', 'Reverse charge', 'ITC eligibility'],
      link: '/services/input-tax-credit'
    },
    {
      icon: Shield,
      title: 'GST Audit & Assessment',
      description: 'Professional GST audit and assessment support',
      features: ['GST audit preparation', 'Assessment representation', 'Notice handling', 'Compliance review'],
      link: '/services/gst-audit'
    }
  ]

  const gstResources = [
    {
      title: 'GST Registration Guide',
      description: 'Complete step-by-step guide for GST registration',
      link: '/resources/gst-registration'
    },
    {
      title: 'GST Return Filing Process',
      description: 'Understand the complete GST return filing process',
      link: '/resources/gst-returns'
    },
    {
      title: 'GST Rates & HSN Codes',
      description: 'Find GST rates and HSN codes for your products',
      link: '/tools/gst-calculator'
    },
    {
      title: 'GST Payment Process',
      description: 'Learn how to make GST payments online',
      link: '/resources/gst-payments'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">GST Services & Compliance</h1>
        <p className="text-xl text-gray-600 mb-8">
          Complete GST solutions for businesses - Registration, Returns, E-Way Bill & More
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700">
              Get Started with GST
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to GST Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* GST Services Grid */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our GST Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gstServices.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <service.icon className="h-8 w-8 text-blue-600 mr-3" />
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

      {/* GST Tools Section */}
      <div className="mb-16 bg-blue-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-8">GST Tools & Calculators</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/tools/gst-calculator" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Calculator className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold">GST Calculator</h3>
            <p className="text-sm text-gray-600 mt-2">Calculate GST amounts</p>
          </Link>
          <Link to="/tools/hsn-code-finder" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Database className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold">HSN Code Finder</h3>
            <p className="text-sm text-gray-600 mt-2">Find HSN codes</p>
          </Link>
          <Link to="/tools/gst-number-search" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Search className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold">GST Number Search</h3>
            <p className="text-sm text-gray-600 mt-2">Verify GST numbers</p>
          </Link>
          <Link to="/tools/e-way-bill-generator" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow text-center">
            <Truck className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold">E-Way Bill Generator</h3>
            <p className="text-sm text-gray-600 mt-2">Generate e-way bills</p>
          </Link>
        </div>
      </div>

      {/* GST Resources */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">GST Resources & Guides</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {gstResources.map((resource, index) => (
            <Link key={index} to={resource.link} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
              <p className="text-gray-600">{resource.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Government GST Services Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government GST Services</h2>
        <div className="bg-green-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official GST government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <button
              onClick={redirectToGSTPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileText className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Portal</h3>
              <p className="text-sm text-gray-600">Official GST government portal</p>
            </button>

            <button
              onClick={redirectToGSTRegistration}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileText className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Registration</h3>
              <p className="text-sm text-gray-600">Register for GSTIN online</p>
            </button>

            <button
              onClick={redirectToGSTReturns}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Receipt className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">File GST Returns</h3>
              <p className="text-sm text-gray-600">GSTR-1, GSTR-3B filing</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/payment', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Calculator className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Pay GST</h3>
              <p className="text-sm text-gray-600">Online GST payment</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/searchtp', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Search className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Search Taxpayer</h3>
              <p className="text-sm text-gray-600">Find GST taxpayers</p>
            </button>

            <button
              onClick={() => window.open('https://ewaybillgst.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Truck className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">E-Way Bill</h3>
              <p className="text-sm text-gray-600">Generate e-way bills</p>
            </button>

            <button
              onClick={() => window.open('https://www.gst.gov.in/gstnportal/login', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Login</h3>
              <p className="text-sm text-gray-600">Access GST account</p>
            </button>

            <button
              onClick={() => window.open('https://www.cbec.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Database className="h-6 w-6 text-green-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">GST Laws</h3>
              <p className="text-sm text-gray-600">GST Act & Rules</p>
            </button>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Need Help with GST Compliance?</h2>
        <p className="text-xl mb-8">Our GST experts are here to help you with all your GST needs</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Schedule Consultation
            </Button>
          </Link>
          <Link to="/register">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Register for GST Services
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
